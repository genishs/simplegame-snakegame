// Loads the real game.js in a Node vm with a throw-away DOM stub, so tests can drive
// the same STAGES / tick() / placeFood() the browser runs. No dependencies.
const fs = require("fs");
const path = require("path");
const vm = require("vm");

function makeStub() {
  const store = {};
  const stub = new Proxy(function () {}, {
    get(_, k) {
      if (k in store) return store[k];
      if (k === "getBoundingClientRect") return () => ({ width: 400, height: 400 });
      if (k === "classList") return { add() {}, remove() {}, toggle() {}, contains: () => false };
      if (k === "style") return { setProperty() {} };
      if (k === "getContext") return () => makeStub();
      if (k === "querySelectorAll") return () => [];
      if (k === Symbol.toPrimitive) return () => 0;
      return () => stub;
    },
    set(_, k, v) { store[k] = v; return true; },
    apply() { return stub; },
  });
  return stub;
}

// seed: deterministic Math.random (mulberry32) so every run plays the same
function loadGame(seed = 1) {
  let a = seed >>> 0;
  const rnd = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ls = {};
  const sandbox = {
    document: { getElementById: () => makeStub(), querySelector: () => makeStub(), documentElement: makeStub(),
      addEventListener() {}, activeElement: null, hidden: false },
    window: { devicePixelRatio: 1, addEventListener() {}, matchMedia: () => ({ matches: false }) },
    localStorage: { getItem: (k) => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); } },
    performance: { now: () => 0 },
    requestAnimationFrame() {},
    Math: Object.create(Math, { random: { value: rnd } }),
    console,
  };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  const src = fs.readFileSync(path.join(__dirname, "..", "game.js"), "utf8");
  // top-level const/let are not globals in a vm context; export what the tests need
  const exp = `;globalThis.__g = {
    STAGES, STATE, CHOICE_STAGES, stageTick, GAME_VERSION,
    loadStage, tick, moveFruits, wouldHit,
    get stage() { return stage; }, get snake() { return snake; }, get foods() { return foods; },
    get applesEaten() { return applesEaten; }, get state() { return state; },
    get wallSet() { return wallSet; }, get dir() { return dir; },
    setDir(d) { dir = d; nextDir = d; }, setStageIndex(i) { stageIndex = i; },
    setPlaying() { state = STATE.PLAYING; },
  };`;
  vm.runInContext(src + exp, sandbox, { filename: "game.js" });
  return sandbox.__g;
}

module.exports = { loadGame };
