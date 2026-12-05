// village-kit.js: optional scene helpers for village and landscape films in the Real 3D style (trees, a volcano with lava and smoke,
// houses and a church, a fountain, clouds, a daylight sky and sun). It is copied beside scene.js by `npx vfrey styles start real-3d`;
// the starter does not import it, so a space film pays nothing for it. Use it from your scene source:
//
//   import { createKit } from "./village-kit.js";
//   const kit = createKit({ scene, seed: 7 });                 // `draft` follows vfrey.draft: fewer trees, smaller shadow map, lower mesh detail
//   kit.sky(); const sun = kit.sun(); kit.clouds({ count: 18 });
//   const vol = kit.volcano({ cx: 0, cz: -780 });               // vol.height(x, z), vol.update(t)
//   kit.forest({ count: 9000, area: { x0: -900, x1: 900, z0: -1250, z1: 300 }, ground: (x, z) => Math.max(vol.height(x, z) - 3, 0), skip: (x, z) => Math.hypot(x, z) < 82 || vol.height(x, z) > 105 });
//   const fountain = kit.fountain({ x: 0, z: 0 });              // fountain.update(t)
//   kit.house({ x: 30, z: 0, w: 7, d: 8, h: 5, face: Math.PI }); kit.church({ x: -4, z: -44 });
//   // in render(t): vol.update(t); fountain.update(t);
//
// Everything is plain three.js meshes, instanced where there are many, with MeshStandardMaterial and one directional light for shadows.
// Look at ../reference.md before bending the colours: the kit is a starting point, not a finished picture.
import * as THREE from "three";

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function createKit({ scene, seed = 7, draft = typeof vfrey !== "undefined" && vfrey.draft === true } = {}) {
  const R = rng(seed), V3 = THREE.Vector3;
  const matCache = {};
  const mat = (hex, rough = 0.85, extra = {}) => { const k = hex + "|" + rough + JSON.stringify(extra); return matCache[k] || (matCache[k] = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: 0, ...extra })); };
  const boxG = new THREE.BoxGeometry(1, 1, 1), sphG = new THREE.SphereGeometry(1, draft ? 10 : 16, draft ? 8 : 12), cylG = new THREE.CylinderGeometry(1, 1, 1, draft ? 10 : 14), coneG = new THREE.ConeGeometry(1, 1, 10);
  function mesh(g, m, x, y, z, sx = 1, sy = 1, sz = 1, parent = scene, shadow = true) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o; }
  const box = (m, x, y, z, w, h, d, p, sh) => mesh(boxG, m, x, y, z, w, h, d, p, sh);
  const cyl = (m, x, y, z, r, h, p, sh) => mesh(cylG, m, x, y, z, r, h, r, p, sh);
  const sph = (m, x, y, z, r, p, sy = 1, sh = true) => mesh(sphG, m, x, y, z, r, r * sy, r, p, sh);
  const kit = { THREE, R, mat, mesh, box, cyl, sph, sm, clamp };

  // A daylight sky dome that follows the camera (set `sky.position` to the camera's each frame) and fog of the horizon colour.
  kit.sky = ({ horizon = 0xccaa85, zenith = 0x2e5cb8, sun = new V3(0.45, 0.4, 0.8), fog = 0.00065 } = {}) => {
    const H = new THREE.Color(horizon), Z = new THREE.Color(zenith);
    scene.fog = new THREE.FogExp2(H.clone(), fog);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(3500, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { uH: { value: H }, uZ: { value: Z }, uSun: { value: sun.clone().normalize() } },
      vertexShader: "varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "varying vec3 vD; uniform vec3 uH,uZ,uSun; void main(){ vec3 d=normalize(vD); float h=pow(clamp(d.y,0.,1.),0.45); vec3 c=mix(uH,uZ,h); c+=vec3(0.5,0.32,0.12)*pow(max(dot(d,uSun),0.),6.)*0.5; gl_FragColor=vec4(c,1.); }" }));
    dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome); return dome;
  };

  // The sun, with soft shadows over `reach` units around the origin. A draft uses a 1024 shadow map instead of 4096 (the biggest saving after bloom).
  kit.sun = ({ color = 0xffe0b0, intensity = 3.2, at = [40, 38, 55], reach = 62, fill = true } = {}) => {
    const sun = new THREE.DirectionalLight(color, intensity); sun.position.set(...at); sun.target.position.set(0, 0, 0);
    sun.castShadow = true; sun.shadow.mapSize.set(draft ? 1024 : 4096, draft ? 1024 : 4096);
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 220 }); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
    scene.add(sun, sun.target);
    if (fill) scene.add(new THREE.HemisphereLight(0xb9d4ff, 0x8a7550, 2.2));
    return sun;
  };
  // Needs `renderer.shadowMap.enabled = true` in your scene (the starter leaves it off).

  // Flat clouds: a few squashed spheres each.
  kit.clouds = ({ count = 18, x = 2200, z0 = -1600, z1 = 400, y0 = 520, y1 = 780, seed: s = 5 } = {}) => {
    const cr = rng(s), cm = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, emissive: 0x606068, transparent: true, opacity: 0.9 });
    for (let c = 0; c < count; c++) { const g = new THREE.Group();
      for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(sphG, cm); m.position.set((i - 2.5) * 38 + cr() * 20, cr() * 14, cr() * 30); m.scale.set(60 + cr() * 40, 22 + cr() * 14, 40); g.add(m); }
      g.position.set((cr() - 0.5) * x, y0 + cr() * (y1 - y0), z0 + cr() * (z1 - z0)); scene.add(g); }
  };

  // Pine forest in three instanced meshes. `ground(x, z)` gives the height to plant at; `skip(x, z)` rejects a spot (the village, the mountain).
  kit.forest = ({ count = 9000, area = { x0: -900, x1: 900, z0: -1250, z1: 300 }, ground = () => 0, skip = () => false, seed: s = 99 } = {}) => {
    const n = draft ? Math.round(count * 0.4) : count, tr = rng(s), items = [];
    const trunkG = new THREE.CylinderGeometry(0.28, 0.42, 3, 6), coneA = new THREE.ConeGeometry(2.6, 5.5, 8), coneB = new THREE.ConeGeometry(1.9, 4.5, 8);
    for (let guard = 0; items.length < n && guard < n * 40; guard++) {
      const x = area.x0 + tr() * (area.x1 - area.x0), z = area.z0 + tr() * (area.z1 - area.z0);
      if (skip(x, z)) continue;
      const dens = 0.55 + 0.45 * Math.sin(x * 0.02) * Math.sin(z * 0.017 + 1); if (tr() > dens + 0.15) continue;
      items.push({ x, y: ground(x, z), z, s: (0.8 + tr() * 1.1) * (draft ? 1.25 : 1), c: tr(), t: tr() });
    }
    const mk = (g, m) => { const im = new THREE.InstancedMesh(g, m, items.length); im.castShadow = false; im.receiveShadow = false; scene.add(im); return im; };
    const iT = mk(trunkG, new THREE.MeshStandardMaterial({ color: 0x4a3524, roughness: 1 })), iA = mk(coneA, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 })), iB = mk(coneB, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }));
    const d = new THREE.Object3D(), c = new THREE.Color(), g1 = new THREE.Color(0x2c5a2a), g2 = new THREE.Color(0x4d7a30), g3 = new THREE.Color(0x8a7a2c), g4 = new THREE.Color(0x9a4a22);
    items.forEach((t, i) => {
      d.rotation.set(0, t.t * 6, 0); d.scale.set(t.s, t.s, t.s);
      d.position.set(t.x, t.y + 1.5 * t.s, t.z); d.updateMatrix(); iT.setMatrixAt(i, d.matrix);
      d.position.set(t.x, t.y + 5.2 * t.s, t.z); d.updateMatrix(); iA.setMatrixAt(i, d.matrix);
      d.position.set(t.x, t.y + 8.2 * t.s, t.z); d.updateMatrix(); iB.setMatrixAt(i, d.matrix);
      c.copy(g1).lerp(g2, t.c); if (t.c > 0.9) c.lerp(g3, 0.7); else if (t.c < 0.04) c.lerp(g4, 0.8); iA.setColorAt(i, c); c.multiplyScalar(1.12); iB.setColorAt(i, c);
    });
    return { count: items.length };
  };

  // A volcano: a cone with a crater, a glowing lava lake and streams down the slope, and a rising smoke plume. Returns `height(x, z)`
  // (0 outside the foot, for planting trees) and `update(t)`, which moves the smoke and flickers the light: call it every frame.
  // The lava colours are above 1 (HDR) on MeshBasicMaterial: with bloom they glow, in a draft (no bloom) they are simply bright.
  kit.volcano = ({ cx = 0, cz = -780, foot = 420, crater = 30, peak = 310, streams = 7, puffs = 40 } = {}) => {
    const height = (x, z) => {
      const dx = x - cx, dz = z - cz, r = Math.hypot(dx, dz), ang = Math.atan2(dz, dx);
      if (r > foot) return 0;
      const ridge = 1 + 0.07 * Math.sin(ang * 7 + 1.0) + 0.04 * Math.sin(ang * 17 + 2.0) + 0.03 * Math.sin(ang * 31);
      if (r < crater) return peak - 38 + 38 * Math.pow(r / crater, 2);
      return peak * ridge * Math.pow(1 - (r - crater) / (foot - crater), 1.7);
    };
    const NR = draft ? 45 : 90, NA = draft ? 80 : 160, pos = [], col = [], idx = [], gcol = new THREE.Color();
    const cRock = new THREE.Color(0x3b322d), cGreen = new THREE.Color(0x3d5f2a), cAsh = new THREE.Color(0x6a5f58);
    for (let i = 0; i <= NR; i++) { const r = foot * Math.pow(i / NR, 1.25);
      for (let j = 0; j <= NA; j++) { const a = (j / NA) * Math.PI * 2, x = cx + r * Math.cos(a), z = cz + r * Math.sin(a), y = height(x, z) - 3;
        const nz = 0.5 + 0.5 * Math.sin(a * 23 + r * 0.05) * Math.sin(r * 0.11 + a * 5); pos.push(x, y, z);
        gcol.copy(cGreen).lerp(cRock, sm(40, 150, y)).lerp(cAsh, sm(170, 260, y) * 0.8 * nz + 0.1 * nz); if (y > 25) gcol.multiplyScalar(0.85 + 0.3 * nz); col.push(gcol.r, gcol.g, gcol.b); } }
    for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + NA + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide })));
    const lava = new THREE.MeshBasicMaterial({ fog: false }); lava.color.setRGB(3.2, 1.1, 0.18);
    const lava2 = new THREE.MeshBasicMaterial({ fog: false }); lava2.color.setRGB(2.2, 0.6, 0.1);
    const lake = new THREE.Mesh(new THREE.CircleGeometry(crater * 0.8, 40), lava); lake.rotation.x = -Math.PI / 2; lake.position.set(cx, height(cx, cz) + 1.5, cz); scene.add(lake);
    for (let s = 0; s < streams; s++) { let a = Math.PI / 2 + (s - (streams - 1) / 2) * 0.3 + (R() - 0.5) * 0.1;
      for (let k = 0; k < 46; k++) { const r = crater + 1 + k * 4.2; a += (R() - 0.5) * 0.035; const x = cx + r * Math.cos(a), z = cz + r * Math.sin(a), y = height(x, z);
        const m = new THREE.Mesh(sphG, k % 5 === 4 ? lava2 : lava); m.position.set(x, y - 1.2, z); const w = 5.0 - k * 0.06; m.scale.set(Math.max(w, 2.0), 1.4, 7); m.rotation.y = -a + Math.PI / 2; scene.add(m); } }
    const smokeG = new THREE.SphereGeometry(1, 12, 10), smoke = [], base = height(cx, cz) + 20;
    for (let i = 0; i < (draft ? Math.round(puffs * 0.6) : puffs); i++) { const m = new THREE.Mesh(smokeG, new THREE.MeshStandardMaterial({ color: i % 3 ? 0x6e6862 : 0x4a4541, roughness: 1, transparent: true, opacity: 0.5, depthWrite: false })); scene.add(m); smoke.push({ m, i, off: R() }); }
    const light = new THREE.PointLight(0xff6a1a, 4000, 500, 1.4); light.position.set(cx, base + 5, cz); scene.add(light);
    const update = (t) => {
      for (const s of smoke) { const tau = (t / 38 + s.i / smoke.length) % 1, h = tau * 230, r = 12 + tau * 52;
        s.m.position.set(cx + tau * tau * 150 + Math.sin(s.i * 3.1) * 10 * tau + Math.cos(s.i) * 6, base + h, cz + Math.sin(s.i * 1.7) * 8 * (0.3 + tau));
        s.m.scale.set(r, r * 0.8, r); s.m.material.opacity = 0.5 * (1 - sm(0.6, 1, tau)) * sm(0, 0.08, tau); }
      light.intensity = 4000 * (0.85 + 0.15 * Math.sin(t * 3));
    };
    return { height, update, base, light };
  };

  // A fountain: a stone basin, two bowls, a spout and ~160 water drops on instanced spheres. `update(t)` animates the drops.
  kit.fountain = ({ x = 0, z = 0, y = 0, drops = 160 } = {}) => {
    const grp = new THREE.Group(); grp.position.set(x, y, z); scene.add(grp);
    const stone = mat(0xb9ab98, 0.8), stoneD = mat(0x8f8274, 0.9);
    const water = new THREE.MeshStandardMaterial({ color: 0x3f8fb8, roughness: 0.08, metalness: 0.2, emissive: 0x0a2a3a, transparent: true, opacity: 0.92 });
    cyl(stone, 0, 0.35, 0, 3.4, 0.7, grp); cyl(stoneD, 0, 0.7, 0, 3.55, 0.12, grp); cyl(water, 0, 0.62, 0, 3.12, 0.1, grp, false);
    cyl(stone, 0, 1.4, 0, 0.42, 1.6, grp); cyl(stone, 0, 1.15, 0, 1.25, 0.12, grp); mesh(new THREE.CylinderGeometry(1.5, 0.7, 1, 18), stone, 0, 1.78, 0, 1, 0.34, 1, grp);
    cyl(stone, 0, 2.15, 0, 0.3, 1.0, grp); mesh(new THREE.CylinderGeometry(0.95, 0.4, 1, 18), stone, 0, 2.66, 0, 1, 0.3, 1, grp); sph(stone, 0, 3.05, 0, 0.3, grp);
    cyl(water, 0, 1.96, 0, 1.35, 0.05, grp, false); cyl(water, 0, 2.8, 0, 0.88, 0.05, grp, false);
    const dropIM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 6, 5), new THREE.MeshStandardMaterial({ color: 0xb8e0f5, roughness: 0.1, emissive: 0x335566, transparent: true, opacity: 0.85 }), drops); grp.add(dropIM);
    const data = Array.from({ length: drops }, (_, i) => ({ ph: R(), a: R() * 6.283, sp: 0.5 + R() * 1.3, tier: i % 3 })), dd = new THREE.Object3D();
    const update = (t) => {
      data.forEach((d, i) => { const per = d.tier === 0 ? 1.55 : d.tier === 1 ? 1.1 : 0.9, tau = ((t * 0.7 + d.ph) % 1) * per, y0 = d.tier === 0 ? 3.3 : d.tier === 1 ? 2.8 : 1.96, vy = d.tier === 0 ? 5.2 : 3.2, vh = d.tier === 0 ? 0.35 : d.sp * (d.tier === 1 ? 0.9 : 1.3);
        const rad = vh * tau * (d.tier === 0 ? 1 : 1.6) + (d.tier === 1 ? 0.2 : d.tier === 2 ? 0.6 : 0), yy = y0 + vy * tau - 4.9 * tau * tau;
        dd.position.set(Math.cos(d.a) * rad, Math.max(yy, 0.7), Math.sin(d.a) * rad); dd.scale.setScalar(yy < 0.7 ? 0.01 : 1); dd.updateMatrix(); dropIM.setMatrixAt(i, dd.matrix); });
      dropIM.instanceMatrix.needsUpdate = true; water.emissiveIntensity = 1 + 0.2 * Math.sin(t * 2);
    };
    update(0); return { update, group: grp };
  };

  // A gabled roof as an extruded triangle, `w` wide, `h` high, `d` deep.
  const roofGeo = (w, h, d) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; };
  const wallCols = [0xe9dcc0, 0xd9b98a, 0xe2c2a8, 0xf0e8d8, 0xc9a77a, 0xd6c6a2], roofCols = [0xa8452a, 0x9a3a24, 0xb85a32, 0x8a3a2a];

  // A timber-framed house: walls, plinth, tiled roof, chimney, windows (some lit), a door. `face` turns the door side (radians about y).
  kit.house = ({ x = 0, y = 0, z = 0, w = 7, d = 8, h = 5, face = 0 } = {}) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = face; scene.add(g);
    const wc = wallCols[Math.floor(R() * wallCols.length)], tim = mat(0x4a3322, 0.9);
    box(mat(wc, 0.95), 0, h / 2, 0, w, h, d, g); box(mat(0x8a8070, 1), 0, 0.3, 0, w + 0.12, 0.6, d + 0.12, g);
    const rh = Math.max(w, d) * 0.42, rm = mat(roofCols[Math.floor(R() * 4)], 0.8);
    mesh(roofGeo(w + 1.0, rh, d + 1.0), rm, 0, h, 0, 1, 1, 1, g); box(mat(0x7a6a5a, 1), w * 0.3, h + rh * 0.7, -d * 0.2, 0.9, rh * 0.9, 0.9, g);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(tim, sx * (w / 2), h / 2, sz * (d / 2), 0.18, h, 0.18, g);
    box(tim, 0, h * 0.55, d / 2 + 0.01, w, 0.14, 0.1, g);
    const nWin = Math.max(2, Math.round(w / 2.6));
    for (let f = 0; f < 2; f++) for (let i = 0; i < nWin; i++) { const wx = (i - (nWin - 1) / 2) * (w / nWin), wy = f ? h * 0.78 : h * 0.32; if (!f && i === Math.floor(nWin / 2)) continue; const lit = R() < 0.35;
      box(mat(lit ? 0xffcf80 : 0x2a3a4a, 0.3, lit ? { emissive: 0xff9a30, emissiveIntensity: 0.9 } : {}), wx, wy, d / 2 + 0.02, 0.8, 0.95, 0.06, g, false);
      for (const sx of [-0.55, 0.55]) box(mat(0x2f5a4a, 0.9), wx + sx, wy, d / 2 + 0.06, 0.3, 0.95, 0.05, g, false); }
    box(mat(0x5a3a22, 0.8), 0, 1.0, d / 2 + 0.03, 1.1, 2.0, 0.08, g, false);
    return g;
  };

  // A stone church with a nave, a bell tower with a spire and a cross, and a dome at the back.
  kit.church = ({ x = 0, y = 0, z = 0, face = 0 } = {}) => {
    const ch = new THREE.Group(); ch.position.set(x, y, z); ch.rotation.y = face; scene.add(ch); const cm = mat(0xeee2c8, 0.9), cr = mat(0x8a4a30, 0.8);
    box(cm, 0, 5, 0, 12, 10, 24, ch); mesh(roofGeo(13.2, 5.4, 25), cr, 0, 10, 0, 1, 1, 1, ch); box(cm, 9, 14, 6, 6, 28, 6, ch); mesh(coneG, cr, 9, 31.5, 6, 4.9, 7, 4.9, ch);
    box(mat(0x2a3a4a), 9, 25, 9.02, 1.6, 3, 0.1, ch); sph(cm, 0, 11, -8, 5.5, ch, 1.0); sph(mat(0x6a8a7a, 0.6), 0, 15.8, -8, 2.5, ch, 1.0);
    cyl(mat(0xc8a030, 0.4), 9, 36, 6, 0.1, 2, ch); box(mat(0xc8a030, 0.4), 9, 36.4, 6, 0.9, 0.1, 0.1, ch);
    for (const dx of [-3, 3]) box(mat(0x2a3a4a), dx, 6, 12.02, 1.4, 3.5, 0.1, ch, false); box(mat(0x4a2e1c), 0, 2.3, 12.04, 2.6, 4.6, 0.1, ch, false);
    return ch;
  };

  // `rings` rings of houses around the origin, each ring `gap` further out; `skip(x, z)` keeps a spot clear (a church site, a lane).
  kit.village = ({ rings = 3, first = 29, gap = 16, base = 12, more = 6, ground = () => 0, skip = () => false, seed: s = 21 } = {}) => {
    const hr = rng(s); let placed = 0;
    for (let ring = 0; ring < rings; ring++) { const rad = first + ring * gap, n = base + ring * more;
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + ring * 0.23 + (hr() - 0.5) * 0.12, px = rad * Math.cos(a), pz = rad * Math.sin(a);
        if (skip(px, pz)) continue;
        const x = px + (hr() - 0.5) * 3, z = pz + (hr() - 0.5) * 3;
        kit.house({ x, y: ground(x, z), z, w: 6 + hr() * 4, d: 6 + hr() * 4, h: 4.5 + hr() * 3.5, face: Math.atan2(-px, -pz) + (hr() - 0.5) * 0.15 }); placed++; } }
    return { count: placed };
  };

  return kit;
}
