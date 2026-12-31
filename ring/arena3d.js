// Живая 3D-сцена Ринга: Шурик и Гарик говорят с движением губ, боги слушают и отвечают с тронов, плывут облака.
// Губы идут по буквам: сервер отдаёт звук вместе со временем каждой буквы (functions/api/ring31.js, ?audio=).
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { lira } from "/nbn-zerkalo/ring/liry.js?v=1";

const V = (x, y, z) => new T.Vector3(x, y, z), cl = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, ss = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const S3 = "/nbn-zerkalo/img/ring/3d/", MD = "/nbn-zerkalo/media/ring/scena/", IM = "/nbn-zerkalo/img/ring/scena/";
// лица в сетке модели (метры при росте около 1): глаза, радиус, рот, полуширина рта, брови; hair: выше этой линии волосы не закрашиваем
const FACE = {
  shurik: { x0: -.17, y0: .5, s: .34, eye: [[-.095, .6445], [.092, .6445]], r: .0505, iris: .037, mouth: [0, .5605], mw: .046, brow: [[-.095, .738, .2], [.095, .738, -.2]], bw: .034, zmin: .08 },
  "shurik-halat": { x0: -.17, y0: .5, s: .34, eye: [[-.0735, .6805], [.0725, .6805]], r: .0435, iris: .031, mouth: [0, .612], mw: .039, brow: [[-.074, .7595, .2], [.074, .7595, -.2]], bw: .027, zmin: .06 },
  garik: { x0: -.17, y0: .54, s: .3, led: 1, eye: [[-.087, .66], [.0685, .668]], r: .037, iris: 0, mouth: [.002, .5985], mw: .045, brow: [[-.094, .7215, .12], [.066, .7305, -.02]], bw: .031, tilt: .05, zmin: .05, hair: .708, vz: { c: [-.009, .6655], a: [.146, .0905], t: .035, n: 3.5, off: .0105, q: [-1.1069, .1118, 3.7503, -2.473, -2.76, -.3158, -69.0336, 36.6418], y4: .66 } },
  "garik-halat": { x0: -.17, y0: .6, s: .28, led: 1, eye: [[-.0725, .7365], [.0725, .737]], r: .0355, iris: 0, mouth: [0, .689], mw: .037, brow: [[-.0745, .8015, .1], [.0745, .8015, -.1]], bw: .027, zmin: .05, hair: .788 },
};
// ведущий Тембрик: белые глаза на тёмном экране, без костей, голову поворачивает сама видеокарта
FACE.gong = { x0: -.36, y0: .08, s: .84, led: 1, wh: 1, eye: [[-.118, .38], [.248, .38]], r: .102, iris: 0, mouth: [.062, .222], mw: .1, zmin: .1 };
// звук → форма рта: [раскрытие, округление, растяжка]
const VIS = {};
const put = (s, v) => { for (const c of s) VIS[c] = v; };
put("аяaáàаąâä", [1, 0, .1]); put("оёoóòôö", [.72, .75, 0]); put("уюuúùūų", [.4, 1, 0]); put("эеєeéèêęė", [.62, 0, .5]); put("иыіїйiyįíý", [.4, 0, .9]);
put("мбпmbp", [0, 0, .1]); put("фвfvwў", [.14, .1, .2]); put("шжчщčšžjхhгkкgқq", [.34, .35, 0]); put("лтднсзрцltdnszrcxñ", [.27, 0, .35]);
const REST = [0, 0, 0];
// японская кана, хинди и китайские знаки: по гласной, а где её не видно, рот просто живёт
{ const A5 = [[.95, 0, .1], [.4, 0, .9], [.35, .85, 0], [.6, 0, .5], [.7, .75, 0]], KN = ["あかさたなはらやわがざだばぱぁゃ", "いきしちにひみりぎじぢびぴぃ", "うくすつぬふるゆぐずづぶぷぅゅっ", "えけせてねへめれげぜでべぺぇ", "おこそとのほもろよをごぞどぼぽぉょ"]; KN.forEach((q, i) => { put(q, A5[i]); put([...q].map((c) => String.fromCharCode(c.charCodeAt(0) + 96)).join(""), A5[i]); }); put("まマ", A5[0]); put("んンムむ", [.12, .2, .1]);
  put("अआा", A5[0]); put("इईिी", A5[1]); put("उऊुू", A5[2]); put("एऐेै", A5[3]); put("ओऔोौ", A5[4]); put("पफबभम", [0, 0, .1]); put("कखगघचछजझटठडढणतथदधनयरलवशषसह", [.5, .05, .2]); }
const inoe = (ch) => { const n = ch.codePointAt(0); return n >= 0x3400 && n <= 0x9fff ? [.35 + .1 * (n % 7), (n % 5) * .17, (n % 3) * .3] : REST; };

export function shapes(al, text, dur) { // дорожка губ
  let c = al && al.c, s = al && al.s;
  if (!c || !c.length) { c = [...text]; const n = c.length, d = dur || n / 14; s = c.map((_, i) => .1 + i * (d - .2) / n); }
  const K = c.map((ch, i) => ({ t: s[i], v: VIS[ch.toLowerCase()] || inoe(ch) }));
  return (t) => { let a = 0, b = K.length - 1; if (!K.length || t < K[0].t) return REST; while (a < b) { const m = (a + b + 1) >> 1; K[m].t <= t ? a = m : b = m - 1; } return t - K[a].t > .32 ? REST : K[a].v; };
}

function facePaint(k, img, geo) { // рисованная мимика поверх лица модели
  const F = FACE[k], N = Math.min(screen.width, screen.height) < 600 ? 512 : 768, cv = document.createElement("canvas"); cv.width = cv.height = N; const g = cv.getContext("2d");
  const X = (x) => (x - F.x0) / F.s * N, Y = (y) => (1 - (y - F.y0) / F.s) * N, D = (d) => d / F.s * N;
  // цвет кожи берём с самой раскраски рядом со ртом и глазами
  const P = geo.attributes.position, U = geo.attributes.uv, tc = document.createElement("canvas"); tc.width = img.width; tc.height = img.height; const tg = tc.getContext("2d", { willReadFrequently: true }); tg.drawImage(img, 0, 0);
  const skin = (x, y) => { let q = 0, d = 9; for (let i = 0; i < P.count; i++) { if (P.getZ(i) < F.zmin) continue; const e = (P.getX(i) - x) ** 2 + (P.getY(i) - y) ** 2; if (e < d) { d = e; q = i; } } const u = U.getX(q) % 1, v = U.getY(q) % 1, z = tg.getImageData(cl(Math.round(u * tc.width) - 2, 0, tc.width - 5), cl(Math.round(v * tc.height) - 2, 0, tc.height - 5), 5, 5).data; const o = [0, 0, 0]; for (let i = 0; i < 100; i += 4) for (let j = 0; j < 3; j++) o[j] += z[i + j] / 25; return `rgb(${o.map(Math.round)})`; };
  const [mx, my] = F.mouth, sm = F.wh || F.vz ? "rgb(5,5,6)" : F.led ? "rgb(15,9,6)" : skin(mx - F.mw * .6, my - .028), se = F.led ? sm : skin(F.eye[0][0], F.eye[0][1] + F.r + .012), sb = F.led ? sm : skin(F.brow[0][0], F.brow[0][1] + .03);
  const patch = (x, y, rx, ry, c) => { g.save(); g.translate(X(x), Y(y)); g.scale(D(rx), D(ry)); const q = g.createRadialGradient(0, 0, .72, 0, 0, 1), c0 = c.replace("rgb", "rgba").replace(")", ",0)"); q.addColorStop(0, c); q.addColorStop(1, c0); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore(); };
  const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 4;
  const eye = (i, st) => {
    const [ex, ey] = F.eye[i], x = X(ex), y = Y(ey), r = D(F.r), lx = st.look[0] * r * .3, ly = -st.look[1] * r * .24;
    if (F.led) patch(ex, ey, F.r * 1.42, F.r * 1.42, sm);
    g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip();
    if (F.wh) {
      const q = g.createRadialGradient(x, y, r * .3, x, y, r); q.addColorStop(0, "#fffdfa"); q.addColorStop(.85, "#f6efe8"); q.addColorStop(1, "#cbbfb4"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r);
      const cx = x + lx + (i ? -1 : 1) * r * .14; g.fillStyle = "#120a06"; g.beginPath(); g.arc(cx, y + ly + r * .04, r * .7, 0, 7); g.fill(); g.fillStyle = "#4a3020"; g.beginPath(); g.arc(cx, y + ly + r * .3, r * .3, 0, 7); g.fill(); g.fillStyle = "#120a06"; g.beginPath(); g.arc(cx, y + ly + r * .06, r * .44, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(cx + r * .24, y + ly - r * .26, r * .15, 0, 7); g.fill();
    } else if (F.led) { // экран: жёлтое светящееся кольцо
      const q = g.createRadialGradient(x, y + r * .3, r * .2, x, y, r); q.addColorStop(0, F.vz ? "#ffae00" : "#ffd21f"); q.addColorStop(1, F.vz ? "#ffcf1c" : "#ffe94a"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r);
      g.fillStyle = "#1a0b02"; g.beginPath(); g.arc(x + lx, y + ly, r * .62, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(x + lx - r * .2, y + ly - r * .24, r * .15, 0, 7); g.fill();
    } else {
      const w = g.createRadialGradient(x, y + r * .2, r * .3, x, y, r); w.addColorStop(0, "#fffdf8"); w.addColorStop(.82, "#f5ece0"); w.addColorStop(1, "#b79a80"); g.fillStyle = w; g.fillRect(x - r, y - r, 2 * r, 2 * r);
      const R = D(F.iris), cx = x + lx + (i ? -1 : 1) * r * .16, cy = y + ly, q = g.createLinearGradient(0, cy - R, 0, cy + R); q.addColorStop(0, "#b4520c"); q.addColorStop(.55, "#e0780f"); q.addColorStop(1, "#ffc22a"); g.fillStyle = q; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.lineWidth = R * .1; g.strokeStyle = "#8a3c0acc"; g.stroke();
      g.fillStyle = "#2c0f06"; g.beginPath(); g.arc(cx, cy, R * .58, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(cx - R * .34, cy - R * .4, R * .2, 0, 7); g.fill(); g.fillStyle = "#ffffff99"; g.beginPath(); g.arc(cx + R * .3, cy + R * .36, R * .09, 0, 7); g.fill();
    }
    // веки: верхнее опускается, нижнее чуть поднимается от улыбки
    const up = mix(y - r * 1.04, y + r * .5, st.lid), lo = mix(y + r * 1.08, y + r * .5, Math.max(st.lid, st.smile * .3)); g.fillStyle = se;
    g.beginPath(); g.moveTo(x - r * 1.1, y - r * 1.2); g.lineTo(x + r * 1.1, y - r * 1.2); g.lineTo(x + r * 1.1, up - r * .1); g.quadraticCurveTo(x, up + r * .22 * (1 - st.lid) + r * .2 * st.lid, x - r * 1.1, up - r * .1); g.fill();
    g.beginPath(); g.moveTo(x - r * 1.1, y + r * 1.2); g.lineTo(x + r * 1.1, y + r * 1.2); g.lineTo(x + r * 1.1, lo + r * .1); g.quadraticCurveTo(x, lo - r * .16, x - r * 1.1, lo + r * .1); g.fill();
    if (st.lid > .06) { g.lineWidth = r * .07; g.strokeStyle = F.led ? "#ffe04acc" : "#6b3a20"; g.beginPath(); g.moveTo(x - r, up - r * .06); g.quadraticCurveTo(x, up + r * .22, x + r, up - r * .06); g.stroke(); }
    g.restore();
    if (F.led && !F.wh) { g.save(); g.globalCompositeOperation = "lighter"; const q = g.createRadialGradient(x, y, r * .8, x, y, r * 1.4); q.addColorStop(0, `rgba(255,150,20,${.28 * (1 - st.lid)})`); q.addColorStop(1, "rgba(255,120,0,0)"); g.fillStyle = q; g.beginPath(); g.arc(x, y, r * 1.4, 0, 7); g.arc(x, y, r, 0, 7, true); g.fill(); g.restore(); }
  };
  const brow = (i, st) => { const [bx, by, a] = F.brow[i], w = D(F.bw); patch(bx, by, F.bw * 1.45, F.bw * .78, sb); g.save(); g.translate(X(bx), Y(by) - st.brow * D(.011)); g.rotate(-a * (i ? 1 : 1) + (i ? 1 : -1) * st.frown * .22); g.lineCap = "round"; g.lineWidth = w * .3; g.strokeStyle = F.led ? "#ff9a2e" : "#a5452a"; g.beginPath(); g.moveTo(-w * .85, w * .2); g.quadraticCurveTo(0, -w * .38, w * .85, w * .2); g.stroke(); g.restore(); };
  const mouth = (st) => {
    const [o, rd, st2] = st.m, sm1 = st.smile; patch(mx, my - .004, F.mw * 1.55, F.mw * (F.led ? .95 : 1.02), sm);
    g.save(); g.translate(X(mx), Y(my)); g.rotate(-(F.tilt || 0)); const w = D(F.mw) * (1 + .12 * st2 - .42 * rd) * mix(.96, .9, o), h = D(F.mw) * 1.05 * o, up = D(F.mw) * mix(.34, .1, Math.min(1, o * 1.6)) * sm1, tp = -h * .2;
    if (o < .05) { // губы сомкнуты: улыбка
      if (F.led) { g.fillStyle = "#fff0cf"; g.beginPath(); g.moveTo(-w, -up); g.quadraticCurveTo(0, up * .5, w, -up); g.quadraticCurveTo(0, up * 2.2 + D(.004), -w, -up); g.fill(); }
      else { g.lineCap = "round"; g.lineWidth = D(.0042); g.strokeStyle = "#47200f"; g.beginPath(); g.moveTo(-w, -up); g.quadraticCurveTo(0, up * 1.15, w, -up); g.stroke(); }
    } else {
      const p = new Path2D(), b = h * .95 + up * .5; p.moveTo(-w, -up); p.bezierCurveTo(-w * .55, tp - rd * h * .3, w * .55, tp - rd * h * .3, w, -up); p.bezierCurveTo(w * mix(.86, 1, rd), b * 1.05, -w * mix(.86, 1, rd), b * 1.05, -w, -up);
      g.fillStyle = F.led ? "#4a120a" : "#43120c"; g.fill(p); g.save(); g.clip(p);
      g.fillStyle = "#d8604f"; g.beginPath(); g.ellipse(0, b * .95, w * .6, h * .42, 0, 0, 7); g.fill();
      if (o > .2 && rd < .6) { g.fillStyle = "#fffaf0"; g.beginPath(); g.moveTo(-w, -up - 2); g.bezierCurveTo(-w * .5, tp - 2, w * .5, tp - 2, w, -up - 2); g.bezierCurveTo(w * .5, tp + h * .2, -w * .5, tp + h * .2, -w, -up - 2); g.fill(); }
      g.restore(); g.lineJoin = "round"; g.lineWidth = D(F.led ? .0062 : .004); g.strokeStyle = F.led ? "#fff0cf" : "#47200f"; g.stroke(p);
    }
    g.restore();
  };
  return { tx, F, draw(st) { g.clearRect(0, 0, N, N); eye(0, st); eye(1, st); if (F.brow) { brow(0, st); brow(1, st); } mouth(st); tx.needsUpdate = true; } };
}

function faceMat(m, f, F, hd) {
  m.onBeforeCompile = (s) => {
    s.uniforms.fT = { value: f.tx }; s.uniforms.fR = { value: new T.Vector4(F.x0, F.y0, F.s, F.zmin) }; s.uniforms.fH = { value: F.hair || 9 };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 bP;varying float bN;" + (hd ? "uniform vec3 hR;uniform vec2 hB;mat3 hM(){float a=hR.x,b=hR.y,c=hR.z;return mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*mat3(cos(c),sin(c),0.,-sin(c),cos(c),0.,0.,0.,1.);}float hW(vec3 p){return smoothstep(.055,.1,p.y)*(1.-step(.2,p.z)*step(p.x,-.33)*step(p.y,.47));}" : ""))
      .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>" + (hd ? "\nif(hW(position)>.5)objectNormal=hM()*objectNormal;" : ""))
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nbP=position;bN=normal.z;" + (hd ? "\n{float w=hW(position);vec3 c=vec3(0.,.07,-.05);transformed=mix(transformed,hM()*(transformed-c)+c,w);float b=smoothstep(-.62,-.2,position.y);transformed.y+=hB.x*.008*b;transformed.z+=hB.x*.006*b*(1.-w);}" : ""));
    if (hd) { s.uniforms.hR = hd.r; s.uniforms.hB = hd.b; }
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 bP;varying float bN;uniform sampler2D fT;uniform vec4 fR;uniform float fH;float fA=0.;vec3 fC=vec3(0.);")
      .replace("#include <map_fragment>", `#include <map_fragment>
 {vec2 q=(bP.xy-fR.xy)/fR.z;if(bP.z>fR.w&&bN>.15&&all(greaterThan(q,vec2(0.)))&&all(lessThan(q,vec2(1.)))){vec4 t=texture2D(fT,q);float hr=step(fH,bP.y)*step(.022,diffuseColor.r)*step(diffuseColor.r,.34)*step(diffuseColor.b*1.25,diffuseColor.r);fA=t.a*(1.-hr);fC=t.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,t.rgb,fA);}}`)
      .replace("#include <normal_fragment_maps>", "vec3 n0=normal;\n#include <normal_fragment_maps>\nnormal=normalize(mix(normal,n0,fA));")
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n${F.led ? "totalEmissiveRadiance+=fC*fA*.75;" : "totalEmissiveRadiance+=fC*fA*.05;"}`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.55,fA);");
  };
}

// гладкое стекло экрана перед лицом: ровный блеск, а старые нарисованные черты остаются под ним (Жора: «у Тембрика блестящее личико, а у Гарика нет»)
function vizor(me, bone, f, F) {
  const Z = F.vz, q = Z.q, z = (x, y) => q[0] + q[1] * x + q[2] * y + q[3] * x * x + q[4] * y * y + q[5] * x * y + q[6] * x ** 4 + q[7] * (y - Z.y4) ** 4 + Z.off, P = [], N = [], U = [], I = [], nr = 22, ns = 96, ct = Math.cos(Z.t), sn = Math.sin(Z.t);
  for (let i = 0; i <= nr; i++) for (let j = 0; j <= ns; j++) { const r = i / nr, a = j / ns * Math.PI * 2, cx = Math.cos(a), sy = Math.sin(a), e = 2 / Z.n, px = Math.sign(cx) * Math.abs(cx) ** e * Z.a[0] * r, py = Math.sign(sy) * Math.abs(sy) ** e * Z.a[1] * r, x = Z.c[0] + px * ct - py * sn, y = Z.c[1] + px * sn + py * ct, h = .001, n = V(-(z(x + h, y) - z(x - h, y)) / (2 * h), -(z(x, y + h) - z(x, y - h)) / (2 * h), 1).normalize(), k = Math.max(0, r - .9) / .1;
    P.push(x, y, z(x, y) - k * k * (Z.off + .004)); N.push(n.x, n.y, n.z); U.push((x - F.x0) / F.s, (y - F.y0) / F.s); if (i < nr && j < ns) { const b = i * (ns + 1) + j; I.push(b, b + ns + 1, b + 1, b + 1, b + ns + 1, b + ns + 2); } }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(U, 2)); g.setIndex(I);
  const bi = me.skeleton.bones.indexOf(bone); g.applyMatrix4(new T.Matrix4().multiplyMatrices(me.skeleton.boneInverses[bi], me.bindMatrix));
  const m = new T.MeshPhysicalMaterial({ color: 0x050506, roughness: .16, metalness: 0, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: .5, side: T.DoubleSide });
  m.onBeforeCompile = (s) => { s.uniforms.fT = { value: f.tx }; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 fU;").replace("#include <begin_vertex>", "#include <begin_vertex>\nfU=uv;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 fU;uniform sampler2D fT;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n{vec4 t=texture2D(fT,clamp(fU,.002,.998));float l=t.a*smoothstep(.012,.06,max(t.r,max(t.g,t.b)));totalEmissiveRadiance+=t.rgb*l*1.12;}"); };
  const o = new T.Mesh(g, m); o.frustumCulled = false; bone.add(o); return o;
}

// ведущий: одна цельная фигура, стоит в центре ринга с микрофоном
async function host3d(H) {
  const gl = await new GLTFLoader().loadAsync("/nbn-zerkalo/img/geroi3d/tembrik.glb"), o = gl.scene, F = FACE.gong; let me; o.traverse((n) => { if (n.isMesh) me = n; });
  me.frustumCulled = false; me.castShadow = me.receiveShadow = true; const m = me.material, f = facePaint("gong", m.map.image, me.geometry), hd = { r: { value: V(0, 0, 0) }, b: { value: new T.Vector2() } }; m.envMapIntensity = .5; m.map.anisotropy = 8; faceMat(m, f, F, hd);
  const root = new T.Group(); o.scale.multiplyScalar(H); root.add(o);
  const st = { m: [0, 0, 0], lid: 0, look: [0, 0], brow: 0, frown: 0, smile: 1 }, z = { bl: 2, lk: [0, 0], lt: 0, en: 0, yaw: 0 };
  return { root, st, H, f, act() {}, stop() {},
    tick(t, d, v, talk, face) {
      const k1 = 1 - Math.exp(-d * 26), k2 = 1 - Math.exp(-d * 14), k3 = 1 - Math.exp(-d * 5); for (let i = 0; i < 3; i++) st.m[i] += (v[i] - st.m[i]) * k1; z.en += ((talk ? v[0] : 0) - z.en) * k3;
      if (t > z.bl + .19) z.bl = t + 2 + Math.random() * 2.2; st.lid = t > z.bl ? Math.sin(Math.min(1, (t - z.bl) / .19) * Math.PI) : 0;
      if (t > z.lt) { z.lt = t + 1 + Math.random() * 2; z.lk = [(Math.random() - .5) * .5, (Math.random() - .5) * .3]; }
      st.look[0] += (cl(face[0] * .7 + z.lk[0], -1, 1) - st.look[0]) * k2; st.look[1] += (cl(face[1] + z.lk[1], -1, 1) - st.look[1]) * k2; z.yaw += (face[0] - z.yaw) * (1 - Math.exp(-d * 3));
      hd.r.value.set(.03 * Math.sin(t * 2.9) * (talk ? .5 + z.en : .15) + .045 * z.en, z.yaw * .38 + .02 * Math.sin(t * .6), .02 * Math.sin(t * .8) + (talk ? .035 * Math.sin(t * 1.6) : 0)); hd.b.value.set(Math.sin(t * 1.5), 0);
      root.rotation.z = .007 * Math.sin(t * .7); root.rotation.y = z.yaw * .12 + (talk ? .05 * Math.sin(t * .9) : 0); f.draw(st);
    } };
}

// у раскрашенной модели уже вылеплены брови: разглаживаем лоб под ними, иначе с рисованными их становится по две
function lob(geo, F) {
  if (F.led || !F.brow) return; const P = geo.attributes.position, N = geo.attributes.normal;
  F.brow.forEach(([bx, by]) => {
    const cy = by + F.bw * .2, rx = F.bw * 2.15, ry = F.bw * 1.55, A = Array.from({ length: 6 }, () => new Float64Array(7)), I = [];
    for (let i = 0; i < P.count; i++) { if (P.getZ(i) < F.zmin) continue; const x = (P.getX(i) - bx) / rx, y = (P.getY(i) - cy) / ry, r = Math.hypot(x, y); if (r > 1.75) continue; if (r < 1.12) I.push([i, x, y, r]); if (r > .95) { const q = [1, x, y, x * x, x * y, y * y]; for (let a = 0; a < 6; a++) { for (let b = 0; b < 6; b++) A[a][b] += q[a] * q[b]; A[a][6] += q[a] * P.getZ(i); } } }
    for (let c = 0; c < 6; c++) { let p = c; for (let r = c + 1; r < 6; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; if (Math.abs(A[c][c]) < 1e-9) return; for (let r = 0; r < 6; r++) if (r !== c) { const k = A[r][c] / A[c][c]; for (let j = c; j < 7; j++) A[r][j] -= k * A[c][j]; } }
    const q = A.map((r, i) => r[6] / r[i]), n = new T.Vector3();
    for (const [i, x, y, r] of I) { const w = 1 - T.MathUtils.smoothstep(r, .95, 1.12), z = q[0] + q[1] * x + q[2] * y + q[3] * x * x + q[4] * x * y + q[5] * y * y; P.setZ(i, P.getZ(i) * (1 - w) + z * w); n.set(-(q[1] + 2 * q[3] * x + q[4] * y) / rx, -(q[2] + q[4] * x + 2 * q[5] * y) / ry, 1).normalize(); N.setXYZ(i, N.getX(i) * (1 - w) + n.x * w, N.getY(i) * (1 - w) + n.y * w, N.getZ(i) * (1 - w) + n.z * w); }
  });
  P.needsUpdate = N.needsUpdate = true;
}

async function figure(k, H) {
  const gl = await new GLTFLoader().loadAsync(S3 + k + "-dvizheniya.glb"), o = gl.scene, F = FACE[k], B = {}; let me;
  o.traverse((n) => { if (n.isBone) B[n.name.replace(/^mixamorig:?/, "")] = n; if (n.isMesh) me = n; });
  me.frustumCulled = false; me.castShadow = true; me.receiveShadow = true;
  lob(me.geometry, F);
  const m = me.material, f = facePaint(k, m.map.image, me.geometry); m.envMapIntensity = .55; m.map.anisotropy = 8;
  if (!F.vz || !B.Head) faceMat(m, f, F);
  if (F.vz && B.Head) vizor(me, B.Head, f, F);
  const root = new T.Group(); o.scale.setScalar(H / .98); root.add(o);
  const mixr = new T.AnimationMixer(o), A = {}; for (const c of gl.animations) { c.tracks = c.tracks.filter((t) => !/Hips\.position|Toe_End|Head.*\.(position|scale)/.test(t.name)); A[c.name] = mixr.clipAction(c); }
  const Q = {}; for (const n of ["Hips", "Spine", "Spine1", "Spine2", "Neck", "Head", "LeftArm", "RightArm", "LeftForeArm", "RightForeArm"]) if (B[n]) Q[n] = B[n].quaternion.clone();
  const st = { m: [0, 0, 0], lid: 0, look: [0, 0], brow: 0, frown: 0, smile: 1 }, z = { bl: 1 + Math.random() * 3, act: null, en: 0, yaw: 0, nod: 0, ph: Math.random() * 6, lk: [0, 0], lt: 0 };
  const e = new T.Euler(), q = new T.Quaternion(), rot = (n, x, y, w) => { if (B[n]) B[n].quaternion.multiply(q.setFromEuler(e.set(x, y, w))); };
  return {
    root, st, A, H, B, f,
    act(n, w = 1) { const a = A[n]; if (!a) return; if (z.act && z.act !== a) z.act.fadeOut(.35); a.reset(); a.setLoop(T.LoopOnce, 1); a.clampWhenFinished = false; a.setEffectiveWeight(w); a.fadeIn(.35); a.play(); z.act = a; const d = a.getClip().duration; z.end = d - .45; z.off = false; },
    stop() { if (z.act) { z.act.fadeOut(.4); z.act = null; } },
    /** t — время, d — шаг, v — форма рта, talk — говорит ли, face — куда смотрит: [вбок, вверх] */
    tick(t, d, v, talk, face) {
      for (const n in Q) B[n].quaternion.copy(Q[n]);
      if (z.act && !z.off && z.act.time > z.end) { z.act.fadeOut(.45); z.off = true; }
      mixr.update(d);
      const k1 = 1 - Math.exp(-d * 26); for (let i = 0; i < 3; i++) st.m[i] += (v[i] - st.m[i]) * k1;
      z.en += ((talk ? v[0] : 0) - z.en) * (1 - Math.exp(-d * 5));
      if (t > z.bl + .19) z.bl = t + (Math.random() < .15 ? .12 : 2 + Math.random() * 2.2); st.lid = t > z.bl ? Math.sin(Math.min(1, (t - z.bl) / .19) * Math.PI) : 0;
      if (t > z.lt) { z.lt = t + .9 + Math.random() * 2.2; z.lk = [(Math.random() - .5) * .5, (Math.random() - .5) * .35]; }
      const k2 = 1 - Math.exp(-d * 14); st.look[0] += (cl(face[0] * .7 + z.lk[0], -1, 1) - st.look[0]) * k2; st.look[1] += (cl(face[1] + z.lk[1], -1, 1) - st.look[1]) * k2;
      const k3 = 1 - Math.exp(-d * 5); st.brow += ((talk ? .35 + z.en * 1.5 : .15 + .2 * Math.sin(t * .4 + z.ph)) - st.brow) * k3; st.smile += ((talk ? .75 : 1) - st.smile) * k3;
      z.yaw += (face[0] - z.yaw) * (1 - Math.exp(-d * 3.2));
      const br = Math.sin(t * 1.5 + z.ph), sw = Math.sin(t * .55 + z.ph * 2);
      rot("Spine", .012 * br, .03 * sw, .012 * sw); rot("Spine2", .014 * br, 0, 0);
      rot("LeftArm", 0, 0, .018 * br + .02 * sw); rot("RightArm", 0, 0, -.018 * br + .02 * sw);
      if (talk) { const g1 = Math.sin(t * 2.3 + z.ph) * .5 + .5; rot("RightForeArm", 0, 0, 0); rot("Spine1", .02 * Math.sin(t * 2.1), .035 * Math.sin(t * 1.3), 0); void g1; }
      rot("Head", -face[1] * .12 + .035 * Math.sin(t * 3.1 + z.ph) * (talk ? .5 + z.en : .12) + .05 * z.en, z.yaw * .32 + .02 * sw, .018 * Math.sin(t * .8 + z.ph) + (talk ? .03 * Math.sin(t * 1.7) : 0));
      f.draw(st);
    },
  };
}

// Бог крупно: небо и перья из живого ролика, лицо из чёткой картинки; губы, веки и дыхание в шейдере. Головой не вертит.
const GOD = {
  ptah: { k: 1.05, at: [-4.0, 1.45], md: [1267, 690], r: [880, 0, 1600, 1200], m: [1267, 461.5], mw: 19, cv: -1.5, jaw: 34, e: [[1238, 417.5, 17.5, 6.5], [1296, 417.5, 17.5, 6.5]], lid: [.62, .39, .13], hd: [1267, 430, 74, 100], body: [1267, 640, 190, 300], view: [1267, 520, 860], in: [.16, .05, .03] },
  kojot: { k: .84, at: [4.2, 2.1], md: [1287, 742], r: [820, 0, 1720, 1380], m: [1286, 537], mw: 36, cv: -17, jaw: 34, op: .27, uz: .66, e: [[1256, 480, 14.5, 5], [1310.5, 478.3, 14, 4.8]], lid: [-1, .15, .09], hd: [1287, 480, 110, 130], body: [1287, 700, 230, 300], view: [1287, 600, 940], in: [.2, .06, .045] },
};
const GFR = `varying vec2 vu;uniform float bill;uniform sampler2D vid,img;uniform vec4 rc,vw,hd,bd;uniform vec3 mo,mth,inn,lidc;uniform vec4 e1,e2;uniform vec2 jw;uniform float tm,lid,asp,has,vd,uz;
vec3 blurv(vec2 u){vec3 c=vec3(0.);c+=texture2D(vid,u).rgb*2.;vec2 d=vec2(.0011,.002);c+=texture2D(vid,u+d).rgb+texture2D(vid,u-d).rgb+texture2D(vid,u+d*vec2(1.,-1.)).rgb+texture2D(vid,u-d*vec2(1.,-1.)).rgb;return c/6.;}
vec4 im(vec2 p){vec2 u=clamp((p-rc.xy)/(rc.zw-rc.xy),.001,.999);return texture2D(img,vec2(u.x,1.-u.y));}
float eye(vec2 p,vec4 e){vec2 q=(p-e.xy)/e.zw;return length(q);}
void main(){
 vec2 p=bill>.5?rc.xy+vec2(vu.x,1.-vu.y)*(rc.zw-rc.xy):vec2(vw.x+(vu.x-.5)*vw.z*asp,vw.y+(.5-vu.y)*vw.z);               // точка в сетке 2560x1440
 vec3 bg=bill>.5?vec3(0.):blurv(vec2(p.x/2560.,1.-p.y/1440.));
 // дыхание: грудь чуть поднимается, голова едва следует за ней
 float br=sin(tm*1.35);vec2 q=p;q.y+=br*1.7*smoothstep(hd.y+hd.w*.6,hd.y+hd.w*2.1,p.y)*(1.-smoothstep(bd.y+60.,bd.y+bd.w,p.y))+br*.45;q.x-=(p.x-bd.x)*.004*br*smoothstep(hd.y+hd.w,bd.y,p.y);
 // губы
 float o=mo.x,rd=mo.y;float w=mth.z*(uz<.99?1.:1.-.3*rd);vec2 m=mth.xy;
 float ux=(q.x-m.x)/w;float ln=m.y+jw.x*min(ux*ux,1.4);
 float uo=ux/(uz<.99?uz*(1.-.38*rd):uz);float pr=uz<.99?pow(max(0.,1.-uo*uo),.8):sqrt(max(0.,1.-ux*ux));float gap=o*pr;                       // раскрытие в пикселях
 float dy=q.y-ln;float side=1.-smoothstep(.9,2.3,abs(q.x-m.x)/mth.z);
 vec2 s=q;s.x=m.x+(q.x-m.x)*mix(1.,1.+(uz<.99?0.:.36)*rd,side*(1.-smoothstep(jw.y*.4,jw.y*1.2,abs(dy))));
 float inm=0.;
 float upl=uz<.99?0.:gap*.18;
 if(dy>-upl){float jawk=1.-smoothstep(jw.y*.75,jw.y*2.1,dy);float od=o*mix(uz<.99?.2:.55,1.,pr)*side*jawk;
  if(abs(uo)<1.&&dy<gap*.98&&gap>.4){inm=smoothstep(0.,1.3,min(dy+upl,gap-dy))*smoothstep(1.,.93,abs(uo));}
  s.y=q.y-(dy>gap*.98?od:min(od,max(0.,dy)));
 }else{s.y=q.y+upl*side*(1.-smoothstep(0.,jw.y*.6,-dy));}
 vec4 c=im(s);
 float v=clamp((dy+upl)/max(1.,gap+upl),0.,1.);vec3 mi=mix(inn*.55,inn*1.7+vec3(.16,.04,.03)*smoothstep(.5,1.,v),v);mi*=.75+.5*(1.-ux*ux);c.rgb=mix(c.rgb,mi,inm);
 // веки: кожа с верхнего века опускается
 for(int i=0;i<2;i++){vec4 e=i==0?e1:e2;float r=eye(q,e);if(r<1.25&&lid>.01){float y0=e.y-e.w*1.25,yl=mix(y0,e.y+e.w*1.05,lidc.x<0.?lid*.78:lid);float in1=smoothstep(1.22,1.,r)*step(q.y,yl+1.);if(lidc.x<0.){float k=clamp((q.y-y0)/(e.w*2.3),0.,1.);vec3 up=im(vec2(q.x,y0-1.)).rgb,dn=im(vec2(q.x,e.y+e.w*1.3)).rgb;vec3 sk=mix(up,dn,.35+.65*k)*(.93+.1*sin(k*3.1));sk*=1.-.5*smoothstep(yl-1.6,yl+.6,q.y)*smoothstep(1.15,.8,abs(q.x-e.x)/e.z);c.rgb=mix(c.rgb,sk,smoothstep(1.24,.92,r)*step(q.y,yl+1.));}else{vec3 sk=im(vec2(q.x,y0-2.5-(q.y-y0)*.18)).rgb;sk=mix(sk,lidc,.25);sk*=1.-.35*smoothstep(yl-3.,yl+.5,q.y);c.rgb=mix(c.rgb,sk,in1);}}}
 // где картинка, а где ролик
 float a=c.a*step(rc.x,p.x)*step(p.x,rc.z)*step(rc.y,p.y)*step(p.y,rc.w);
 if(bill>.5){float low=1.-smoothstep(rc.w-260.,rc.w-60.,p.y);if(a<.01)discard;c.rgb=mix(c.rgb,vec3(.93,.80,.68),.05);gl_FragColor=vec4(c.rgb,a*low);return;}
 vec3 col=mix(bg,c.rgb,a);float vg=1.-.28*dot(vu-.5,vu-.5)*2.;gl_FragColor=vec4(col*vg,1.);}`;

export async function arena(host, opt = {}) {
  if (!window.WebGL2RenderingContext) throw new Error("нет WebGL2");
  const R = new T.WebGLRenderer({ antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: !!opt.shot });
  R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .98; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.autoClear = false;
  const cv = R.domElement; cv.style.cssText = "display:block;width:100%;height:100%"; host.append(cv);
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(36, 16 / 9, .1, 60);
  // небо для отражений в золоте
  { const c = document.createElement("canvas"); c.width = 256; c.height = 128; const g = c.getContext("2d"), q = g.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, "#7d93b5"); q.addColorStop(.42, "#ffd9a0"); q.addColorStop(.52, "#fff0d0"); q.addColorStop(.56, "#b58a68"); q.addColorStop(1, "#5b4638"); g.fillStyle = q; g.fillRect(0, 0, 256, 128); g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(190, 56, 9, 0, 7); g.fill(); const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.SRGBColorSpace; const pm = new T.PMREMGenerator(R); sc.environment = pm.fromEquirectangular(t).texture; sc.environmentIntensity = .75; pm.dispose(); }
  sc.add(new T.HemisphereLight(0xffeedd, 0xb89878, .95)); const key = new T.DirectionalLight(0xfff0dc, 2.1); key.position.set(-1.6, 3.6, 5); sc.add(key); const sun = new T.DirectionalLight(0xffb870, 2.6); sun.position.set(4.6, 4.2, -4.4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 5; sun.shadow.bias = -.0008; Object.assign(sun.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 16 }); sc.add(sun);
  const TL = new T.TextureLoader(), tex = (u) => TL.loadAsync(u).then((t) => { t.colorSpace = T.SRGBColorSpace; return t; });
  const vids = []; const vt = async (n) => { // ролик-петля, до его загрузки стоит кадр
    const st = await tex(IM + n + "-fon.webp?v=3"), u = { value: st }, vd = { value: 0 }, v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "auto"; v.crossOrigin = "anonymous"; v.src = MD + n + ".mp4?v=3"; vids.push(v);
    v.addEventListener("playing", () => { const t = new T.VideoTexture(v); t.colorSpace = T.SRGBColorSpace; u.value = t; vd.value = 1; }, { once: true }); if (n === "arena") v.play().catch(() => {}); return { u, v, vd }; };
  const bga = await vt("arena");
  // задний план: терраса Олимпа с богами; на крупных планах мягко размыт, облака дополнительно плывут
  const PW = 22, PH = PW * 704 / 1248, bgm = new T.ShaderMaterial({ depthWrite: false, toneMapped: false, uniforms: { t: bga.u, vd: bga.vd, bl: { value: 0 }, tm: { value: 0 } }, vertexShader: "varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 u;uniform sampler2D t;uniform float bl,tm,vd;vec2 mr(vec2 q){q.x=(q.x-.5)*1.8+.5;q.x=abs(q.x);q.x=1.-abs(1.-q.x);q.y=(q.y-.5)*1.+.5;return clamp(q,.002,.998);}void main(){vec3 c=vec3(0.);float w=0.;for(int i=0;i<13;i++){float a=float(i)*2.399,r=sqrt(float(i)/13.)*bl;vec2 d=vec2(cos(a)*.5625,sin(a))*r;c+=texture2D(t,mr(u+d)).rgb;w+=1.;}c/=w;c=mix(c,pow(c,vec3(2.2)),vd);c=pow(c,vec3(1.12))*1.02;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}` });
  const bg = new T.Mesh(new T.PlaneGeometry(PW * 1.8, PH), bgm); bg.position.set(0, 1.02, -8); bg.renderOrder = -5; sc.add(bg);
  // ринг
  const gold = new T.MeshStandardMaterial({ color: 0xf0b848, metalness: 1, roughness: .26 });
  { // помост по картинке Жоры (30.12.2026): светлый мрамор, золотые рамки, солнце, завитки по углам, по краю греческий узор
    const N = 2048, c = document.createElement("canvas"); c.width = c.height = N; const g = c.getContext("2d"), q0 = g.createLinearGradient(0, 0, 0, N); q0.addColorStop(0, "#f1dcc4"); q0.addColorStop(1, "#e6d3c0"); g.fillStyle = q0; g.fillRect(0, 0, N, N); let s = 7; const rn = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < 46; i++) { g.strokeStyle = `rgba(${160 + rn() * 50},${130 + rn() * 40},${110 + rn() * 40},${.03 + rn() * .07})`; g.lineWidth = 1 + rn() * 5; g.beginPath(); let x = rn() * N, y = rn() * N, a = rn() * 6; g.moveTo(x, y); for (let k = 0; k < 16; k++) { a += (rn() - .5) * .8; x += Math.cos(a) * 88; y += Math.sin(a) * 88; g.lineTo(x, y); } g.stroke(); }
    const au = "#c58f36"; g.strokeStyle = au; g.lineWidth = 26; g.strokeRect(210, 210, N - 420, N - 420); g.lineWidth = 7; g.strokeRect(262, 262, N - 524, N - 524);
    const spi = (x, y, r, a0, dir, w) => { g.lineWidth = w; g.beginPath(); for (let k = 0; k <= 60; k++) { const t = k / 60, a = a0 + dir * t * 8.2, R = r * (1 - t * .86); g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } g.stroke(); };
    g.lineCap = "round"; for (const sx of [1, -1]) for (const sy of [1, -1]) { g.save(); g.translate(N / 2, N / 2); g.scale(sx, sy); g.translate(-N / 2 + 296, -N / 2 + 296); for (const m of [0, 1]) { g.save(); if (m) g.transform(0, 1, 1, 0, 0, 0); spi(118, 66, 44, Math.PI, 1, 9); spi(226, 58, 30, Math.PI, -1, 7); g.lineWidth = 9; g.beginPath(); g.moveTo(30, 30); g.bezierCurveTo(70, 130, 180, 120, 200, 60); g.bezierCurveTo(230, 20, 300, 40, 390, 26); g.stroke(); g.fillStyle = au; for (const [x, y, a, l] of [[160, 118, .5, 34], [262, 88, -.35, 30], [330, 46, -.2, 34]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, l, 9, 0, 0, 7); g.fill(); g.restore(); } g.restore(); } g.restore(); }
    g.save(); g.translate(N / 2, N / 2); g.fillStyle = "#e9bd5c"; for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); g.beginPath(); g.moveTo(-26, -196); g.lineTo(0, i % 2 ? -330 : -268); g.lineTo(26, -196); g.fill(); } g.fillStyle = "#f3d68c"; g.beginPath(); g.arc(0, 0, 184, 0, 7); g.fill(); g.lineWidth = 10; g.strokeStyle = "#d9a746"; g.stroke(); g.restore();
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    const kc = document.createElement("canvas"); kc.width = 2048; kc.height = 128; const k = kc.getContext("2d"); k.fillStyle = "#d9c3ab"; k.fillRect(0, 0, 2048, 128); k.fillStyle = "#e6d2bc"; k.fillRect(0, 0, 2048, 30); k.fillStyle = "#a8742a"; k.fillRect(0, 44, 2048, 62); k.strokeStyle = "#f0c869"; k.lineWidth = 5; k.strokeRect(-9, 46, 2066, 58); for (let x = 0; x < 2048; x += 43) { k.beginPath(); k.moveTo(x, 96); k.lineTo(x, 55); k.lineTo(x + 32, 55); k.lineTo(x + 32, 85); k.lineTo(x + 14, 85); k.lineTo(x + 14, 71); k.lineTo(x + 22, 71); k.moveTo(x, 96); k.lineTo(x + 43, 96); k.stroke(); }
    const kt = new T.CanvasTexture(kc); kt.colorSpace = T.SRGBColorSpace; kt.anisotropy = 8; const side = new T.MeshStandardMaterial({ map: kt, roughness: .45 }), pl = new T.MeshStandardMaterial({ color: 0xe0ccb6, roughness: .5 });
    const mat = new T.Mesh(new T.BoxGeometry(5.3, .3, 4.9), [side, side, new T.MeshStandardMaterial({ map: t, roughness: .3, envMapIntensity: .8 }), pl, side, side]); mat.position.y = -.15; mat.receiveShadow = true; sc.add(mat); }
  { const fl = new T.Mesh(new T.CircleGeometry(9, 48), new T.ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: "varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 u;void main(){float r=length(u);vec3 c=mix(vec3(.80,.66,.55),vec3(.90,.78,.66),smoothstep(-1.,1.,u.y));gl_FragColor=vec4(c,(1.-smoothstep(.34,.72,r))*.96);\n#include <colorspace_fragment>\n}" })); fl.rotation.x = -Math.PI / 2; fl.position.y = -.31; fl.renderOrder = -3; sc.add(fl); }
  const PX = 2.18, PZ = 1.98, ph = 1.02, posts = [[-PX, -PZ], [PX, -PZ], [PX, PZ], [-PX, PZ]];
  // столбы: точёная золотая колонна с поясками, наверху солнце с тонкими лучами
  const lathe = (pts, n = 40) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), n);
  const leafG = (() => { const g = new T.SphereGeometry(1, 12, 10), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const y = q.getY(i), x = q.getX(i) * (1 - Math.pow(Math.abs(y), 2.2) * .4) * (y > 0 ? 1 - .2 * y : 1); q.setX(i, x); q.setZ(i, q.getZ(i) * .5 - Math.abs(x) * .55 + .5 * y * y); } g.computeVertexNormals(); return g; })();
  const colG = lathe([[0, 0], [.135, 0], [.14, .018], [.13, .05], [.1, .085], [.09, .105], [.074, .12], [.072, .3], [.072, .37], [.084, .385], [.084, .405], [.072, .42], [.071, .6], [.084, .615], [.084, .635], [.071, .65], [.07, .83], [.086, .85], [.088, .875], [.074, .895], [.074, .915], [.1, .945], [.104, .97], [.08, .995], [.045, 1.01], [.045, 1.03], [0, 1.03]], 48);
  const rayG = new T.ConeGeometry(.02, .17, 14), rayS = new T.ConeGeometry(.016, .105, 12), rayI = 16;
  for (const [x, z] of posts) { const g = new T.Group(); g.add(new T.Mesh(colG, gold)); const b = new T.Mesh(new T.SphereGeometry(.088, 36, 26), gold); b.position.y = 1.15; g.add(b); const h = new T.Mesh(new T.TorusGeometry(.104, .018, 14, 48), gold); h.position.y = 1.15; g.add(h);
    for (let i = 0; i < rayI; i++) { const big = i % 2 === 0, m = new T.Mesh(big ? rayG : rayS, gold), an = i * Math.PI * 2 / rayI + Math.PI / 2, r = big ? .2 : .168; m.position.set(Math.cos(an) * r, 1.15 + Math.sin(an) * r, 0); m.rotation.z = an - Math.PI / 2; g.add(m); }
    g.position.set(x, 0, z); g.rotation.y = Math.atan2(x, 9); g.traverse((o) => { o.castShadow = o.isMesh; }); sc.add(g); }
  // тросы по картинке Жоры (31.12.2026): золотой витой канат в три пряди, чуть провисает, на столбах золотые обоймы
  const front = new T.Group(), up = V(0, 1, 0), capG = lathe([[0, 0], [.034, 0], [.037, .008], [.034, .018], [.027, .022], [.027, .05], [.031, .056], [.031, .068], [.022, .076], [0, .076]], 20);
  const ropeM = new T.MeshStandardMaterial({ color: 0xf0b445, metalness: .92, roughness: .3, emissive: 0x5a3600, emissiveIntensity: .35 });
  const ropeG = (cv, len) => { const n = Math.round(len * 90), m = 12, g = new T.TubeGeometry(cv, n, 1, m), q = g.attributes.position, c = V(), P = V(); for (let i = 0; i <= n; i++) { cv.getPointAt(i / n, c); for (let j = 0; j <= m; j++) { const k = i * (m + 1) + j, an = j / m * Math.PI * 2, r = .0145 + .0085 * Math.abs(Math.cos(1.5 * (an - i / n * len * 26))); P.fromBufferAttribute(q, k).sub(c).multiplyScalar(r).add(c); q.setXYZ(k, P.x, P.y, P.z); } } g.computeVertexNormals(); return g; };
  for (const y of [.86, .6, .34]) for (let i = 0; i < 4; i++) { const [x0, z0] = posts[i], [x1, z1] = posts[(i + 1) % 4], A0 = V(x0, y, z0), B0 = V(x1, y, z1), d = B0.clone().sub(A0).normalize(), G = i === 2 ? front : sc, a = A0.clone().addScaledVector(d, .13), b = B0.clone().addScaledVector(d, -.13), len = a.distanceTo(b), md = a.clone().lerp(b, .5); md.y -= .17;
    const rp = new T.Mesh(ropeG(new T.QuadraticBezierCurve3(a, md, b), len), ropeM); rp.castShadow = true; G.add(rp);
    for (const [c, w] of [[A0, d], [B0, d.clone().negate()]]) { const h = new T.Mesh(capG, gold); h.position.copy(c).addScaledVector(w, .066); h.quaternion.setFromUnitVectors(up, w); h.castShadow = true; G.add(h); } }
  sc.add(front);
  // туман у подножия и редкие золотые искры
  const mist = []; { const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d"); for (let i = 0; i < 26; i++) { const x = 60 + Math.random() * 136, y = 100 + Math.random() * 56, r = 26 + Math.random() * 44, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, "rgba(255,240,226,.17)"); q.addColorStop(1, "rgba(255,240,226,0)"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; for (let i = 0; i < 12; i++) { const s = new T.Sprite(new T.SpriteMaterial({ map: t, transparent: true, depthWrite: false, opacity: .7, toneMapped: false })); s.scale.set(5 + Math.random() * 3, 1 + Math.random() * .5, 1); s.position.set((i / 12 - .5) * 16, -.75 + Math.random() * .25, -3.4 - Math.random() * 3.4); s.userData = { v: .1 + Math.random() * .12 }; s.renderOrder = -2; mist.push(s); sc.add(s); } }
  const SN = 60, sp = new T.BufferGeometry(), sa = new Float32Array(SN * 3), sv = []; for (let i = 0; i < SN; i++) { sa.set([(Math.random() - .5) * 7, Math.random() * 3, -Math.random() * 3.2 - .3], i * 3); sv.push(Math.random() * 6); } sp.setAttribute("position", new T.BufferAttribute(sa, 3)); const sparks = new T.Points(sp, new T.PointsMaterial({ map: (() => { const c = document.createElement("canvas"); c.width = c.height = 32; const g = c.getContext("2d"), q = g.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, "#fff"); q.addColorStop(1, "#fff0"); g.fillStyle = q; g.fillRect(0, 0, 32, 32); return new T.CanvasTexture(c); })(), color: 0xffd98a, size: .035, transparent: true, opacity: .75, depthWrite: false, blending: T.AdditiveBlending })); sc.add(sparks);

  const suf = opt.halat ? "-halat" : "", [sh, ga, ho] = await Promise.all([figure("shurik" + suf, 1.5), figure("garik" + suf, 1.56), host3d(1.56)]);
  sh.root.position.set(-.86, 0, .1); sh.root.rotation.y = .5; ga.root.position.set(.86, 0, .1); ga.root.rotation.y = -.5; ho.root.position.set(0, 0, -1.05); sc.add(sh.root, ga.root, ho.root);
  const fig = { shurik: sh, garik: ga, gong: ho }, BODY = (w) => w === "zritel" ? "gong" : w; // вопросы зрителей читает ведущий

  // боги крупно
  const gsc = new T.Scene(), gcam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), gods = {}; let god = null;
  const mkGod = async (k) => { if (gods[k]) return gods[k]; const G = GOD[k], [b, i] = await Promise.all([vt(k), tex(IM + k + ".webp?v=3")]); const u = { vid: b.u, vd: b.vd, img: { value: i }, rc: { value: new T.Vector4(...G.r) }, vw: { value: new T.Vector4(...G.view, 0) }, hd: { value: new T.Vector4(...G.hd) }, bd: { value: new T.Vector4(...G.body) }, mo: { value: V(0, 0, 0) }, mth: { value: V(...G.m, G.mw) }, inn: { value: V(...G.in) }, lidc: { value: V(...G.lid) }, e1: { value: new T.Vector4(...G.e[0]) }, e2: { value: new T.Vector4(...G.e[1]) }, jw: { value: new T.Vector2(G.cv, G.jaw) }, tm: { value: 0 }, lid: { value: 0 }, uz: { value: G.uz || 1 }, asp: { value: 16 / 9 }, has: { value: 1 }, bill: { value: 0 } };
    i.colorSpace = T.NoColorSpace; i.anisotropy = 8; i.needsUpdate = true; const fr = GFR.replace("vec3 col=mix(bg", "bg=mix(pow(bg,vec3(.4545)),bg,vd);vec3 col=mix(bg"); const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: u, depthTest: false, toneMapped: false, vertexShader: "varying vec2 vu;void main(){vu=uv;gl_Position=vec4(position.xy,0.,1.);}", fragmentShader: fr })); m.visible = false; m.frustumCulled = false; gsc.add(m); // тот же бог на троне в общей сцене: дышит, моргает и говорит теми же губами
    const un = .0062, bw = (G.r[2] - G.r[0]) * un, bh = (G.r[3] - G.r[1]) * un, bm = new T.Mesh(new T.PlaneGeometry(bw, bh), new T.ShaderMaterial({ uniforms: { ...u, bill: { value: 1 } }, transparent: true, depthWrite: false, toneMapped: false, vertexShader: "varying vec2 vu;void main(){vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: fr })); bm.scale.setScalar(G.k || 1); bm.position.set(G.at[0], G.at[1] - bh * (1 - (G.k || 1)) / 2, -7.6); bm.renderOrder = -4; sc.add(bm);
    return gods[k] = { m, u, bm, v: b.v, z: [0, 0, 0], bl: 2, G }; };
  const godP = Promise.all([mkGod("ptah"), mkGod("kojot")]).catch(() => {});

  // Награждение: из центра ринга поднимается кубок-лира, он один на двоих, а каждому бойцу вешают медаль PARTICEPS ARENAE («Участник Ринга»)
  const prize = new T.Group(), g2 = new T.MeshStandardMaterial({ color: 0xffc552, metalness: 1, roughness: .2, emissive: 0x6a3c00, emissiveIntensity: .35 }), mrb = new T.MeshStandardMaterial({ color: 0xf0e6da, roughness: .4 });
  { const add = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; prize.add(o); return o; };
    // подставка: мрамор, золотые пояски, табличка с девизом
    add(lathe([[0, 0], [.25, 0], [.25, .035], [.235, .045], [.215, .05], [.2, .115], [.205, .13], [0, .13]], 56), mrb); for (const [r, y, w] of [[.252, .018, .008], [.208, .13, .011]]) { const t = add(new T.TorusGeometry(r, w, 12, 64), g2, 0, y, 0); t.rotation.x = Math.PI / 2; }
    add(lathe([[0, .13], [.15, .13], [.15, .145], [.1, .16], [.055, .185], [.034, .22], [.034, .24], [.05, .252], [.05, .266], [.034, .278], [.045, .3], [0, .31]], 40), g2);
    // корпус: лакированная дека в золотой оправе
    const body = (k, d, bv) => { const w = new T.Shape(), X = (x) => x * k, Y = (y) => .42 + (y - .42) * k; w.moveTo(X(-.128), Y(.545)); w.bezierCurveTo(X(-.2), Y(.43), X(-.125), Y(.296), 0, Y(.292)); w.bezierCurveTo(X(.125), Y(.296), X(.2), Y(.43), X(.128), Y(.545)); w.quadraticCurveTo(X(.075), Y(.485), 0, Y(.485)); w.quadraticCurveTo(X(-.075), Y(.485), X(-.128), Y(.545)); return new T.ExtrudeGeometry(w, { depth: d, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 5, curveSegments: 32 }); };
    const lac = new T.MeshPhysicalMaterial({ color: 0x5c1210, roughness: .25, clearcoat: 1, clearcoatRoughness: .12, metalness: .1 }), silver = new T.MeshStandardMaterial({ color: 0xfff6e2, metalness: 1, roughness: .15, emissive: 0x7a6a48, emissiveIntensity: .5 });
    add(body(1, .05, .018), g2, 0, 0, -.025); add(body(.8, .084, .008), lac, 0, 0, -.042); for (const z of [.052, -.052]) { add(new T.TorusGeometry(.034, .0055, 10, 36), g2, 0, .41, z); add(new T.CircleGeometry(.032, 32), new T.MeshStandardMaterial({ color: 0x1a0705, roughness: .8, side: T.DoubleSide }), 0, .41, z * .99); }
    // рожки: сужаются кверху и закручиваются в завитки
    const taper = (c, n, r) => { const g = new T.TubeGeometry(c, n, 1, 14), q = g.attributes.position, P = V(); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, P); const k = r(i / n); for (let j = 0; j <= 14; j++) { const id = i * 15 + j; q.setXYZ(id, P.x + (q.getX(id) - P.x) * k, P.y + (q.getY(id) - P.y) * k, P.z + (q.getZ(id) - P.z) * k); } } return g; };
    for (const s of [-1, 1]) { const pt = [V(s * .105, .5, 0), V(s * .16, .555, 0), V(s * .19, .64, 0), V(s * .165, .74, 0), V(s * .128, .83, 0), V(s * .128, .92, 0)], cx = .19, cy = .945; for (let i = 0; i <= 22; i++) { const a = Math.PI - i * .42, r = .062 * (1 - i / 27); pt.push(V(s * (cx + Math.cos(a) * r), cy + Math.sin(a) * r, 0)); }
      const c = new T.CatmullRomCurve3(pt, false, "centripetal"); add(taper(c, 150, (t) => .026 * (1 - t) + .0095), g2); const e = pt[pt.length - 1]; add(new T.SphereGeometry(.017, 18, 14), g2, e.x, e.y, 0);
      // лавровая ветвь по внешней стороне
      for (let i = 0; i < 7; i++) for (const w of [-1, 1]) { const t = .06 + i * .058, P = c.getPointAt(t), D = c.getTangentAt(t), l = add(leafG, g2, P.x + s * .012, P.y, w * .02), k = 1 - i * .06; l.scale.set(.0225 * k, .04 * k, .022 * w); l.rotation.z = Math.atan2(D.y, D.x) - Math.PI / 2 - s * (.42 + .14 * w); l.position.x += Math.cos(l.rotation.z + Math.PI / 2) * .03; l.position.y += Math.sin(l.rotation.z + Math.PI / 2) * .03; } }
    // перекладина, семь колков и семь струн: до, ре, ми, фа, соль, ля, си
    const bar = add(lathe([[0, -.185], [.012, -.183], [.021, -.17], [.012, -.155], [.0135, -.1], [.016, 0], [.0135, .1], [.012, .155], [.021, .17], [.012, .183], [0, .185]], 24), g2, 0, .872, 0); bar.rotation.z = Math.PI / 2;
    const br = add(new T.BoxGeometry(.15, .014, .02), g2, 0, .352, .06); void br; for (let i = -3; i <= 3; i++) { const x0 = i * .0205, x1 = i * .0265, y0 = .352, y1 = .872, o = add(new T.CylinderGeometry(.0026, .0026, Math.hypot(x1 - x0, y1 - y0), 8), silver, (x0 + x1) / 2, (y0 + y1) / 2, .04); o.rotation.z = -Math.atan2(x1 - x0, y1 - y0); o.rotation.x = -.075; const k = add(lathe([[0, -.012], [.007, -.01], [.007, .012], [.004, .018], [.0095, .028], [.0095, .036], [0, .042]], 16), g2, x1, .884, 0); void k; }
    // солнце над перекладиной
    add(lathe([[.012, 0], [.007, .02], [.012, .034], [0, .04]], 16), g2, 0, .925, 0); const sy = 1.0; const dsk = add(new T.SphereGeometry(.031, 28, 20), g2, 0, sy, 0); dsk.scale.z = .6; add(new T.TorusGeometry(.038, .0045, 10, 40), g2, 0, sy, 0); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, big = i % 2 === 0, r = big ? .066 : .057, q = add(new T.ConeGeometry(big ? .0075 : .0055, big ? .052 : .032, 8), g2, Math.cos(a) * r, sy + Math.sin(a) * r, 0); q.rotation.z = a - Math.PI / 2; } }
  const glow = new T.PointLight(0xffc860, 0, 4); glow.position.set(0, .7, .5); prize.add(glow); prize.position.set(0, -1.4, .55); prize.visible = false; sc.add(prize);
  // лира дружбы из Tripo: две руки жмут друг друга над чашей; пока грузится, стоит прежний кубок
  lira("druzhby").then((o) => { for (const m of prize.children) if (m.isMesh) m.visible = false; o.scale.setScalar(1.08); prize.add(o); }).catch(() => {});
  // медаль участника Ринга PARTICEPS ARENAE (картинка Жоры, 31.12.2026), лента как канаты: красная, белая, синяя
  const mdT = new T.TextureLoader().load("/nbn-zerkalo/img/ring/medal-particeps.webp"); mdT.colorSpace = T.SRGBColorSpace; mdT.anisotropy = 8;
  const rbT = (() => { const c = document.createElement("canvas"); c.width = 96; c.height = 8; const g = c.getContext("2d"); ["#c8202a", "#f6f4f0", "#1746a8"].forEach((q, i) => { g.fillStyle = q; g.fillRect(i * 32, 0, 32, 8); }); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; return x; })(), bz = new T.MeshStandardMaterial({ color: 0xa87a3c, metalness: .9, roughness: .35, emissive: 0x3a2206, emissiveIntensity: .3 });
  // медаль только участникам боя, Шурику и Гарику: богам и ведущему не нужна (Жора, 31.12.2026). Лента надета на шею и лежит на груди по форме тела, медаль висит на кости груди и движется вместе с ней.
  const meds = []; const hang = (f, R0) => {
    const { root, B } = f; root.updateMatrixWorld(true); const iv = root.matrixWorld.clone().invert(), Mv = new T.Matrix4(), P = []; let me; root.traverse((n) => { if (n.isSkinnedMesh) me = n; }); if (!me || !B.Neck || !B.Spine2) return; me.skeleton.update(); Mv.multiplyMatrices(iv, me.matrixWorld);
    const nk = V().setFromMatrixPosition(B.Neck.matrixWorld).applyMatrix4(iv), yN = nk.y, x0 = nk.x, yM = yN - .15 - R0 * .1, q = V();
    for (let i = 0; i < me.geometry.attributes.position.count; i++) { me.getVertexPosition(i, q); q.applyMatrix4(Mv); if (q.y < yN + .03 && q.y > yM - .1 && Math.abs(q.x - x0) < .17) P.push(q.clone()); }
    const at = (x, y, k, r = .026) => { let z = -9; for (const v of P) if (Math.abs(v.x - x0 - x) < r && Math.abs(v.y - y) < r * .8 && v.z * k > z) z = v.z * k; return z < -8 ? .1 * k : z * k; };
    const zM = Math.max(at(0, yM, 1, R0 * .9), at(0, yM + R0 * .8, 1), at(0, yM - R0 * .8, 1)) + R0 * .13, C = V(x0, yM, zM), pt = (x, y, z) => V(x0 + x, y, z).sub(C);
    const side = (s) => [pt(s * R0 * .1, yM + R0 * 1.12, zM - .002), pt(s * .034, yM + R0 * 1.12 + (yN - yM - R0 * 1.12) * .45, at(s * .034, yM + R0 * 1.12 + (yN - yM - R0 * 1.12) * .45, 1) + .009), pt(s * .068, yN - .008, at(s * .068, yN - .012, 1) + .009), pt(s * .1, yN + .012, .035), pt(s * .085, yN + .02, -.05)];
    const L = side(-1), Rr = side(1).reverse(), cv = new T.CatmullRomCurve3([...L, pt(0, yN + .015, at(0, yN, -1) - .008), ...Rr], false, "centripetal"), n = 90, w = R0 * .3, ps = [], uv = [], ix = [], ax = V(x0, 0, 0).sub(C);
    for (let i = 0; i <= n; i++) { const c = cv.getPointAt(i / n), d = cv.getTangentAt(i / n), o = V(c.x - ax.x, 0, c.z - ax.z + .02).normalize(), u = V().crossVectors(d, o).normalize(); if (i > n / 2 && 0) u.negate(); for (const k of [-1, 1]) { ps.push(c.x + u.x * w * k, c.y + u.y * w * k, c.z + u.z * w * k); uv.push(k < 0 ? 0 : 1, i / n); } if (i < n) { const j = i * 2; ix.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); } }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(ps, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    const m = new T.Group(), rb = new T.Mesh(g, new T.MeshStandardMaterial({ map: rbT, roughness: .75, side: T.DoubleSide })), d = new T.Mesh(new T.CylinderGeometry(R0, R0, R0 * .14, 64), [bz, new T.MeshStandardMaterial({ map: mdT, metalness: .3, roughness: .42, emissive: 0xffffff, emissiveMap: mdT, emissiveIntensity: .22 }), bz]), rg = new T.Mesh(new T.TorusGeometry(R0 * .17, R0 * .035, 10, 28), bz);
    d.rotation.set(Math.PI / 2, Math.PI / 2, 0); rg.position.y = R0 * 1.1; for (const o of [d, rb]) o.castShadow = true; rb.receiveShadow = true; m.add(d, rb, rg); m.visible = false;
    const h = new T.Group(); h.position.copy(C); root.add(h); h.add(m); h.updateMatrixWorld(true); B.Spine2.attach(h); meds.push(m); };
  hang(sh, .066); hang(ga, .058);
  let award = 0; const AW = (t, d) => { prize.visible = award > 0; if (!award) { for (const m of meds) m.visible = false; prize.position.y = -1.4; glow.intensity = 0; return; } const a = t - award; prize.position.y = mix(-1.1, 0, ss(0, 2.6, a)); prize.rotation.y = .55 * Math.sin(a * .6); glow.intensity = 2.2 * ss(1, 3, a) * (1 + .15 * Math.sin(t * 5)); meds.forEach((m, i) => { const k = ss(2 + i * .5, 2.7 + i * .5, a); m.visible = k > 0; m.scale.setScalar(Math.max(.001, k * (1 + .35 * Math.sin(k * Math.PI)))); }); };

  // камеры: общий план, двое, крупные
  const SH = {
    wide: { p: V(0, 1.85, 6.35), l: V(0, .92, 0), f: 36, b: 0 }, wide2: { p: V(-1.9, 2.05, 6.2), l: V(.05, .9, 0), f: 36, b: 0 },
    two: { p: V(.1, 1.3, 3.75), l: V(0, 1.02, 0), f: 36, b: 0 }, shurik: { p: V(.12, 1.28, 2.0), l: V(-.8, 1.05, 0), f: 34, b: .0011 }, garik: { p: V(-.12, 1.32, 2.0), l: V(.8, 1.08, 0), f: 34, b: .0011 }, gong: { p: V(.12, 1.22, 1.75), l: V(0, .98, -1), f: 32, b: .0011 }, gong2: { p: V(0, 1.16, .62), l: V(0, 1.04, -1), f: 38, b: .0011 }, shurik2: { p: V(-.45, 1.15, 1.75), l: V(-.84, 1.1, .05), f: 32, b: .0011 }, garik2: { p: V(.45, 1.18, 1.75), l: V(.84, 1.14, .05), f: 32, b: .0011 },
  };
  let shot = "wide", shT = 0, cur = null, W = 0, Hh = 0, dead = false, T0 = performance.now(), last = 0;
  const size = () => { const r = host.getBoundingClientRect(), pr = opt.hd ? Math.max(1, Math.min(2.5, 1920 / (r.width || 1920))) : Math.min(devicePixelRatio || 1, opt.shot ? 1 : 1.75); if (!r.width || (r.width === W && r.height === Hh)) return; W = r.width; Hh = r.height; R.setPixelRatio(pr); R.setSize(W, Hh, false); cam.aspect = W / Hh; };
  const cut = (n, t) => { shot = n; shT = t; const g = GOD[n]; if (god && god !== gods[n]) { god.m.visible = false; god.v.pause(); } god = g ? gods[n] || null : null; if (god) { god.m.visible = true; god.v.play().catch(() => {}); } };
  const GEST = { shurik: ["agree"], garik: ["agree"] }; // greet_01 и greet_04 (рука вверх) убраны 30.12.2026: издали похоже на нацистское приветствие
  // Разминка перед боем: стойка и удары по очереди, и разворот с поднятой ногой. Строго поочерёдно: сначала Шурик всё, потом Гарик, вместе не показывают (Жора, 30.12.2026)
  let demo = null; const DEM = [[0, "shurik", "shurik", "box_02"], [3, "two", "shurik", "front_kick_02", 1], [5.4, "garik", "garik", "box_02"], [8.4, "two", "garik", "front_kick_02", -1], [10.8, "two", "end"]], spin = { shurik: null, garik: null }, RY = { shurik: .5, garik: -.5 };
  const demTick = (t) => { const x = t - demo.t0; while (demo.i < DEM.length && x >= DEM[demo.i][0]) { const [, sh, w, a, s] = DEM[demo.i++]; cut(sh, t); if (w === "end") { const d = demo; demo = null; d.done(); return; } for (const k of w === "both" ? ["shurik", "garik"] : [w]) { fig[k].act(a, 1); if (s) spin[k] = [t + .1, s]; } if (demo.zv) demo.zv(s ? "noga" : "ruka"); } };
  const spinTick = (t) => { for (const k in spin) { const q = spin[k]; if (!q) continue; const x = (t - q[0]) / 1.15, r = fig[k].root; if (x >= 1) { r.rotation.y = RY[k]; r.position.y = 0; spin[k] = null; } else if (x > 0) { r.rotation.y = RY[k] + q[1] * Math.PI * 2 * (x * x * (3 - 2 * x)); r.position.y = .1 * Math.sin(x * Math.PI); } } };
  const p0 = V(), l0 = V(), api = {}; let snim = 0;
  function frame(t, d) {
    size(); const now = t; let v = REST, who = null, lt = 0;
    if (cur) { lt = cur.time(); if (lt > cur.dur + .35) { const c = cur; cur = null; if (fig[BODY(c.who)]) fig[BODY(c.who)].stop(); c.done && c.done(); } else { who = BODY(cur.who); v = cur.sh(lt + .045); } }
    // режиссёр
    spinTick(now); if (demo) demTick(now); const st = now - shT; if (demo) { /* камеру ведёт разминка */ } else if (who && fig[who]) { const seq = who === "gong" ? ["gong", "wide", "gong2"] : [who, "two", who + "2"], need = Math.floor(lt / 7.5) % 3; if (shot !== seq[need]) cut(seq[need], now); if (now > (cur.g || 0)) { cur.g = now + 5.5 + Math.random() * 3; const a = GEST[who] || ["-"]; cur.gi = ((cur.gi ?? -1) + 1) % a.length; fig[who].act(a[cur.gi], .85); } }
    else if (who && GOD[who]) { if (shot !== who && gods[who]) cut(who, now); }
    else if (who) { if (!/^wide/.test(shot)) cut("wide", now); else if (st > 9) cut(shot === "wide" ? "wide2" : "wide", now); }
    else if (!opt.lock) { const L = ["wide", "ptah", "wide2", "kojot", "two"], i = L.indexOf(shot); if (i < 0 || st > (GOD[shot] ? 6 : 9)) { const n = L[(i + 1) % L.length]; if (!GOD[n] || gods[n]) cut(n, now); else shT = now; } }
    // лица: говорящий смотрит то на друга, то на зрителя; слушатель на говорящего
    for (const k of ["shurik", "garik"]) { const s = k === "shurik" ? 1 : -1, tk = who === k, bk = who === "gong" ? s * .3 : s * .75, toCam = tk ? Math.sin(now * .55 + (s > 0 ? 0 : 2)) > -.1 : !who, fc = toCam ? [-s * .55, .04] : [bk, .02]; fig[k].tick(now, d, tk ? v : REST, tk, fc); }
    for (const n in gods) { const g = gods[n], U = g.u, k1 = 1 - Math.exp(-d * 24), tg = who === n ? v : REST; g.z[0] += (tg[0] - g.z[0]) * k1; g.z[1] += (tg[1] - g.z[1]) * k1; U.mo.value.set(g.z[0] * g.G.mw * (g.G.op || .62), g.z[1], 0); U.tm.value = now + (n === "kojot" ? 1.7 : 0);
      if (now > g.bl + .2) g.bl = now + 2.2 + Math.random() * 2.4; U.lid.value = now > g.bl ? Math.sin(Math.min(1, (now - g.bl) / .2) * Math.PI) : 0; }
    fig.gong.tick(now, d, who === "gong" ? v : REST, who === "gong", who === "shurik" ? [-.8, 0] : who === "garik" ? [.8, 0] : who === "gong" ? [Math.sin(now * .5) * .35, .03] : [0, .02]);
    if (god) {
      const g = god, U = g.u;
      const a = W / Hh, zz = 1 - .1 * ss(0, 12, now - shT); U.asp.value = a; U.vw.value.z = g.G.view[2] * zz * (a < 1.2 ? .8 : .72); U.vw.value.y = g.G.view[1] - 40;
      R.clear(); R.render(gsc, gcam);
    } else {
      AW(now, d); const s = SH[shot] || SH.wide, por = cam.aspect < 1.25, k = now - shT; p0.copy(s.p); l0.copy(s.l); p0.x += Math.sin(now * .21) * .05 + (/^wide/.test(shot) ? k * .018 : 0); p0.y += Math.sin(now * .31) * .025; p0.z += /^wide/.test(shot) ? -k * .03 : -k * .012;
      if (por) p0.z += (/^wide/.test(shot) ? 1.2 : shot === "two" ? 1.15 : .32); cam.position.copy(p0); cam.lookAt(l0); cam.fov = s.f; cam.updateProjectionMatrix(); front.visible = /^wide/.test(shot); bgm.uniforms.bl.value = s.b; bgm.uniforms.tm.value = now; bg.position.x = -p0.x * .25; for (const n in gods) gods[n].bm.position.x = GOD[n].at[0] - p0.x * .2 + (n === "ptah" && /^shurik/.test(shot) ? (por ? 1.5 : 2.7) : n === "kojot" && /^garik/.test(shot) ? (por ? -1.5 : -2.7) : 0);
      for (const m of mist) { m.position.x += m.userData.v * d; if (m.position.x > 8.5) m.position.x = -8.5; m.material.opacity = .3 * (1 - Math.pow(Math.abs(m.position.x) / 8.5, 4)); }
      for (let i = 0; i < SN; i++) { sa[i * 3 + 1] += d * .07; sa[i * 3] += Math.sin(now * .6 + sv[i]) * d * .05; if (sa[i * 3 + 1] > 3) sa[i * 3 + 1] = 0; } sp.attributes.position.needsUpdate = true; sparks.material.opacity = .45 + .3 * Math.sin(now * 2.2);
      R.clear(); R.render(sc, cam);
    }
    if (api.after && !snim) api.after(cv);
  }
  const loop = () => { if (dead) return; requestAnimationFrame(loop); if (document.hidden || opt.manual) return; const t = (performance.now() - T0) / 1000, d = Math.min(.08, t - last); if (d < .012) return; last = t; frame(t, d); };
  size(); cut("wide", 0); frame(0, .016); loop();
  const vis = () => { if (!document.hidden) for (const v of vids) if (v === bga.v || (god && god.v === v)) v.play().catch(() => {}); }; document.addEventListener("visibilitychange", vis);
  Object.assign(api, {
    /** запись: чёткость 1920 и крючок после каждого кадра */
    hd(on) { opt.hd = on; W = 0; },
    ready: godP, vids, fig, cut, frame, canvas: cv, gods,
    /** line: {who, dur, sh, time()} */
    say(l) { return new Promise((r) => { cur = { ...l, done: r }; }); },
    /** живой кадр общего плана для тех, кто смотрит бой по ключу */
    snap() { const s0 = shot, t0 = shT, t = (performance.now() - T0) / 1000, sn = opt.lock, c0 = cur; snim = 1; try { opt.lock = 1; cur = null; cut("wide", t); frame(t, .001); const w = 960, h = Math.round(w * cv.height / cv.width), c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(cv, 0, 0, w, h); return c.toDataURL("image/jpeg", .85); } catch { return null; } finally { snim = 0; opt.lock = sn; cur = c0; cut(s0, t0); } },
    stop() { cur = null; },
    /** разминка: ~13 секунд, zv(вид) — звук удара */
    razminka(zv) { if (demo) return Promise.resolve(); return new Promise((r) => { demo = { t0: opt.manual ? last : (performance.now() - T0) / 1000, i: 0, done: r, zv }; }); }, award(on) { award = on === false ? 0 : award || (opt.manual ? 1 : (performance.now() - T0) / 1000 + .01); }, gesture(w, n) { fig[w] && fig[w].act(n); },
    destroy() { dead = true; document.removeEventListener("visibilitychange", vis); for (const v of vids) { v.pause(); v.src = ""; } R.dispose(); cv.remove(); },
  });
  Object.defineProperty(api, "shot", { get: () => shot });
  return api;
}
