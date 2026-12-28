// 3D-доска Studio Factura (three.js r128): общий движок для «Двух королей» и главной.
window.B3 = (function () {
  var T = window.THREE;
  var scene, camera, renderer, controls, el, ray, onSquare;
  var squares = {}, pieces = {}, spectators = { w: [], b: [] }, markers = [], tweens = [];
  var faceTex = {}, figImg = {}, crowd = null, orient = 'w', ready = false, clock0 = performance.now();
  var M = {}, overlay = false, lastGame = null, MODELS = {};
  var MFILES = { kw: ['korol', 1.65], qw: ['queen', 1.58], bw: ['elephant', 1.4], nw: ['white-knight', 1.35], rw: ['rook-white', 1.3], pw: ['girl-light', 0.98],
    kb: ['evil-king', 1.65], qb: ['dark-queen', 1.58], bb: ['elephant-black', 1.4], nb: ['dark-knight', 1.35], rb: ['rook-black', 1.3], pb: ['pawn-girl-black', 0.98] };
  function loadModels() {
    if (!T.GLTFLoader) return; var left = Object.keys(MFILES).length, ld = new T.GLTFLoader();
    Object.keys(MFILES).forEach(function (k) {
      ld.load('/nbn-zerkalo/img/dva-korolya/p/' + MFILES[k][0] + '.glb', function (gl) {
        var m = gl.scene, b = new T.Box3().setFromObject(m), sz = b.getSize(new T.Vector3()), c = b.getCenter(new T.Vector3());
        var sc = MFILES[k][1] / sz.y; m.scale.setScalar(sc); m.position.set(-c.x * sc, -b.min.y * sc, -c.z * sc);
        m.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.raycast = function () {}; } });
        var w = new T.Group(); w.add(m); MODELS[k] = { g: w, h: MFILES[k][1] };
        if (--left === 0 && lastGame) rebuild(lastGame);
      }, undefined, function () { if (--left === 0 && lastGame) rebuild(lastGame); });
    });
  }
  function mAng(g, ang) { if (!g.userData.mdl) return ang; var w = g.userData.color === 'w'; return (ang === 0 || ang === Math.PI) ? (w ? Math.PI / 2 : -Math.PI / 2) : (w ? Math.PI : 0); }

  function sqPos(sq) { var f = sq.charCodeAt(0) - 97, r = +sq[1]; return new T.Vector3(f - 3.5, 0.12, 3.5 - (r - 1)); }
  function lathe(pts, mat) {
    var v = pts.map(function (p) { return new T.Vector2(p[0], p[1]); });
    var m = new T.Mesh(new T.LatheGeometry(v, 36), mat); m.castShadow = true; m.receiveShadow = true; return m;
  }
  function sphere(r, mat, y, sx, sy, sz) { var m = new T.Mesh(new T.SphereGeometry(r, 24, 16), mat); m.position.y = y; if (sx) m.scale.set(sx, sy, sz); m.castShadow = true; return m; }
  function box(w, h, d, mat) { var m = new T.Mesh(new T.BoxGeometry(w, h, d), mat); m.castShadow = true; m.receiveShadow = true; return m; }
  function cyl(rt, rb, h, mat, seg) { var m = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg || 16), mat); m.castShadow = true; return m; }

  function makeFace(src, color) {
    var c = document.createElement('canvas'); c.width = c.height = 256; var g = c.getContext('2d');
    var tex = new T.CanvasTexture(c); tex.encoding = T.sRGBEncoding;
    var img = new Image(); img.onload = function () {
      g.save(); g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.clip(); g.drawImage(img, 0, 0, 256, 256); g.restore();
      g.lineWidth = 12; g.strokeStyle = color; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.stroke(); tex.needsUpdate = true;
    }; img.src = src; return tex;
  }

  function build(type, color) {
    var g = new T.Group(), inner = new T.Group(); g.add(inner);
    var mat = color === 'w' ? M.white : M.black, trim = color === 'w' ? M.gold : M.silver;
    var band = new T.Mesh(new T.TorusGeometry(0.34, 0.025, 8, 36), trim); band.rotation.x = Math.PI / 2; band.position.y = 0.09; inner.add(band);
    if (type === 'p') {
      inner.add(lathe([[0, 0], [.36, 0], [.36, .08], [.3, .12], [.22, .16], [.15, .4], [.22, .44], [.22, .48], [.12, .52], [0, .52]], mat));
      inner.add(sphere(.16, mat, .64));
    } else if (type === 'r') {
      inner.add(lathe([[0, 0], [.38, 0], [.38, .08], [.32, .13], [.26, .18], [.22, .62], [.3, .68], [.3, .84], [0, .84]], mat));
      for (var i = 0; i < 6; i++) { var b = box(.11, .13, .11, mat); var a = i / 6 * Math.PI * 2; b.position.set(Math.cos(a) * .24, .9, Math.sin(a) * .24); b.rotation.y = -a; inner.add(b); }
    } else if (type === 'n') {
      inner.add(lathe([[0, 0], [.38, 0], [.38, .08], [.3, .14], [.27, .3], [0, .3]], mat));
      var s = new T.Shape();
      [[-.22, 0], [.2, 0], [.18, .25], [.1, .42], [.3, .5], [.36, .62], [.22, .78], [.04, .84], [-.06, .94], [-.1, .8], [-.2, .66], [-.24, .4]].forEach(function (p, k) { k ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]); });
      var head = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .24, bevelEnabled: true, bevelThickness: .04, bevelSize: .03, bevelSegments: 3 }), mat);
      head.position.set(0, .28, -.12); head.castShadow = true; inner.add(head);
      var eye = sphere(.035, trim, .95); eye.position.set(.12, .95, .13); inner.add(eye);
      var eye2 = eye.clone(); eye2.position.z = -.13; inner.add(eye2);
    } else if (type === 'b') {
      inner.add(lathe([[0, 0], [.37, 0], [.37, .08], [.3, .13], [.24, .18], [.15, .64], [.24, .68], [.24, .72], [.13, .76], [0, .76]], mat));
      inner.add(sphere(.17, mat, .95, 1, 1.45, 1));
      inner.add(sphere(.06, trim, 1.22));
      var slit = box(.04, .02, .3, trim); slit.position.set(.06, 1.02, 0); slit.rotation.z = .7; inner.add(slit);
    } else if (type === 'q') {
      inner.add(lathe([[0, 0], [.4, 0], [.4, .09], [.32, .15], [.25, .2], [.16, .8], [.26, .86], [.26, .9], [.16, .94], [.23, 1.1], [0, 1.1]], mat));
      for (var j = 0; j < 8; j++) { var a2 = j / 8 * Math.PI * 2; var sp = sphere(.05, trim, 1.13); sp.position.x = Math.cos(a2) * .2; sp.position.z = Math.sin(a2) * .2; inner.add(sp); }
      inner.add(sphere(.08, trim, 1.24));
      var qc = new T.Mesh(new T.CylinderGeometry(.18, .42, .8, 28, 1, true, Math.PI / 2, Math.PI), color === 'w' ? M.capeW : M.capeB);
      qc.position.y = .55; qc.castShadow = true; inner.add(qc);
    } else if (type === 'k') {
      inner.add(lathe([[0, 0], [.42, 0], [.42, .09], [.33, .15], [.26, .2], [.18, .82], [.28, .88], [.28, .92], [.2, .96], [0, .96]], mat));
    }
    var mdl = MODELS[type + color];
    if (mdl) {
      while (inner.children.length) inner.remove(inner.children[0]);
      inner.add(mdl.g.clone(true)); g.userData.mdl = true; g.userData.h = mdl.h;
      var sh0 = new T.Mesh(new T.CircleGeometry(.36, 32), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .22, depthWrite: false }));
      sh0.rotation.x = -Math.PI / 2; sh0.position.y = .005; g.add(sh0);
      var hit0 = new T.Mesh(new T.CylinderGeometry(.34, .4, mdl.h, 12), new T.MeshBasicMaterial({ visible: false })); hit0.position.y = mdl.h / 2; inner.add(hit0);
    } else {
    var im = figImg[type] && figImg[type][color];
    if (im) {
      // the character picture replaces the 3D model: upright, always turned to the camera
      while (inner.children.length) inner.remove(inner.children[0]);
      var h = im.h, w = h * im.aspect;
      var plane = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: im.tex, transparent: true, alphaTest: .35, side: T.DoubleSide }));
      plane.position.y = h / 2 - .02; plane.renderOrder = 2; plane.raycast = function () {}; g.add(plane); g.userData.billboard = plane;
      var sh = new T.Mesh(new T.CircleGeometry(.36, 32), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .22, depthWrite: false }));
      sh.rotation.x = -Math.PI / 2; sh.position.y = .005; g.add(sh);
      var hit = new T.Mesh(new T.CylinderGeometry(.34, .4, 1.1, 12), new T.MeshBasicMaterial({ visible: false })); hit.position.y = .55; inner.add(hit);
      g.userData.h = h;
    } else g.userData.h = type === 'k' ? 1.3 : 1.3;
    }
    g.userData.type = type; g.userData.color = color;
    addLabel3(g);
    return g;
  }
  function faceDir(g, ang) { g.children[0].rotation.y = mAng(g, ang); }
  function boardAngle(color, type) { var a = color === 'w' ? Math.PI / 2 : -Math.PI / 2; return type === 'n' ? a + (color === 'w' ? .75 : -.75) : a; }


  // name tags above kings and queens
  var names = null, showNames = false;
  function tagTexture(text, color) {
    var c = document.createElement('canvas'), g = c.getContext('2d'); g.font = '600 44px IBM Plex Sans, Arial, sans-serif';
    var w = Math.ceil(g.measureText(text).width) + 48; c.width = w; c.height = 72; g = c.getContext('2d');
    g.fillStyle = 'rgba(14,14,18,.82)'; var r = 30; g.beginPath(); g.moveTo(r, 4); g.arcTo(w - 4, 4, w - 4, 68, r); g.arcTo(w - 4, 68, 4, 68, r); g.arcTo(4, 68, 4, 4, r); g.arcTo(4, 4, w - 4, 4, r); g.fill();
    g.strokeStyle = color; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#f3eee4'; g.font = '600 44px IBM Plex Sans, Arial, sans-serif'; g.textBaseline = 'middle'; g.fillText(text, 24, 38);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; return { tex: t, aspect: w / 72 };
  }
  function addLabel3(g) {
    if (g.userData.label) { g.remove(g.userData.label); g.userData.label = null; }
    var tp = g.userData.type; if (!names || (tp !== 'k' && tp !== 'q')) return;
    var txt = names[g.userData.color] && names[g.userData.color][tp]; if (!txt) return;
    var tt = tagTexture(txt, g.userData.color === 'w' ? '#d9b25a' : '#9a8cf2');
    var sp = new T.Sprite(new T.SpriteMaterial({ map: tt.tex, transparent: true, depthWrite: false, toneMapped: false }));
    var hh = .4; sp.scale.set(hh * tt.aspect, hh, 1); sp.position.y = (g.userData.h || 1.3) + .3; sp.renderOrder = 3;
    sp.visible = showNames && !g.userData.spect; sp.raycast = function () {}; g.add(sp); g.userData.label = sp;
  }
  function setNames(n) { names = n; Object.keys(pieces).forEach(function (k) { addLabel3(pieces[k]); }); }
  function setShowNames(on) { showNames = on; Object.keys(pieces).forEach(function (k) { var l = pieces[k].userData.label; if (l) l.visible = on; }); }
  function setImages(imgs) {
    ['k', 'q'].forEach(function (tp) { ['w', 'b'].forEach(function (c) {
      var o = imgs && imgs[tp] && imgs[tp][c]; if (!o) return;
      var t = new T.TextureLoader().load(o.src); t.encoding = T.sRGBEncoding; t.anisotropy = 4;
      figImg[tp] = figImg[tp] || {}; figImg[tp][c] = { tex: t, aspect: o.aspect, h: o.h || (tp === 'k' ? 2.35 : 2.0) };
    }); });
  }

  function init(container, opts) {
    try {
      if (!T) return false;
      el = container; onSquare = opts.onSquare;
      renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    } catch (e) { return false; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = T.sRGBEncoding; renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .92;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.setClearColor(0x121216, 1);
    el.appendChild(renderer.domElement);
    scene = new T.Scene(); scene.fog = new T.Fog(0x121216, 22, 46);
    camera = new T.PerspectiveCamera(38, 1, .1, 100);
    controls = new T.OrbitControls(camera, renderer.domElement);
    controls.enablePan = false; controls.enableDamping = true; controls.dampingFactor = .08;
    controls.enableZoom = !opts.noZoom; controls.minDistance = 6.5; controls.maxDistance = 22; controls.maxPolarAngle = 1.36;
    ray = new T.Raycaster();

    M.white = new T.MeshStandardMaterial({ color: 0xf1e2c4, roughness: .42, metalness: .04 });
    M.black = new T.MeshStandardMaterial({ color: 0x1f1b26, roughness: .28, metalness: .3 });
    M.gold = new T.MeshStandardMaterial({ color: 0xd9a93a, roughness: .28, metalness: .9 });
    M.silver = new T.MeshStandardMaterial({ color: 0xc9ccd8, roughness: .22, metalness: .9 });
    M.capeW = new T.MeshStandardMaterial({ color: 0xb3141f, roughness: .7, side: T.DoubleSide });
    M.capeB = new T.MeshStandardMaterial({ color: 0x15121c, roughness: .6, emissive: 0x2a1650, emissiveIntensity: .5, side: T.DoubleSide });
    faceTex.w = makeFace(opts.faces.w, '#d9b25a'); faceTex.b = makeFace(opts.faces.b, '#9a8cf2');
    setImages(opts.images);

    scene.add(new T.HemisphereLight(0xfff1dc, 0x1a1a2a, .42));
    var sun = new T.DirectionalLight(0xffffff, .95); sun.position.set(5, 13, 7); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); var sc = sun.shadow.camera; sc.left = sc.bottom = -9; sc.right = sc.top = 9; sc.near = 1; sc.far = 40; sun.shadow.bias = -.0008;
    scene.add(sun);
    var warm = new T.PointLight(0xffb45a, .55, 30); warm.position.set(0, 4, 10); scene.add(warm);
    var cold = new T.PointLight(0x8a6cff, .7, 30); cold.position.set(0, 4, -10); scene.add(cold);

    // hall: floor, tiered stands with a crowd on all four sides
    var floor = box(30, .3, 30, new T.MeshStandardMaterial({ color: 0x1a1612, roughness: .7 })); floor.position.y = -.65; scene.add(floor);
    var rug = box(11.6, .04, 11.6, new T.MeshStandardMaterial({ color: 0x22100f, roughness: .95 })); rug.position.y = -.48; rug.receiveShadow = true; scene.add(rug);
    var standMat = new T.MeshStandardMaterial({ color: 0x15121a, roughness: .9 });
    var seats = [];
    [0, 1, 2, 3].forEach(function (side) {
      for (var tier = 0; tier < 5; tier++) {
        var d = 8.4 + tier * 1.05, y = -.5 + tier * .55, len = 2 * d + 1;
        var st = box(len, .55, 1.05, standMat); st.position.y = y + .27;
        if (side === 0) st.position.z = d; else if (side === 1) st.position.z = -d; else { st.rotation.y = Math.PI / 2; st.position.x = side === 2 ? -d : d; }
        st.castShadow = false; scene.add(st);
        for (var k = -len / 2 + .5; k < len / 2 - .4; k += .62) {
          if (Math.random() < .12) continue;
          var p = side === 0 ? [k, d] : side === 1 ? [k, -d] : side === 2 ? [-d, k] : [d, k];
          seats.push({ x: p[0], z: p[1], y: y + .55, team: side === 0 ? 'w' : side === 1 ? 'b' : (k > 0 ? 'w' : 'b'), ph: Math.random() * 6.28 });
        }
      }
    });
    var bodyGeo = new T.CylinderGeometry(.16, .22, .55, 8); bodyGeo.translate(0, .28, 0);
    var headGeo = new T.SphereGeometry(.14, 10, 8); headGeo.translate(0, .7, 0);
    var bodies = new T.InstancedMesh(bodyGeo, new T.MeshStandardMaterial({ roughness: .8 }), seats.length);
    var heads = new T.InstancedMesh(headGeo, new T.MeshStandardMaterial({ color: 0xd9b08c, roughness: .7 }), seats.length);
    var palW = [0xb3141f, 0xd9b25a, 0xefe6d6, 0xc0392b], palB = [0x3b2f6b, 0x6b5bd6, 0x1f1b26, 0x4a3a8a], col = new T.Color();
    seats.forEach(function (s, i) { col.setHex((s.team === 'w' ? palW : palB)[i % 4]); bodies.setColorAt(i, col); });
    scene.add(bodies); scene.add(heads);
    crowd = { seats: seats, bodies: bodies, heads: heads, m: new T.Matrix4(), mood: { w: null, b: null } };
    // overhead lights over the board
    var spot = new T.SpotLight(0xfff0d8, .9, 40, .5, .6, 1); spot.position.set(0, 16, 0); spot.target.position.set(0, 0, 0); scene.add(spot); scene.add(spot.target);

    // board
    var frame = box(9.3, .5, 9.3, new T.MeshStandardMaterial({ color: 0x3a2618, roughness: .55 })); frame.position.y = -.25; scene.add(frame);
    var light = new T.Color(0xdcc69a), dark = new T.Color(0x7a4b2a);
    for (var f = 0; f < 8; f++) for (var r = 1; r <= 8; r++) {
      var sq = String.fromCharCode(97 + f) + r, isDark = (f + r) % 2 === 0;
      var m = box(1, .12, 1, new T.MeshStandardMaterial({ color: isDark ? dark : light, roughness: .5, emissive: 0x000000 }));
      m.castShadow = false; var p = sqPos(sq); m.position.set(p.x, .06, p.z); m.userData.sq = sq; scene.add(m); squares[sq] = m;
    }
    // file / rank labels on the frame
    for (var i = 0; i < 8; i++) {
      addLabel('abcdefgh'[i], i - 3.5, 4.38); addLabel(String(i + 1), -4.38, 3.5 - i);
    }

    loadModels();
    // our Tripo marble board replaces the procedural one (squares stay as invisible clickable / highlight overlays)
    // marble board: 8x8 texture (our Tripo marble), squares stay as invisible clickable / highlight overlays
    var btex = new T.TextureLoader().load('/nbn-zerkalo/img/chess/marble-board.webp'); btex.encoding = T.sRGBEncoding; btex.anisotropy = 8;
    var bpl = new T.Mesh(new T.PlaneGeometry(9.3, 9.3), new T.MeshStandardMaterial({ map: btex, roughness: .45, metalness: 0 }));
    bpl.rotation.x = -Math.PI / 2; bpl.position.y = .121; bpl.receiveShadow = true; bpl.raycast = function () {}; scene.add(bpl);
    frame.scale.set(9.6 / 9.3, 1, 9.6 / 9.3); overlay = true;
    Object.keys(squares).forEach(function (k) {
      var m = squares[k]; m.material = new T.MeshBasicMaterial({ color: 0xffc800, transparent: true, opacity: 0, depthWrite: false });
      m.scale.y = .1; m.position.y = .126; m.receiveShadow = false;
    });

    var down = null;
    renderer.domElement.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY }; });
    renderer.domElement.addEventListener('pointerup', function (e) {
      if (!down) return; var moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null; if (moved > 6) return;
      var rc = renderer.domElement.getBoundingClientRect();
      var v = new T.Vector2(((e.clientX - rc.left) / rc.width) * 2 - 1, -((e.clientY - rc.top) / rc.height) * 2 + 1);
      ray.setFromCamera(v, camera);
      var sqObjs = Object.keys(squares).map(function (k) { return squares[k]; }).concat(markers);
      var pcObjs = Object.keys(pieces).map(function (k) { return pieces[k]; });
      var up = function (o) { while (o && !o.userData.sq) o = o.parent; return o ? o.userData.sq : null; };
      var ph = ray.intersectObjects(sqObjs, true)[0], planeSq = ph ? up(ph.object) : null;
      var hits = ray.intersectObjects(pcObjs, true), pk = hits.filter(function (h) { return h.object.type !== 'Sprite'; })[0] || hits[0];
      var pieceSq = pk ? up(pk.object) : null;
      var targets = markers.map(function (m) { return m.userData.sq; });
      var pick = (planeSq && targets.indexOf(planeSq) >= 0) ? planeSq : (pieceSq || planeSq);
      if (pick) onSquare(pick);
    });
    new ResizeObserver(resize).observe(el); resize();
    setOrientation('w');
    ready = true; loop();
    return true;
  }
  function addLabel(txt, x, z) {
    var c = document.createElement('canvas'); c.width = c.height = 64; var g = c.getContext('2d');
    g.fillStyle = '#111'; g.font = '800 50px IBM Plex Mono, monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 32, 34);
    var t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding;
    var m = new T.Mesh(new T.PlaneGeometry(.4, .4), new T.MeshBasicMaterial({ map: t, transparent: true }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, .135, z); scene.add(m);
  }
  function resize() {
    var w = el.clientWidth, h = el.clientHeight || w * .85;
    renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
    var was = camera.aspect; camera.aspect = w / h; camera.updateProjectionMatrix(); if (ready && (was < .9) !== (camera.aspect < .9)) setOrientation(orient);
  }
  function setOrientation(color) {
    orient = color; var s = color === 'w' ? 1 : -1;
    var far = camera.aspect < .9 ? 1.3 : 1.06; camera.position.set(0, 9.6 * far, 10.4 * s * far); controls.target.set(0, 0, 0); controls.update();
  }

  // ---- pieces & spectators ----
  function clearAll() {
    stopCelebrate();
    Object.keys(pieces).forEach(function (k) { scene.remove(pieces[k]); }); pieces = {};
    ['w', 'b'].forEach(function (c) { spectators[c].forEach(function (g) { scene.remove(g); }); spectators[c] = []; });
    tweens = [];
  }
  function place(g, sq) { var p = sqPos(sq); g.position.copy(p); g.userData.sq = sq; pieces[sq] = g; }
  function slot(color, i) {
    var row = i < 8 ? 0 : 1, side = color === 'w' ? -1 : 1;
    return new T.Vector3(side * (5.25 + row * .8), -.5, -3.5 + (i % 8));
  }
  function addSpectator(g, color, animateFrom) {
    var i = spectators[color].length; spectators[color].push(g);
    delete g.userData.sq; g.userData.spect = true; if (g.userData.label) g.userData.label.visible = false; g.userData.phase = Math.random() * 6.28; g.userData.mood = null;
    var to = slot(color, i); var ang = color === 'w' ? 0 : Math.PI;
    if (animateFrom) { g.userData.flying = true; tween(g, to, 750, 1.8, function () { g.userData.flying = false; }); spin(g, ang); }
    else { g.position.copy(to); faceDir(g, ang); }
    g.userData.base = to.y;
  }
  function spin(g, ang) { ang = mAng(g, ang); var start = g.children[0].rotation.y, t0 = performance.now(); tweens.push({ fn: function (now) { var k = Math.min(1, (now - t0) / 700); g.children[0].rotation.y = start + (ang - start) * k; return k >= 1; } }); }
  function rebuild(game) {
    lastGame = game; clearAll();
    var bd = game.board(), count = { w: {}, b: {} };
    for (var r = 0; r < 8; r++) for (var f = 0; f < 8; f++) {
      var p = bd[r][f]; if (!p) continue; var sq = 'abcdefgh'[f] + (8 - r);
      var g = build(p.type, p.color); faceDir(g, boardAngle(p.color, p.type)); place(g, sq); scene.add(g);
      count[p.color][p.type] = (count[p.color][p.type] || 0) + 1;
    }
    var init = { q: 1, r: 2, b: 2, n: 2, p: 8 };
    ['w', 'b'].forEach(function (c) {
      var extra = 0; ['q', 'r', 'b', 'n'].forEach(function (t) { extra += Math.max(0, (count[c][t] || 0) - init[t]); });
      ['q', 'r', 'b', 'n', 'p'].forEach(function (t) {
        var miss = Math.max(0, init[t] - (count[c][t] || 0)); if (t === 'p') miss = Math.max(0, miss - extra);
        for (var i = 0; i < miss; i++) { var g = build(t, c); scene.add(g); addSpectator(g, c, false); }
      });
    });
  }
  function tween(g, to, dur, arc, done) {
    var from = g.position.clone(), t0 = performance.now();
    tweens.push({ fn: function (now) {
      var k = Math.min(1, (now - t0) / dur), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      g.position.lerpVectors(from, to, e); g.position.y += Math.sin(Math.PI * k) * arc;
      if (k >= 1) { done && done(); return true; } return false;
    } });
  }
  function applyMove(m) {
    if (!ready) return;
    var g = pieces[m.from]; if (!g) return;
    var victimSq = m.flags.indexOf('e') >= 0 ? m.to[0] + m.from[1] : (m.captured ? m.to : null);
    if (victimSq && pieces[victimSq]) { var v = pieces[victimSq]; delete pieces[victimSq]; addSpectator(v, v.userData.color, true); }
    delete pieces[m.from]; g.userData.sq = m.to; pieces[m.to] = g;
    tween(g, sqPos(m.to), 480, m.piece === 'n' ? .7 : .18, function () {
      if (m.promotion) { scene.remove(g); var q = build(m.promotion, m.color); faceDir(q, boardAngle(m.color, m.promotion)); place(q, m.to); scene.add(q); }
    });
    if (m.flags.indexOf('k') >= 0 || m.flags.indexOf('q') >= 0) {
      var rank = m.color === 'w' ? '1' : '8', rf = m.flags.indexOf('k') >= 0 ? 'h' : 'a', rt = m.flags.indexOf('k') >= 0 ? 'f' : 'd';
      var rk = pieces[rf + rank]; if (rk) { delete pieces[rf + rank]; rk.userData.sq = rt + rank; pieces[rt + rank] = rk; tween(rk, sqPos(rt + rank), 520, .5); }
    }
  }
  // spectators react: side 'w'|'b' cheers, the other side droops
  function react(side, ms) {
    var until = performance.now() + (ms || 1800);
    if (crowd) { crowd.mood[side] = { type: 'cheer', until: until }; crowd.mood[side === 'w' ? 'b' : 'w'] = null; }
    ['w', 'b'].forEach(function (c) { spectators[c].forEach(function (g) { g.userData.mood = { type: c === side ? 'cheer' : 'sad', until: until }; }); });
  }

  // ---- highlights ----
  var mDisc, mRing;
  function highlight(sel, targets, last, chk) {
    if (!ready) return;
    Object.keys(squares).forEach(function (k) {
      var e = 0x000000; if (last && (last.from === k || last.to === k)) e = 0x4a0a12; if (sel === k) e = 0x6b5200; if (chk === k) e = 0xa0101c;
      if (overlay) { var mt = squares[k].material; if (!e) mt.opacity = 0; else { mt.color.setHex(e === 0x6b5200 ? 0xffc800 : e === 0xa0101c ? 0xff1020 : 0xd0404f); mt.opacity = e === 0xa0101c ? .6 : e === 0x6b5200 ? .5 : .38; } }
      else squares[k].material.emissive.setHex(e);
    });
    markers.forEach(function (m) { scene.remove(m); }); markers = [];
    if (!mDisc) { mDisc = new T.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: .45 }); mRing = new T.MeshBasicMaterial({ color: 0x111111, transparent: true, opacity: .45 }); }
    (targets || []).forEach(function (t) {
      var p = sqPos(t.to), m;
      if (t.capture) { m = new T.Mesh(new T.TorusGeometry(.42, .045, 8, 32), mRing); m.rotation.x = Math.PI / 2; }
      else m = new T.Mesh(new T.CylinderGeometry(.14, .14, .02, 24), mDisc);
      m.position.set(p.x, .135, p.z); m.userData.sq = t.to; scene.add(m); markers.push(m);
    });
  }


  // victory: the king sings into the microphone, notes float up
  var notes = [], singing = null, noteTex = {};
  function noteTexture(color) {
    if (noteTex[color]) return noteTex[color];
    var c = document.createElement('canvas'); c.width = c.height = 128; var g = c.getContext('2d');
    var nc = color === 'b' ? '#b9a8ff' : '#ffd36a'; g.fillStyle = nc; g.strokeStyle = nc; g.shadowColor = color === 'b' ? '#7a5cff' : '#ffb020'; g.shadowBlur = 8;
    g.save(); g.translate(48, 92); g.rotate(-.35); g.beginPath(); g.ellipse(0, 0, 20, 14, 0, 0, Math.PI * 2); g.fill(); g.restore();
    g.lineWidth = 8; g.beginPath(); g.moveTo(66, 88); g.lineTo(66, 20); g.stroke();
    g.beginPath(); g.moveTo(66, 20); g.quadraticCurveTo(96, 34, 92, 62); g.quadraticCurveTo(88, 44, 66, 40); g.fill();
    var tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding; noteTex[color] = tx; return tx;
  }
  function celebrate(color) {
    var king = null; Object.keys(pieces).forEach(function (k) { var g = pieces[k]; if (g.userData.type === 'k' && g.userData.color === color) king = g; });
    if (!king) return; singing = { g: king, color: color, base: king.position.y, t0: performance.now(), last: 0 };
  }
  function stopCelebrate() { if (singing) singing.g.position.y = singing.base; singing = null; notes.forEach(function (n) { scene.remove(n.s); }); notes = []; }
  function tickSinging(now) {
    if (singing) {
      var g = singing.g, k = (now - singing.t0) / 1000, bb = g.userData.billboard;
      g.position.y = singing.base + Math.abs(Math.sin(k * 5)) * .12;
      if (bb) { bb.rotation.z = Math.sin(k * 2.5) * .06; var sc = 1 + Math.sin(k * 5) * .03; bb.scale.set(sc, sc, 1); }
      if (now - singing.last > 260) {
        singing.last = now;
        var sp = new T.Sprite(new T.SpriteMaterial({ map: noteTexture(singing.color), transparent: true, depthWrite: false, toneMapped: false }));
        var s0 = .45 + Math.random() * .3; sp.scale.set(s0, s0, s0);
        sp.position.set(g.position.x + .35 + (Math.random() - .5) * .5, g.position.y + (g.userData.h || 1.3) - .1, g.position.z + .2 + (Math.random() - .5) * .4);
        scene.add(sp); notes.push({ s: sp, t0: now, vx: (Math.random() - .5) * .6, vz: (Math.random() - .5) * .6 });
      }
    }
    notes = notes.filter(function (n) {
      var a = (now - n.t0) / 2600; if (a >= 1) { scene.remove(n.s); return false; }
      n.s.position.y += .016; n.s.position.x += n.vx * .006 + Math.sin((now - n.t0) / 300) * .004; n.s.position.z += n.vz * .006;
      n.s.material.opacity = 1 - a; return true;
    });
  }

  function loop() {
    requestAnimationFrame(loop);
    var now = performance.now(), t = (now - clock0) / 1000;
    tweens = tweens.filter(function (tw) { return !tw.fn(now); });
    ['w', 'b'].forEach(function (c) {
      spectators[c].forEach(function (g) {
        if (g.userData.base === undefined || isTweening(g)) return;
        var md = g.userData.mood, ph = g.userData.phase, inner = g.children[0];
        if (md && md.until < now && md.type !== 'win' && md.type !== 'lose') md = g.userData.mood = null;
        if (md && (md.type === 'cheer' || md.type === 'win')) { g.position.y = g.userData.base + Math.abs(Math.sin(t * 9 + ph)) * .45; inner.rotation.z = Math.sin(t * 12 + ph) * .12; inner.rotation.x = 0; }
        else if (md && (md.type === 'sad' || md.type === 'lose')) { g.position.y = g.userData.base; inner.rotation.z = .22 * (c === 'w' ? 1 : -1) + Math.sin(t * 1.5 + ph) * .04; inner.rotation.x = Math.sin(t * 1.2 + ph) * .05; }
        else { g.position.y = g.userData.base + Math.abs(Math.sin(t * 1.6 + ph)) * .05; inner.rotation.z = Math.sin(t * 1.1 + ph) * .05; inner.rotation.x = 0; }
      });
    });
    tickSinging(now);
    if (crowd) {
      var m = crowd.m;
      crowd.seats.forEach(function (st, i) {
        var md = crowd.mood[st.team], j = 0;
        if (md && (md.until > now || md.type === 'win')) j = (md.type === 'cheer' || md.type === 'win') ? Math.abs(Math.sin(t * 8 + st.ph)) * .35 : 0;
        else j = Math.abs(Math.sin(t * 1.3 + st.ph)) * .03;
        m.makeTranslation(st.x, st.y + j, st.z); crowd.bodies.setMatrixAt(i, m); crowd.heads.setMatrixAt(i, m);
      });
      crowd.bodies.instanceMatrix.needsUpdate = true; crowd.heads.instanceMatrix.needsUpdate = true;
    }
    Object.keys(pieces).forEach(function (k) { var g = pieces[k], bb = g.userData.billboard; if (bb) bb.rotation.y = Math.atan2(camera.position.x - g.position.x, camera.position.z - g.position.z); });
    controls.update(); renderer.render(scene, camera);
  }
  function isTweening(g) { return !!g.userData.flying; }
  function endGame(winner) { if (crowd) { crowd.mood.w = winner === 'w' ? { type: 'win', until: Infinity } : null; crowd.mood.b = winner === 'b' ? { type: 'win', until: Infinity } : null; } ['w', 'b'].forEach(function (c) { spectators[c].forEach(function (g) { g.userData.mood = { type: winner === null ? 'sad' : c === winner ? 'win' : 'lose', until: Infinity }; }); }); }

  return { setNames: setNames, setShowNames: setShowNames, setImages: setImages, celebrate: celebrate, stopCelebrate: stopCelebrate, init: init, rebuild: rebuild, applyMove: applyMove, highlight: highlight, react: react, endGame: endGame, setOrientation: setOrientation, resetView: function () { setOrientation(orient); }, isReady: function () { return ready; }, _cam: function (x, y, z) { camera.position.set(x, y, z); controls.update(); }, proj: function (sq, dy) { var p = sqPos(sq).add(new T.Vector3(0, dy || 0, 0)).project(camera), rc = renderer.domElement.getBoundingClientRect(); return { x: rc.left + (p.x + 1) / 2 * rc.width, y: rc.top + (1 - p.y) / 2 * rc.height }; } };
})();
