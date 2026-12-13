import { setupNextChapter } from "./next-chapter.js";
import { setupCupStudio } from "./cup-studio.js";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const canvas = document.querySelector("#world");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
});
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.setClearColor("#dbe6df");
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog("#dbe6df", 22, 65);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.set(13, 11, 17);
const controls = new OrbitControls(camera, canvas);
controls.target.set(-2, 2, 0);
controls.enableDamping = true;
controls.minDistance = 3;
controls.maxDistance = 30;
controls.maxPolarAngle = Math.PI * 0.47;
controls.enablePan = false;
scene.add(new THREE.HemisphereLight("#fff0db", "#698576", 2.2));
const sun = new THREE.DirectionalLight("#fff1d4", 3.7);
sun.position.set(-8, 18, 9);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -17,
  right: 17,
  top: 17,
  bottom: -17,
});
sun.shadow.bias = -0.0005;
scene.add(sun);
const fill = new THREE.DirectionalLight("#cdd4ff", 1.4);
fill.position.set(10, 8, -8);
scene.add(fill);
const mats = {};
function mat(color, metalness = 0, roughness = 0.65) {
  const k = color + metalness + roughness;
  return (mats[k] ??= new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
  }));
}
const P = {
  green: "#284f45",
  mint: "#8eb5a3",
  pink: "#dc9aaf",
  porcelain: "#f7eee1",
  gold: "#b89550",
  wood: "#79544d",
  leaf: "#658779",
  lilac: "#b9a7ce",
  tea: "#713c26",
};
function mesh(g, c, parent = scene) {
  const o = new THREE.Mesh(g, typeof c === "string" ? mat(c) : c);
  parent.add(o);
  o.receiveShadow = true;
  return o;
}
function box(w, h, d, c, x = 0, y = 0, z = 0, parent = scene) {
  const o = mesh(new THREE.BoxGeometry(w, h, d), c, parent);
  o.position.set(x, y, z);
  return o;
}
function ball(r, c, x, y, z, parent = scene) {
  const o = mesh(new THREE.SphereGeometry(r, 16, 12), c, parent);
  o.position.set(x, y, z);
  return o;
}
function cylinder(r1, r2, h, c, x, y, z, parent = scene, n = 32) {
  const o = mesh(new THREE.CylinderGeometry(r1, r2, h, n), c, parent);
  o.position.set(x, y, z);
  return o;
}
function tube(points, r, c, parent = scene) {
  return mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(points.map((a) => new THREE.Vector3(...a))),
      32,
      r,
      10,
      false,
    ),
    c,
    parent,
  );
}
const ground = mesh(new THREE.CircleGeometry(80, 64), "#a8bca7");
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.12;
cylinder(8.3, 8.4, 0.25, "#b0b7a7", 0, 0, 0);
for (let x = -7; x <= 7; x++)
  for (let z = -7; z <= 7; z++)
    if (Math.hypot(x, z) < 7.7) {
      const tile = box(
        0.98,
        0.055,
        0.98,
        (x + z) % 2 ? "#e4d2cb" : "#eee8da",
        x,
        0.15,
        z,
      );
      tile.receiveShadow = true;
    }
const stage = new THREE.Group();
scene.add(stage);
const table = new THREE.Group();
stage.add(table);
const tabletop = box(8.8, 0.18, 3.15, P.wood, 0, 2, 0, table);
tabletop.castShadow = true;
box(8.96, 0.07, 3.22, P.pink, 0, 2.13, 0, table);
for (const z of [-1.57, 1.57]) box(9, 0.55, 0.05, P.pink, 0, 1.87, z, table);
box(1.15, 0.025, 3.24, "#f5e4da", 0, 2.18, 0, table);
for (const x of [-3.7, 3.7])
  for (const z of [-1.1, 1.1]) {
    tube(
      [
        [x, 2, z],
        [x * 0.94, 1, z],
        [x * 1.03, 0.18, z * 1.2],
      ],
      0.11,
      P.wood,
      table,
    );
    ball(0.14, P.gold, x * 1.03, 0.2, z * 1.2, table);
  }
const interactive = [];
function register(g, id) {
  g.userData.action = id;
  g.traverse((o) => {
    if (o.isMesh) {
      o.userData.action = id;
      interactive.push(o);
      o.castShadow = true;
    }
  });
}
function cup(x, z, color, scale = 1) {
  const g = new THREE.Group();
  g.position.set(x, 2.2, z);
  g.scale.setScalar(scale);
  table.add(g);
  cylinder(0.57, 0.57, 0.045, P.porcelain, 0, 0.03, 0, g);
  cylinder(0.48, 0.5, 0.03, P.gold, 0, 0.055, 0, g);
  const vessel = new THREE.Group();
  g.add(vessel);
  const pts = [
    [0, 0],
    [0.19, 0],
    [0.2, 0.05],
    [0.3, 0.1],
    [0.39, 0.4],
    [0.4, 0.45],
    [0.355, 0.45],
    [0.345, 0.4],
    [0.27, 0.12],
    [0.2, 0.1],
    [0, 0.1],
  ].map((p) => new THREE.Vector2(...p));
  mesh(new THREE.LatheGeometry(pts, 32), color, vessel).position.y = 0.09;
  const handle = mesh(
    new THREE.TorusGeometry(0.22, 0.045, 8, 24),
    color,
    vessel,
  );
  handle.position.set(0.42, 0.36, 0);
  const tea = mesh(new THREE.CircleGeometry(0.345, 32), P.tea, vessel);
  tea.rotation.x = -Math.PI / 2;
  tea.position.y = 0.49;
  const rim = mesh(new THREE.TorusGeometry(0.38, 0.018, 8, 32), P.gold, vessel);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.54;
  register(g, "cup");
  return { base: g, vessel };
}
const hero = cup(-2.5, 1.1, P.porcelain, 1.35);
cup(2, -1, P.mint);
cup(-2, -1, P.pink);
cup(2.9, 0.9, P.lilac, 0.9);
const pot = new THREE.Group();
pot.position.set(0.15, 2.2, 0);
pot.rotation.z = -0.1;
table.add(pot);
mesh(
  new THREE.LatheGeometry(
    [
      [0.0, 0],
      [0.38, 0.02],
      [0.6, 0.25],
      [0.65, 0.65],
      [0.46, 1.1],
      [0.29, 1.18],
    ].map((p) => new THREE.Vector2(...p)),
    40,
  ),
  P.mint,
  pot,
);
cylinder(0.44, 0.4, 0.1, P.gold, 0, 1.19, 0, pot);
ball(0.1, P.pink, 0, 1.35, 0, pot);
tube(
  [
    [0.45, 0.3, 0],
    [0.9, 0.42, 0],
    [1.15, 0.88, 0],
    [1.4, 1.04, 0],
  ],
  0.13,
  P.mint,
  pot,
);
const ph = mesh(new THREE.TorusGeometry(0.48, 0.075, 10, 32), P.mint, pot);
ph.scale.y = 1.2;
ph.position.set(-0.65, 0.67, 0);
for (let i = 0; i < 7; i++)
  ball(
    0.035,
    P.gold,
    0.58 * Math.sin(i * 0.8),
    0.35 + i * 0.06,
    0.58 * Math.cos(i * 0.8),
    pot,
  );
const watch = new THREE.Group();
watch.position.set(-0.45, 2.37, 1.08);
watch.rotation.set(0.46, 0, -0.2);
table.add(watch);
cylinder(0.5, 0.5, 0.1, mat(P.gold, 0.65, 0.26), 0, 0.07, 0, watch);
cylinder(0.44, 0.44, 0.015, P.porcelain, 0, 0.13, 0, watch);
for (let i = 0; i < 12; i++) {
  const a = (i * Math.PI) / 6;
  const marker = box(
    0.035,
    0.02,
    i % 3 === 0 ? 0.12 : 0.06,
    P.green,
    Math.sin(a) * 0.36,
    0.15,
    Math.cos(a) * 0.36,
    watch,
  );
  marker.rotation.y = a;
}
box(0.04, 0.02, 0.32, P.green, 0, 0.18, 0.12, watch);
const hand = box(0.025, 0.02, 0.31, P.green, 0.09, 0.19, -0.07, watch);
hand.rotation.y = -1;
const chain = tube(
  [
    [0.5, 0.1, 0],
    [0.8, 0.1, 0.18],
    [0.95, 0.08, 0.24],
    [1.4, 0.08, 0],
    [1.65, 0.1, 0.2],
  ],
  0.018,
  P.gold,
  watch,
);
register(watch, "watch");
function chair(x, z, rot, color, tall = false) {
  const g = new THREE.Group();
  g.position.set(x, 0.18, z);
  g.rotation.y = rot;
  stage.add(g);
  box(1.3, 0.15, 1.2, color, 0, 1, 0, g);
  box(1.3, 0.18, 1.25, P.wood, 0, 0.9, 0, g);
  for (const a of [-0.48, 0.48])
    for (const b of [-0.45, 0.45]) box(0.09, 0.9, 0.09, P.wood, a, 0.45, b, g);
  for (const a of [-0.53, 0.53])
    box(0.09, tall ? 2.7 : 1.8, 0.09, P.wood, a, tall ? 1.95 : 1.6, -0.48, g);
  box(1.2, tall ? 1.35 : 0.8, 0.12, color, 0, tall ? 2.4 : 1.9, -0.49, g);
  register(g, "seat");
  g.traverse((obj) => {
    obj.userData.seat = { x, z, rot };
  });
  return g;
}
chair(-2.4, -2.5, 0, P.mint);
chair(0.2, -2.5, 0, P.porcelain, true);
chair(2.8, -2.5, 0, P.lilac);
chair(-2.3, 2.55, Math.PI, P.lilac);
chair(0.3, 2.55, Math.PI, P.mint);
chair(5.3, 0, -Math.PI / 2, P.pink, true);
const hat = new THREE.Group();
hat.position.set(3.1, 2.2, -0.35);
hat.rotation.set(0, 0, 0.16);
table.add(hat);
cylinder(0.8, 0.83, 0.09, P.green, 0, 0.06, 0, hat);
cylinder(0.59, 0.47, 1, P.green, 0, 0.57, 0, hat);
cylinder(0.5, 0.51, 0.22, P.pink, 0, 0.27, 0, hat);
const tag = box(0.37, 0.42, 0.025, P.porcelain, 0.15, 0.58, 0.5, hat);
tag.rotation.z = -0.2;
ball(0.12, P.pink, -0.4, 0.5, 0.3, hat);
// A small geometric rabbit marks the story without a borrowed character asset.
const rabbit = new THREE.Group();
rabbit.position.set(-5, 1.4, 0);
rabbit.rotation.y = 0.7;
stage.add(rabbit);
const body = ball(0.46, P.porcelain, 0, 0.45, 0, rabbit);
body.scale.set(0.75, 1.25, 0.7);
ball(0.34, P.porcelain, 0, 1.08, 0, rabbit);
for (const x of [-0.14, 0.14]) {
  const ear = ball(0.15, P.porcelain, x, 1.62, 0, rabbit);
  ear.scale.set(0.8, 3, 0.7);
  const pink = ball(0.095, P.pink, x, 1.65, 0.08, rabbit);
  pink.scale.set(0.7, 3, 0.4);
  ball(0.035, P.green, x, 1.13, 0.3, rabbit);
}
ball(0.055, P.pink, 0, 1.01, 0.34, rabbit);
// Curved trees frame the tea table; instanced foliage keeps the scene compact.
const leaves = [];
for (const [x, z, h] of [
  [-6, -5, 7],
  [6, -6, 8],
]) {
  tube(
    [
      [x, 0, z],
      [x * 0.94, h * 0.4, z],
      [x * 0.72, h * 0.78, z],
      [x * 0.45, h, z - 0.3],
    ],
    0.32,
    P.wood,
  );
  for (let i = 0; i < 5; i++) {
    const a = i * 1.9;
    const ex = x * 0.45 + Math.cos(a) * 2;
    const ez = z + Math.sin(a) * 2;
    tube(
      [
        [x * 0.8, h * 0.65, z],
        [x * 0.5, h * 0.95, z],
        [ex, h + 0.2 * Math.sin(i), ez],
      ],
      0.12,
      P.wood,
    );
    for (let j = 0; j < 8; j++)
      leaves.push([
        ex + Math.sin(j * 2.1) * 0.8,
        h + Math.sin(j) * 0.5,
        ez + Math.cos(j * 1.8) * 0.8,
        0.8 + (j % 3) * 0.15,
      ]);
  }
}
const leafMesh = new THREE.InstancedMesh(
  new THREE.IcosahedronGeometry(1, 1),
  mat(P.leaf),
  leaves.length,
);
const dummy = new THREE.Object3D();
leaves.forEach(([x, y, z, s], i) => {
  dummy.position.set(x, y, z);
  dummy.scale.set(s, s * 0.7, s);
  dummy.updateMatrix();
  leafMesh.setMatrixAt(i, dummy.matrix);
});
scene.add(leafMesh);
for (let i = 0; i < 25; i++) {
  const x = -5 + i * 0.42,
    z = -5.3 + Math.sin(i) * 0.4;
  ball(0.17, P.lilac, x, 5.8 + Math.sin(i * 0.7) * 0.5, z);
}
function flower(x, z, c) {
  const y = 0.2;
  const g = new THREE.Group();
  g.position.set(x, y, z);
  scene.add(g);
  cylinder(0.018, 0.018, 0.35, P.green, 0, 0.18, 0, g, 6);
  for (let k = 0; k < 5; k++) {
    const a = k * Math.PI * 0.4;
    const p = ball(0.085, c, Math.cos(a) * 0.08, 0.4, Math.sin(a) * 0.08, g);
    p.scale.y = 0.5;
  }
  ball(0.05, P.gold, 0, 0.43, 0, g);
}
for (let i = 0; i < 95; i++) {
  const a = i * 2.39996,
    r = 8.2 + (i % 8) * 0.32;
  flower(Math.cos(a) * r, Math.sin(a) * r, i % 3 ? P.porcelain : P.pink);
}
const cards = [];
function heart(parent, x, y, z, s) {
  const sh = new THREE.Shape();
  sh.moveTo(0, 0);
  sh.bezierCurveTo(-0.6, 0.45, -0.6, 1, 0.0, 0.75);
  sh.bezierCurveTo(0.6, 1, 0.6, 0.45, 0, 0);
  const o = mesh(new THREE.ShapeGeometry(sh), P.pink, parent);
  o.scale.setScalar(s);
  o.position.set(x, y, z);
  return o;
}
for (let i = 0; i < 5; i++) {
  const g = new THREE.Group();
  g.position.set(-4 + i * 2, 4.3 + Math.sin(i) * 0.5, -3);
  g.rotation.set(0.1, 0.2, i * 0.21 - 0.4);
  box(0.65, 1, 0.04, P.porcelain, 0, 0, 0, g);
  heart(g, 0, -0.25, 0.03, 0.6);
  scene.add(g);
  cards.push(g);
}
const particles = [];
for (let i = 0; i < 32; i++) {
  const o = ball(
    0.025,
    i % 2 ? P.gold : P.pink,
    Math.sin(i * 3) * 8,
    1 + (i % 10) * 0.5,
    Math.cos(i * 2) * 7,
  );
  particles.push({ o, base: o.position.clone(), seed: i });
}
let lang =
    new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh",
  tiny = false,
  frozen = false,
  t = 0,
  completionShown = false;
const done = new Set();
const targetPos = new THREE.Vector3(),
  targetLook = new THREE.Vector3();
let tween = 0;
const strings = {
  zh: {
    brand: "Ruby · 仙境实验",
    title: "迟到也没关系。<br>茶会一直在六点。",
    intro: "走进疯帽子的花园。喝一口茶，让世界变大；按下怀表，把匆忙留在门外。",
    enter: "进入茶会",
    hint: "拖动旋转 · 滚动缩放 · 点击桌上物件",
    cup: "喝一口茶",
    watch: "停住时间",
    seat: "找到我的座位",
    reset: "重新开始",
    progress: "个奇遇已发现",
    cupMsg: "你变小了。原来，一杯茶也可以成为一整个世界。",
    watchMsg: "时间停在六点。今天，你不必赶上任何人。",
    seatMsg: "空着的椅子一直在等你。请坐，茶还温着。",
    invite: "这张请柬，属于你。",
    end: "你已经找到三场奇遇。留一点好奇心，下次茶会见。",
    close: "回到花园",
    again: "再喝一杯",
    prototype: "交互概念原型 · 3D 程序场景",
    normal: "恢复原来的大小",
    resume: "让时间继续",
  },
  en: {
    brand: "Ruby · Wonderland studies",
    title: "Late is lovely.<br>It is always six here.",
    intro:
      "Step into the Hatter’s garden. Sip the tea and watch the world grow. Leave the hurry at the gate.",
    enter: "Enter the garden",
    hint: "Drag to orbit · Scroll to zoom · Select an object",
    cup: "Sip the tea",
    watch: "Pause time",
    seat: "Find my seat",
    reset: "Start again",
    progress: "curiosities discovered",
    cupMsg: "You are smaller. A single teacup can hold a whole world.",
    watchMsg:
      "Six o’clock, forever. There is no one you need to catch up with.",
    seatMsg: "The empty chair was waiting for you. Sit. The tea is still warm.",
    invite: "An invitation, just for you.",
    end: "You found all three curiosities. Save a little wonder for the next tea party.",
    close: "Back to the garden",
    again: "Another cup",
    prototype: "Interactive concept · Procedural 3D scene",
    normal: "Return to your size",
    resume: "Resume time",
  },
};
const studio = setupCupStudio({
  ...hero,
  interactive,
  register,
  focus() {
    document.body.classList.add("started");
    document.querySelector(".intro").inert = true;
    resize();
    tiny = false;
    activeMessage = null;
    text();
    targetPos.set(-1.4, 3.92, 4.35);
    targetLook.set(-2.4, 2.62, 1.1);
    tween = 1;
  },
});
const chapter = setupNextChapter({ done, usingImport: studio.usingImport });
function text() {
  chapter.translate(lang);
  studio.translate(lang);
  const s = strings[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = s[el.dataset.i18n];
  });
  document.querySelector("#count").textContent =
    `${done.size} / 3 ${s.progress}`;
  document.querySelector("#cup").textContent = tiny ? s.normal : s.cup;
  document.querySelector("#watch").textContent = frozen ? s.resume : s.watch;
  document.querySelector("#lang").textContent = lang === "zh" ? "EN" : "中文";
  document.querySelector("#state").textContent = activeMessage
    ? s[activeMessage]
    : "";
  canvas.setAttribute("aria-label", s.hint);
  document.title =
    lang === "en" ? "A Seat at Wonderland | Ruby Chan" : "六点茶会 · Ruby Chan";
  textButtons();
}
let activeMessage;
function notify(key) {
  activeMessage = key;
  document.querySelector("#state").textContent = strings[lang][key];
}
let invitationTimer;
function mark(id) {
  done.add(id);
  document.querySelector(`[data-action="${id}"]`).classList.add("visited");
  text();
  if (done.size === 3 && !completionShown) {
    completionShown = true;
    invitationTimer = setTimeout(() => {
      if (done.size === 3 && !document.querySelector("dialog[open]"))
        document.querySelector("#invitation").showModal();
    }, 900);
  }
}
function action(id, hit) {
  document.body.classList.add("started");
  resize();
  document.querySelector(".intro").inert = true;
  mark(id);
  if (id === "cup") {
    const featured = hit?.featured || (!hit && studio.usingImport());
    tiny = !tiny;
    targetPos.set(
      ...(tiny
        ? featured
          ? [-2.2, 2.93, 2.55]
          : [2.9, 3.2, 5.2]
        : [13, 11, 17]),
    );
    targetLook.set(
      ...(tiny ? (featured ? [-2.5, 2.67, 1.1] : [-1, 2.7, 0]) : [0, 2, 0]),
    );
    tween = 1;
    notify(tiny ? "cupMsg" : "normal");
  }
  if (id === "watch") {
    frozen = !frozen;
    notify(frozen ? "watchMsg" : "resume");
    document.body.classList.toggle("time-paused", frozen);
  }
  if (id === "seat") {
    const { x, z, rot } = hit?.seat ?? { x: 5.3, z: 0, rot: -Math.PI / 2 };
    tiny = false;
    targetPos.set(x, 3.95, z);
    targetLook.set(x + 4.8 * Math.sin(rot), 2.38, z + 4.8 * Math.cos(rot));
    tween = 1;
    notify("seatMsg");
  }
  textButtons();
}
function textButtons() {
  controls.minDistance = tiny ? 1.35 : 3;
  document.querySelector("#cup").setAttribute("aria-pressed", String(tiny));
  document.querySelector("#watch").setAttribute("aria-pressed", String(frozen));
  document.querySelector("#cup").textContent =
    strings[lang][tiny ? "normal" : "cup"];
  document.querySelector("#watch").textContent =
    strings[lang][frozen ? "resume" : "watch"];
}
document
  .querySelectorAll("[data-action]")
  .forEach((b) => b.addEventListener("click", () => action(b.dataset.action)));
document.querySelector("#enter").addEventListener("click", () => {
  document.body.classList.add("started");
  resize();
  document.querySelector(".intro").inert = true;
  targetPos.set(10, 7, 13);
  targetLook.set(0, 2, 0);
  tween = 1;
});
document.querySelector("#lang").addEventListener("click", () => {
  lang = lang === "zh" ? "en" : "zh";
  text();
});
function reset() {
  clearTimeout(invitationTimer);
  chapter.reset();
  activeMessage = null;
  start = null;
  done.clear();
  tiny = false;
  frozen = false;
  completionShown = false;
  document.querySelector(".intro").inert = false;
  document.body.classList.remove("started", "time-paused");
  resize();
  document
    .querySelectorAll(".visited")
    .forEach((e) => e.classList.remove("visited"));
  targetPos.set(13, 11, 17);
  targetLook.set(-2, 2, 0);
  tween = 1;
  text();
  if (document.querySelector("#invitation").open)
    document.querySelector("#invitation").close();
}
document
  .querySelectorAll("[data-reset]")
  .forEach((b) => b.addEventListener("click", reset));
document.querySelector("#close").onclick = () =>
  document.querySelector("#invitation").close();
const ray = new THREE.Raycaster(),
  pointer = new THREE.Vector2();
let start;
canvas.addEventListener("pointerdown", (e) => {
  start = e.isPrimary ? [e.clientX, e.clientY] : null;
  tween = 0;
});
canvas.addEventListener("pointercancel", () => {
  start = null;
});
canvas.addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse" || e.buttons) return;
  const rect = canvas.getBoundingClientRect();
  pointer.set(
    ((e.clientX - rect.left) / rect.width) * 2 - 1,
    1 - ((e.clientY - rect.top) / rect.height) * 2,
  );
  ray.setFromCamera(pointer, camera);
  canvas.style.cursor = ray.intersectObjects(interactive).length
    ? "pointer"
    : "grab";
});
canvas.addEventListener("pointerup", (e) => {
  if (!start || Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 6)
    return;
  const r = canvas.getBoundingClientRect();
  pointer.set(
    ((e.clientX - r.left) / r.width) * 2 - 1,
    (-(e.clientY - r.top) / r.height) * 2 + 1,
  );
  ray.setFromCamera(pointer, camera);
  const hits = ray.intersectObjects(interactive);
  if (hits.length) {
    const hit = hits[0].object.userData;
    action(hit.action, hit);
  }
  start = null;
});
function resize() {
  const w = innerWidth,
    h = innerHeight;
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.fov = w / h < 0.8 ? Math.min(76, 47 + (0.8 - w / h) * 66) : 40;
  if (w / h < 0.8 && !document.body.classList.contains("started")) {
    camera.setViewOffset(w, h, 0, -h * 0.095, w, h);
  } else {
    camera.clearViewOffset();
  }
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();
text();
if (new URLSearchParams(location.search).get("cup") === "tripo")
  document.querySelector("#cup-studio").showModal();
else if (new URLSearchParams(location.search).get("next") === "holymolly")
  chapter.open();
let lastFrame = performance.now();
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function animate() {
  requestAnimationFrame(animate);
  const now = performance.now();
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;
  if (!frozen && !reduced) t += dt;
  cards.forEach((o, i) => {
    o.position.y = 4.5 + Math.sin(t * 0.4 + i) * 0.24;
    o.rotation.z = Math.sin(t * 0.3 + i) * 0.15;
  });
  particles.forEach(({ o, base, seed }) => {
    o.position.y = base.y + Math.sin(t * 0.6 + seed) * 0.3;
  });
  pot.rotation.z = -0.1 + Math.sin(t * 0.4) * 0.025;
  if (tween) {
    const a = reduced ? 1 : 1 - Math.exp(-dt * 3);
    camera.position.lerp(targetPos, a);
    controls.target.lerp(targetLook, a);
    if (camera.position.distanceTo(targetPos) < 0.02) tween = 0;
  }
  controls.update();
  renderer.render(scene, camera);
}
animate();
window.addEventListener("error", (e) => {
  document.querySelector("#state").textContent = e.message;
});
