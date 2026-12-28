// Свой маленький кодировщик GIF: без серверов и сторонних библиотек.
// GifEnc.encode(w, h, frames[RGBA Uint8ClampedArray], delayMs, onProgress) -> Promise<Uint8Array>
window.GifEnc = (() => {
  // палитра на 256 цветов: медианное сечение по выборке пикселей
  function palette(frames, w, h) {
    const px = [];
    const step = Math.max(1, Math.floor((w * h) / 9000));
    const pick = [0, Math.floor(frames.length / 3), Math.floor((2 * frames.length) / 3), frames.length - 1];
    pick.forEach((fi) => {
      const d = frames[fi];
      for (let i = 0; i < w * h; i += step) px.push([d[i * 4], d[i * 4 + 1], d[i * 4 + 2]]);
    });
    let boxes = [px];
    const range = (b) => {
      let mn = [255, 255, 255], mx = [0, 0, 0];
      for (const p of b) for (let c = 0; c < 3; c++) { if (p[c] < mn[c]) mn[c] = p[c]; if (p[c] > mx[c]) mx[c] = p[c]; }
      const r = [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]];
      const ch = r[0] >= r[1] && r[0] >= r[2] ? 0 : r[1] >= r[2] ? 1 : 2;
      return { ch, r: r[ch] };
    };
    while (boxes.length < 256) {
      let bi = -1, bs = 0;
      boxes.forEach((b, i) => { if (b.length < 2) return; const s = range(b).r * Math.sqrt(b.length); if (s > bs) { bs = s; bi = i; } });
      if (bi < 0) break;
      const b = boxes[bi], ch = range(b).ch;
      b.sort((a, c) => a[ch] - c[ch]);
      const m = b.length >> 1;
      boxes.splice(bi, 1, b.slice(0, m), b.slice(m));
    }
    const pal = new Uint8Array(768);
    boxes.forEach((b, i) => {
      let r = 0, g = 0, bl = 0;
      for (const p of b) { r += p[0]; g += p[1]; bl += p[2]; }
      const n = b.length || 1;
      pal[i * 3] = r / n; pal[i * 3 + 1] = g / n; pal[i * 3 + 2] = bl / n;
    });
    return { pal, n: boxes.length };
  }

  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  function index(d, w, h, pal, n, cache) {
    const out = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x, o = i * 4;
        const t = (BAYER[(y & 3) * 4 + (x & 3)] - 7.5) * 0.9;
        let r = d[o] + t, g = d[o + 1] + t, b = d[o + 2] + t;
        r = r < 0 ? 0 : r > 255 ? 255 : r; g = g < 0 ? 0 : g > 255 ? 255 : g; b = b < 0 ? 0 : b > 255 ? 255 : b;
        const key = ((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3);
        let v = cache[key];
        if (v === 255 && cache.set !== 1) {
          // не посчитано: ищем ближайший цвет палитры
          let best = 0, bd = 1e9;
          const rr = (key >> 10) * 8 + 4, gg = ((key >> 5) & 31) * 8 + 4, bb = (key & 31) * 8 + 4;
          for (let k = 0; k < n; k++) {
            const dr = pal[k * 3] - rr, dg = pal[k * 3 + 1] - gg, db = pal[k * 3 + 2] - bb;
            const dd = dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11;
            if (dd < bd) { bd = dd; best = k; }
          }
          v = cache[key] = best;
          if (best === 255) cache.hit255 = 1;
        }
        out[i] = v;
      }
    }
    return out;
  }

  function lzw(pix, minCode) {
    const clear = 1 << minCode, eoi = clear + 1;
    let size = minCode + 1, next = eoi + 1;
    let dict = new Map();
    const bytes = [];
    let cur = 0, bits = 0;
    const emit = (code) => {
      cur |= code << bits; bits += size;
      while (bits >= 8) { bytes.push(cur & 255); cur >>>= 8; bits -= 8; }
    };
    emit(clear);
    let prefix = pix[0];
    for (let i = 1; i < pix.length; i++) {
      const k = pix[i], key = prefix * 256 + k;
      const hit = dict.get(key);
      if (hit !== undefined) { prefix = hit; continue; }
      emit(prefix);
      if (next === 4096) { emit(clear); next = eoi + 1; size = minCode + 1; dict = new Map(); }
      else { if (next >= (1 << size)) size++; dict.set(key, next++); }
      prefix = k;
    }
    emit(prefix); emit(eoi);
    if (bits > 0) bytes.push(cur & 255);
    return bytes;
  }

  async function encode(w, h, frames, delayMs, onProgress) {
    const { pal, n } = palette(frames, w, h);
    const out = [];
    const u16 = (v) => out.push(v & 255, (v >> 8) & 255);
    out.push(0x47, 0x49, 0x46, 0x38, 0x39, 0x61);
    u16(w); u16(h); out.push(0xf7, 0, 0);
    for (let i = 0; i < 768; i++) out.push(pal[i]);
    out.push(0x21, 0xff, 0x0b, ...'NETSCAPE2.0'.split('').map((c) => c.charCodeAt(0)), 3, 1, 0, 0, 0);
    const cs = Math.max(2, Math.round(delayMs / 10));
    const cache = new Uint8Array(32768).fill(255);
    for (let f = 0; f < frames.length; f++) {
      const idx = index(frames[f], w, h, pal, n, cache);
      out.push(0x21, 0xf9, 4, 0x00, cs & 255, (cs >> 8) & 255, 0, 0);
      out.push(0x2c); u16(0); u16(0); u16(w); u16(h); out.push(0);
      out.push(8);
      const data = lzw(idx, 8);
      for (let p = 0; p < data.length; p += 255) {
        const len = Math.min(255, data.length - p);
        out.push(len);
        for (let q = 0; q < len; q++) out.push(data[p + q]);
      }
      out.push(0);
      if (onProgress) onProgress((f + 1) / frames.length);
      if (f % 3 === 2) await new Promise((r) => setTimeout(r));
    }
    out.push(0x3b);
    return new Uint8Array(out);
  }
  return { encode };
})();
