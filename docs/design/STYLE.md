# Style guide — 아기자기 (cute, cozy)

The single source of truth for every visual decision. If a value isn't in this file, it shouldn't appear in `style.css` or `game.js`.

## Tone

Calm. Friendly. A little bit warm. Not aggressive, not arcadey. Pastel over saturated, rounded over sharp.

## Palette

| Token | Hex | Role |
|---|---|---|
| `--bg-page` | `#fdf6ec` | Page background (warm cream) |
| `--bg-board` | `#fff4dc` | Canvas board background (soft butter) |
| `--grid-line` | `rgba(120, 90, 60, 0.06)` | Subtle grid lines on the board |
| `--border-board` | `#e6c9a3` | Canvas border (warm tan) |
| `--text-strong` | `#3b2a1a` | HUD numerics, titles |
| `--text-muted` | `#8a7460` | Hints, secondary text |
| `--accent` | `#f4a261` | HUD accents (warm orange) |
| `--snake-body` | `#7cc47c` | Snake body (soft sage green) |
| `--wall-body` / `--wall-top` | `#b8956a` / `#cfae86` | v0.7.0 stone wall block (warm clay, lighter top face). In `TOKEN.wallBody` / `TOKEN.wallTop`. Same warm family as `--border-board`, never gray. |
| `--snake-head` | `#6bb96b` | Snake head (one shade richer) |
| `--snake-shadow` | `rgba(60, 100, 60, 0.18)` | Inner shadow on segments |
| `--apple-body` | `#ef6f6c` | Apple red (warm coral, not fire) |
| `--apple-highlight` | `rgba(255, 255, 255, 0.55)` | Apple gloss |
| `--apple-leaf` | `#7ac74f` | Apple leaf (slightly brighter green) |
| `--apple-stem` | `#5d3a1c` | Apple stem (warm brown) |
| `--mask-outside` | `rgba(120, 90, 60, 0.18)` | Area outside the active stage (tutorial spotlight) |
| `--stage-label` | `#8a7460` | "Stage: ..." HUD label color |

## Geometry tokens

| Token | Value | Use |
|---|---|---|
| `--radius-cell` | `5px` | Snake segment corner radius |
| `--radius-ui` | `12px` | Panels, overlay card, buttons (if any) |
| `--cell` | `20px` | Logical cell size on canvas (unchanged from v0.1) |

## Motion tokens

| Token | Value | Use |
|---|---|---|
| `--wobble-period` | `1200ms` | Idle apple wobble cycle |
| `--wobble-amp` | `1.5px` | Idle apple wobble amplitude |
| `--eat-pulse-dur` | `150ms` | Head pulse when eating an apple |
| `--eat-pulse-scale` | `1.10` | Head pulse peak scale |
| `--eat-squash-x` | `1.18` | Eat squash horizontal scale peak (v0.5.2) |
| `--eat-squash-y` | `0.88` | Eat squash vertical scale trough (v0.5.2) |
| `--eat-squash-dur` | `180ms` | Squash & stretch duration, runs concurrently with `--eat-pulse-dur` (v0.5.2) |
| `--sparkle-color` | `#fff4b8` | Optional sparkle tint (warm cream-yellow); reserved, not used as primary in v0.5.2 |
| `--sparkle-count` | `3` | Sparkle dot count if used as secondary |
| `--sparkle-radius` | `1.2px` | Sparkle dot radius |
| `--sparkle-dur` | `220ms` | Sparkle fade duration |

## Snake illustration spec

- Body segment: rounded rectangle with `--radius-cell`, filled with `--snake-body`, with an inner shadow (1px down, `--snake-shadow`)
- Head segment: same shape filled with `--snake-head`; on the leading face, two white circles (radius 2.5px) with smaller black pupils (radius 1.2px). Eye placement rotates with direction so the snake is always facing the way it's moving.

> **Note:** The above is the v0.3/v0.4 spec. v0.5.2 supersedes the snake rendering with a connected body and a distinct head. See the next section.

## Snake illustration spec — v0.5.2 (connected body + distinct head)

The snake is no longer drawn as discrete squares. The body is a single continuous shape that bends smoothly through corners, and the head is rendered as a separate ellipse with a face.

### Set A — Head

| Token | Value | Reason |
|---|---|---|
| `--head-shape` | `ellipse` | Egg-shaped silhouette reads more "animal," less "tile." Snakes have elongated heads, not perfect circles. |
| `--head-length` | `--cell` × 1.10 | Slightly longer than a cell along the facing axis so the head visually leads the body. |
| `--head-width` | `--cell` × 0.92 | Slightly narrower than a cell across the facing axis, reinforcing the egg shape. |
| `--head-fill` | `--snake-head` | Keep existing sage-green head tone (continuity with v0.3). |
| `--head-eye-radius` | `2.5px` | Same as v0.3 — already feels right for 20px cells. |
| `--head-eye-offset-forward` | `--cell` × 0.18 | Eyes sit forward on the head, not centered, so the face has a clear "front." |
| `--head-eye-offset-side` | `--cell` × 0.22 | Side-by-side spacing for two eyes flanking the centerline. |
| `--head-pupil-radius` | `1.2px` | Same as v0.3. |
| `--head-pupil-color` | `#2a2018` | Soft near-black (matches `--text-strong` family, never pure `#000`). |
| `--head-mouth` | `tongue-tip only` | Decision: **pink tongue tip only, no open mouth.** A faint forked tongue-tip is cuter and less aggressive than an open mouth; cozy snakes don't gape. |
| `--head-tongue-color` | `#ef9aa6` | Soft warm pink, harmonizes with `--apple-body`. |
| `--head-tongue-length` | `3px` | Just a peek — extends from front of head along facing direction. |
| `--head-tongue-visibility` | `idle flicker, every 1600ms for 120ms` | Subtle life sign, never frantic. |
| `--head-rotation` | `direction vector` | Continue v0.3 behavior — rotate head sprite by the head's current `(dx, dy)` direction. No interpolation between ticks. |

Sources of cute: forward eyes + occasional tongue flick. No eyebrows, no cheeks — the silhouette does the work.

### Set B — Body curve technique

| Token | Value | Reason |
|---|---|---|
| `--body-technique` | `capsule stroke` | **Chosen.** A single `ctx.stroke()` along a polyline through every body-segment center, with `lineWidth = --body-thickness`, `lineCap = round`, `lineJoin = round`. One stroke per snake = O(N) cheap, no path triangulation, no fill self-intersection issues. |
| Rejected: path fill | — | A filled outline path would need both sides of the body computed and joined cleanly — fragile at sharp bends and 2–3× more vertex work for no visible gain at 20px cell scale. |
| `--body-thickness` | `--cell` × 0.86 | Slightly inset from cell edges so the body reads as a tube inside the grid, not as filling tiles. Matches the "1px padding" cozy rule used for apples. |
| `--body-fill` | `--snake-body` (stroke color) | Continuity. |
| `--body-linecap` | `round` | Makes the tail end naturally rounded with zero extra code. |
| `--body-linejoin` | `round` | Together with `quadraticCurveTo` at corners, eliminates visible cell-boundary kinks. |
| `--body-smoothing` | `quadraticCurveTo at every interior point` | Each interior segment center is used as the control point of a quadratic curve from the midpoint of the previous edge to the midpoint of the next edge — classic Catmull-Rom-lite. Cheap and visually smooth. |
| `--body-gradient` | `none in v0.5.2` | Keep body a single solid `--snake-body`. The head is a separate ellipse in `--snake-head`, so the two-tone identity from v0.3 is preserved without needing a per-segment gradient. Defer per-length gradient to v0.6+. |
| `--body-shadow` | `--snake-shadow`, offset y +1px, drawn as a second wider stroke first | Cheap depth without a real shadow pass. |

Reason for capsule stroke (one-liner): one stroke call per snake, geometry is just N points, and `lineJoin=round` already solves 80% of the smoothing problem before any curve math.

### Set C — Corner curves

| Token | Value | Reason |
|---|---|---|
| `--corner-radius` | `--cell` × 0.50 | Half a cell — the curve passes through the cell center and exits at the two adjacent edge midpoints. Visually unambiguous as a quarter-arc, never overshoots into the neighbor cell. |
| `--corner-detection` | `(prev.dx, prev.dy) != (next.dx, next.dy)` | A cell is a corner iff the incoming direction differs from the outgoing direction. Computed once per render by walking the body once (O(N)). |
| `--corner-implementation` | `quadraticCurveTo(cellCenter, edgeMidpointOut)` | Control point = cell center; endpoint = midpoint of the edge shared with the next cell. The previous `lineTo` already ends at the midpoint of the edge shared with the previous cell. This naturally produces a quarter-arc of radius `--cell` × 0.5 with no trig. |
| `--corner-tail-handling` | `tail cell does NOT round` | The last segment terminates with a straight `lineTo` to the tail center, then `round` linecap finishes it. Rounding the tail-adjacent corner caused a visible "pinch" in prototyping. The second-to-last segment IS still allowed to round if it's a corner. |
| `--corner-head-handling` | `head is drawn separately` | The body polyline ends one cell behind the head; the head ellipse covers the join. So the head-adjacent corner is always hidden under the head sprite — no special case needed. |

### Set D — Eat motion reinforcement

| Token | Value | Reason |
|---|---|---|
| **Primary** | `squash & stretch on head` | Squash communicates "bite" with body language — readable even with sound off, harmonizes with the existing pulse, and costs only a `ctx.scale()` on the already-transformed head. |
| **Secondary** | `sparkle (reserved, OFF by default in v0.5.2)` | Tokens defined for future use, but the v0.5.2 dev brief should ship squash-only. Adding sparkles on top risks "frantic," which violates the cozy rule. |
| `--eat-squash-x` | `1.18` | Stretches along facing direction as the head "lunges" into the apple. |
| `--eat-squash-y` | `0.88` | Squashes perpendicular to facing direction. Product (1.18 × 0.88 ≈ 1.04) keeps roughly conserved area so the head doesn't visibly grow. |
| `--eat-squash-dur` | `180ms` | Slightly longer than `--eat-pulse-dur` (150ms) so squash decays just after pulse — gives a soft "settle" feel rather than a hard snap. |
| Easing | `ease-out → ease-in` | Fast lunge, slow return. Same shape as pulse so they read as one motion. |
| Concurrency | `runs in parallel with --eat-pulse-*` | Pulse handles size, squash handles shape. They compose multiplicatively on the head transform. |

If sparkles are ever turned on (v0.6+ candidate): `--sparkle-count` dots at random angles around the apple's last position, each fading from `--sparkle-color` over `--sparkle-dur` with radius `--sparkle-radius`. Reserved tokens above.

### Performance budget (60fps check)

- Body polyline: 1 `beginPath` + N `lineTo`/`quadraticCurveTo` + 1 `stroke`. At max practical length 60, that's ~60 path commands plus one stroke per frame — well under the 1ms budget on any RAF-driven canvas at 400×400.
- Head: 1 ellipse + 2 eye circles + 2 pupil circles + (occasionally) 1 tongue path. ~6 draw calls per frame, constant.
- Corner detection: single O(N) walk during the same render pass that builds the polyline — no separate pass, no allocation per frame (reuse a single point array sized to max snake length at game start).
- Eat motion: pure transform math, no extra draws.
- Verdict: comfortably under frame budget at 60fps. No path caching needed for v0.5.2.

## Digestion bulge spec — v0.5.3 (apple traveling down the body)

Purely visual: when the snake eats an apple, a small ellipse "bulge" appears on the head and flows along the body polyline to the tail, then fades out. Game logic is unchanged — growth still happens instantly on the same tick the apple is consumed. The bulge is a cozy visual receipt, never a gameplay signal.

### Tokens

| Token | Value | Reason |
|---|---|---|
| `bulgeFlowSpeed` | `2.0` cells/sec (= 500ms per cell) | Slow enough to be readable and calm; matches Planning's recommended pace. Faster than this starts to feel "frantic," slower feels stuck. |
| `bulgeMaxScale` | `0.80` | Starting bulge size as a fraction of the head ellipse's short axis. 0.80 reads as "the snake just swallowed something noticeable" without overpowering the head silhouette. |
| `bulgeMinScale` | `0.60` | Bulge shrinks as it travels — visually says "being digested." Floor of 0.60 keeps the bulge still visible at the tail (below ~0.5 it disappears into the body thickness). |
| `bulgeFadeMs` | `200` | Once the bulge reaches the tail point, it fades out over 200ms. Same order as `--eat-squash-dur` (180ms) so the entire eat→digest→done arc reads as one soft motion sequence. |
| `bulgeFill` | `#d76461` | `--apple-body` (`#ef6f6c`) with each RGB channel scaled to ~90% — hue preserved, value dropped ~10%. Reads as "the apple, slightly darker because it's inside the snake now." |
| `bulgeAspect` | `1.15 : 1.0` (length : width, oriented along the body) | Slightly elongated along the direction of travel — matches the body's tube silhouette and reads as a peristaltic lump, not a floating dot. Length axis = body tangent at the bulge's current point; width axis = perpendicular to body, capped at `--body-thickness` × 0.95 so it never spills outside the body stroke. |
| `bulgeMaxConcurrent` | `8` | Cap on simultaneous active bulges. Eating 8+ apples within 4 seconds is rare; the cap exists to bound the per-frame draw cost and avoid array growth on edge cases. Excess bulges are dropped silently (visual only, no gameplay impact). |

### Position interpolation

Bulges share the body's geometry exactly. Each bulge stores a `progress` value in arc-length units along the same polyline the body stroke is drawn from. Per frame:

1. Advance `progress += bulgeFlowSpeed × cell × dt` (in pixels).
2. Walk the body polyline segments to find the segment containing `progress`.
3. Within a straight segment: **linear interpolation** between the two endpoints.
4. Within a corner cell: use the **same `quadraticCurveTo` control point** the body uses (`--corner-implementation`), and evaluate the quadratic Bezier at the local `t`. This reuses the existing corner math — no new curve type — so the bulge tracks the body exactly through bends, never cutting the corner or floating outside the stroke.

Tangent direction at the bulge's current point is the derivative of the same curve (straight segment direction, or Bezier derivative at `t` in corners). Used to orient the ellipse's long axis.

### Scale interpolation

`scale = lerp(bulgeMaxScale, bulgeMinScale, progressFraction)` where `progressFraction = travelledArcLength / totalBodyArcLength` at the moment of the bulge's spawn (snapshot at spawn so a growing snake doesn't retroactively stretch the curve). Linear lerp — eased curves felt over-designed in mental simulation; linear reads as steady digestion.

### Fade behavior

On reaching the tail point, the bulge enters fade state:
- **Alpha only** fades from 1.0 → 0.0 over `bulgeFadeMs` (linear).
- **Scale is held** at `bulgeMinScale` during fade — shrinking AND fading simultaneously looked "vanishing into thin air," whereas alpha-only reads as "absorbed."
- No sparkle, no secondary effect (per Planning).

### Drawing order per frame

1. Body shadow stroke (existing)
2. Body main stroke (existing)
3. **Bulge ellipses** (new, drawn on top of body stroke, under head)
4. Head ellipse + face (existing)
5. Apple, HUD (existing)

Bulges over body, under head — so when a fresh bulge spawns on the head it appears to emerge from underneath the head rather than overlapping it.

### Performance budget (60fps check)

Per frame added cost: up to 8 bulges × (1 polyline walk to find segment + 1 ellipse + 1 fill) ≈ 24 draw calls worst case, plus 8 short arc-length walks (each bounded by snake length / 8 on average). At max snake length 60 and 8 bulges this is ~80 extra arithmetic ops and 24 draw calls per frame — well inside the remaining frame budget after the v0.5.2 body+head cost. **No performance risk at 60fps.**

Payload impact: estimated +1.5–2.0KB in `game.js` (one small array, one update loop, one draw loop, one helper for Bezier point+tangent). Current 18.9KB → projected ~20.5–21.0KB, comfortably under the 50KB cap.

## Apple illustration spec

Composed entirely from canvas primitives — no external image:
1. **Body:** filled circle, radius ≈ `--cell` × 0.42, color `--apple-body`
2. **Highlight:** smaller ellipse top-left at 35% opacity, color `--apple-highlight`
3. **Stem:** 1.5px × 3px rectangle, color `--apple-stem`, top-center
4. **Leaf:** small leaf shape (two arcs) to the right of the stem, color `--apple-leaf`

The whole apple sits inside the cell with ~1px padding so it reads as a friendly object, not a tile fill.

## Motion behavior

- **Idle apple wobble:** the apple's center y oscillates by `--wobble-amp` over `--wobble-period` using a sine curve. Continuous, never resets between frames.
- **Eat pulse:** when the snake's head lands on the apple, the head segment scales up to `--eat-pulse-scale` over half the duration, then back to 1.0 over the other half (ease-in-out). The body does not pulse.
- **Background:** static. No motion. Cozy means calm — the board itself should not move.

## Stage spotlight (v0.4+)

When the active stage uses a smaller logical grid than the canvas (tutorial = 5×5 on a 20-cell canvas), the inactive cells are dimmed with `--mask-outside` so the active play area visually pops without changing canvas dimensions. The active area still uses `--bg-board`; the mask is a single overlay rectangle drawn AFTER the background and BEFORE the grid lines of the active area, so grid lines exist only inside the active area.

## What this version intentionally does NOT include

- No particle effects on eat (parked for later — sparkle tokens reserved, OFF in v0.5.2)
- No trail/afterimage on snake (parked)
- No background pattern besides the subtle grid (parked)
- No facial expression changes on death (parked — could be a nice v0.x touch)
- ~~**No digestion animation** (food traveling along the body) — explicitly deferred to v0.5.3, NOT in v0.5.2 scope~~ **Landed in v0.5.3** — see "Digestion bulge spec" section above.
- No per-length body gradient — defer to v0.6+; v0.5.2 keeps the body a solid `--snake-body` and relies on the separate head ellipse for two-tone identity

## Stage visual rule

Stages 1–3, when they arrive, MUST use this palette and motion profile exactly. Visual difficulty cues (cooler/darker palette, denser grid, obstacles) only appear from stage 4 onward. This is a hard user-set rule.

## v0.5.4 Mobile/Touch

Input model changes for v0.5.4: arrow keys are replaced with **left/right rotation only** on all platforms (desktop and mobile). Mobile portrait orientation adds three on-screen buttons. Mobile landscape and desktop hide the buttons and accept rotation via keyboard (Left/Right arrow or A/D) and via pointer clicks on the canvas (left half = rotate left, right half = rotate right). All visual tokens from v0.5.2/v0.5.3 (`--snake-body`, `--apple-body`, body capsule, bulge, etc.) are unchanged.

### Definition of "mobile" (single source of truth)

```css
@media (max-aspect-ratio: 1/1) and (hover: none) and (pointer: coarse) { /* mobile portrait — show bottom buttons */ }
```

- `(max-aspect-ratio: 1/1)` → portrait or square (height ≥ width). Landscape (`min-aspect-ratio: 1/1`) hides buttons regardless of device.
- `(hover: none) and (pointer: coarse)` → primary input is touch. Excludes desktops in a narrow portrait window (they keep keyboard).
- This combined query is the **only** branch point. No `max-width` breakpoint — width alone over-fires on resized desktop windows and under-fires on tablets in portrait.

For canvas viewport fit (always-on, not behind the media query): the canvas keeps its 400×400 pixel buffer; CSS sizes it with `width: min(100vw - 32px, 100vh - var(--mobile-controls-reserve), 400px)` and `aspect-ratio: 1 / 1`. On desktop and mobile landscape `--mobile-controls-reserve` is `0px`; in the mobile media query above it becomes `var(--mobile-controls-height) + var(--canvas-mobile-gap) + 32px` so the canvas never overlaps the button strip.

### 1. Mobile button tokens

| Token | Value | Reason |
|---|---|---|
| `--mobile-rotate-btn-size` | `72px` | Large primary action. Comfortably above the 44px accessibility minimum, and large enough that two thumbs hitting left/right at speed never miss. 72px also matches the visual weight of the snake head at default zoom, keeping the buttons proportionate to the game. |
| `--mobile-aux-btn-size` | `52px` | Smaller secondary action (Space toggle). Above 44px floor, but visibly subordinate to the rotate buttons so the eye reads "two primary, one auxiliary." |
| `--mobile-btn-radius` | `18px` | Rounded square (not full circle). Full circles compete with the apple's silhouette; rounded squares feel like "soft toys / wooden blocks," reinforcing 아기자기. `18px` is exactly `--mobile-rotate-btn-size / 4`, a calm proportion. |
| `--mobile-btn-bg-idle` | `#fff4dc` | Same as `--bg-board` — buttons read as "cut from the same cozy paper" as the play area. Not white, not gray. |
| `--mobile-btn-bg-pressed` | `#f4d9a8` | One step down toward `--border-board`. Warm, not muddy. Used during `:active` / `pointerdown`. |
| `--mobile-btn-bg-disabled` | `#f5ebd9` | Slightly desaturated cream. Used on the aux button when the game is in a state where Space has no effect (none currently, reserved). |
| `--mobile-btn-border` | `1px solid #e6c9a3` | Reuses `--border-board`. Single hairline keeps the button feeling like part of the world, not a UI chrome element. |
| `--mobile-btn-shadow` | `0 2px 0 #e6c9a3, 0 4px 10px rgba(120, 90, 60, 0.12)` | Two-layer: a 2px solid offset (gives the "pressable token" feel — like a wooden button sitting on the page) plus a soft long shadow for warmth. On `:active` the 2px offset collapses to `0 1px 0 ...` to create a tactile press. No neon glow, no inset blue ring. |
| `--mobile-btn-icon-color` | `#3b2a1a` | Reuses `--text-strong`. Same ink as HUD numerics — visual continuity. |
| `--mobile-btn-icon-size` | `36px` | Half the rotate button width. Leaves a generous ring of cream around each glyph so the button never feels cramped. |
| `--mobile-btn-gap` | `24px` | Generous spacing between the three buttons. Wide enough that a thumb landing between buttons unambiguously triggers nothing (avoids ghost-press), narrow enough to keep all three reachable in one hand on a 5.5" phone. |

**Icon representation: inline SVG (chosen over Unicode glyphs).**

Rationale: Unicode arrows (`↺` `↻` `▶` `⏸`) render inconsistently across Android/iOS system fonts — on some devices `↺` shows as a thin outline, on others a heavy emoji, and color cannot be controlled (emoji-rendered glyphs ignore `color:`). Inline SVG gives pixel-perfect control of stroke weight, corner roundness, and color via `currentColor`, and adds <1KB total. Each icon is a 24×24 viewBox stroked at `stroke-width="2.5"` with `stroke-linecap="round"` and `stroke-linejoin="round"` so the icon style matches the snake's `lineCap=round` body — same visual language.

Glyph set:
- **Left rotate:** circular arrow opening to the left (counter-clockwise arc with arrowhead at ~8 o'clock).
- **Right rotate:** mirrored — arrow opening to the right (clockwise arc with arrowhead at ~4 o'clock).
- **Aux (Space toggle):** swaps between play triangle `▶` and pause double-bar `⏸` shapes based on game state. Single toggle handles start/pause/restart per Planning-Lead's spec (1:1 with the spacebar). Idle state shows play triangle; running shows pause; game-over shows a small refresh-arrow variant of the play triangle (same SVG, rotated path) — all three states use the same `--mobile-aux-btn-size` and `--mobile-btn-radius` so the button never resizes.

### 2. Touch zone hint tokens

Shown on the IDLE screen only, before the player has issued any input. Two faint vertical bands (left half + right half of the canvas) hint at the tap-to-rotate zones. Disappears on first input of any kind (key, click, tap, button press).

| Token | Value | Reason |
|---|---|---|
| `--touch-zone-hint-alpha` | `0.08` | Right in the middle of the 0.06–0.10 recommended range. At 0.08 the bands are visible against `--bg-board` (`#fff4dc`) without competing with the snake or apple. Tested mentally against `--grid-line` alpha (0.06) — hint sits one notch above the grid so it reads as intentional, not as a darker grid cell. |
| `--touch-zone-hint-color` | `#c9a574` | A muted warm tan harmonizing with `--border-board` (`#e6c9a3`) but slightly deeper so it survives at 0.08 alpha. Painted as `rgba(201, 165, 116, 0.08)` in practice. Never gray or blue — must stay in the warm-cream family. |
| `--touch-zone-hint-divider` | `none` | No vertical line down the middle. Two soft bands meeting at the centerline read as "two halves" without a hard divider, which would feel clinical. |
| `--touch-zone-hint-fade-in` | `400ms ease-out` | Slow enough to feel like the hint is "settling in" after the IDLE screen appears, not popping on. Starts ~300ms after IDLE render so the player sees the cozy board first, then the hint gently arrives. |
| `--touch-zone-hint-fade-out` | `200ms ease-in` | Faster fade-out on first input — the player has signaled intent, so the hint should clear immediately but smoothly. |
| `--touch-zone-hint-label` | `optional, OFF by default` | Tokens reserved for tiny text labels ("회전 ←" / "회전 →") if user feedback requests them post-v0.5.4. Default v0.5.4 ship: bands only, no text. Cozy is calm; the IDLE overlay copy already explains controls. |

### 3. Responsive breakpoint summary

Single media query controls all mobile-specific layout (see "Definition of mobile" above). No other breakpoints exist. Specifically rejected:

- **`max-width: 600px`**: fires on resized desktop windows where the player still has a keyboard. Wrong audience.
- **`orientation: portrait`**: alone, fires on a Surface tablet in portrait mode that has a keyboard attached — same issue as max-width.
- **`pointer: coarse` alone**: fires on touchscreen laptops where users typically still prefer the keyboard. Combining with `hover: none` excludes those.

Canvas viewport fit (size-clamping the canvas to viewport) runs **outside** the media query and applies universally — desktop windows resized small also get the clamped canvas, just without the buttons. This means mobile landscape behaves identically to a small desktop window: canvas fits, no buttons, keyboard/pointer input only.

### 4. Bottom controls area tokens

| Token | Value | Reason |
|---|---|---|
| `--mobile-controls-height` | `128px` | Inside the recommended 120–140px range. Equals `--mobile-rotate-btn-size` (72) + `--mobile-controls-padding` × 2 (16 × 2) + a 24px safe-area bottom buffer for iOS home-indicator clearance. Tall enough that buttons sit comfortably, short enough to leave the canvas as the dominant element. |
| `--mobile-controls-padding` | `16px` | Inner padding on all sides of the controls strip. Matches the page-level breathing room and prevents buttons from butting against screen edges. |
| `--mobile-controls-bg` | `#fdf6ec` | Same as `--bg-page`. The controls area is not a separate panel — it's the same warm cream as the page, so the buttons appear to sit directly on the page surface. No card chrome. |
| `--mobile-controls-border-top` | `1px solid rgba(230, 201, 163, 0.5)` | Half-strength `--border-board` as a hairline divider between canvas and controls. Subtle enough that the eye barely registers it; just enough that the buttons feel "anchored" to a strip rather than floating. |
| `--mobile-controls-safe-area-bottom` | `env(safe-area-inset-bottom, 0px)` | iOS home indicator + Android gesture bar clearance. Added to the height calculation, not subtracted from padding, so the button row stays at constant visual position above the system UI. |
| `--canvas-mobile-gap` | `16px` | Gap between the canvas bottom edge and the top of the controls strip. Matches `--mobile-controls-padding` for visual rhythm. |
| `--mobile-controls-layout` | `flex, justify-content: center, align-items: center, gap: var(--mobile-btn-gap)` | Three buttons in a single centered row: `[rotate-left] [aux] [rotate-right]`. Aux button in the middle is intentional — it's the "neutral" action between the two directional actions, and matches the spacebar's central position on a keyboard. |

### Drawing order / layering on mobile

1. Page background (`--bg-page`)
2. Canvas (everything from v0.5.3 spec, unchanged)
3. **Touch zone hint bands** — drawn on canvas as the topmost canvas layer, only when game state is IDLE and no input has occurred yet
4. **Controls strip** — separate DOM element below the canvas, not part of the canvas; uses HTML buttons with inline-SVG icons for accessibility (real focusable buttons, real `aria-label`s, real `:active` states)

The controls strip being DOM (not canvas) means screen readers see real buttons and the OS provides haptic feedback on press where supported — zero extra code on our side.

### Payload check

Estimated additions:
- CSS for buttons + media query + controls strip: ~1.2KB
- Inline SVG icons (3 × ~120 bytes): ~0.4KB
- JS for pointer→rotation handler, button event wiring, hint fade: ~1.5KB

Total estimated: ~3.1KB. Current 21KB → projected ~24KB, well under the 50KB cap.

### What v0.5.4 intentionally does NOT include

- **No swipe gestures.** Tap-half-of-canvas + buttons cover both directional inputs unambiguously; swipe adds detection complexity (threshold tuning, accidental scrolls) and a second input vocabulary for no gain.
- **No haptic API calls.** Browser haptic support is patchy and inconsistent; native button `:active` states + OS-level haptics on physical buttons are sufficient. Reserved for v0.6+ if user feedback asks.
- **No landscape-specific button layout.** Landscape hides buttons entirely (canvas centered) per Planning-Lead spec. A landscape button layout would require a third visual mode to maintain — not worth it for v0.5.4.
- **No button labels (text under icons).** Icons are universal enough; adding "왼쪽" / "오른쪽" text under each button would crowd the strip and shrink the buttons. Reserved as an optional v0.6+ accessibility toggle.

## v0.5.6 Choice & Countdown

Two new game states sit in front of every fresh game start: **CHOICE** asks the player whether to play the tutorial, and **COUNTDOWN** gives a calm 3-2-1 lead-in before PLAYING begins. PAUSED→PLAYING resume and STAGE_CLEAR→next-stage both bypass the countdown (the player is already engaged; only fresh starts get the count-in). Visual language stays inside the existing cozy palette — no new colors, no new fonts, no new assets.

### Copy decisions (cozy tone)

| Element | Korean copy | Reason |
|---|---|---|
| CHOICE title | `천천히 시작해볼까요?` | "어떻게 시작할까요?" is functional but neutral. "천천히" (slowly / take it easy) primes the player for a cozy, no-pressure choice — and pairs naturally with the tutorial being the gentle option. Ends in a soft question, never an imperative. |
| CHOICE subtitle (optional, small) | `처음이라면 튜토리얼을 추천해요` | One-line nudge so the choice isn't ambiguous. Polite informal register (-요), no exclamation marks. |
| Tutorial button | `튜토리얼부터 시작` | Adds "부터" (starting from) to imply "and then the real game" — sets expectation that tutorial is a step on the way, not a side trip. |
| Skip button | `바로 게임 시작` | "건너뛰기" (skip) frames the tutorial as something to escape; "바로 게임 시작" (start the game right away) frames the skip as an equally valid first action. Cozy tone treats both choices as good choices. |
| Countdown skip hint | `Space · Esc — 바로 시작` | Mirrors the same "바로" verb as the skip button so the player learns "바로 = jump in." Kept short and lowercase-feel even in Korean. |

### 1. CHOICE screen tokens

CHOICE renders as the standard `.overlay` card (same cream background, same `--radius-ui`, same shadow) with two large buttons stacked horizontally below the title. Visually distinct from mobile rotate buttons (those are play-action; these are start-decision), so the buttons use a wider, more "card-like" silhouette — wider than tall, never square, never circular.

| Token | Value | Reason |
|---|---|---|
| `--choice-title-text` | `천천히 시작해볼까요?` | See copy table above. |
| `--choice-title-color` | `var(--text-strong)` (`#3b2a1a`) | Same warm ink as `.overlay-content h2`. Continuity. |
| `--choice-title-size` | `22px` | Matches existing `.overlay-content h2`. Reusing the established overlay title scale prevents "this dialog feels different." |
| `--choice-subtitle-color` | `var(--text-muted)` (`#8a7460`) | Matches existing `.overlay-content p`. |
| `--choice-subtitle-size` | `14px` | Matches existing `.overlay-content p`. |
| `--choice-btn-bg` | `var(--bg-board)` (`#fff4dc`) | Same soft butter as the play surface — the buttons feel "cut from the board." |
| `--choice-btn-bg-highlight` | `#f4d9a8` | Same step as `--mobile-btn-bg-pressed`. Used for keyboard-focus / hover / arrow-key highlight (the active option). Warm, not muddy. |
| `--choice-btn-text-color` | `var(--text-strong)` (`#3b2a1a`) | Continuity with all other primary text. |
| `--choice-btn-border` | `1px solid var(--border-board)` (`#e6c9a3`) | Same hairline as mobile buttons — buttons feel like part of the world, not chrome. |
| `--choice-btn-border-highlight` | `2px solid var(--accent)` (`#f4a261`) | The highlighted option gets the warm-orange accent ring. Reuses an existing brand color rather than introducing a new focus color. Border thickens from 1px→2px **without changing layout** (compensated by 1px less padding on highlight state, or `outline` instead of border-width swap — implementation choice). |
| `--choice-btn-radius` | `14px` | Slightly larger than `--radius-ui` (12px) so the choice buttons read as softer/friendlier than the overlay card containing them. Calm proportion. |
| `--choice-btn-padding-y` | `14px` | Comfortable vertical breathing room — taller than a typical button so the cards feel "pickable," not "clickable." |
| `--choice-btn-padding-x` | `24px` | Generous side padding so the label has room to breathe even with longer Korean strings ("튜토리얼부터 시작" = 9 chars). |
| `--choice-btn-min-width` | `160px` | Both buttons match width regardless of label length — visual symmetry. 160px holds the longer of the two labels at 16px font with comfortable side padding. |
| `--choice-btn-font-size` | `16px` | One step up from the subtitle (14px). Big enough to feel like the primary action, small enough to fit two side-by-side inside the overlay card. |
| `--choice-btn-font-weight` | `500` | Medium weight — bolder than body text (400) but not heavy (700). Cozy buttons don't shout. |
| `--choice-btn-shadow` | `0 2px 0 #e6c9a3, 0 4px 10px rgba(120, 90, 60, 0.10)` | Same two-layer shadow language as `--mobile-btn-shadow` but with slightly lighter long-shadow alpha (0.10 vs 0.12) because these sit inside the overlay card which already has its own shadow — avoids shadow-on-shadow heaviness. |
| `--choice-btn-shadow-pressed` | `0 1px 0 #e6c9a3, 0 2px 6px rgba(120, 90, 60, 0.08)` | Same "press collapses 2px→1px" tactile pattern as mobile buttons. |
| `--choice-btn-gap` | `16px` | Comfortable separation between the two options. Wide enough to feel like two distinct choices (not a single segmented control), narrow enough that both fit in the overlay card without forcing wrap on a 360px-wide mobile viewport. |
| `--choice-btn-icon` | `none` | **Decision: text-only, no icons.** Adding icons (a small graduation cap for tutorial, a play triangle for skip) would tilt the visual weight toward the iconic option and turn the choice into a recommendation. Two equal-weight text buttons read as "two valid paths," matching the cozy philosophy that both choices are good. |
| `--choice-btn-layout` | `flex, row, justify-content: center, gap: var(--choice-btn-gap)` | On overlay widths ≥ 360px both buttons sit side-by-side. On narrower viewports they wrap to a column automatically via `flex-wrap: wrap`. No separate mobile media query needed. |

**Distinct from mobile play-buttons (`--mobile-*`):** the choice buttons are wider-than-tall rectangles with text only; mobile buttons are square-ish with icons only. The eye reads "this is a decision dialog" vs "these are play controls" instantly, even on the same screen. The highlight color (`--accent` orange) is also unique to CHOICE — mobile buttons never use the accent ring.

### 2. COUNTDOWN screen tokens

COUNTDOWN dims the board and overlays a single large number that fades in, holds, and fades out across exactly 1 second per number. The board state under the mask is whatever the next state will render (Tutorial layout or Stage 1 layout) — players see the world they're about to enter, just softened.

| Token | Value | Reason |
|---|---|---|
| `--countdown-number-font` | `-apple-system, BlinkMacSystemFont, "Segoe UI Rounded", "SF Pro Rounded", "Apple SD Gothic Neo", "Malgun Gothic", system-ui, sans-serif` | System rounded stack first ("Segoe UI Rounded" on Windows, "SF Pro Rounded" on macOS/iOS), Korean-friendly fallbacks next ("Apple SD Gothic Neo", "Malgun Gothic"), generic sans last. No font download — meets the "system fonts only" constraint. The rounded variants when available reinforce 아기자기; the regular system font fallback is acceptable because countdown digits 1/2/3 read fine in any sans. |
| `--countdown-number-size` | `120px` | Midpoint of the 96–140px recommended range. On the 400px canvas, 120px digit height = 30% of canvas height — dominant without overwhelming. Tested mentally: at 96px the number competes with HUD text; at 140px it brushes the canvas edges on mobile portrait viewports. 120px sits comfortably. |
| `--countdown-number-weight` | `700` | Bold so the digit reads instantly against the masked board. Not 900 (too aggressive) — 700 is "confident but soft," matching the rounded font's character. |
| `--countdown-number-color` | `var(--text-strong)` (`#3b2a1a`) | Warm dark ink, same as HUD numerics. **Rejected:** pure white (`#fff`) — would feel like a video-game countdown, breaks cozy palette. **Rejected:** `--accent` orange — too saturated at 120px size. The warm dark on a softly-masked cream board has the right "calm but visible" feel. |
| `--countdown-number-shadow` | `0 2px 8px rgba(255, 244, 220, 0.6)` | Soft cream glow behind the digit — not a hard drop shadow. Helps the number lift cleanly off the masked board without introducing a second ink color. Cream-tinted (not gray) so the glow stays inside the cozy palette. |
| `--countdown-fade-in-ms` | `180ms` | Quick enough to land on the beat ("3!"), slow enough to feel soft. |
| `--countdown-hold-ms` | `640ms` | The number sits at full opacity & target scale for the middle of each second. 180ms in + 640ms hold + 180ms out = 1000ms exactly. |
| `--countdown-fade-out-ms` | `180ms` | Symmetric with fade-in for visual balance. |
| `--countdown-scale-from` | `0.7` | Each number starts at 70% size during fade-in. Small-to-full gives a gentle "pop in" — the world is preparing to receive the player. |
| `--countdown-scale-to` | `1.0` | Reaches full size at the end of fade-in, holds at 1.0 through `--countdown-hold-ms`, and **stays at 1.0 during fade-out** (alpha-only). Shrinking during fade-out reads as "retreating"; alpha-only reads as "dissolving into the next moment." Same principle as the v0.5.3 bulge fade. |
| `--countdown-easing-in` | `cubic-bezier(0.16, 1, 0.3, 1)` (ease-out-quart-ish) | The "pop in" curve — fast at first, settling softly into 1.0 scale. |
| `--countdown-easing-out` | `linear` | Fade-out is alpha-only and linear — no "easing out of the easing." |
| `--countdown-mask-color` | `#3b2a1a` | **Decision: warm dark ink, NOT reuse `--mask-outside`.** `--mask-outside` is a warm tan at 0.18 alpha used to dim _inactive_ play area while keeping the active area readable. Countdown mask needs to dim the _entire_ canvas more decisively so the number reads as the primary element. Using `--text-strong` as the mask base keeps the tint inside the cozy warm-brown family (never gray, never black) while reaching the required darkness at higher alpha. |
| `--countdown-mask-alpha` | `0.35` | Midpoint of the recommended 0.30–0.40 range. At 0.30 the board still competes with the number; at 0.40 the board starts to feel "off"/dead. 0.35 reads as "softly hushed" — the next state's layout is still legible beneath. |
| `--countdown-mask-fade-in-ms` | `220ms` | The mask itself fades in once when COUNTDOWN begins (not per-number). 220ms is slightly slower than the first number's fade-in so the mask lands first, then "3" appears on the calm. |
| `--countdown-mask-fade-out-ms` | `160ms` | When countdown ends (or is skipped), mask fades out smoothly into PLAYING — never a hard cut. Slightly faster than fade-in because the player is now "in" the game; lingering would feel sluggish. |

**Number layout:** absolutely-positioned, centered on the canvas. Text-align center, line-height 1. No background card, no border — just the digit floating on the masked board with its soft cream glow.

### 3. Countdown skip hint tokens

A small, polite hint sits near the bottom of the canvas during COUNTDOWN telling the player they can skip. Disappears the moment they do (or when countdown reaches 0 naturally).

| Token | Value | Reason |
|---|---|---|
| `--countdown-skip-text` | `Space · Esc — 바로 시작` | See copy table above. The middle dot (`·`) separates the two keys cleanly without "or" — visually quieter. |
| `--countdown-skip-font-size` | `12px` | Same as `.hint` / `.version`. Continuity with existing fine-print scale. |
| `--countdown-skip-color` | `var(--text-muted)` (`#8a7460`) | Same as existing hint text. Muted so it never competes with the countdown number. |
| `--countdown-skip-opacity` | `0.85` | Slightly knocked back from full opacity because it sits on top of the 0.35 mask which already darkens its background — full opacity at 12px read "too eager." 0.85 reads "available, not pushy." |
| `--countdown-skip-position` | `absolute, bottom: 24px, horizontally centered on the canvas` | Inside the canvas viewport (not the page), so on mobile portrait it stays clear of the controls strip. 24px from the bottom edge gives the same breathing room as `.container` padding. |
| `--countdown-skip-fade-in-ms` | `400ms` | Slow fade-in starting ~300ms after countdown begins — same "settle in" pattern as `--touch-zone-hint-fade-in`. The player should see "3" first, then the skip hint quietly appears. |
| `--countdown-skip-fade-out-ms` | `120ms` | Quick fade-out on skip or natural end — once the player presses Space/Esc or "1" finishes, the hint clears immediately. |

**Visibility rule:** the skip hint is shown during all three countdown numbers, not just the first. A player who decides mid-countdown to skip should not have to recall a hint that already disappeared.

### Drawing order during COUNTDOWN

1. Page background
2. Canvas with the upcoming state pre-rendered (Tutorial layout or Stage 1 layout — snake at start position, apple placed, grid drawn)
3. **Countdown mask** — full-canvas rect filled with `rgba(59, 42, 26, 0.35)` (the `--countdown-mask-color` at `--countdown-mask-alpha`), fades in once at COUNTDOWN entry
4. **Countdown number** — centered, with its own per-number fade-in/hold/fade-out cycle
5. **Skip hint** — bottom-center inside the canvas, fades in ~300ms after countdown begins
6. HUD (Stage / Score / Best) — unchanged, sits above the canvas, never masked

The pre-rendered world being visible under the mask is intentional: it answers "what am I about to play?" before the player commits, reducing surprise.

### Performance budget (60fps check)

Per countdown frame: 1 full-canvas mask rect (`fillRect`) + 1 large text draw (`fillText` with shadow) + 1 small text draw (skip hint). That's 3 draw calls and 1 text shadow per frame for the ~3 seconds COUNTDOWN is on screen. Trivial — well under frame budget. Mask is a single rect, not a per-cell darken. **No performance risk at 60fps.**

### Payload check

Estimated additions:
- CSS for choice button styles + countdown number styles: ~0.8KB
- HTML for choice overlay (two buttons + title structure): ~0.3KB
- JS for CHOICE state, COUNTDOWN state, timing loop, skip handler, button event wiring: ~1.8KB

Total estimated: ~2.9KB. Current 29.6KB → projected ~32.5KB, comfortably under the 50KB cap (~17.5KB headroom remains).

### What v0.5.6 intentionally does NOT include

- **No countdown sound.** Audio is not yet in the project; introducing it for the countdown alone would set an inconsistent precedent. When sound lands (v0.6+), countdown gets a soft wood-block tick per number — reserved, not now.
- **No "Don't show again" toggle on CHOICE.** Returning players will see CHOICE on every new game; if this becomes annoying, the planned solution is a persistent "Skip tutorial next time" toggle in v0.6+, not removing the CHOICE itself.
- **No icons on choice buttons.** See `--choice-btn-icon: none` rationale above.
- **No animated countdown background** (sparkles, expanding rings, etc.). Cozy is calm; the mask + number is enough.
- **No mid-countdown rotation input handling.** Rotation keys are ignored during COUNTDOWN — the snake hasn't started moving yet, so rotations would be lost or queued ambiguously. Only Space and Esc do anything during COUNTDOWN (both skip).

## v0.5.7 Korean typography, wiggle, help screen, scaling

Five spec items, four with visual weight. This section defines tokens and decisions for: (1) Korean typography across HUD/overlay/help body, (2) digestion bulge wiggle motion, (3) full help screen layout, (4) responsive canvas scaling. No new colors are introduced — every color references an existing token from earlier sections.

### 1. Korean typography tokens

Korean glyphs at the same weight read visibly heavier than Latin glyphs because the bounding box of a Hangul syllable is consistently filled (no descenders, no narrow letters). The existing font-stack is Latin-first ("Segoe UI", Roboto). The v0.5.7 update prepends rounded variants where available, then inserts Korean-friendly system faces before the generic sans fallback. Result: no font download, no payload impact, but Korean text now renders in the OS's friendliest Hangul face (Apple SD Gothic Neo / Malgun Gothic) instead of the Latin font's Korean fallback (which on Windows is the heavier "Gulim").

| Token | Value | Reason |
|---|---|---|
| `--font-stack-ui` | `-apple-system, BlinkMacSystemFont, "Segoe UI Variable", "Segoe UI", "Apple SD Gothic Neo", "Malgun Gothic", "맑은 고딕", system-ui, sans-serif` | Rounded/variant Latin first, Korean system faces next, generic sans last. "Apple SD Gothic Neo" is the cozy default on macOS/iOS; "Malgun Gothic" on Windows is the lighter, friendlier alternative to "Gulim". `system-ui` catches Linux/ChromeOS. No web font download. |
| `--font-stack-display` | same as `--font-stack-ui` | One stack, used everywhere. Avoids two-font dissonance. The countdown number's separate stack (defined in v0.5.6) is unchanged — it intentionally favors rounded display fonts for the big "3·2·1". |
| `--font-weight-body` | `400` | Korean at 400 already reads slightly heavier than Latin at 400. Going lower (300) makes glyphs feel thin and brittle. 400 is the right base. |
| `--font-weight-label` | `500` | HUD labels like "스테이지:" / "점수:" / "최고:". Korean labels at 700 (the typical Latin "strong" weight) look shouty — 500 is the cozy equivalent of Latin 600. |
| `--font-weight-value` | `600` | HUD numeric values and stage names ("튜토리얼", "스테이지 1"). One step above the label so the eye reads label-then-value, but never crosses into "bold." |
| `--font-weight-title` | `600` | Overlay titles ("천천히 시작해볼까요?", "게임 끝", "일시정지"). Korean at 700 over-shouts at 22px; 600 reads as confident-but-soft. Note: this *changes* the implicit `<h2>` weight from the browser default 700 — explicit `font-weight: var(--font-weight-title)` on `.overlay-content h2` is required. |
| `--letter-spacing-ko` | `-0.01em` | Korean glyphs sit in fixed-width boxes and at default tracking can feel airy/loose, especially at small sizes. A gentle negative tracking (-1%) tightens lines without crushing them. Applied at the `body` level so it inherits everywhere. Latin text in the same DOM also gets -0.01em — visually neutral on Latin at this magnitude. |
| `--letter-spacing-ko-display` | `-0.02em` | Slightly tighter for large display sizes (overlay titles, countdown). Big Korean glyphs space out more, so a touch more negative tracking restores cozy density. |
| `--line-height-body` | `1.55` | Korean blocks fill more vertical ink than Latin; 1.4 feels cramped, 1.7 feels institutional. 1.55 is the sweet spot for help-screen body copy. |
| `--line-height-ui` | `1.35` | HUD lines and single-line buttons. Tight enough that "스테이지: 튜토리얼" doesn't visually split into two lines on resize. |
| `--line-height-title` | `1.3` | Two-line overlay titles ("천천히 시작해볼까요?" wrapping on narrow mobile) stay visually grouped. |

**HUD label-value hierarchy.** Korean "라벨: 값" pairs (`스테이지: 튜토리얼`) need stronger visual separation than English because the colon is the only structural cue and Hangul block-fill makes label and value look equally weighty. Decision:

- Label (`스테이지:` / `점수:` / `최고:`): `var(--font-weight-label)` (500), color `var(--text-muted)` (`#8a7460`).
- Value (`튜토리얼` / `0` / `0`): `var(--font-weight-value)` (600), color `var(--text-strong)` (`#3b2a1a`).
- Spacing: a single non-breaking thin space between colon and value if needed for breathing room. Default browser space is sufficient on the current `.hud` layout.

The label being muted + lighter, value being strong + slightly heavier, gives a clean two-tier read without resorting to font-size differences (which would break HUD line rhythm).

**Copy tone — friendly informal Korean.** The user's spec table chose `게임 끝` (no exclamation) for OVER. This is the right call and is now the canonical guideline:

- **Positive states** end in `!` or warm `요`-form: "튜토리얼 클리어!", "곧 스테이지 1로 이동합니다", "사과를 N개 먹으면 클리어!"
- **Negative / pause states** end flat, no `!`: "게임 끝", "일시정지", "잠깐"
- **Hints** use `요`-form polite informal: "왼쪽으로 돌려요", "기대해주세요"
- **Never** use harsh phrasings like "꼬리에 닿았어요" / "죽었습니다" / "실패!" — `게임 끝` is intentionally neutral and lets the cozy palette carry the mood. Reserved for v0.6+ if user feedback asks for personality on death: a small face-change on the head sprite, not harsher copy.
- **Avoid** mixing 합니다체 (formal) and 해요체 (informal) within the same screen. v0.5.7 standardizes on 해요체 throughout.

### 2. Wiggle digestion motion tokens

The v0.5.3 bulge travels from head to tail along the body polyline. v0.5.7 adds a sideways wiggle so each bulge "꾸물거리며" creeps along instead of sliding rigidly. This is purely visual — gameplay timing is unchanged.

| Token | Value | Reason |
|---|---|---|
| `--wiggle-direction` | `normal` (perpendicular to body tangent) | **Chosen over horizontal-axis and composite.** Sideways oscillation is the universal cue for "wriggling creature inside a tube." Along-axis oscillation reads as speed change (the bulge appears to accelerate then decelerate), which incorrectly suggests gameplay variance. Composite (normal + tangent) was rejected because at the ≤20% cell amplitude the tangent component is below visual threshold — invisible cost. If user feedback later asks for "more life," the answer is increasing amplitude on the normal axis, not adding a second axis. |
| `--wiggle-amp` | `cellSize × 0.15` | Spec ceiling is 20%; 15% is the chosen ship value. At 15% on a 20px cell that's a 3px peak — clearly visible against the body's `--body-thickness` (`--cell` × 0.86 = 17.2px) without ever spilling outside the snake silhouette. Tested mentally against straight-segment readability: 10% is too subtle, 20% starts to look like the bulge is escaping the body. |
| `--wiggle-freq` | `2.0` Hz (cycles per second) | Spec range 1.5–2.5; midpoint 2.0 is the ship value. At 2.0 Hz a full sine cycle takes 500ms, which matches `bulgeFlowSpeed` of 2.0 cells/sec — so the bulge completes exactly one wiggle per cell traversed. This synchronization is intentional: the wiggle's spatial period equals one cell, reinforcing the "peristaltic squeeze" reading instead of a free-running shimmy. |
| `--wiggle-phase-base` | `0` rad | Phase at spawn for the first concurrent bulge. |
| `--wiggle-phase-stagger` | `Math.PI / 3` rad (≈60°) per additional bulge | **Per-bulge phase offset.** Multiple bulges in the same body must NOT wiggle in lockstep — synchronous motion reads as a single rigid object passing through the snake. Staggering by π/3 (one-sixth of a cycle) per bulge keeps 6 concurrent bulges visually independent before the pattern repeats; with `bulgeMaxConcurrent = 8` (v0.5.3) two pairs of bulges may share a phase but they're separated in space, so the visual still reads as eight distinct lumps wriggling at their own beat. Phase is assigned at spawn time as `bulgeSpawnIndex × wigglePhaseStagger` (cumulative counter, NOT modulo by concurrent count — preserves variety across sequential eats). |
| `--wiggle-easing-amplitude` | `match bulge scale envelope` | The wiggle amplitude is multiplied by the bulge's current scale fraction (`scale / bulgeMaxScale`). As the bulge shrinks toward `bulgeMinScale` (0.60) approaching the tail, the wiggle naturally diminishes to ~75% of its peak — so the bulge "calms" as it gets absorbed, instead of wriggling hardest at the moment it should fade. Implementation cost: one multiply per bulge per frame. |
| `--wiggle-fade-with-bulge` | `true` | When the bulge enters fade state (alpha 1→0 over 200ms), the wiggle continues during the fade. Stopping wiggle at fade-start caused a "twitch" in mental simulation (sudden stillness reads as the bulge dying). Continuing wiggle through the fade keeps the absorption motion organic. |
| `--wiggle-corner-handling` | `dampen to 0.5× amplitude during corner Bezier evaluation` | Wiggle perpendicular offset at sharp corners can momentarily push the bulge visually outside the body stroke (the perpendicular vector flips direction across the corner). Halving amplitude for the duration of corner traversal (one cell-width of progress) suppresses this without a special-case branch — implemented as a per-bulge amplitude scalar that interpolates 1.0 → 0.5 → 1.0 as progress enters and exits a corner cell. |

**Why amplitude scales with bulge size, not independent.** Two design knobs (amp + freq + size) create three-way tuning headaches and risk an "amp too high near tail" failure mode where a tiny bulge wiggles wider than its own body. Tying amp to current scale gives one design knob (peak amp at spawn) and guarantees the wiggle is always proportionate to the bulge it modulates.

### 3. Help screen tokens

The help screen is a **full-screen modal overlay** (not a card-in-canvas), entered from CHOICE via a "도움말" link in the lower-right of the overlay card, and shown automatically on first visit. Full-screen was chosen over the existing `.overlay` card pattern because the help content has 3 sections, a key table, a v0.6 teaser, and a close button — packing this into the small overlay card forces 12px body type and tight line spacing, which violates the cozy whitespace rule. A full-screen modal gives the help room to breathe.

#### 3a. Layout & container tokens

| Token | Value | Reason |
|---|---|---|
| `--help-modal-bg` | `rgba(253, 246, 236, 0.96)` | `--bg-page` at 96% alpha — the modal feels like the page itself stepping forward, not a foreign chrome panel. 4% transparency keeps a hint of the masked canvas visible at the edges, anchoring the player in the game. |
| `--help-modal-padding-desktop` | `48px` | Generous side padding so the body copy column never exceeds ~640px wide regardless of viewport. Reading-friendly measure. |
| `--help-modal-padding-mobile` | `20px` | Inside `--mobile-controls-padding` rhythm (16px) but slightly larger so the content doesn't butt against screen edges. |
| `--help-card` | `transparent (no inner card)` | **Decision: no inner card.** The full-screen modal IS the card. Adding a nested card-on-page would compound shadows and make the help feel like a Windows 95 dialog. The modal's background alpha + the cozy padding does the framing job. |
| `--help-max-width` | `640px` | Body text column max-width. At this measure Korean lines hold 30–34 chars — the sweet spot for comfortable reading. Centered horizontally on wider viewports. |
| `--help-section-gap` | `32px` | Vertical gap between the three top-level sections. Large enough that sections feel like distinct chapters, small enough to fit all three above the fold on a 768px-tall viewport. |
| `--help-section-title-size` | `18px` | One step above body (16px), one step below overlay h2 (22px). Sections are subordinate to the modal title but visually anchored. |
| `--help-section-title-color` | `var(--accent)` (`#f4a261`) | **The single splash of color in the help screen.** Section titles in warm orange create rhythm and let the eye skim. Body text and key table stay in `--text-strong` and `--text-muted` for calm. |
| `--help-section-title-weight` | `var(--font-weight-value)` (600) | Matches HUD value weight — consistent meaning of "this is a header." |
| `--help-body-size` | `16px` | Comfortable read on desktop, just-readable on mobile. Korean at 14px starts to feel cramped. |
| `--help-body-color` | `var(--text-strong)` (`#3b2a1a`) | Same warm ink as everywhere else. |
| `--help-body-line-height` | `var(--line-height-body)` (1.55) | Defined above for Korean readability. |
| `--help-modal-title-size` | `22px` | Matches existing `.overlay-content h2` — the help screen's title ("도움말") feels like an overlay title, just sized for a larger surface. |
| `--help-modal-title-text` | `도움말` | Single neutral word. No exclamation, no emoji. The content does the warming. |

#### 3b. Key reference table tokens (조작 방법)

The keyboard table renders as a two-column grid (key chips on left, description on right), NOT a `<table>` element — semantic `<dl>` with `<dt>`/`<dd>` keeps it accessible and lets each row wrap independently on narrow screens.

| Token | Value | Reason |
|---|---|---|
| `--help-key-chip-bg` | `var(--bg-board)` (`#fff4dc`) | Same soft butter as buttons elsewhere — keys look like little wooden tokens cut from the same material as the game board. |
| `--help-key-chip-border` | `1px solid var(--border-board)` (`#e6c9a3`) | Same hairline as choice buttons. |
| `--help-key-chip-radius` | `6px` | Half the UI radius (12px) — chips read as "kbd" elements, not pillowy buttons. |
| `--help-key-chip-padding` | `2px 8px` | Hugs the glyph closely. |
| `--help-key-chip-font` | `monospace fallback then var(--font-stack-ui)` | Stack: `"SF Mono", "Cascadia Mono", "Segoe UI Mono", Consolas, monospace, var(--font-stack-ui)`. Mono keeps single-char keys (`A`, `D`, `1`, `2`, `Esc`) visually equal-width. Falls through to the UI stack for Korean if ever mixed. |
| `--help-key-chip-size` | `13px` | Slightly smaller than body (16px) because mono fonts read larger at the same nominal size. |
| `--help-key-chip-color` | `var(--text-strong)` | Same ink. |
| `--help-key-row-gap` | `12px` | Vertical gap between key rows. |
| `--help-key-col-gap` | `16px` | Horizontal gap between key chip and description. |
| `--help-key-desc-color` | `var(--text-strong)` | Description in same ink as body — the chip's separate styling is enough hierarchy. |

#### 3c. Stage clear conditions section

Rendered as plain body paragraphs, NOT a table. Stages 1–5 share the same `clearAfterApples` value today (5 apples per stage) — current data is Stage 1 = 5, Stage 2 = 5, Stage 3 = endless. The help copy reads dynamically from the STAGES array; if the value differs per stage, the dev renders a small bulleted list. If uniform, render a single sentence: "스테이지 1–5는 사과 N개를 먹으면 클리어예요." The apple emoji in the spec's copy draft (🍎) is **kept** here — emoji is allowed in the help screen specifically because the help screen is a learning surface where small visual anchors aid scanning, and the apple emoji directly maps to the in-game apple object.

| Token | Value | Reason |
|---|---|---|
| `--help-stage-icon-size` | `1.1em` | Apple emoji renders at body-text-relative size, never inflated to "decoration" scale. |
| `--help-teaser-bg` | `rgba(244, 162, 97, 0.08)` | Very faint warm-orange wash on the "더 멀리 가면…" v0.6 teaser block — visually signals "this is special/coming-soon" without a heavy bordered callout. |
| `--help-teaser-padding` | `16px 20px` | Comfortable inset. |
| `--help-teaser-radius` | `var(--radius-ui)` (12px) | Matches overlay card. |
| `--help-teaser-border-left` | `3px solid var(--accent)` (`#f4a261`) | Left accent stripe — the only visual element that calls out "this is a different kind of block." Subtle but unmissable when scanning. |

#### 3d. Close button + "don't show again" tokens

The "don't show again" UX uses **automatic localStorage on first close** — there is **NO explicit checkbox or toggle**. Rationale: a checkbox forces the player to make a meta-decision ("will I want to see this again?") before they've read the content. The cozy alternative is to assume they won't need it again (most players don't) and provide a "도움말" re-entry path from CHOICE. This matches the v0.5.6 decision to omit a "don't show again" toggle on CHOICE for the same reason.

| Token | Value | Reason |
|---|---|---|
| `--help-close-btn-text` | `알겠어요` | Warm informal acknowledgment. Rejected: "닫기" (too curt), "확인" (too transactional), "시작" (overpromises — the close button doesn't itself start the game). "알겠어요" reads as "got it, ready to play" and matches the cozy register. |
| `--help-close-btn-bg` | `var(--accent)` (`#f4a261`) | **The only filled-accent button in the entire app.** This is the help screen's single primary CTA — it gets the warm orange. Choice buttons, mobile buttons, all stay cream-on-cream; the help close is the deliberate exception because the help screen is a true modal that *must* be dismissed. |
| `--help-close-btn-text-color` | `#fff` | White text on the orange fill. The only place pure white text appears in the app. Justified by the accessibility need: a colored button with a colored text label has poor contrast in the cozy palette. |
| `--help-close-btn-padding` | `12px 32px` | Wider than tall, matching choice button proportions. |
| `--help-close-btn-radius` | `var(--choice-btn-radius)` (14px) | Reuses the choice button radius for visual continuity — "this is a primary decision button." |
| `--help-close-btn-font-size` | `16px` | Same as choice buttons. |
| `--help-close-btn-font-weight` | `var(--font-weight-value)` (600) | Same as choice buttons. |
| `--help-close-btn-shadow` | `0 2px 0 #c97a3a, 0 4px 10px rgba(244, 162, 97, 0.25)` | Two-layer shadow in the accent family (darker orange offset + soft orange glow) — visually consistent with the cream-button shadow pattern but tinted to match the fill. |
| `--help-close-btn-position` | `centered, 32px below last section` | Single button, centered. No secondary action. |

**Re-entry from CHOICE: tokens for the "도움말" link.**

| Token | Value | Reason |
|---|---|---|
| `--help-link-position` | `bottom-right of CHOICE overlay card, 12px inset` | Out of the way of the primary buttons but always reachable. Bottom-right is the conventional "settings/info" location and doesn't compete with the title or buttons. |
| `--help-link-text` | `도움말` | Single word. No icon. |
| `--help-link-color` | `var(--text-muted)` (`#8a7460`) | Muted by default — never competes with the choice buttons. |
| `--help-link-hover-color` | `var(--accent)` (`#f4a261`) | Hover/focus warms to the accent, signaling interactivity. |
| `--help-link-font-size` | `13px` | Smaller than body — clearly secondary. |
| `--help-link-underline` | `1px dotted currentColor, offset 2px` | Subtle underline so it's identifiable as a link without screaming. Dotted is friendlier than solid. |

**Visual consistency with CHOICE.** The help modal lives in the same color/spacing/typography world as the CHOICE overlay — same fonts, same body color, same accent. The difference: CHOICE is a tight overlay card, help is a full-screen modal. The "도움말" link in CHOICE is the visual handshake that ties them together; clicking it expands the same cozy world to full-screen.

### 4. Canvas scaling tokens (UI scaling)

The spec defines viewport-relative canvas sizing. The design contribution here is choosing the right `min()` / `clamp()` ceilings so the canvas always looks "comfortably central" rather than "blown up to fill the screen" on big monitors, and so cell pixels stay crisp (whole-pixel multiples of the 20×20 logical grid).

| Token | Value | Reason |
|---|---|---|
| `--canvas-max-desktop` | `560px` | Spec asks for `min(90vh, 700px)`. 700px on a 4K monitor produces 35px cells — overly large, and the snake's wobble/wiggle starts to look slow because each cell crosses more screen distance. 560px gives a clean 28px per cell, snake feels lively, and there's enough surrounding cream page to feel cozy rather than maximized. The spec ceiling is upper bound; the design ceiling is `min(85vh, 560px)`. |
| `--canvas-max-tablet` | `480px` | Spec ceiling `min(85vh, 560px)`. 480px gives 24px cells — a step down from desktop, matching the smaller viewport without going below the comfortable touch-target equivalent. |
| `--canvas-mobile-portrait` | `min(94vw, 94vh - var(--mobile-controls-height) - 16px)` | Spec asks for `min(95vw, 95vh)`. 1% off each axis prevents accidental scroll/clip on Android Chrome where the URL bar's transient height changes can briefly trigger overflow. Subtracting the controls reservation here (instead of relying purely on flex layout) gives a deterministic canvas size that doesn't jitter when the controls strip mounts/remounts. |
| `--canvas-mobile-landscape` | `min(70vh, 70vw)` | Spec ceiling. Landscape on mobile is rare for this game (one-thumb rotation is awkward landscape), so we don't tune past the spec — the spec value is fine. |
| `--canvas-center` | `margin: 0 auto` + flex parent `justify-content: center` | Always center horizontally. Vertical centering ONLY on desktop landscape (where there's spare vertical room); mobile portrait stacks naturally with the canvas top-aligned and buttons below. |
| `--cell-pixel-snap` | `Math.floor(canvas.clientWidth / 20)` | Per spec the logical grid is 20×20. To keep crisp pixel rendering at non-integer cell sizes (560 / 20 = 28 exactly; 480 / 20 = 24 exactly; 376 / 20 = 18.8 — fractional), the dev rounds `cellSize` down to the nearest integer at layout time and re-centers the resulting 20×N grid inside the canvas backing store. This is a **render-time** concern, but the design rule is: cell size must always be an integer pixel count or the rounded body stroke will pick up sub-pixel softness that breaks the cozy crispness. Acceptable visible sizes: 20, 24, 28 (desktop+); 18, 19, 20 (mobile). |

**Why cap desktop at 560px instead of 700px.** A canvas that fills the viewport stops looking like a cozy game and starts looking like a serious app. The snake's wobble (`--wobble-amp = 1.5px`) and wiggle (`cellSize × 0.15`) were tuned for 20–28px cells. At 35px cells the wobble becomes invisible and the wiggle becomes a lazy slosh. Capping at 560px keeps motion in its tuned range AND preserves the cozy "small precious thing on a warm cream page" composition.

### v0.5.7 brief for designer + dev (short)

> v0.5.7 lands the cozy Korean-first pass plus two motion polish items.
>
> 1. **Korean typography.** Update body font stack to `--font-stack-ui` (rounded Latin + Korean system faces). Apply weight ladder: label 500 / value 600 / title 600 (Korean at 700 over-shouts). Tracking -0.01em body, -0.02em display. Line-height 1.55 body, 1.35 UI. HUD label uses `--text-muted`, value uses `--text-strong`. Copy tone: 해요체 throughout, no `!` on negative states (`게임 끝` stays flat), `!` allowed on positive states.
> 2. **Wiggle.** Add perpendicular sine offset to bulge position. Amp = `cellSize × 0.15`, freq = 2.0 Hz, phase stagger = π/3 per bulge (cumulative counter). Amp scales with current bulge size and dampens to 0.5× during corner traversal. Continues during fade.
> 3. **Help screen.** Full-screen modal (NOT a card), bg `rgba(253, 246, 236, 0.96)`, max-width 640px, section-gap 32px. Three sections: 조작 방법 (kbd `<dl>` with cream key chips), 스테이지 1–5 (one sentence reading from STAGES data), 더 멀리 가면… (left-accent teaser block with 8%-alpha orange wash). Single primary close button labeled `알겠어요` in `--accent` fill (the only filled-accent button in the app). Re-entry: bottom-right "도움말" link in CHOICE overlay, muted text → accent on hover. Auto-shown on first visit via localStorage; no checkbox.
> 4. **Scaling.** Cap canvas at 560px desktop / 480px tablet, mobile uses `min(94vw, 94vh - controls - 16px)`. Snap cellSize to integer px (20/24/28 desktop, 18–20 mobile) — fractional cells break stroke crispness.
>
> All four ship together as v0.5.7. No new colors, no new fonts downloaded, ~3.5KB total payload increase per spec.

### v0.5.7 decisions summary

- **Korean type:** rounded+Hangul system stack, weight ladder 500/600/600 (one notch below Latin's 700-equivalents), tracking -0.01em / -0.02em display, line-height 1.55 body. HUD uses muted-label + strong-value two-tier.
- **Copy tone:** `게임 끝` over `꼬리에 닿았어요` — neutral on negatives, warm on positives, 해요체 consistent.
- **Wiggle:** perpendicular only, 15% cell amp, 2.0 Hz, phase stagger π/3, amplitude scaled with bulge size.
- **Help:** full-screen modal, single accent-filled `알겠어요` close, "도움말" re-entry link bottom-right of CHOICE, auto-show via localStorage (no checkbox).
- **Scaling:** 560/480/mobile ceilings, integer-snapped cells.

## v0.5.9 소화 절제 + 머리 ambient (혀·하품)

Two design pressures meet here: the user finds the v0.5.7 digestion wiggle "조잡" (busy/cluttered) and wants it visibly calmed, AND wants two small head ambients — a tongue flick right after eating, and a rare yawn on long straight runs. The unifying principle is the same one that governs this whole guide: **cozy = calm**. So this version *removes motion* (wiggle) and *adds motion* (flick, yawn) under one rule — every motion must read as a soft, occasional sign of life, never a frantic loop. No new colors, no new fonts: the flick reuses `headTongueColor`, the yawn reuses the head squash transform.

### Set A — wiggle 절제 (다운튜닝, not removal)

The v0.5.7 wiggle was `wiggleAmpFactor = 0.15` (3px peak on a 20px cell) at `2.0` Hz — one full sine cycle per cell traversed. At several concurrent bulges this synchronized, fast, full-amplitude shimmer is what reads as "조잡." We keep the *mechanism* (perpendicular sine, per-bulge phase stagger, amplitude tied to bulge size) and only retune the two knobs that drive the busyness: amplitude and frequency. The `drawBulges` structure, normal-vector math, and corner/fade behavior are untouched (spec Set A / Decision B).

| Token | 값 | 이유 |
|---|---|---|
| `wiggleAmpFactor` | `0.07` (was `0.15`) | 절제의 핵심. Midpoint of the planner-recommended `0.06`–`0.08`. On a 20px cell this is a **1.4px peak** (was 3px) — still perceptible against the `--body-thickness` (17.2px) tube so the bulge reads as "alive," but less than half the former throw, so the lump now *creeps* rather than *slithers*. Not `0`: zeroing it would revert digestion to the rigid slide v0.5.7 deliberately fixed, and Decision A forbids removal. `0.06` felt a hair too dead in mental sim against multiple bulges; `0.08` still flirted with "busy"; `0.07` is the calm-but-living center. |
| `wiggleFreqHz` | `1.5` (was `2.0`) | Lowered within the planner-allowed `1.2`–`2.0`. The "조잡" complaint is as much about *speed* as throw: at 2.0 Hz the bulge re-crosses the centerline every 250ms, which the eye reads as a nervous vibration. `1.5` Hz (full cycle = 667ms) slows each crossing to a gentle sway. This breaks the v0.5.7 "exactly one wiggle per cell" lockstep with `bulgeFlowSpeed` (2.0 cells/s) on purpose — that synchronization was a tidy idea that in practice made the motion feel mechanical/repetitive. A slight desync makes the wiggle read as organic peristalsis, not a metronome. Not below `1.2`: too slow starts to look like the bulge is *stuck*, which reads as a hitch. |
| `wigglePhaseStep` | `Math.PI / 3` (unchanged) | Kept exactly. This is the per-bulge phase stagger that prevents multiple bulges from wiggling in lockstep (a lockstep set reads as one rigid object). It is an *anti-synchronization* device, not an amplitude/speed knob, so it is not part of the 절제. Retuning it would risk re-introducing the "one big object" failure mode. |
| wiggle 진행-감쇠 (progress decay) | **already present — keep, no new token** | The spec's optional "진폭이 꼬리에 가까워질수록 감쇠" is **already satisfied** by the existing `wiggleAmp = cellSize × wiggleAmpFactor × (s / bulgeMaxScale)` term (game.js:542). Because `s` lerps `bulgeMaxScale`(0.80)→`bulgeMinScale`(0.60) along the body, the wiggle naturally decays to `0.60/0.80 = 0.75×` of peak by the tail — the bulge "calms as it's absorbed." **Decision: do NOT add a separate progress-decay coefficient.** Adding a second decay multiplier on top would double-attenuate the already-reduced 0.07 amplitude, leaving near-zero wiggle at the tail (reverting to the rigid-slide look this whole motion exists to avoid). Re-using the existing scale-coupled decay keeps it to **zero new tokens** for Set A and one knob to reason about. |

**Net effect of Set A:** peak throw 3px → 1.4px, crossing speed halved, decay-toward-tail unchanged. The bulge stays a living lump but stops competing with the snake for attention.

### Set B — tongue flick (과일 섭취 직후 1회)

The head already has an idle tongue: a flat on/off flicker, `headTongueOn`(120ms) visible out of every `headTonguePeriod`(1600ms), drawn in `headTongueColor` (`#ef9aa6`). The flick **reuses that exact draw path and color** (spec Decision C) — no new color, no new shape. It differs from idle only in *trigger*, *duration*, and a *small length emphasis* so a player can tell "the snake just tasted something" apart from the ambient idle flicker.

| Token | 값 | 이유 |
|---|---|---|
| `tongueFlickDur` | `200ms` | Upper-middle of the planner-recommended `120`–`220ms`. The idle flicker is 120ms; making the flick **longer (200ms)** is the primary differentiator — a deliberate "낼름" hold rather than the idle's quick twitch. 200ms also sits just *after* `eatSquashDur`(180ms)/`eatPulseDur`(150ms), so the eat reads as one soft sequence: lunge-squash settles, then the tongue lingers a beat longer like a satisfied taste, mirroring how `bulgeFadeMs`(200) and `--eat-squash-dur`(180) are tuned to chain. Shorter (120–150ms) made the flick indistinguishable from a coincidental idle flicker; 220ms started to feel like the tongue was "stuck out." |
| `tongueFlickLengthScale` | `1.6` | The flick draws the tongue at `headTongueLength × 1.6` (3px → ~4.8px) at its peak — a visibly bigger "낼름" than the idle 3px tongue. This is the secondary differentiator (length, on top of duration). Kept under `2.0×` so the tongue still reads as a cute peek, never a lizard's full extension (the `--head-mouth: tongue-tip only` cozy rule: "cozy snakes don't gape"). Implemented as a peak — the simplest read is a single ease in-out over `tongueFlickDur` so the tongue extends and retracts once; a plain on-at-1.6× for the full duration is an acceptable cheaper fallback (still differentiated by the longer hold). |

**Gating (no new color/shape, OR-combined with idle).** The tongue is drawn when `idleTongueVisible(now) OR flickActive(now)`. `flickActive` is true while `now - tongueFlickAt < tongueFlickDur`. During the flick window the tongue length is `headTongueLength × tongueFlickLengthScale` (ease in-out); outside it, idle draws the plain `headTongueLength`. This means: idle behavior is byte-for-byte unchanged when nothing was eaten; the flick simply *forces the tongue visible and longer* for 200ms after an eat, regardless of where the idle 1600ms cycle currently sits.

**Trigger timestamp (dev note, not a STYLE token).** The flick fires on apple consumption. Reuse the existing `eatStart` (game.js:403, set on the eat tick) — `eatStart` and `tongueFlickAt` would always be set on the same tick, so a separate variable is only worth adding if the dev wants flick duration fully independent of squash duration. Since `tongueFlickDur`(200) ≠ `eatSquashDur`(180) here, a dedicated `tongueFlickAt` set to `performance.now()` alongside `eatStart`, and reset to `-Infinity` in `init()`, is the cleaner choice. **Designer is agnostic on this**; either satisfies the visual spec. PAUSED mid-flick self-resolves because the window is only 200ms (spec Set B).

### Set C — yawn (장시간 직진 시 1회)

A rare, gentle head stretch on long straight runs — the cozy answer to "단조로운 직진 구간에서도 살아있는 느낌." It reuses the head squash transform (the same `ctx.scale(... )` path as eat-squash, spec Decision D), so there is **no new draw pass and no new color**. The whole point is *저빈도* and *미세*: it must be the kind of thing a player notices once in a while and finds endearing, never a tic.

| Token | 값 | 이유 |
|---|---|---|
| `yawnAfterMs` | `5000` | Midpoint of the planner-recommended `4000`–`6000ms`. Five seconds of unbroken straight travel before the snake "gets bored enough to yawn." On stage 1 (tick 220ms) that's ~22 cells of straight line — genuinely long, so the yawn only appears in sustained-corridor moments, not normal weaving play. Time-based (not tick-count) per Decision F so the *felt* straight-duration is identical across slow tutorial and fast stage 3. Below 4000 it would fire during ordinary play (annoying); above 6000 it becomes so rare players never see it (wasted motion). |
| `yawnCooldownMs` | `8000` | Above the planner floor of `6000`. After a yawn, even uninterrupted straight travel cannot re-trigger for 8s. Generously above `yawnAfterMs`(5000) so the cadence is clearly "yawn → long calm → maybe another," never a rhythmic pulse. The asymmetry (8s cooldown > 5s trigger) guarantees the *minimum* gap between two yawns is `yawnAfterMs + yawnCooldownMs` = 13s of straight travel — comfortably in "occasional, cute" territory. |
| `yawnDur` | `900ms` | One yawn's full ease-out→ease-in cycle. Much slower than eat-squash (180ms) on purpose: a yawn is a *languid* stretch, not a snappy bite. ~0.9s reads as a relaxed "하품" — slow open, slow settle. Tuned long enough to be legible as a distinct, sleepy motion but short enough that it's fully over before it could feel like the head is "stuck stretched." |
| `yawnFacingScale` | `1.08` | Peak scale along the facing axis (head elongates forward), within the planner range `1.0`–`1.10`. `1.08` is a *subtle* 8% lengthening — visible as a gentle "stretch toward the horizon" but well short of a comedic gape. Deliberately below the eat-squash facing peak (`eatSquashX = 1.18`) so a yawn never looks as forceful as a bite — different motions, different intensities. |
| `yawnPerpScale` | `0.96` | Peak scale across the facing axis (head narrows slightly), within range `1.0`–`0.95`. `0.96` paired with `1.08` keeps the product ≈ `1.037` — near area-preserving (same logic as `eatSquashX × eatSquashY ≈ 1.04`), so the head doesn't visibly *grow*, it *stretches*. The slight narrowing sells the "elongating" read of a yawn rather than a "puffing up." |

**Easing & composition.** Yawn uses the same triangular ease-out→ease-in envelope as `computeSquash` (peak at the midpoint of `yawnDur`, scale 1.0 at both ends). Implementation mirrors `computeSquash` as a parallel `computeYawn(now)` returning `[yawnSx, yawnSy]`, multiplied into the existing head transform alongside `pulse` and the eat `[sx, sy]` (game.js:719). Because all three compose **multiplicatively**, the chosen yawn peaks are kept mild so a yawn coinciding with an eat-squash can't stack into a grotesque scale — worst-case facing product `1.18 × 1.08 = 1.27` is still a soft stretch, not a balloon. This overlap is rare (yawn needs 5s straight; eating breaks nothing but the two *can* coincide) and the designer signs off on it being acceptable; if it ever reads as too much, lower `yawnFacingScale` first.

**Straight-run tracking (dev note, not a STYLE token).** Tracking which way the snake is going and how long it's gone straight is game-adjacent state, not a visual token, so it lives in dev's domain. Designer recommendation: a **time-based** `lastTurnAt` timestamp (reset whenever an applied `dir` actually changes heading), per Decision F, so the 5s threshold is felt consistently regardless of stage tick speed. Accumulate only in PLAYING; freeze in PAUSED/COUNTDOWN/STAGE_CLEAR/OVER/BLOCKED (a stopped snake is not "going straight"). Yawn is a pure render variation — it never touches head grid position, rotation, the v0.5.8 interpolation, collision, or score (spec Set C / Set E).

### v0.5.9 토큰 요약 (확정값)

| 파라미터 | 확정값 | 비고 |
|---|---|---|
| `wiggleAmpFactor` | `0.07` | was `0.15` — 절제 핵심 |
| `wiggleFreqHz` | `1.5` | was `2.0` — 속도 절제 |
| `wigglePhaseStep` | `Math.PI / 3` | 유지 (anti-sync) |
| wiggle 진행-감쇠 | 신규 토큰 없음 | 기존 `s/bulgeMaxScale` 항 재사용 |
| `tongueFlickDur` | `200` (ms) | idle 120ms 대비 길게 = 차별화 |
| `tongueFlickLengthScale` | `1.6` | idle 3px 대비 ~4.8px = 차별화 |
| `yawnAfterMs` | `5000` (ms) | 연속 직진 임계 |
| `yawnCooldownMs` | `8000` (ms) | 재트리거 금지 구간 |
| `yawnDur` | `900` (ms) | 1회 모션 지속(느린 하품) |
| `yawnFacingScale` | `1.08` | facing축 peak (미세) |
| `yawnPerpScale` | `0.96` | perp축 peak (면적 ≈ 보존) |

**색/폰트 일관성.** 신규 색 0개, 신규 폰트 0개. flick은 `headTongueColor`(`#ef9aa6`) 재사용, yawn은 머리 squash 변형만(색 무관), wiggle은 토큰 값만 조정. 모든 변경이 기존 cozy 팔레트·기존 머리 톤 안에서 이루어져 톤 일관성이 유지된다.

### dev 반영용 game.js TOKEN 키:값 목록

```
// --- 기존 토큰 값 변경 (v0.5.9 절제) ---
wiggleAmpFactor: 0.07,   // was 0.15
wiggleFreqHz: 1.5,       // was 2.0
// wigglePhaseStep: Math.PI / 3,  // 변경 없음

// --- v0.5.9 신규 토큰 (tongue flick) ---
tongueFlickDur: 200,           // ms, idle 120ms보다 길게
tongueFlickLengthScale: 1.6,   // headTongueLength * 1.6 peak

// --- v0.5.9 신규 토큰 (yawn) ---
yawnAfterMs: 5000,       // 연속 직진 임계
yawnCooldownMs: 8000,    // 재트리거 쿨다운
yawnDur: 900,            // 1회 모션 지속
yawnFacingScale: 1.08,   // facing축 peak scale
yawnPerpScale: 0.96,     // perp축 peak scale
```

신규 TOKEN 7개(flick 2 + yawn 5), 변경 2개. 직진 추적 상태(`lastTurnAt` 등)와 flick 트리거 타임스탬프(`tongueFlickAt` 또는 `eatStart` 재사용)는 TOKEN이 아닌 모듈 스코프 상태로 dev가 둔다.

## v0.6.4 둥근 몸·볼록한 소화 (#45)

소유자 피드백: 꺾이는 구간이 각지고, 소화 덩어리가 「몸을 길 삼아 이동하는」 것처럼만 보인다. 이번 버전은 렌더링만 바꾼다. 게임 규칙·tick·입력은 그대로이고 **새 색은 0개**다(`snakeBody`·`snakeShadow`·`bulgeFill` 재사용). 아래 규격은 v0.5.2 Set B·C, v0.5.3 bulge 규격 가운데 **겹치는 항목을 대체**한다. 나머지(머리 모양·눈·혀·하품·wiggle 값 등)는 그대로다.

### Set A — 둥근 경로 (v0.5.2 Set C `--corner-*` 대체)

| 항목 | 값 | 이유 |
|---|---|---|
| 몸 경로 | 칸 중심을 잇고 꺾임마다 **사분원**. 반지름은 `cornerRadiusFactor` | 원호는 칸 중심에서 앞뒤로 반지름만큼 떨어진 두 점에서 직선과 접선이 이어진다. |
| `cornerRadiusFactor` | `0.65` (칸, 내부 상한 1.0) | 소유자 피드백 「굽어지는 곳을 조금 더 둥글둥글하게」. 0.50·0.65·0.80·1.00을 비교해 골랐다. 0.65는 ½칸보다 눈에 띄게 둥글면서, 연속으로 꺾을 때도 머리 위치가 튀지 않는 가장 큰 값이다. 0.80부터는 연속 꺾임에서 머리가 한 프레임에 1.8px 이상 움찔한다. 1.00은 곡선이 꺾인 칸 중심에서 0.414칸 떨어져 지나, 몸(반두께 0.43칸)이 그 칸 중심을 겨우 덮는다. |
| 연속 꺾임 자동 클램프 | **바로 옆 칸끼리 꺾이면 두 꺾임 모두 반지름 0.5로 당긴다** | 꺾임 하나는 중심에서 앞뒤로 반지름만큼의 경로를 쓴다. 그래서 한 칸 간격 두 꺾임은 반지름 합이 1을 넘으면 곡선이 겹친다. 2칸 이상 떨어진 꺾임은 그대로 0.65다. 지그재그·뱀이 접힌 구간은 ½칸 그대로 보이고, 직선이 낀 꺾임만 더 둥글어진다. |
| 클램프 비율 | 0~1 연속 | 당기는 정도는 이웃 꺾임의 중심이 그려지는 범위 안에 얼마나 들어와 있는지(끝에서 0 → 반 칸 안쪽이면 1)에 비례한다. 켜고 끄는 식이면 꺾임이 머리 쪽에 생기거나 꼬리 쪽에서 빠질 때 반지름이 툭 바뀌어 꼬리가 튄다. |
| 적용 범위 | **모든 꺾임** — 목(머리 뒤 첫 칸), 몸통, 꼬리 쪽 마지막 칸까지 | v0.5.2는 `i ∈ [2, len-3]`만 둥글려 목·꼬리 쪽이 각졌다(`--corner-tail-handling` 폐기). 꼬리 칸은 꼬리가 직전에 있던 칸을 렌더 전용으로 기억해 둥글린다. |
| 이동 보간 (v0.5.8 대체) | 몸 전체가 경로 위에서 미끄러진다. **머리 끝·꼬리 끝만** 경로를 따라 `renderT`만큼 움직인다 | 마디마다 직선 lerp를 하면 꺾이는 순간 몸이 모서리를 대각선으로 가로지른다. |
| 머리 각도 (`--head-rotation` 대체) | 경로 접선 | 꺾일 때 90°로 툭 바뀌지 않고 곡선을 따라 돈다. |
| `bendMinTicks` | `0.4` (틱) | 회전 입력이 들어오면 머리 칸이 그 틱 안에 서서히 굽는다(입력 시점 0 → 틱 경계 1). 틱 끝 무렵에 들어온 입력도 최소 0.4틱에 걸쳐 굽혀 머리가 튀지 않는다. 0.5틱을 넘기면 머리가 다음 칸에 들어선 뒤에도 굽는 중이라 경로가 끊긴다. |
| 굵기·그림자 | 그대로 (`--body-thickness` 0.86칸, 그림자 +2px·y+1px) | |

### Set B — 볼록한 소화 덩어리 (v0.5.3 bulge 크기·모양 대체)

덩어리는 이제 몸 위에 얹는 타원이 아니라 **몸 윤곽 자체가 부풀어 오른 것**이다. 경로를 따라 원 13개를 놓고 반지름을 몸 반폭에서 cos² 꼴로 키운다(v0.6.5부터 덩어리가 3~4개면 9개, 5개 이상이면 7개 — 아래 「성능」). 몸과 같은 그림자 패스·초록 패스에 한 경로로 채워(알파 겹침 없음) 몸과 하나로 이어져 보이고, 꺾인 곳에서도 곡선 경로를 따라간다. 안에 비치는 과일은 `bulgeFill` 타원이다.

| 토큰 | 값 | 이유 |
|---|---|---|
| `bulgeSwellStart` | `0.17` (×칸, 반폭에 더함) | 막 삼켰을 때 폭 0.86+0.34 = **1.20칸**. 몸 두께보다 확실히 크지만 이웃 칸 몸과 붙어 보일 만큼은 아니다. |
| `bulgeSwellEnd` | `0.05` | 꼬리 쪽 폭 **0.96칸**. 끝까지 몸보다 조금 두툼해 「아직 소화 중」으로 읽힌다. |
| `bulgeSwellHalfLen` | `0.8` (칸, 앞뒤 각각) | 부푼 구간 전체 길이 1.6칸. 짧으면 혹처럼, 길면 몸 전체가 굵어진 것처럼 보인다. |
| `bulgeTintRadius` | `0.30` (×칸, 반높이) | v0.5.3의 0.817×0.80/2 ≈ 0.33과 비슷한 크기. 1.20칸 부풂 안에 여백이 남는다. |
| `bulgeAspect` | `1.15` (유지) | 과일 타원의 길이:폭. |
| `bulgeTintEndScale` | `0.6` | 과일이 꼬리 쪽으로 가며 크기 1 → 0.6으로 줄어든다. |
| `bulgeTintAlphaStart` / `End` | `0.9` / `0.12` | 과일 색이 **이동 내내 서서히** 흐려진다(진행률에 대해 선형). 끝에서 짧게 사라지던 v0.5.3과 달리 꼬리 근처에서는 거의 초록만 남는다. |
| `bulgeFadeMs` | `200` (유지) | 꼬리에 닿은 뒤 볼록함과 과일 색이 함께 가라앉는 시간. |
| `bulgeFlowSpeed`, `bulgeFill`, `wiggle*` | 유지 | wiggle은 덩어리 전체(부풂+과일)를 흔든다. 진폭은 과일 크기를 따라 줄어든다. |

폐기 토큰: `bulgeMaxScale`, `bulgeMinScale`, `bulgeWidthCapFactor`(덩어리가 몸 밖으로 나가지 않게 하던 상한. 이번에는 몸 밖으로 부푸는 것이 목표다).

### 그리기 순서

1. 몸 그림자 stroke + 부풂 그림자(같은 색, 한 번 채움)
2. 몸 초록 stroke + 부풂 초록
3. 과일 색 타원
4. 머리

### 성능

- 경로는 프레임마다 한 번 만든다. 칸 좌표·꺾임 반지름은 다시 쓰는 `Int16Array`·`Float32Array`에 담고(뱀이 길어질 때만 늘림), 점 계산 결과도 객체 하나를 다시 쓴다. 보드 위치(오프셋)도 경로를 만들 때 한 번 계산해 두므로(v0.6.5), **경로·덩어리 계산은 점마다 객체를 만들지 않는다**.
- 프레임 전체가 할당 0은 아니다. 배경과 과일 그리기는 `getStageOffset()`이 `{x, y}`를 하나씩 만들고(프레임당 1 + 과일 수 개), 머리의 찌그러짐·하품 계산은 `[sx, sy]` 배열을 돌려준다. v0.6.4는 경로 점마다 `getStageOffset()`을 불러 길이 120·덩어리 8개에서 프레임당 373개를 만들었다(v0.6.5는 2개).
- 몸: 직선 구간은 선분 1개, 꺾임 하나는 반지름과 관계없이 6개. 길이 60에 꺾임 20이면 패스당 path 명령 약 160개 × 2패스.
- 덩어리 수의 상한은 `BULGE_MAX` **8개**다. 스테이지 5~7은 과일이 한 번에 10개(`spawnCount: 10`)까지 떠 있지만, 9번째 덩어리가 생기면 가장 오래된 덩어리가 빠진다.
- 덩어리 그리기 비용은 동시에 있는 덩어리 수에 비례한다(대부분 원 래스터 비용). v0.6.5(#47)부터 덩어리마다 원 개수를 덩어리 수에 따라 줄인다: **1~2개 13개, 3~4개 9개, 5개 이상 7개**(같은 cos² 모양을 더 성기게 짚는다). 원 위치·반지름은 프레임마다 한 번 계산해 다시 쓰는 `Float64Array`에 담고, 그림자·초록 두 패스가 같이 쓴다. 최대: 8개 × 원 7개 × 2패스 = arc 112개 + 타원 8개(v0.6.4는 208개). 덩어리 1~2개일 때는 v0.6.4와 픽셀까지 같고, 3개 이상일 때는 윤곽 가장자리 픽셀만 조금 다르다.
