// Stage validity + clearability tests (#56). Run: node --test tests/
// Uses the real game.js (see load-game.js); the "bot" plays through the real tick().
const test = require("node:test");
const assert = require("node:assert");
const { loadGame } = require("./load-game");

const DIRS = [{ x: 1, y: 0 }, { x: -1, y: 0 }, { x: 0, y: 1 }, { x: 0, y: -1 }];
const key = (g, x, y) => y * g.stage.cols + x;

// ---------------------------------------------------------------- structure
test("스테이지 표: 튜토리얼 + 1~23, id 연속, 기존 1~13 값 보존", () => {
  const g = loadGame();
  assert.strictEqual(g.STAGES.length, 24);
  g.STAGES.slice(1).forEach((s, i) => assert.strictEqual(s.id, i + 1));
  // 0.6.7 값 그대로 (판 크기, tick, 과일 수, 동시 과일, 이동, 판 채우기)
  const old = {
    1: [20, 220, 5, 1, false], 2: [20, 218, 6, 1, false], 3: [20, 216, 7, 1, false], 4: [20, 213, 8, 3, false],
    5: [20, 211, 10, 3, false], 6: [20, 209, 12, 5, false], 7: [20, 207, 14, 5, true], 8: [20, 205, 16, 5, true],
    9: [20, 203, 18, 8, true], 10: [20, 201, 20, 8, true],
    11: [6, 300, null, 1, false], 12: [8, 270, null, 1, false], 13: [10, 250, null, 1, false],
  };
  for (const [n, [k, tick, apples, spawn, moves]] of Object.entries(old)) {
    const s = g.STAGES[n];
    assert.deepStrictEqual(JSON.stringify([s.cols, s.tick, s.clearAfterApples, s.spawnCount, s.fruitMoves]), JSON.stringify([k, tick, apples, spawn, moves]), "stage " + n);
    assert.strictEqual(s.rows, k);
    assert.strictEqual(s.walls.length, 0, "stage " + n + " 벽 없음");
  }
  assert.strictEqual(JSON.stringify(g.CHOICE_STAGES), "[0,1,11]");
});

test("속도는 스테이지가 올라도 느려지지 않는다(판 채우기 제외)", () => {
  const g = loadGame();
  for (let n = 2; n <= 21; n++) {
    if (n >= 11 && n <= 13) continue;
    const prev = n === 14 ? 10 : n - 1;
    assert.ok(g.STAGES[n].tick <= g.STAGES[prev].tick, `stage ${n}`);
    assert.ok(g.STAGES[n].tick >= g.STAGES[prev].tick * 0.95, `stage ${n}: 한 번에 5% 넘게 빨라지지 않는다`);
  }
});

for (let idx = 1; idx < 24; idx++) {
  test(`스테이지 ${idx}: 맵이 유효하고 시작·먹이 칸이 막히지 않는다`, () => {
    const g = loadGame(idx);
    g.loadStage(idx);
    const st = g.stage;
    // 벽 사각형: 정수, 판 안, 겹침 없음
    const seen = new Set();
    for (const [x, y, w, h] of st.walls) {
      assert.ok([x, y, w, h].every(Number.isInteger) && w > 0 && h > 0, "정수 사각형");
      assert.ok(x >= 0 && y >= 0 && x + w <= st.cols && y + h <= st.rows, "판 밖");
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const k = (y + j) * st.cols + x + i;
        assert.ok(!seen.has(k), "벽 겹침");
        seen.add(k);
      }
    }
    assert.strictEqual(g.wallSet.size, seen.size);
    // 뱀 몸·진행 방향 앞 4칸은 벽이 아니다 (시작 직후 바로 죽지 않는다)
    const head = g.snake[0];
    for (const s of g.snake) assert.ok(!g.wallSet.has(key(g, s.x, s.y)), "뱀이 벽 위");
    for (let i = 1; i <= 4; i++) {
      const ax = head.x + g.dir.x * i, ay = head.y + g.dir.y * i;
      assert.ok(ax >= st.cols || !g.wallSet.has(key(g, ax, ay)), "머리 앞칸이 막힘");
    }
    // 빈칸(벽 아님)이 전부 머리에서 닿는다 — 갇힌 칸 없음
    const reach = new Set([key(g, head.x, head.y)]);
    const q = [head];
    while (q.length) {
      const c = q.shift();
      for (const d of DIRS) {
        const x = c.x + d.x, y = c.y + d.y;
        if (x < 0 || y < 0 || x >= st.cols || y >= st.rows) continue;
        const k = key(g, x, y);
        if (g.wallSet.has(k) || reach.has(k)) continue;
        reach.add(k); q.push({ x, y });
      }
    }
    assert.strictEqual(reach.size, st.cols * st.rows - g.wallSet.size, "닿지 못하는 칸이 있다");
    // 먹이: 벽·뱀 위에 놓이지 않고, 정해진 개수가 놓인다
    for (let t = 0; t < 200; t++) {
      g.loadStage(idx);
      assert.strictEqual(g.foods.length, st.spawnCount);
      for (const f of g.foods) {
        assert.ok(!g.wallSet.has(key(g, f.x, f.y)), "먹이가 벽 위");
        assert.ok(!g.snake.some((s) => s.x === f.x && s.y === f.y), "먹이가 뱀 위");
      }
    }
    // 목표를 채울 칸이 충분하다
    const free = st.cols * st.rows - g.wallSet.size;
    if (st.fillBoard) assert.ok(free > st.snakeLen && free % 2 === 0, "판 채우기: 짝수 칸");
    else assert.ok(free - st.snakeLen > st.clearAfterApples + st.spawnCount, "칸 부족");
  });
}

// ---------------------------------------------------------------- bot play
// Bot: BFS to the nearest fruit through free cells, but only steps that still leave a
// route to the tail afterwards; otherwise the move with most reachable room.
function neighbors(g, c) {
  const st = g.stage, out = [];
  for (const d of DIRS) {
    const x = c.x + d.x, y = c.y + d.y;
    if (x >= 0 && y >= 0 && x < st.cols && y < st.rows && !g.wallSet.has(key(g, x, y))) out.push({ x, y, d });
  }
  return out;
}
function bfs(g, from, blocked, isGoal) {
  const dist = new Map([[key(g, from.x, from.y), 0]]);
  const q = [from];
  let found = null;
  while (q.length) {
    const c = q.shift();
    const dc = dist.get(key(g, c.x, c.y));
    if (!found && isGoal(c)) found = dc;
    for (const n of neighbors(g, c)) {
      const k = key(g, n.x, n.y);
      if (dist.has(k) || blocked.has(k)) continue;
      dist.set(k, dc + 1); q.push(n);
    }
  }
  return { dist: found, size: dist.size };
}
function botStep(g) {
  const head = g.snake[0], len = g.snake.length;
  const body = new Set(g.snake.slice(0, len - 1).map((s) => key(g, s.x, s.y))); // tail tip frees up
  const foodAt = new Set(g.foods.map((f) => key(g, f.x, f.y)));
  const cands = neighbors(g, head).filter((n) => !body.has(key(g, n.x, n.y)) && !(n.d.x === -g.dir.x && n.d.y === -g.dir.y));
  let best = null;
  for (const n of cands) {
    const nk = key(g, n.x, n.y);
    const ate = foodAt.has(nk);
    // body after this move (the tail tip stays only if the snake grows)
    const blocked = new Set(g.snake.slice(0, ate ? len : len - 1).map((s) => key(g, s.x, s.y)));
    blocked.delete(nk);
    const r = bfs(g, n, blocked, (c) => foodAt.has(key(g, c.x, c.y)));
    const room = r.size;
    const total = (room >= len + 2 ? 0 : 1000 - room) + (ate ? -1 : r.dist === null ? 500 : r.dist);
    if (!best || total < best.total) best = { n, total };
  }
  return best && best.n.d;
}

function playApples(idx, seed) {
  const g = loadGame(seed);
  g.setStageIndex(idx);
  g.loadStage(idx);
  g.setPlaying();
  const limit = 20000;
  for (let t = 0; t < limit; t++) {
    if (g.state !== g.STATE.PLAYING) return { ok: g.state === g.STATE.STAGE_CLEAR, ticks: t, state: g.state, apples: g.applesEaten };
    const d = botStep(g);
    if (!d) return { ok: false, ticks: t, state: "stuck", apples: g.applesEaten };
    g.setDir(d);
    g.tick();
    // moving fruit drifts every 4 ticks (same ratio as the game)
    if (g.stage.fruitMoves && t % 4 === 3) g.moveFruits();
  }
  return { ok: false, ticks: limit, state: "timeout", apples: g.applesEaten };
}

for (let idx = 1; idx <= 21; idx++) {
  if (idx >= 11 && idx <= 13) continue;
  test(`스테이지 ${idx}: 봇이 실제 tick() 으로 클리어한다 (시드 10개)`, () => {
    for (const seed of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      const r = playApples(idx, seed);
      assert.ok(r.ok, `seed ${seed}: ${JSON.stringify(r)}`);
    }
  });
}

// ---------------------------------------------------------------- fill stages
// Hamiltonian cycle through every free cell that contains the start body: following it
// can never collide, so the snake always reaches full length.
function findCycle(g, maxNodes = 5e6) {
  const st = g.stage, n = st.cols * st.rows;
  const free = [];
  for (let i = 0; i < n; i++) if (!g.wallSet.has(i)) free.push(i);
  const [head, mid, tail] = g.snake.map((s) => key(g, s.x, s.y));
  const nbrs = (k) => {
    const x = k % st.cols, y = Math.floor(k / st.cols), r = [];
    for (const d of DIRS) {
      const a = x + d.x, b = y + d.y;
      if (a >= 0 && b >= 0 && a < st.cols && b < st.rows && !g.wallSet.has(b * st.cols + a)) r.push(b * st.cols + a);
    }
    return r;
  };
  const adj = new Map(free.map((k) => [k, nbrs(k)]));
  const visited = new Set([head, mid]); // tail is entered only as the final cell
  const path = [head];
  let nodes = 0;
  // Hamiltonian path head -> ... -> tail over free cells minus mid (mid sits between tail and head)
  const remaining = () => free.length - visited.size - 1; // minus tail
  function connected(from) {
    const seen = new Set([from]), q = [from];
    let cnt = 0;
    while (q.length) {
      const c = q.pop();
      for (const m of adj.get(c)) {
        if (seen.has(m) || (visited.has(m) && m !== tail)) continue;
        seen.add(m); q.push(m);
        if (m !== tail) cnt++;
      }
    }
    return seen.has(tail) && cnt === remaining();
  }
  function dfs(cur) {
    if (++nodes > maxNodes) throw new Error("search budget");
    if (remaining() === 0) return adj.get(cur).includes(tail);
    const cand = adj.get(cur).filter((k) => !visited.has(k) && k !== tail);
    const scored = cand.map((k) => ({ k, c: adj.get(k).filter((m) => !visited.has(m)).length })).sort((a, b) => a.c - b.c);
    for (const { k } of scored) {
      visited.add(k); path.push(k);
      let ok = true;
      for (const m of adj.get(k)) {
        if (visited.has(m) || m === tail) continue;
        const avail = adj.get(m).filter((o) => !visited.has(o) || o === tail || o === k).length;
        if (avail < 2) { ok = false; break; }
      }
      if (ok && connected(k) && dfs(k)) return true;
      visited.delete(k); path.pop();
    }
    return false;
  }
  // tail may be entered only as the final cell
  if (!dfs(head)) return null;
  return [...path, tail, mid]; // cycle order: head ... last, tail, mid, (back to head)
}

for (const idx of [11, 12, 13, 22, 23]) {
  test(`스테이지 ${idx}: 판 채우기 — 모든 칸을 지나는 고리가 있고 따라가면 클리어한다`, () => {
    const g = loadGame(7);
    g.setStageIndex(idx);
    g.loadStage(idx);
    g.setPlaying();
    const cycle = findCycle(g);
    assert.ok(cycle, "모든 칸을 한 번씩 지나는 고리를 못 찾음");
    assert.strictEqual(cycle.length, g.stage.cols * g.stage.rows - g.wallSet.size);
    const pos = new Map(cycle.map((k, i) => [k, i]));
    const st = g.stage;
    for (let t = 0; t < 20000 && g.state === g.STATE.PLAYING; t++) {
      const h = g.snake[0], hk = key(g, h.x, h.y);
      const nk = cycle[(pos.get(hk) + 1) % cycle.length];
      g.setDir({ x: (nk % st.cols) - h.x, y: Math.floor(nk / st.cols) - h.y });
      g.tick();
    }
    // the last stage ends the run (gameOver(true)) instead of entering STAGE_CLEAR
    const want = idx === g.STAGES.length - 1 ? g.STATE.OVER : g.STATE.STAGE_CLEAR;
    assert.strictEqual(g.state, want, `len ${g.snake.length}/${cycle.length} head ${JSON.stringify(g.snake[0])} dir ${JSON.stringify(g.dir)}`);
    assert.strictEqual(g.snake.length, g.stage.cols * g.stage.rows - g.wallSet.size);
  });
}

test("벽에 부딪히면 게임 끝, 과일은 벽을 지나지 않는다", () => {
  const g = loadGame(3);
  g.setStageIndex(15); g.loadStage(15); g.setPlaying();
  // 머리를 벽 바로 앞(왼쪽)에 놓고 벽 쪽으로 직진
  const wall = [...g.wallSet][0];
  const wx = wall % g.stage.cols, wy = Math.floor(wall / g.stage.cols);
  assert.ok(g.wouldHit({ x: wx, y: wy }));
  assert.ok(!g.wouldHit({ x: 0, y: 0 }));
  // 이동 과일: 머리 건너 벽 뒤에 있어도 벽 칸으로 들어가지 않는다
  g.foods.length = 0;
  g.foods.push({ x: wx, y: wy - 1, px: wx, py: wy - 1 });
  for (let i = 0; i < 40; i++) {
    g.moveFruits();
    for (const f of g.foods) assert.ok(!g.wallSet.has(f.y * g.stage.cols + f.x));
  }
});
