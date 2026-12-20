# simplegame-snakegame

A small, cozy snake game built as a study project. Plain HTML + Canvas + JS — no build step. Deployed to GitHub Pages on every push to `main`.

▶ **Play:** https://genishs.github.io/simplegame-snakegame/

---

## Table of contents
- [About](#about)
- [Play](#play)
- [Controls](#controls)
- [Running locally](#running-locally)
- [Project layout](#project-layout)
- [Versioning roadmap](#versioning-roadmap)
- [Team & process](#team--process)
- [Documents](#documents)
- [Contributing](#contributing)

## About

This is a study project that grows incrementally from `v0.1` to `v1.0`. The version curve is intentional:

- **v0.1 – v0.2** — bare-bones playable snake, deployment proven on GitHub Pages
- **v0.3 – v0.x** — gameplay slices land one version at a time (stages, visuals, sound, etc.)
- **v1.0** — reached *only* when the **아기자기 (cute, cozy)** graphic identity feels finished

The game targets a calm, friendly tone. Early stages are deliberately easy; difficulty ramps later.

## Play

Open the live site and press **Space** to start.

## Controls

| Key | Action |
|---|---|
| ← → / A D | Turn left / Turn right |
| Space | Start / Pause / Restart |
| Esc | Skip tutorial (only on the tutorial stage) |
| 1 / 2 / 3 | 시작 화면에서 튜토리얼 / 바로 시작 / 11 스테이지부터 시작 선택 |

Your best score is stored in `localStorage` under the key `snake-best`. The Android app also keeps a copy in its private `SharedPreferences` (so a force-stop right after game over does not lose it) and uses the higher of the two.

## Running locally

There is no build step. Just open `index.html` in any modern browser:

```sh
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

Or serve it with any static server if you want to test on a phone over LAN:

```sh
python -m http.server 8000
# then visit http://localhost:8000
```

## Project layout

```
.
├── index.html              # Page shell
├── style.css               # Visual styling (cozy palette)
├── game.js                 # Game loop, state, rendering; GAME_VERSION (single source of truth)
├── HISTORY.md              # Full version history with rationale
├── README.md               # This file
├── RELEASING.md            # Store release procedure (Android)
├── android/                # Android WebView shell (packages the 3 web files at build time)
├── .github/workflows/
│   └── deploy.yml          # Builds and publishes to GitHub Pages
└── docs/
    ├── HARNESS.md          # Team structure & responsibilities
    ├── WORKFLOW.md         # Branch strategy, PR flow, release process
    ├── design/STYLE.md     # Design tokens & "아기자기" style guide
    └── specs/v0.X.md       # Per-version functional specs
```

## Versioning roadmap

Versions advance one slice at a time. The number lives in one place, `const GAME_VERSION` at the top of `game.js`: the page's version label is filled from it, and the Android build derives `versionName`/`versionCode` from it. Each version also gets a `HISTORY.md` heading.

| Version | Focus | Status |
|---|---|---|
| v0.1 | Initial canvas game + Pages deploy | ✅ |
| v0.2 | Deployment + play-through verified | ✅ |
| v0.3 | Cute snake graphic eating an apple | ✅ |
| v0.4 | 5×5 tutorial stage, first "Stage" concept | ✅ |
| v0.5 | Tutorial: slower, non-punishing, skippable | ✅ |
| v0.5.1 | Difficulty tuning + Stage 2/3 data | ✅ |
| v0.5.2 | Connected snake body + egg-shape head + eat squash | ✅ |
| v0.5.3 | Digestion bulge flowing head → tail | ✅ |
| v0.5.4 | Left/right rotation input + mobile portrait controls | ✅ |
| v0.5.5 | Hotfix: canvas tap fallback + BLOCKED recovery + media query relaxation | ✅ |
| v0.5.6 | Tutorial choice screen + 3-2-1 countdown | ✅ |
| v0.5.7 | UI scaling, difficulty curve, Korean UI, wiggle, help screen | ✅ |
| v0.5.8 | Smooth movement via render-only tween interpolation | ✅ |
| v0.5.9 | Calmer digestion wiggle + head ambient (tongue flick, yawn) | ✅ |
| v0.6.0 | 다중·이동 과일 + 스테이지 St4~7 확장 (St7 엔드리스) | ✅ |
| v0.6.1 | 이동 과일 먹기 버그 수정 (swap pass-through) | ✅ |
| v0.6.2 | 백그라운드 복귀·가로 화면·터치 안내 버그 패치 + 안드로이드 셸 정비 (R8, versionCode 60201) | ✅ |
| v0.6.3 | 웹 페이지 제목을 스토어·런처 이름 「심플 스네이크」로 통일 (웹은 바로, 안드로이드는 다음 출시 — versionCode 60301) | ✅ |
| v0.6.4 | 둥근 몸 곡선 + 경로를 따라 미끄러지는 이동 + 볼록하게 부풀었다 흐려지는 소화 (웹은 바로, 안드로이드는 다음 출시 — versionCode 60401) | ✅ |
| v0.6.5 | 소화 덩어리 그리기 비용 줄이기, 좁은 세로 화면 넘침 수정, 앱 최고점 즉시 저장 (웹은 바로, 안드로이드는 다음 출시 — versionCode 60501) | ✅ |
| v0.6.6 | 스테이지 곡선 재설계 — 속도 1%씩, 1~10 과일 수 증가, 11~13 판 채우기 + 모든 스테이지 클리어, 「11 스테이지부터 시작」 (웹은 바로, 안드로이드는 다음 출시 — versionCode 60601) | ✅ |
| v0.6.7 | 판 채우기 스테이지(11~13) 속도를 300·270·250ms로 늦춤 (웹은 바로, 안드로이드는 다음 출시 — versionCode 60701) | ✅ |
| v0.7.0 | 스테이지 14~23 추가 — 돌벽(장애물) 도입, 14~21 벽 있는 20×20, 22~23 벽 있는 판 채우기, 마지막은 23 (웹은 바로, 안드로이드는 다음 출시 — versionCode 70001) | ✅ |
| v1.0 | Cozy graphic identity complete | reserved |

See `HISTORY.md` for the full ledger.

## Team & process

Work is organized through four parts. Each part has a Lead (architecture/decisions) and a teammate (execution):

| Part | Lead | Teammate |
|---|---|---|
| Planning | `planning-lead` | `planner` |
| Development | `dev-lead` | `developer` |
| Design | `design-lead` | `designer` |
| SCM | `scm-lead` | `scm` |

Detailed responsibilities and the collaboration flow live in [`docs/HARNESS.md`](docs/HARNESS.md).

The branch and PR flow lives in [`docs/WORKFLOW.md`](docs/WORKFLOW.md). Short version: development happens on `feature/v0.X-<slug>` branches; SCM teammate reviews; SCM Lead merges to `main`; Pages deploys automatically.

## Documents

- [`HISTORY.md`](HISTORY.md) — version history with rationale
- [`docs/HARNESS.md`](docs/HARNESS.md) — team structure, who decides what
- [`docs/WORKFLOW.md`](docs/WORKFLOW.md) — branches, PRs, releases, deploy
- [`docs/design/STYLE.md`](docs/design/STYLE.md) — design tokens, "아기자기" palette and motion (added with v0.3)
- [`docs/specs/`](docs/specs/) — per-version specs

## Tests

`node --test tests/*.test.js` (Node 20+, no dependencies) — loads the real `game.js` and checks that every stage's map is valid and clearable (docs/specs/v0.7.0.md §4).

## Contributing

1. Read `docs/WORKFLOW.md`
2. Create a branch: `git checkout -b feature/v0.X-<slug>`
3. Make focused commits; update `GAME_VERSION` in `game.js` and `HISTORY.md`
4. `gh pr create` targeting `main`; reference the spec in the PR body
5. SCM teammate reviews; SCM Lead merges and tags
