// Patchwork valley world: 36 named fields in six crop colours, the
// Vessa river, canal road, three windmills, a village, purple hills,
// seven towering rain cells with one already raining, and the yellow
// biplane Ines flies — spray boom, seed hopper, stitched wing and all.
import * as THREE from 'three';

let seed = 20261221;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const pick = (a) => a[Math.floor(rnd() * a.length)];

const M = (color, opts = {}) => new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.20, ...opts });
function box(w, h, d, color, x = 0, y = 0, z = 0, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(color));
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
  return m;
}
function cyl(rt, rb, h, color, x = 0, y = 0, z = 0, seg = 10) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), M(color));
  m.position.set(x, y, z); m.castShadow = true;
  return m;
}
function sph(r, color, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), M(color, { flatShading: true }));
  m.position.set(x, y, z); m.scale.set(sx, sy, sz);
  return m;
}

function cropTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 128; i += 8) {
    g.fillStyle = 'rgba(0,0,0,0.16)'; g.fillRect(i, 0, 3, 128);
    g.fillStyle = 'rgba(255,255,255,0.20)'; g.fillRect(i + 4, 0, 2, 128);
  }
  for (let i = 0; i < 500; i++) {
    g.fillStyle = `rgba(60,40,10,${0.05 + rnd() * 0.12})`;
    g.fillRect(rnd() * 128, rnd() * 128, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

const CROP_COLORS = {
  wheat: [0xe8b84b, 0xdcb13e, 0xf0c75e], corn: [0x5da244, 0x4c8f3a, 0x6db353],
  beans: [0x3f7d4e, 0x356b42, 0x4c8a58], sunflower: [0xd9a62e, 0xc99724, 0xe6b83a],
  orchard: [0x6a9a4a, 0x5c8a40, 0x77a854], barley: [0xd8c06a, 0xcbb45c, 0xe4cc7c],
  vines: [0x4a7a52, 0x3f6b48, 0x55855c], fallow: [0xb08a58, 0xa37e4e, 0xbd9664],
  dry: [0xc9a86a, 0xbb9a5c, 0xd4b478],
};

export function buildValley() {
  const world = new THREE.Group();
  const refs = { windmills: [], clouds: [], birds: [] };

  // Dawn sky dome: peach horizon to soft blue-violet zenith.
  const skyC = document.createElement('canvas'); skyC.width = 4; skyC.height = 256;
  const sg = skyC.getContext('2d');
  const grad = sg.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#7d94c8'); grad.addColorStop(0.42, '#c9a8c0');
  grad.addColorStop(0.68, '#f6b98a'); grad.addColorStop(0.85, '#ffd9a0');
  grad.addColorStop(1, '#ffe9bd');
  sg.fillStyle = grad; sg.fillRect(0, 0, 4, 256);
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(1400, 24, 14),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(skyC), side: THREE.BackSide, fog: false }));
  world.add(sky);

  // Sun low over the hills + glow sprite.
  const sun = new THREE.Mesh(new THREE.CircleGeometry(46, 32),
    new THREE.MeshBasicMaterial({ color: 0xfff3cf, fog: false }));
  sun.position.set(-330, 150, -980); world.add(sun);
  const glowC = document.createElement('canvas'); glowC.width = glowC.height = 128;
  const gg = glowC.getContext('2d');
  const rg = gg.createRadialGradient(64, 64, 4, 64, 64, 64);
  rg.addColorStop(0, 'rgba(255,230,170,0.85)'); rg.addColorStop(1, 'rgba(255,230,170,0)');
  gg.fillStyle = rg; gg.fillRect(0, 0, 128, 128);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(glowC), transparent: true, depthWrite: false, fog: false }));
  glow.scale.set(520, 520, 1); glow.position.copy(sun.position); world.add(glow);

  // Patchwork fields: a quilt of named acres, hedgerow-dark seams.
  const tex = cropTexture();
  const crops = Object.keys(CROP_COLORS);
  const base = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), M(0x8a9a52));
  base.rotation.x = -Math.PI / 2; base.position.y = -0.4; base.receiveShadow = true;
  world.add(base);
  const quilt = new THREE.Group(); quilt.rotation.y = 0.16; world.add(quilt);
  for (let gx = -7; gx < 7; gx++) for (let gz = -8; gz < 6; gz++) {
    const w = 92 + rnd() * 26, d = 78 + rnd() * 24;
    const crop = rnd() < 0.14 ? 'dry' : pick(crops);
    const mat = new THREE.MeshLambertMaterial({ color: pick(CROP_COLORS[crop]), map: tex.clone() });
    mat.map.repeat.set(w / 14, d / 14); mat.map.needsUpdate = true;
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w - 3, d - 3), mat);
    f.rotation.x = -Math.PI / 2;
    f.position.set(gx * 104 + (rnd() - 0.5) * 8, rnd() * 0.25, gz * 92 + (rnd() - 0.5) * 8);
    f.receiveShadow = true;
    quilt.add(f);
    if (crop === 'orchard') for (let i = 0; i < 14; i++) {
      const t = sph(3.2, pick([0x4c7a38, 0x5c8a42, 0x6a9a4a]),
        f.position.x + (rnd() - 0.5) * (w - 16), 3.4, f.position.z + (rnd() - 0.5) * (d - 16));
      t.castShadow = true; quilt.add(t);
    }
    if (crop === 'sunflower') for (let i = 0; i < 26; i++) {
      quilt.add(sph(1.15, 0xf2c230, f.position.x + (rnd() - 0.5) * (w - 12), 2.1,
        f.position.z + (rnd() - 0.5) * (d - 12)));
    }
  }

  // Hedgerow trees along the seams (instanced, two draws).
  const N = 850;
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.8, 4.5, 6), M(0x6b4a2e), N);
  const canopy = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(4.4, 0),
    M(0xffffff, { flatShading: true, emissive: 0x1c2c14, emissiveIntensity: 0.5 }), N);
  const dummy = new THREE.Object3D(); const col = new THREE.Color();
  for (let i = 0; i < N; i++) {
    const onX = rnd() < 0.5;
    const x = onX ? Math.round((rnd() * 14 - 7)) * 104 + (rnd() - 0.5) * 6 : rnd() * 1400 - 700;
    const z = onX ? rnd() * 1250 - 730 : Math.round((rnd() * 13 - 8)) * 92 + (rnd() - 0.5) * 6;
    const s = 0.7 + rnd() * 0.9;
    dummy.position.set(x, 2.2 * s, z); dummy.scale.setScalar(s); dummy.rotation.y = rnd() * 6;
    dummy.updateMatrix(); trunk.setMatrixAt(i, dummy.matrix);
    dummy.position.y = (4.5 + 3.4) * s; dummy.updateMatrix(); canopy.setMatrixAt(i, dummy.matrix);
    canopy.setColorAt(i, col.setHex(pick([0x4c7a38, 0x5c8a42, 0x7a9a3e, 0x3f6b34, 0x8aa84a])));
  }
  trunk.castShadow = canopy.castShadow = true;
  const trees = new THREE.Group(); trees.rotation.y = 0.16;
  trees.add(trunk, canopy); world.add(trees);

  // The Vessa river: a bright ribbon bending through the quilt.
  const riverPts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    riverPts.push(new THREE.Vector3(-620 + t * 1240, 0.5, 330 - t * 760 + Math.sin(t * 9) * 90));
  }
  const river = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(riverPts), 80, 15, 6, false),
    M(0x3e8ea8, { emissive: 0x1a3d4a }));
  river.scale.y = 0.06; river.receiveShadow = true; world.add(river);
  const sparkle = river.clone();
  sparkle.material = M(0x9fd4e2, { transparent: true, opacity: 0.35 });
  sparkle.scale.set(0.55, 0.07, 1); sparkle.position.y = 0.35; world.add(sparkle);

  // Canal + towpath road Ana bikes, straight as a ruled line.
  const canal = box(16, 0.7, 1500, 0x4a9ab0, 215, 0.35, -160, 0.16); world.add(canal);
  world.add(box(7, 0.8, 1500, 0xcbb489, 232, 0.4, -160, 0.16));
  for (let i = 0; i < 7; i++) { // canal bridges
    const b = box(34, 2.2, 9, 0x9a6a48, 215 + Math.sin(0.16) * (i * 190 - 560), 2.4,
      -160 - Math.cos(0.16) * (i * 190 - 560) * -1, 0.16);
    world.add(b);
  }

  // Village: whitewashed houses, terracotta roofs, chapel bell tower.
  const village = new THREE.Group(); village.position.set(-255, 0, -330); village.rotation.y = 0.4;
  for (let i = 0; i < 46; i++) {
    const hx = (rnd() - 0.5) * 210, hz = (rnd() - 0.5) * 150;
    if (Math.abs(hx) < 16 && Math.abs(hz) < 16) continue;
    const hw = 11 + rnd() * 8, hh = 8 + rnd() * 7;
    village.add(box(hw, hh, hw * 0.85, pick([0xf2e6d0, 0xeeddc2, 0xf6ecd8, 0xe8d4b4]),
      hx, hh / 2, hz, rnd() * 0.7));
    const roof = new THREE.Mesh(new THREE.ConeGeometry(hw * 0.78, 5.5, 4),
      M(pick([0xb85a38, 0xa84e30, 0xc46640])));
    roof.position.set(hx, hh + 2.6, hz); roof.rotation.y = Math.PI / 4 + rnd() * 0.7;
    roof.castShadow = true; village.add(roof);
  }
  const tower = box(13, 52, 13, 0xf0e2c8, 0, 26, 0); village.add(tower);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(10, 20, 4), M(0x7a4a3a));
  spire.position.set(0, 62, 0); spire.rotation.y = Math.PI / 4; village.add(spire);
  village.add(box(7, 10, 1.2, 0x3a2e22, 0, 40, 6.8)); // bell opening
  const bell = sph(3.2, 0xd8a83a, 0, 39, 6.8, 1, 1.15, 0.6); village.add(bell);
  world.add(village); refs.bell = bell;

  // Three windmills on the ridge line, sails turning slow.
  for (const [mx, mz, ms] of [[330, -470, 1.15], [-470, -180, 0.95], [90, -640, 1.3]]) {
    const mill = new THREE.Group(); mill.position.set(mx, 0, mz); mill.scale.setScalar(ms);
    mill.add(cyl(7, 10, 42, 0xf0e4cc, 0, 21, 0, 12));
    const cap = new THREE.Mesh(new THREE.ConeGeometry(9, 11, 12), M(0x8a5a3a));
    cap.position.y = 47; cap.castShadow = true; mill.add(cap);
    const sails = new THREE.Group(); sails.position.set(0, 42, 9.5);
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Group(); arm.rotation.z = i * Math.PI / 2 + 0.4;
      arm.add(box(1.1, 30, 0.7, 0x6b4a2e, 0, 15, 0));
      arm.add(box(6.5, 24, 0.35, 0xf6ecd8, 3.6, 16, 0));
      sails.add(arm);
    }
    mill.add(sails); refs.windmills.push(sails);
    world.add(mill);
  }

  // Grass strip runway by the seed store, windsock, hay bales.
  const strip = new THREE.Group(); strip.position.set(120, 0, 240); strip.rotation.y = -0.35;
  strip.add(box(46, 0.6, 330, 0x7a9a4c, 0, 0.3, 0));
  for (let i = 0; i < 9; i++) {
    strip.add(box(3, 0.75, 16, 0xf6f0dc, -9, 0.4, -140 + i * 34));
    strip.add(box(3, 0.75, 16, 0xf6f0dc, 9, 0.4, -140 + i * 34));
  }
  for (let i = 0; i < 12; i++) {
    const bale = cyl(4.2, 4.2, 6, 0xe0bc62, (rnd() - 0.5) * 260, 4.2, (rnd() - 0.5) * 320, 12);
    bale.rotation.z = Math.PI / 2; bale.rotation.y = rnd() * 3; strip.add(bale);
  }
  const sockPole = cyl(0.35, 0.35, 26, 0xdddddd, 34, 13, -120, 6); strip.add(sockPole);
  const sock = new THREE.Mesh(new THREE.ConeGeometry(3.4, 17, 10, 1, true),
    M(0xe8641e, { side: THREE.DoubleSide }));
  sock.position.set(43, 24.5, -120); sock.rotation.z = Math.PI / 2 - 0.25;
  strip.add(sock); refs.sock = sock;
  // Seed store barn.
  const barn = new THREE.Group(); barn.position.set(-78, 0, 60); barn.rotation.y = 0.5;
  barn.add(box(52, 26, 38, 0x9a4a34, 0, 13, 0));
  const broof = new THREE.Mesh(new THREE.ConeGeometry(38, 17, 4), M(0x6e3a2a));
  broof.position.y = 34; broof.rotation.y = Math.PI / 4; broof.scale.set(1.25, 1, 0.9);
  broof.castShadow = true; barn.add(broof);
  barn.add(box(20, 17, 1.4, 0x5e3424, 0, 8.5, 19.4));
  strip.add(barn);
  world.add(strip);

  // Purple hill rings, snowless, dawn-lit on one side.
  for (let ring = 0; ring < 2; ring++) {
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + ring * 0.13;
      const r = 980 + ring * 260 + rnd() * 90;
      const h = (120 + rnd() * 150) * (ring ? 1.5 : 1);
      const hill = new THREE.Mesh(new THREE.ConeGeometry(190 + rnd() * 150, h, 7),
        M(pick(ring ? [0x6a5f92, 0x7568a0, 0x5f5488] : [0x7d6f9e, 0x8a7aa8, 0x71639a]),
          { flatShading: true }));
      hill.position.set(Math.cos(a) * r, h / 2 - 6, Math.sin(a) * r - 120);
      world.add(hill);
    }
  }

  // Seven rain cells: towering cumulus, white tops, grey bellies.
  const cellSpots = [
    [95, -410, 1.02, true], [-360, -560, 0.95, false], [460, -600, 0.88, false],
    [-640, -300, 0.85, false], [640, -260, 0.8, false], [-140, -760, 1.1, false],
    [300, -860, 1.35, false],
  ];
  for (const [cx, cz, cs, raining] of cellSpots) {
    const cell = new THREE.Group(); cell.position.set(cx, 0, cz); cell.scale.setScalar(cs);
    const puffs = 26;
    for (let i = 0; i < puffs; i++) {
      const t = i / puffs;
      const y = 185 + t * 185 + rnd() * 22;
      const spread = 95 * (1 - t * 0.55) + 18;
      const shade = t < 0.16 ? pick([0xb4bccc, 0xc2c9d6, 0xa8b2c2])
        : pick([0xffffff, 0xfff4e2, 0xffe9d2, 0xfdfdff]);
      const p = sph(26 + rnd() * 30 * (1 - t * 0.4), shade,
        (rnd() - 0.5) * spread * 1.7, y, (rnd() - 0.5) * spread);
      cell.add(p);
    }
    cell.add(sph(46, 0xffffff, 0, 392, 0, 1, 0.82, 1));       // cauliflower crown
    cell.add(sph(36, 0xfff0da, -44, 360, 14));
    cell.add(sph(33, 0xffffff, 47, 352, -10));
    if (raining) {
      // Rain shaft: translucent veil + streaks + dark wet quilt below.
      const veil = new THREE.Mesh(new THREE.CylinderGeometry(66, 96, 168, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xbcd4e8, transparent: true, opacity: 0.10,
          side: THREE.DoubleSide, depthWrite: false }));
      veil.position.y = 76; cell.add(veil);
      const pts = [];
      for (let i = 0; i < 420; i++) {
        const rx = (rnd() - 0.5) * 150, rz = (rnd() - 0.5) * 110, ry = rnd() * 160;
        pts.push(rx, ry, rz, rx + 3, ry - 15, rz);
      }
      const rainGeo = new THREE.BufferGeometry();
      rainGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
      const rain = new THREE.LineSegments(rainGeo,
        new THREE.LineBasicMaterial({ color: 0xdceefc, transparent: true, opacity: 0.55 }));
      cell.add(rain); refs.rain = rain;
      const wet = new THREE.Mesh(new THREE.CircleGeometry(105, 26),
        M(0x2e5c34, { transparent: true, opacity: 0.55 }));
      wet.rotation.x = -Math.PI / 2; wet.position.y = 1.1; cell.add(wet);
      // A small rainbow where the shaft meets the sun.
      const bowCols = [0xe86a5a, 0xf2a84b, 0xf6dc6a, 0x6ab86a, 0x5a9ad8];
      bowCols.forEach((bc, i) => {
        const bow = new THREE.Mesh(new THREE.TorusGeometry(88 - i * 4, 2.0, 6, 40, Math.PI * 0.55),
          new THREE.MeshBasicMaterial({ color: bc, transparent: true, opacity: 0.34, fog: false }));
        bow.position.set(30, 6, 60); bow.rotation.z = 0.35; cell.add(bow);
      });
    }
    cell.traverse((o) => { if (o.isMesh && o.material.emissive) o.material.emissiveIntensity = 0.78; });
    world.add(cell); refs.clouds.push(cell);
  }

  // Target ring around the cell Ines is seeding: a glowing gate.
  const ring = new THREE.Mesh(new THREE.TorusGeometry(34, 1.7, 10, 44),
    new THREE.MeshBasicMaterial({ color: 0x37e0c8, fog: false }));
  ring.position.set(95, 232, -410); world.add(ring); refs.ring = ring;
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(27, 0.9, 8, 40),
    new THREE.MeshBasicMaterial({ color: 0xbffcf2, transparent: true, opacity: 0.7, fog: false }));
  ring2.position.copy(ring.position); world.add(ring2); refs.ring2 = ring2;

  // Swallows working the dawn air.
  for (let i = 0; i < 14; i++) {
    const bird = new THREE.Group();
    const w1 = box(5.5, 0.28, 1.5, 0x2e2a3a, -2.8, 0, 0); w1.rotation.z = 0.5;
    const w2 = box(5.5, 0.28, 1.5, 0x2e2a3a, 2.8, 0, 0); w2.rotation.z = -0.5;
    bird.add(w1, w2);
    bird.position.set((rnd() - 0.5) * 500, 95 + rnd() * 90, -140 - rnd() * 320);
    bird.userData = { phase: rnd() * 9, speed: 7 + rnd() * 6 };
    world.add(bird); refs.birds.push(bird);
  }

  return { world, refs };
}

// Ines's biplane: yellow wings, red fuselage, silver-salt hopper,
// spray boom with twelve nozzles, one visibly stitched wing panel.
export function buildBiplane() {
  const plane = new THREE.Group();
  const YELLOW = 0xf2b83a, RED = 0xb83a2e, CREAM = 0xf6ecd8, DARK = 0x33302c;

  const fus = cyl(2.5, 1.1, 17, RED, 0, 0, 0, 12);
  fus.rotation.x = Math.PI / 2; plane.add(fus);
  const nose = cyl(2.7, 2.5, 2.6, DARK, 0, 0, 9.2, 12); nose.rotation.x = Math.PI / 2; plane.add(nose);
  plane.add(sph(1.5, 0x8a8f96, 0, 0, 10.6)); // spinner
  const prop = new THREE.Group(); prop.position.set(0, 0, 10.9);
  const blade1 = box(1.15, 13.5, 0.35, 0x6e4a2a); blade1.rotation.z = 0.6;
  const blade2 = box(13.5, 1.15, 0.35, 0x6e4a2a); blade2.rotation.z = 0.6;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(7.1, 28),
    new THREE.MeshBasicMaterial({ color: 0xfff2d8, transparent: true, opacity: 0.13,
      side: THREE.DoubleSide, depthWrite: false }));
  prop.add(blade1, blade2, disc); plane.add(prop);

  // Hopper ahead of the cockpit, cockpit, headrest, windscreen.
  plane.add(box(4.4, 3.6, 5.5, 0xd8d2c2, 0, 2.4, 4.6));
  plane.add(box(4.7, 0.7, 5.8, 0xb8b0a0, 0, 4.4, 4.6));
  const pit = box(3.6, 1.6, 4.6, 0x2a2118, 0, 2.5, -1.6); plane.add(pit);
  plane.add(sph(1.35, 0xe8b48c, 0, 3.9, -1.9));                    // Ines's head
  const helmet = sph(1.45, 0x7a4a2e, 0, 4.15, -2.05, 1, 0.82, 1); plane.add(helmet);
  const scarf = box(0.7, 0.35, 4.6, 0xe8641e, 0.5, 3.7, -4.6); scarf.rotation.x = -0.18; plane.add(scarf);
  const screen = box(3.4, 2.0, 0.16, 0xbfe4ea, 0, 4.0, 0.9);
  screen.material.transparent = true; screen.material.opacity = 0.55; screen.rotation.x = -0.35;
  plane.add(screen);
  plane.add(box(2.2, 2.6, 1.1, RED, 0, 2.9, -4.4));               // headrest fairing

  // Two wings, struts, rigging, stitched panel on the left upper wing.
  const wingGeo = new THREE.BoxGeometry(30, 0.55, 5.6);
  const upper = new THREE.Mesh(wingGeo, M(YELLOW)); upper.position.set(0, 6.4, 3.4);
  const lower = new THREE.Mesh(wingGeo, M(YELLOW)); lower.position.set(0, -1.7, 3.2);
  upper.castShadow = lower.castShadow = true; plane.add(upper, lower);
  for (const sx of [-1, 1]) {
    plane.add(box(7.5, 0.62, 5.7, RED, sx * 11.4, 6.42, 3.4));   // red tips
    plane.add(box(7.5, 0.62, 5.7, RED, sx * 11.4, -1.68, 3.2));
    for (const sz of [1.6, 5.0]) {
      const strut = cyl(0.32, 0.32, 8.6, DARK, sx * 9.5, 2.35, sz, 6);
      strut.rotation.z = sx * 0.1; plane.add(strut);
      const cab = cyl(0.3, 0.3, 4.6, DARK, sx * 2.2, 4.4, sz, 6);
      cab.rotation.z = sx * 0.42; plane.add(cab);
    }
  }
  // The stitched panel: cream patch + dark cross-stitches, Tomas's work.
  plane.add(box(8.5, 0.68, 5.7, CREAM, -6.2, 6.46, 3.4));
  for (let i = 0; i < 7; i++) {
    const st = box(0.34, 0.78, 1.5, 0x4a3220, -9.6 + i * 1.15, 6.5, 3.4);
    st.rotation.y = i % 2 ? 0.6 : -0.6; plane.add(st);
  }
  // Roundels.
  for (const sx of [-1, 1]) {
    const r1 = cyl(2.1, 2.1, 0.7, 0x2e6ab8, sx * 12.6, 6.45, 3.4, 16);
    const r2 = cyl(1.15, 1.15, 0.78, 0xf6f0dc, sx * 12.6, 6.45, 3.4, 16);
    plane.add(r1, r2);
  }

  // Tail: fin, rudder with sun disc, stabilisers.
  plane.add(box(0.5, 5.6, 4.6, RED, 0, 2.6, -8.6));
  plane.add(box(13.5, 0.5, 4.0, YELLOW, 0, 0.6, -8.8));
  plane.add(box(4.5, 0.56, 4.05, RED, -4.6, 0.62, -8.8));
  plane.add(box(4.5, 0.56, 4.05, RED, 4.6, 0.62, -8.8));
  const sunDisc = cyl(1.7, 1.7, 0.62, 0xf2b83a, 0, 3.4, -8.6, 16);
  sunDisc.rotation.z = Math.PI / 2; plane.add(sunDisc);

  // Fixed gear, spats, tail skid.
  for (const sx of [-1, 1]) {
    const leg = cyl(0.4, 0.4, 6.4, DARK, sx * 3.4, -4.6, 4.6, 6);
    leg.rotation.z = sx * 0.5; plane.add(leg);
    const wheel = cyl(2.5, 2.5, 1.3, 0x22201e, sx * 5.1, -7.4, 4.6, 16);
    wheel.rotation.z = Math.PI / 2; plane.add(wheel);
    const hub = cyl(1.0, 1.0, 1.45, YELLOW, sx * 5.1, -7.4, 4.6, 12);
    hub.rotation.z = Math.PI / 2; plane.add(hub);
    plane.add(box(1.7, 3.4, 6.4, RED, sx * 5.1, -5.6, 4.4));     // wheel spat
  }
  plane.add(box(0.5, 3.2, 0.8, DARK, 0, -2.2, -9.4));

  // Spray boom under the lower wing: pipe + 12 nozzles + salt plume.
  const boom = cyl(0.34, 0.34, 27, 0x9aa0a8, 0, -3.1, 0.4, 8);
  boom.rotation.z = Math.PI / 2; plane.add(boom);
  for (let i = 0; i < 12; i++) {
    plane.add(cyl(0.16, 0.3, 1.1, 0x6a7078, -12.1 + i * 2.2, -3.8, 0.4, 6));
  }
  const plumePts = [];
  for (let i = 0; i < 300; i++) {
    plumePts.push((rnd() - 0.5) * 26, -4 - rnd() * 5, -rnd() * 30);
  }
  const plumeGeo = new THREE.BufferGeometry();
  plumeGeo.setAttribute('position', new THREE.Float32BufferAttribute(plumePts, 3));
  const plume = new THREE.Points(plumeGeo, new THREE.PointsMaterial({
    color: 0xffffff, size: 0.72, transparent: true, opacity: 0.55, depthWrite: false }));
  plane.add(plume);

  plane.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return { plane, prop, plume, scarf };
}

// Seed-store barn interior for the debrief: beams, string lights,
// hay bales, sacks of silver salt, the biplane resting.
export function buildBarn() {
  const barn = new THREE.Group();
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(340, 240), M(0x8a6a44));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; barn.add(floor);
  const back = box(340, 130, 4, 0x6e4a34, 0, 65, -95); barn.add(back);
  for (let i = 0; i < 9; i++) barn.add(box(5, 130, 2, 0x5e3e2a, -150 + i * 37, 65, -92));
  for (let i = 0; i < 5; i++) { // roof beams
    const beam = box(340, 5, 5, 0x4e3420, 0, 104 - Math.abs(i - 2) * 4, -80 + i * 38);
    barn.add(beam);
  }
  const win = box(54, 54, 2, 0xffd9a0, 92, 74, -92.5);
  win.material = new THREE.MeshBasicMaterial({ color: 0xffd9a0 }); barn.add(win);
  barn.add(box(54, 3, 2.6, 0x4e3420, 92, 74, -92));
  barn.add(box(3, 54, 2.6, 0x4e3420, 92, 74, -92));
  for (let i = 0; i < 26; i++) { // string lights
    const lx = -150 + i * 12, ly = 96 - Math.sin(i / 25 * Math.PI) * 13;
    const bulb = sph(1.7, 0xffca7a, lx, ly, -58);
    bulb.material = new THREE.MeshBasicMaterial({ color: 0xffca7a });
    barn.add(bulb);
  }
  for (let i = 0; i < 10; i++) { // salt sacks
    const sack = sph(7.5, pick([0xe8dfc8, 0xdfd2b4, 0xf0e6d0]),
      -118 + (i % 5) * 15, 6 + Math.floor(i / 5) * 11, -66 + (i % 2) * 8, 1, 0.82, 1);
    sack.castShadow = true; barn.add(sack);
  }
  for (let i = 0; i < 7; i++) { // hay bales
    const bale = cyl(8, 8, 11, 0xe0bc62, 108 + (i % 3) * 17, 8 + Math.floor(i / 3) * 14, -60, 14);
    bale.rotation.z = Math.PI / 2; barn.add(bale);
  }
  return barn;
}
