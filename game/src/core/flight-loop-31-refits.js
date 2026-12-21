// CLOUD SHEPHERD flight loop: seed the cell or save the salt.
// Three.js patchwork valley + diegetic canvas HUD. Ten dawns, 36
// fields, 7 rain cells, 5 crew, 31 refits — offline, no network.
import * as THREE from 'three';
import { TITLE, DAWNS } from '../campaign/10-dawns-36-fields.js';
import { buildValley, buildBiplane, buildBarn } from '../world/patchwork-valley-7-rain-cells.js';
import { drawChaseHud, drawCockpitHud, drawLedger, drawDebrief } from '../hud/seed-the-cell-or-save-the-salt.js';

const worldCanvas = document.getElementById('world');
const hudCanvas = document.getElementById('hud');
const hud = hudCanvas.getContext('2d');

const renderer = new THREE.WebGLRenderer({ canvas: worldCanvas, antialias: true });
renderer.setSize(1280, 800);
renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2c49a, 700, 2100);
const camera = new THREE.PerspectiveCamera(52, 1280 / 800, 0.5, 3200);

scene.add(new THREE.HemisphereLight(0xffe2bc, 0x5a7a4a, 1.15));
const sunLight = new THREE.DirectionalLight(0xffd9a0, 2.4);
sunLight.position.set(-420, 380, -620);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -420; sunLight.shadow.camera.right = 420;
sunLight.shadow.camera.top = 420; sunLight.shadow.camera.bottom = -420;
sunLight.shadow.camera.far = 2200;
sunLight.shadow.bias = -0.0006;
scene.add(sunLight);
const fill = new THREE.DirectionalLight(0xbcd4ff, 0.5);
fill.position.set(500, 300, 600); scene.add(fill);

const { world, refs } = buildValley();
scene.add(world);
const barn = buildBarn();
barn.visible = false;
scene.add(barn);
const { plane, prop, plume, scarf } = buildBiplane();
plane.scale.setScalar(1.3);
scene.add(plane);

const shot = new URLSearchParams(location.search).get('shot');
const state = {
  mode: shot || 'chase',          // chase | cockpit | menu | debrief
  speed: 84, alt: 3420, hdg: 38, throttle: 68,
  pitch: 0, roll: 0, yaw: Math.PI - 0.35,
  pos: new THREE.Vector3(-30, 128, 60),
  seeding: true, decisionSec: 8, dawn: 7,
  saltKg: 84, fieldsSaved: 19, paused: false, t: 0,
  decided: null,
};

function stageShot() {
  if (state.mode === 'chase') {
    state.pos.set(-26, 122, 66); state.yaw = Math.PI - 0.32;
    state.pitch = 0.06; state.roll = -0.16;
    camera.position.set(-112, 150, 178);
    camera.lookAt(52, 124, -300);
  } else if (state.mode === 'cockpit') {
    plane.visible = false;
    camera.position.set(176, 46, 462);
    camera.lookAt(88, 2, -160);
  } else if (state.mode === 'debrief') {
    world.visible = false; barn.visible = true;
    plane.position.set(-8, 12, -34); plane.rotation.set(0, 2.55, 0);
    plume.visible = false;
    camera.position.set(0, 62, 168);
    camera.lookAt(0, 42, -60);
  } else { // menu / ledger over the valley at dawn
    camera.position.set(-260, 210, 330);
    camera.lookAt(60, 90, -320);
    plane.position.copy(state.pos); plane.rotation.set(0, state.yaw, 0);
  }
}
stageShot();

const keys = {};
addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'Digit1') decide(1);
  if (e.code === 'Digit2') decide(2);
  if (e.code === 'KeyC') { state.mode = state.mode === 'cockpit' ? 'chase' : 'cockpit'; plane.visible = state.mode !== 'cockpit'; }
  if (e.code === 'KeyM') state.mode = state.mode === 'menu' ? 'chase' : 'menu';
  if (e.code === 'KeyP') state.paused = !state.paused;
  if (e.code === 'KeyR') resetFlight();
  if (e.code === 'Space') { state.seeding = !state.seeding; e.preventDefault(); }
});
addEventListener('keyup', (e) => { keys[e.code] = false; });
hudCanvas.addEventListener('pointerdown', () => hudCanvas.focus());

function decide(n) {
  if (state.mode === 'debrief') { state.decided = `refit-${n}`; return; }
  state.decided = n === 1 ? 'seed-now' : 'save-salt';
  state.seeding = n === 1;
  if (n === 1 && state.saltKg >= 18) { state.saltKg -= 18; state.fieldsSaved += 2; }
  state.decisionSec = 8;
}
function resetFlight() {
  state.pos.set(-30, 128, 60); state.yaw = Math.PI - 0.35;
  state.speed = 84; state.alt = 3420; state.throttle = 68;
  state.pitch = 0; state.roll = 0; state.mode = 'chase'; plane.visible = true;
}

function update(dt) {
  if (state.paused) return;
  state.t += dt;
  const t = state.t;

  // World life: windmills, birds, rain, ring pulse, windsock, bell.
  refs.windmills.forEach((s, i) => { s.rotation.z += dt * (0.55 + i * 0.13); });
  refs.birds.forEach((b) => {
    b.position.x += Math.sin(t * 0.4 + b.userData.phase) * dt * b.userData.speed;
    b.position.z -= dt * b.userData.speed * 0.7;
    b.position.y += Math.sin(t * 6 + b.userData.phase) * dt * 3;
    b.rotation.z = Math.sin(t * 9 + b.userData.phase) * 0.35;
    if (b.position.z < -620) b.position.z = 60;
  });
  if (refs.rain) refs.rain.position.y = -((t * 46) % 16);
  if (refs.ring) {
    const p = 1 + Math.sin(t * 2.4) * 0.045;
    refs.ring.scale.setScalar(p); refs.ring2.scale.setScalar(2 - p);
    refs.ring.rotation.z += dt * 0.25;
  }
  if (refs.sock) refs.sock.rotation.y = Math.sin(t * 1.7) * 0.4;
  refs.clouds.forEach((c, i) => { c.position.y = Math.sin(t * 0.22 + i * 1.7) * 3.2; });
  prop.rotation.z += dt * (14 + state.throttle * 0.55);
  scarf.rotation.x = -0.18 + Math.sin(t * 11) * 0.09;
  plume.visible = state.seeding && state.mode === 'chase';
  if (plume.visible) plume.position.z = -((t * 26) % 7);

  if (shot) return; // staged screenshot scenes hold still

  if (state.mode === 'chase' || state.mode === 'cockpit') {
    if (keys.KeyW) state.pitch = Math.min(0.42, state.pitch + dt * 0.7);
    if (keys.KeyS) state.pitch = Math.max(-0.42, state.pitch - dt * 0.7);
    if (keys.KeyA) state.roll = Math.max(-0.85, state.roll - dt * 1.6);
    if (keys.KeyD) state.roll = Math.min(0.85, state.roll + dt * 1.6);
    if (!keys.KeyA && !keys.KeyD) state.roll *= Math.pow(0.35, dt);
    if (keys.KeyQ) state.yaw += dt * 0.35;
    if (keys.KeyE) state.yaw -= dt * 0.35;
    if (keys.ShiftLeft || keys.ShiftRight) state.throttle = Math.min(100, state.throttle + dt * 34);
    if (keys.ControlLeft || keys.ControlRight) state.throttle = Math.max(18, state.throttle - dt * 34);
    state.yaw -= state.roll * dt * 0.55;
    const targetSpeed = 46 + state.throttle * 0.62 - state.pitch * 38;
    state.speed += (targetSpeed - state.speed) * Math.min(1, dt * 0.8);
    state.alt = Math.max(620, Math.min(6100, state.alt + state.pitch * dt * 900));
    const v = state.speed * 0.62;
    state.pos.x += Math.sin(state.yaw) * v * dt;
    state.pos.z += Math.cos(state.yaw) * v * dt;
    state.pos.y = 40 + (state.alt - 620) / 34;
    if (Math.abs(state.pos.x) > 760 || Math.abs(state.pos.z) > 820) resetFlight();
    state.hdg = Math.round(((Math.atan2(Math.sin(state.yaw), -Math.cos(state.yaw)) * 180 / Math.PI) + 360) % 360);
    state.decisionSec = Math.max(0, state.decisionSec - dt);
    if (state.decisionSec === 0) decide(1);
  }

  plane.position.copy(state.pos);
  plane.rotation.set(state.pitch, state.yaw, state.roll, 'YXZ');
  if (state.mode === 'chase') {
    const back = new THREE.Vector3(Math.sin(state.yaw), 0, Math.cos(state.yaw)).multiplyScalar(-118);
    const side = new THREE.Vector3(back.z, 0, -back.x).multiplyScalar(0.42);
    const camTarget = state.pos.clone().add(back).add(side).add(new THREE.Vector3(0, 34, 0));
    camera.position.lerp(camTarget, Math.min(1, dt * 3.2));
    camera.lookAt(state.pos.x + Math.sin(state.yaw) * 130, state.pos.y + 4,
      state.pos.z + Math.cos(state.yaw) * 130);
  } else if (state.mode === 'cockpit') {
    camera.position.copy(state.pos).add(new THREE.Vector3(0, 7, 0));
    camera.lookAt(state.pos.x + Math.sin(state.yaw) * 300, state.pos.y + state.pitch * 160,
      state.pos.z + Math.cos(state.yaw) * 300);
  }
}

function render() {
  if (!shot && (state.mode === 'chase' || state.mode === 'cockpit')) {
    plane.position.copy(state.pos);
    plane.rotation.set(state.pitch, state.yaw, state.roll, 'YXZ');
  } else if (shot && state.mode === 'chase') {
    plane.position.copy(state.pos);
    plane.rotation.set(state.pitch, state.yaw, state.roll, 'YXZ');
  }
  renderer.render(scene, camera);
  const view = { ...state, decisionSec: Math.ceil(state.decisionSec) };
  if (state.mode === 'cockpit') drawCockpitHud(hud, view);
  else if (state.mode === 'menu') drawLedger(hud, view);
  else if (state.mode === 'debrief') drawDebrief(hud, view);
  else drawChaseHud(hud, view);
  const status = document.getElementById('status');
  if (status) status.textContent = `${TITLE}. Dawn ${state.dawn} of 10, ${DAWNS[state.dawn - 1].name}.`;
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Test hooks (develop-web-game): deterministic stepping + text state.
window.advanceTime = (ms) => {
  const steps = Math.max(1, Math.round(ms / (1000 / 60)));
  for (let i = 0; i < steps; i++) update(1 / 60);
  render();
};
window.render_game_to_text = () => JSON.stringify({
  title: TITLE, mode: state.mode, dawn: state.dawn,
  speedKt: Math.round(state.speed), altFt: Math.round(state.alt), hdg: state.hdg,
  throttle: Math.round(state.throttle), seeding: state.seeding,
  saltKg: state.saltKg, fieldsSaved: state.fieldsSaved, decided: state.decided,
  plane: state.pos.toArray().map((n) => Math.round(n)),
  note: 'seed west of Cell A tower; rain falls SW of the seeding line',
});
