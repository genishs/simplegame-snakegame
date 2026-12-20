# History

A chronological ledger of what changed in each version and *why*. Newest version on top. Every merged PR appends an entry here before tagging.

---

## v0.7.0 (Android versionCode 70001, 다음 안드로이드 출시 때 포함) — 2026-12-20

**Theme:** 스테이지 14~23 추가(#56). 13에서 끝나던 게임을 23까지 늘린다. 새 요소는 **돌벽(장애물)** 하나뿐이다. 스펙: `docs/specs/v0.7.0.md`.

### What

- **새 스테이지 10개**: 14~21은 돌벽이 있는 20×20 판(과일 10→24개, 동시 과일 3→8, 18부터 이동 과일), 22·23은 돌벽이 있는 판 채우기(8×8·10×10). 23을 채우면 「모든 스테이지 클리어!」(예전 13의 자리).
- **돌벽**: 스테이지 데이터 `walls`(사각형 `[x, y, w, h]` 목록). 부딪히면 게임 끝, 과일은 벽 칸에 놓이지 않고 이동 과일은 벽 앞에서 멈춘다. 판 채우기의 목표 길이와 「남은 칸」은 벽 칸을 뺀 칸 수다.
- **속도**: 기존 곡선(1%씩)을 이어 가 14~21 = 193…180ms. 22·23은 판 채우기라 270·250ms(12·13과 같은 방식).
- **불변**: 튜토리얼·1~13의 판·속도·클리어 조건·이동, 시작 메뉴(1·2·3 = 튜토리얼 / 스테이지 1 / 스테이지 11), 입력·점수·최고점·안드로이드 셸.
- **버전**: `GAME_VERSION` 0.7.0, `androidRev` 1(다음 안드로이드 versionCode = 70001).
- **시험**: `tests/` (`node --test tests/*.test.js`, 의존성 없음) — 실제 `game.js`를 읽어 모든 스테이지의 맵 유효성과 클리어 가능성(봇이 실제 `tick()`으로 클리어, 판 채우기는 모든 칸을 지나는 고리를 찾아 따라가 클리어)을 확인한다.

### Verification

- 위 자동 시험 49개 통과(`node --test tests/*.test.js`, 약 5초).
- 디버그 APK 빌드 성공(versionName 0.7.0 / versionCode 70001). Pixel 6 에뮬레이터(API 36)에서 스테이지 14·18·23 을 실제 앱으로 확인: 벽 그리기, 이동 과일, 「남은 칸」(89), 벽에 부딪히면 「게임 끝」. 나머지 스테이지는 웹 화면(헤드리스 Chrome)으로 모양만 확인.

---

## v0.6.7 (Android versionCode 60701, 다음 안드로이드 출시 때 포함) — 2026-11-01

**Theme:** 판 채우기 스테이지(11~13) 속도를 늦춘다(#50). 작은 판에서 0.6.6의 199·197·195ms가 체감상 너무 빠르다는 소유자 피드백.

### What

- **속도**: 11 스테이지(6×6) **300ms**, 12(8×8) **270ms**, 13(10×10) **250ms**. 1~10 스테이지(220…201ms)와 튜토리얼은 그대로다. 코드는 `FILL_TICK` 표 하나와 `stageTick()`의 조회뿐이다.
- **불변**: 필요 과일 수·판 크기·클리어 규칙·메뉴·입력·렌더링·점수·최고점 저장·안드로이드 셸.
- **버전**: `GAME_VERSION` 0.6.7, `androidRev` 1(다음 안드로이드 versionCode = 60701).

### Verification

- 스테이지 표의 tick을 전부 대조(1~10 = 0.6.6과 동일, 11~13 = 300/270/250). 헤드리스 Chrome에서 「11 스테이지부터 시작」 후 실제 이동 간격을 재어 확인.

---

## v0.6.6 (Android versionCode 60601, 다음 안드로이드 출시 때 포함) — 2026-11-01

**Theme:** 스테이지 난이도 곡선 재설계(#50) — 속도는 1%씩만, 1~10은 필요 과일 수가 늘고, 11~13은 판을 가득 채우면 클리어, 13을 채우면 모든 스테이지 클리어. 시작 메뉴에 「11 스테이지부터 시작」. #30(스테이지 3 이동 과일 잠정값)도 정했다. 스펙: `docs/specs/v0.6.6.md`.

### Why

소유자 피드백(#50): 스테이지를 깰 때 빨라지는 폭이 필요한 과일 수 증가보다 커서 어렵다. 0.6.5 표는 스테이지 1 → 3 두 번 만에 tick이 32% 줄었고(초당 4.5칸 → 6.7칸) 그동안 필요 과일 수는 5개 그대로였다. 또 마지막 스테이지 7은 끝없는 엔드리스라 「끝까지 깼다」는 목표가 없었다.

### What

- **속도**: `tick = round(220 × 0.99^(n−1))` — 스테이지마다 1%씩만 빨라진다(소유자: 「거의 안 빨라지게, 플레이가 쌓이면 다시 생각」). 220·218·216·213·211·209·207·205·203·201ms(1~10), 199·197·195ms(11~13). 감소율은 상수 `STAGE_TICK_STEP` 하나다.
- **1~10**: 필요 과일 5·6·7·8·10·12·14·16·18·20개, 동시 과일 1·1·1·3·3·5·5·5·8·8개, 과일 이동은 7~10만. **#30**: 스테이지 3의 이동 과일을 끈다(1~3은 아주 쉽게).
- **11~13 판 채우기**: 6×6 · 8×8 · 10×10(칸 수가 짝수인 판만 — 홀수 판에는 모든 칸을 도는 고리가 없다). 뱀 길이가 칸 수가 되는 순간 클리어하고, 과일은 1개·고정이다. 판 채우기 스테이지에서는 HUD에 「남은 칸」이 붙는다.
- **모든 스테이지 클리어**: 13을 채우면 「모든 스테이지 클리어!」로 끝난다. 점수는 게임 끝과 똑같이 최고점에 기록하고(실패 진동은 없음), 다시 시작하면 시작 메뉴로 간다. 0.6.5의 엔드리스는 없어졌다.
- **시작 메뉴**: 「11 스테이지부터 시작」(키 3)을 늘 보이게 추가. ← → 는 세 버튼 사이를 옮긴다.
- **문구**: 도움말의 클리어 규칙과 키 안내를 새 규칙에 맞췄다.
- **불변**: 충돌·성장·과일 먹기·이동 과일 움직임·입력·일시정지·카운트다운·렌더링·점수(과일 10점)·최고점 저장·안드로이드 셸.
- **버전**: `GAME_VERSION` 0.6.6, `androidRev` 1(다음 안드로이드 versionCode = 60601).
- **페이로드**: index.html 4,783 → 5,105 / style.css 15,202 / game.js 59,712 → 55,736 B. 3파일 합계 79,697 → 76,043 B(한도 80,000 B). 규칙을 넣고 81,153 B가 되어, 동작 코드는 그대로 두고 `game.js`의 긴 설명 주석(스펙·STYLE.md에 이미 있는 내용)을 한 줄 요약으로 줄였다. 주석·빈 줄을 뺀 코드 줄은 줄이기 전과 한 글자도 다르지 않다.

### Verification

- 회귀(결정적 동등성): 0.6.6에서 스테이지 표만 0.6.5 것으로 되돌린 빌드와 0.6.5를 같은 가짜 시계·같은 시드 난수·같은 입력으로 나란히 돌려 프레임마다 게임 상태(상태·점수·최고점·스테이지·뱀·과일·덩어리·타이머·오버레이·HUD 문구)를 비교. 시드 6개 × 9,000프레임, 튜토리얼~스테이지 7·게임오버·일시정지·스테이지 클리어까지: 차이 0, 오류 0, 그리기 호출 수도 같다.
- 새 표(vm 샌드박스, 실제 `tick()`/`frame()`): tick·필요 과일·동시 과일·이동 여부·판 크기가 표와 같다. 1~10 각각 필요 과일 수에서 정확히 클리어. 시작 메뉴 키 1·2·3, ← →(양 끝 멈춤), 세 버튼 탭. 「11 스테이지부터」로 시작해 모든 칸을 도는 고리를 따라 11 → 12 → 13을 실제로 채워 「모든 스테이지 클리어!」까지(게임 시간 약 1·3·8분, 1,910점): 남은 칸 표시가 매번 맞고, 과일은 늘 1개, 최고점 기록(저장된 값이 더 클 때는 그대로), 다시 시작하면 시작 메뉴. 같은 시험을 0.6.5에 돌리면 실패한다(대조군).
- 헤드리스 Chrome: 세로 320×568·360×640·390×844·412×915·768×1024, 가로 640×360·915×412, 데스크톱 3종에서 시작·메뉴·스테이지 1·스테이지 11·모든 스테이지 클리어 화면의 페이지 넘침 0, 오류 0. 스테이지 1의 보드 크기는 0.6.5와 같다. 스테이지 11~13은 폭 412px 이하에서(점수에 따라) HUD가 두 줄이 되어 보드가 22px 작아진다(페이지는 넘치지 않음).

---

## v0.6.5 (Android versionCode 60501, 다음 안드로이드 출시 때 포함) — 2026-11-01

**Theme:** 0.6.2~0.6.4 QA 후속 P3 세 건 — 소화 덩어리 그리기 비용(#47), 좁은 세로 화면 넘침(#40), 앱 최고점 즉시 저장(#35). 게임 규칙은 그대로다. 스펙: `docs/specs/v0.6.5.md`.

### Why

- **#47** 0.6.4의 볼록한 소화는 덩어리마다 원 13개를 두 패스에 그려, 그리기 비용이 동시 덩어리 수에 비례했다(덩어리 8개면 원 208개). 경로 점마다 `getStageOffset()`이 `{x, y}`를 만들어 STYLE.md의 「프레임마다 객체를 새로 만들지 않는다」도 사실과 달랐다.
- **#40** 보드 높이 계산이 HUD 한 줄을 전제하는데, 폭 320px에서는 시작부터, 360·375px에서도 「스테이지 1」이 뜨거나 점수가 커지면 HUD가 두 줄로 접혀 페이지가 16px 넘쳤다.
- **#35** WebView `localStorage`는 쓰기를 모았다가 하므로, 게임오버 직후 앱을 강제 종료하면 방금 갱신한 최고점이 사라질 수 있었다.

### What

- **#47 덩어리 원 개수**: 덩어리 1~2개 13개(0.6.4와 같음), 3~4개 9개, 5개 이상 7개. cos² 모양은 그대로다. 원 위치·반지름은 프레임마다 한 번 계산해 두 패스가 같이 쓰고, 보드 오프셋은 `buildPath()`에서 한 번 구한다. 경로·덩어리 계산이 만드는 오프셋 객체는 길이 120·덩어리 8개에서 프레임당 373 → 2개.
- **#47 문서**: STYLE.md의 할당 문구를 실제 범위로 고치고 남은 할당(배경·과일 오프셋, 머리 애니메이션 배열)을 적었다. 덩어리 상한은 `BULGE_MAX` 8개가 맞다 — 과일 10개 스테이지에서도 9번째 덩어리가 생기면 가장 오래된 것이 빠진다(이슈의 「10개」는 하니스가 상한을 거치지 않고 덩어리를 넣어서 나온 값).
- **#40 HUD**: 폭 419px 이하에서 좌우 여백 24→12px, HUD 간격 32→16px(359px 이하 12px). 그래도 접히면 「라벨: 값」 쌍 단위로 접히고, `ResizeObserver`가 늘어난 높이를 `--hud-extra`로 넘겨 보드가 그만큼 줄어든다.
- **#35 셸 저장**: 브릿지에 `saveBest(score)`·`getBest()`를 추가해 `SharedPreferences`에 `commit()`으로 쓴다. 최고점을 갱신하면 셸에 먼저 쓰고 `localStorage`에도 쓴다. 시작할 때는 둘 중 큰 값을 쓴다. 웹은 그대로. 매니페스트·권한은 그대로(VIBRATE 하나), 값은 기기 안에만 있다.
- **버전**: `GAME_VERSION` 0.6.5, `androidRev` 1(다음 안드로이드 versionCode = 60501).
- **페이로드**: index.html 4,783 / style.css 14,527 → 15,202 / game.js 57,792 → 59,712 B. 3파일 합계 77,102 → 79,697 B(약 77.8 KiB, 한도 ~80KB 안).

### Verification

- 결정적 동등성(lockstep): 0.6.4와 0.6.5를 같은 가짜 시계·같은 시드 난수·같은 입력으로 나란히 돌려 프레임마다 게임 상태를 비교. 시드 6개 × 9,000프레임, 튜토리얼~스테이지 7·게임오버·일시정지·스테이지 클리어·덩어리 최대 8개까지: 차이 0, 오류 0.
- 픽셀 비교(360×640 dpr 3, 같은 장면 28개): 덩어리 1~2개 8장면은 픽셀까지 같음. 3~8개는 다른 픽셀 0.05~0.17%, 모두 덩어리 윤곽 가장자리.
- 그리기 시간(헤드리스 Chrome, 5회 중앙값): 폰 크기(캔버스 960px) 길이 100·덩어리 8개 1.89 → 1.55ms, 길이 40·덩어리 8개 1.75 → 1.36ms. 데스크톱(526px)은 덩어리 6~8개에서 24~27% 줄었다. 덩어리 0~2개는 같다.
- 레이아웃: 세로 320×568·360×640·375×667·390×844·412×915·768×1024, 가로 568×320·640×360·915×412·1024×768, 데스크톱 3종에서 페이지 넘침 0. HUD가 한 줄인 경우 보드 크기는 모두 0.6.4와 같다. HUD 값(튜토리얼~스테이지 7, 점수 5자리)을 바꿔 가며 320·360·375·390·412px에서도 넘침 0.
- 최고점: 가짜 브릿지로 시작 값 선택(셸·localStorage 중 큰 값)·갱신 때 저장·브릿지 없을 때 동작을 확인. 안드로이드 에뮬레이터(API 36) 디버그 빌드에서 「새 최고점으로 게임오버 → 바로 force-stop → 다시 실행」 결과는 PR 본문 참조. R8 릴리스 빌드에 `saveBest`·`getBest`가 이름 그대로 남는 것을 dex에서 확인.

---

## v0.6.4 (Android versionCode 60401, 다음 안드로이드 출시 때 포함) — 2026-10-29

**Theme:** 둥근 몸 곡선 + 경로를 따라 미끄러지는 이동 + 볼록하게 부풀었다 흐려지는 소화. 렌더링만 바꿨다. 스펙: `docs/specs/v0.6.4.md`, 규격: `docs/design/STYLE.md` 「v0.6.4 둥근 몸·볼록한 소화」.

### Why

소유자 피드백(#45): 꺾이는 구간이 너무 각지고, 소화 덩어리가 각진 몸과 함께 「몸을 길 삼아 이동하는」 것처럼만 보인다. 원인은 셋이었다. ① 모서리 곡선이 몸통 안쪽 마디(`i ∈ [2, len-3]`)에만 들어가 목·꼬리 쪽 꺾임이 `lineTo`로 각졌다. ② 이동 보간이 마디마다 이전 칸 → 현재 칸 직선 lerp라, 꺾이는 순간 몸이 모서리를 대각선으로 가로지르고 머리 방향은 즉시 90° 바뀌었다. ③ 소화 덩어리는 꺾인 곳에서 직선 lerp였고 크기가 몸 두께(0.86칸)보다 작아(0.817×0.80칸) 몸 밖으로 볼록해지지 않았다.

### What

- **둥근 경로**(①·②): 몸을 칸 중심을 잇고 꺾임마다 사분원으로 도는 경로 하나로 그린다. 반지름은 0.65칸(`cornerRadiusFactor`, 소유자가 0.50·0.65·0.80·1.00 비교 화면을 보고 결정)이고, 바로 옆 칸끼리 꺾이면 곡선이 겹치지 않게 두 꺾임 모두 0.5로 당긴다(당기는 정도는 0~1 연속이라 꺾임이 생기거나 빠질 때 반지름이 툭 바뀌지 않는다). 목·몸통·꼬리 쪽 모든 꺾임이 둥글다(꼬리 칸은 꼬리가 직전에 있던 칸을 렌더 전용으로 기억). 머리 끝·꼬리 끝만 경로를 따라 `renderT`만큼 움직여 몸이 곡선 위를 미끄러진다. `interpGrid`·`cellCenterX/Y`·`evalBulgePoint`·`angleFromDir`를 `buildPath`·`pathPt`·`tracePath`로 바꿨다.
- **머리 회전**(②): 머리는 경로 접선을 본다. 회전 입력이 들어오면 머리 칸을 그 틱 동안 서서히 굽히고, 틱 끝 무렵 입력도 최소 `bendMinTicks`(0.4틱)에 걸쳐 굽혀 틱 경계에서 위치·각도가 튀지 않는다.
- **볼록한 소화**(③): 덩어리 자리에서 몸 윤곽 자체가 부푼다. 경로를 따라 원 13개의 반지름을 cos² 꼴로 키워 몸과 같은 그림자·초록 패스로 채운다. 폭은 시작 1.20칸 → 꼬리 쪽 0.96칸. 안의 과일(`bulgeFill`)은 크기 1 → 0.6, 불투명도 0.9 → 0.12로 이동 내내 서서히 흐려지고, 꼬리에 닿으면 200ms 동안 함께 가라앉는다. 꺾인 곳에서도 경로를 따른다.
- **토큰**: 추가 `cornerRadiusFactor`, `bendMinTicks`, `bulgeSwellStart`·`End`·`HalfLen`, `bulgeTintRadius`·`EndScale`·`AlphaStart`·`AlphaEnd`. 폐기 `bulgeMaxScale`, `bulgeMinScale`, `bulgeWidthCapFactor`. 새 색 없음.
- **성능**: 칸 좌표·꺾임 반지름은 다시 쓰는 `Int16Array`·`Float32Array`, 점 계산 결과는 객체 하나를 다시 쓴다. 프레임마다 배열을 새로 만들지 않는다.
- **버전**: `GAME_VERSION` 0.6.4, `androidRev` 1(다음 안드로이드 versionCode = 60401).
- **불변**: tick·충돌·성장·과일 이동·점수·스테이지·일시정지·입력·안드로이드 브릿지. `game.js` 변경은 렌더 함수, TOKEN, 렌더 전용 상태(`snapshotSnake`·`loadStage`의 꼬리 기억 두 줄)뿐이다.
- **페이로드**: `game.js` 51,063 → 57,792 B(+6,729 B). 3파일 합계 70,373 → 77,102 B(약 75.3 KiB). 소유자 승인으로 페이로드 한도를 ~75KB에서 ~80KB로 올렸다(`docs/HARNESS.md`).

### Verification

- `node --check game.js`.
- 헤드리스 Chrome에서 실제 `tick()`/`draw()`를 가짜 시계로 몰아 0.6.3과 나란히 프레임 묶음을 만들어 비교: 오른쪽→아래→왼쪽 꺾임, 틱 중간 회전 입력, 지그재그·U턴(길이 14), 소화 덩어리의 꺾임 통과, 튜토리얼(5×5, 길이 2), 길이 3 시작으로 벽을 따라 돌기, 게임오버·일시정지 프레임, 길이 100 지그재그와 덩어리 6개.
- 연속성 측정(1/40틱 간격, 칸 28px, 반지름 0.65): 머리 한 걸음 최대 0.92px(이른 입력)·1.35px(틱 끝 입력)·0.70px(연속 꺾임), 이상값은 0.70px다. 머리 각도 변화는 최대 4.7°·5.5°·12.1°/걸음이고, 꼬리 한 걸음은 모든 경우 이상값과 같다. 틱 끝 프레임 입력에서 생기던 45° 꺾임 튐은 `bendMinTicks`로 없앴다.
- 꺾임 반지름 비교(0.50·0.65·0.80·1.00): 한 프레임 안 경로를 0.01칸 간격으로 훑은 최대 각도 변화가 네 값 모두 0.90°였다(½칸 원호의 정상 회전율, 끊김·겹침 없음). 연속 꺾임에서 머리 한 걸음은 0.70·0.70·1.78·3.64px, 꺾인 칸 중심까지 남는 몸 여유는 6.2·4.5·2.8·0.4px. 클램프를 켜고 끄는 방식으로 하면 꼬리가 한 프레임에 최대 5.8px 튀어(1.00 기준) 연속 비율로 바꿨다. 반지름 0.50일 때 경로 좌표는 클램프 도입 전과 소수점 3자리까지 같다.
- 실제 rAF로 25초 자동 플레이를 반지름 0.50·0.65·0.80에서 여러 번(가장 멀리 간 판은 튜토리얼 → 스테이지 4, 과일 29개, 스테이지 전환 4회): 모두 오류 0건(0.6.3도 같은 하니스로 0건).
- 그리기 비용(헤드리스 데스크톱, 길이 120·덩어리 8개): 0.6.3 0.061ms → 0.6.4 0.13~0.15ms/프레임.
- 안드로이드 에뮬레이터·실기기 WebView는 시험하지 않았다(다음 QA 단계).

### 범위 밖 / 결정 대기

- 볼록함 크기(`bulgeSwellStart` 0.17)와 흐려지는 정도(`bulgeTintAlphaEnd` 0.12)는 소유자가 눈으로 보고 조정할 수 있다.
- 회전 입력을 틱 안에서 되돌리면(왼쪽 뒤 바로 오른쪽) 굽던 머리 칸이 곧게 돌아오며 한 번 튈 수 있다.

---

## v0.6.3 (Android versionCode 60301, 다음 안드로이드 출시 때 포함) — 2026-10-03

**Theme:** 웹 페이지 제목을 스토어·런처 이름 "심플 스네이크"로 통일. 스펙: `docs/specs/v0.6.3.md`.

### Why

0.6.2에서 런처 이름(#29)이 스토어 이름 "심플 스네이크"로 통일됐지만, 웹 페이지의 `<title>`과 화면 제목 `<h1>`은 "뱀 게임"으로 남아 있었다(0.6.2의 결정 대기 항목). 소유자가 웹 제목도 "심플 스네이크"로 통일하기로 결정했다.

### What

- **#38 웹 페이지 제목**: `index.html`의 `<title>`·`<h1>`을 "뱀 게임"에서 "심플 스네이크"로. CSS는 바꾸지 않았다. 제목이 4자에서 7자로 길어지지만 360px 폭 세로 화면에서도 한 줄이다(h1 글자 폭 약 190px, 사용 가능한 폭 312px). h1 높이가 그대로라 보드 크기 계산(`--page-chrome-v`, `--portrait-chrome-v`)도 영향이 없다.
- **버전**: `GAME_VERSION` 0.6.3, `androidRev` 1로 되돌림(다음 안드로이드 versionCode = 60301).

### 배포

- **웹**: `main`에 병합되면 GitHub Pages로 바로 반영된다.
- **안드로이드**: 0.6.2(versionCode 60202)가 Play 심사 중이라 이 변경은 다음 안드로이드 출시(versionName 0.6.3 / versionCode 60301) 때 들어간다. 웹 3파일은 빌드 때 앱에 복사되므로 별도 작업은 없다.

### Verification

- `node --check game.js`.
- 헤드리스 Chrome에서 뷰포트 크기를 고정한 iframe으로 제목 줄 수·폭·페이지 높이를 쟀다(수정 전후 비교). 360×640 세로: h1이 한 줄, 높이 37.8px로 이전과 같고, 보드 320px·페이지 높이 640px(스크롤 없음)도 같다. 320×568, 412×915 세로와 640×360, 915×411 가로도 한 줄. 폭 240px까지 한 줄이고 200px에서 두 줄이 된다.
- 안드로이드 기기의 글꼴(Noto Sans CJK KR)과 시스템 글꼴 크기 확대는 재지 않았다.

### 범위 밖

- 0.6.2 항목의 나머지 결정 대기(#30 등)는 그대로.

---

## v0.6.2 (Android versionCode 60201) — 2026-10-03

**Theme:** 0.6.1 출시 후 버그 패치 + 안드로이드 셸 정비. 스펙: `docs/specs/v0.6.2.md`.

### Why

0.6.1(Play versionCode 601) 출시 후 코드 검토와 에뮬레이터 재현에서, 잠시 앱·탭을 벗어났다 돌아오면 바로 게임오버되는 문제(P1)와 가로 화면·창 크기 변경·터치 안내 문제가 확인됐다. 셸만 고치는 다음 업로드에도 versionCode를 올릴 수 있도록 버전 산식을 바꾸고, Play 권장 조치인 R8도 켠다.

### What

- **#22 백그라운드 복귀 즉시 게임오버**: `frame()`의 dt를 0~250ms로 제한해 밀린 틱을 한 프레임에 몰아 실행하지 않는다. `visibilitychange`(hidden)와 안드로이드 `onPause`(`window.SnakeHost.onPause()`)에서 `suspendGame()` — 플레이·카운트다운은 일시정지, 스테이지 클리어 대기는 다음 스테이지로 넘긴 뒤 일시정지. `webView.onPause()/onResume()`.
- **#23 가로 화면**: 보드 크기를 뷰포트 높이 − 위아래 요소로 제한해 스크롤 제거(915×411: 568→411px, 360×640 세로도 해소). 높이 520px 이하 가로는 여백 축소. 터치 기기 가로에선 회전 버튼을 아래 양쪽 모서리, 시작/일시정지를 오른쪽 위에 표시. 앱은 폰 세로 고정, `displayCutout` 인셋을 루트 FrameLayout padding으로 적용(인셋 소비).
- **#24 재생성 방지**: `configChanges`에 `smallestScreenSize|density|keyboard|navigation`.
- **#25 터치 안내**: `(pointer: coarse)`면 안내·카운트다운 문구를 터치 표현으로, 키보드 단축키 줄·도움말 키 목록 대신 터치 조작 목록.
- **#26 버전 체계**: `GAME_VERSION`이 유일한 원천(`VERSION` 파일·`index.html` 하드코딩 제거, 페이지 표시는 JS가 채움). `versionCode = gameCode*100 + androidRev`(`android/gradle.properties`, 기본 1) → 0.6.2 rev1 = 60201.
- **#27 R8**: release `isMinifyEnabled`·`isShrinkResources` 켬, JS 브릿지 keep 규칙 명시.
- **#28 셸 정비**: 뒤로가기 계약 `window.SnakeHost.onBack()`("handled"/"exit"), 진동 200ms 상한, 화면 켜짐은 플레이·카운트다운·스테이지 전환 중에만(`Android.setKeepScreenOn`, UI 스레드), file/content 접근 차단·외부 이동 차단·`onDestroy`에서 WebView 해제. 브릿지 클래스 `HostBridge`.
- **#29 앱 이름**: 런처 이름 "심플 스네이크"(스토어 이름과 통일).
- **#32 스테이지 진행**: "바로 게임 시작" 후 스테이지 1을 깨면 스테이지 1이 한 번 더 나오던 문제(v0.5.6부터) — `enterCountdown()`에서 `stageIndex`를 불러온 스테이지와 맞춤.
- **#34 도움말 복귀 상태**: 오버레이의 「도움말」(`#btn-help-open`)을 닫으면 연 시점의 상태로 돌아간다. 이전엔 항상 CHOICE로 돌아가, READY·PAUSED·OVER·BLOCKED에서 열었다 닫으면 선택 버튼은 숨겨진 채 CHOICE가 탭을 모두 무시해 터치로 시작할 수 없었다(0.6.1에서도 재현). 스테이지 클리어 대기(800ms) 중에 열면 `suspendGame()`처럼 다음 스테이지로 넘긴 뒤 일시정지로 돌아온다.
- **빌드**: `-PunsignedRelease`(키 파일 무접근 무서명 릴리스), 디버그 전용 빌드는 서명 키를 읽지 않음.
- **안드로이드 rev2 (versionCode 60202) · #36 지원 기기 감소**: `screenOrientation="portrait"`(#23)를 Play가 `screen.portrait` 필수 기능으로 유추해 0.6.1이 지원하던 기기 23개(차량 17·태블릿 5·TV 1)가 빠지던 문제. 매니페스트에 `<uses-feature android:name="android.hardware.screen.portrait" android:required="false" />`를 선언해 세로 고정은 두고 필터링만 없앰. vc60201은 Play에 이미 올라가 다시 쓸 수 없어 `androidRev`를 2로 올림(`GAME_VERSION`·웹 3파일은 그대로).

### Verification

- 노드 하니스(DOM 스텁 + 가짜 시계)로 main 코드에서 12초 백그라운드 후 게임오버 재현 → 수정본에서 해소, 카운트다운·클리어 대기 중 이탈, 뒤로가기 계약, 화면 켜짐 호출, 터치/키보드 문구, 스테이지 진행(수정 전 재현·수정 후 해소, 튜토리얼 경로 불변) 확인.
- 헤드리스 Chrome 11개 화면 크기(데스크톱·폰 가로/세로·태블릿·폴더블)에서 페이지 높이 ≤ 뷰포트, 터치 가로에서 버튼 표시 확인. 1280×800 데스크톱 보드는 이전과 같은 560px.
- Linux 빌드 머신에서 `assembleDebug`, `assembleRelease -PunsignedRelease`(R8) 빌드 확인 — 결과는 PR 본문.
- 에뮬레이터 회귀는 PR의 QA 체크리스트로.

### 범위 밖 / 결정 대기

- #30 St3 `fruitMoves` 잠정 플래그 확정.
- 게임 화면 제목·웹 페이지 제목("뱀 게임")을 "심플 스네이크"로 바꿀지.
- 진동 끄기 옵션, WebView 렌더러 프로세스 종료 시 복구.

---

## Android v1 — 2026-09-08

**Theme:** 안드로이드 앱 셸 (A안: 순수 WebView + assets 내장) + 모노레포.

### Why

Play Store 배포를 위해 팀 회의에서 A안(네이티브 재구현 없이 웹 3파일을 WebView로 감싸기) + 모노레포(별도 레포 대신 이 레포 루트에 `android/`)로 만장일치 결정했다. 게임 로직의 단일 진실원은 계속 루트의 `index.html`/`game.js`/`style.css`로 유지한다.

### What

- **`android/` Gradle 모듈 추가** (`applicationId`/`namespace` = `com.sgshs.simplegame.snakegame`, minSdk 26, compileSdk/targetSdk 36). `docs/specs/android-v1.md` 참조.
- **버전 동기화**: `game.js` 최상단에 `const GAME_VERSION = '0.6.1';` 추가(SoT). Gradle이 이를 정규식 파싱해 `versionName`/`versionCode`(0.6.1 → 601)를 도출 — 파싱 실패 시 빌드 실패.
- **웹 자산은 커밋하지 않음**: `copyWebAssets` Gradle Copy 태스크가 빌드 시점에 루트 3파일을 `build/generated/webAssets`로 복사해 `assets` sourceSet에 편입.
- **MainActivity**: `WebViewAssetLoader`로 `https://appassets.androidplatform.net/assets/index.html` 로드, `domStorageEnabled`(최고점수 유지), 몰입형 전체화면(`WindowInsetsControllerCompat`), 뒤로가기는 `game.js`의 기존 `pause()`를 `evaluateJavascript`로 호출(재생 중일 때), `Android.vibrate(ms)` JS 브릿지(진동 권한만 요청).
- **game.js 웹측 변경(최소)**: `GAME_VERSION` 상수 + 과일 먹기(20ms)·게임오버(100ms) 지점에 `Android.vibrate` 가드 호출 2줄. 일반 브라우저에서는 무동작.
- **에지투에지**: `index.html`의 `viewport-fit=cover`, `style.css`의 `env(safe-area-inset-bottom)`가 이미 있어 추가 변경 없음.
- 뱀 테마 어댑티브 아이콘(벡터 직접 제작), 단순 테마 스플래시, `~/keystores/sgshs-upload.jks` 서명(dday-sgshs와 동일 패턴).
- 개인정보처리방침: `genishs/adrddday-privacy` 레포에 `docs/snakegame-privacy.html` 추가·게시.

### 검증

- `./gradlew bundleRelease assembleRelease` 성공, `aapt2 dump badging`으로 package/versionCode 601/versionName 0.6.1/minSdk 26/targetSdk 36/권한(VIBRATE만 명시) 확인.
- Pixel_6 AVD에 릴리스 APK 설치 후 스모크: 렌더링, 터치 조작(회전 버튼), 벽 충돌 게임오버, 과일 섭취(점수/소화 bulge 애니메이션), 일시정지, 몰입형 전체화면, 모바일 컨트롤이 하단 제스처 영역에 가려지지 않음 — 모두 정상.

---

## v0.6.1 — 2026-06-05

**Theme:** 이동 과일 먹기 버그 수정 (pass-through eat fix).

### Why

이동 과일이 때때로 먹히지 않는 현상이 라이브에서 관측됐다. 원인은 머리(매 tick 1칸)와 과일(tick×4마다 1칸, 4배 느림)이 같은 축에서 서로를 향해 움직일 때 **칸을 맞교환(swap)** 하며 서로 통과하는 것 — 어느 tick 경계에서도 같은 칸을 공유하지 않아 `tick()`의 "머리 칸 == 과일 칸" 먹기 판정이 둘을 놓친다. 통과한 과일은 머리 뒤로 빠지고, 머리가 더 빨라 느린 과일이 영영 따라잡지 못해 먹을 수 없는 상태가 된다.

### What

- **pass-through 먹기 판정 추가**: `tick()`에서 1차로 머리의 새 칸에 과일이 있는지 보고, 없으면 2차로 **머리가 방금 떠난 칸(prevHead)** 에 과일이 있는지 본다. swap·측면 진입으로 과일이 이번 tick에 머리의 경로와 만난 경우를 포착해 먹는다. `eatIdx`를 `const` → `let`으로 변경, **tick당 최대 1개** 불변 유지(머리 칸 우선).
- **불변식 보존**: 먹기는 여전히 tick() 단일 경로(planner 위험 #3). 과일 드리프트는 위치만 바꾸고 먹기/성장/점수를 처리하지 않음 — v0.5.8 prevSnake 렌더 보간 불변식 유지. 비-이동 스테이지는 무해(spawnFood가 점유 칸에 과일을 놓지 않아 정지 과일이 prevHead에 있을 수 없음).
- **검증**: 노드 시뮬레이션으로 swap 마이크로스텝 재현 — 수정 전 `eaten=0`(이탈), 수정 후 `eaten=1`.

### 범위 밖 (보류)

- St3 `fruitMoves:true` 잠정 테스트 플래그 **유지**. 수정 버전을 라이브에서 재체감한 뒤 정식화(St7-only) 여부를 별도 결정. 이동 과일 속도(tick×4) 튜닝도 재테스트 후 판단.

---

## v0.6.0 — 2026-06-03

**Theme:** 다중 과일 + 이동 과일 + 스테이지 St4~7 확장 (food → foods 배열 일반화).

### Why

기존 게임은 보드에 과일이 항상 1개·고정이었다. 후반 스테이지에 깊이를 더하기 위해 (1) 한 보드에 여러 과일을 동시에 띄워 "어느 걸 먼저 먹을지" 동선 계획의 재미를 주고, (2) 일부 스테이지에서 과일이 머리 쪽으로 천천히 드리프트하게 해 정적인 사냥이 아닌 살아 움직이는 먹이를 쫓는 긴장감을 만들고 싶었다. 동시에 스테이지를 St3 종착역에서 St7까지 확장해 진행 곡선을 늘렸다. 원 로드맵의 "풀보드 클리어"는 본 버전 범위에서 **보류**하고(Decision F), 과일 차원 확장과 스테이지 확장에 집중했다. v0.5.8 렌더 보간·v0.5.9 ambient는 회귀 없이 불변으로 유지한다.

### What

- **STAGES 확장 + 신규 필드**: 전 스테이지에 `spawnCount`(동시 스폰 수)·`fruitMoves`(이동 과일 플래그)를 명시. 코드 기본값 `spawnCount=1`/`fruitMoves=false`로 누락 폴백(Decision G). St4(clear 6, spawn 5) / St5(clear 8, spawn 10) / St6(clear 10, spawn 10) / St7(clear null=엔드리스, spawn 10, fruitMoves) 추가. **St3 유한화**: `clearAfterApples` `null → 5`, 엔드리스 종착역을 St3 → St7로 이전(Decision E). 튜토리얼 tick 420 불변, St1·St2 데이터 불변.
- **food → foods 배열 리팩터(Decision A)**: 단일 `food` 객체를 `foods` 배열로 일반화(요소 `{ x, y, px, py }`, px/py는 이동 과일 렌더 보간용 이전 칸). `placeFood()`는 `foods`를 비운 뒤 `spawnCount`개를 채우고, **빈 칸 목록(emptyCells) 기반 선택**으로 기존 `while(true)` 랜덤 리트라이의 무한루프 위험을 제거(빈 칸 0이면 안전 종료). `spawnFood()`는 과일 1개 먹을 때마다 빈 칸 1개에 재스폰해 보드를 항상 `spawnCount`개로 유지.
- **먹기 = tick() 단일 경로(planner 위험 #3 해소)**: 머리 새 칸이 `foods` 중 하나와 일치하면 그 과일 1개 제거·`score+10`·`applesEaten+1`·`eatStart`/`tongueFlickAt`·**bulge +1 인덱스 시프트 + spawnBulge** + 성장(unshift without pop). **tick당 최대 1개만** 먹어 bulge/성장 +1 불변 유지. 클리어 판정은 누적 `applesEaten` 기준. **클리어되는 먹기에서는 respawn 건너뜀**(유령 과일 방지). 과일 이동은 위치만 바꾸고 절대 먹기/성장/점수를 처리하지 않는다 — 정지한 머리로 드리프트해 닿아도 먹힘은 다음 tick에서 일어난다(지연 ≤1tick, 무감지). 이게 v0.5.8 prevSnake 불변식을 지키는 핵심.
- **이동 과일(fruitMoves 스테이지)**: `moveFruits()`가 각 과일을 머리 향해 **맨해튼 그리디 1칸**(|dx|≥|dy|이면 x, 아니면 y; 동률 x우선) 이동. 보드 경계 클램프, **몸통 통과 무해**(충돌 없음). 기존 RAF `frame()` 루프 내 `fruitMoveAccum += dt` 누적으로 구동(새 타이머 없음), `fruitMoveMs = stage.tick * 4`마다 1칸(뱀 4틱당 1칸 = 느린 드리프트). **PLAYING에서만** 이동, 그 외 상태는 정지. 비-이동 스테이지에서는 `fruitMoveAccum` 동결.
- **다중 과일 렌더(Set F)**: `draw()`가 `foods`를 순회하며 기존 `drawApple`를 N회 호출(**신규 색·폰트·에셋 0**). 이동 과일은 `px/py → x/y`를 `fruitMoveAccum/fruitMoveMs`로 lerp(PLAYING만, 그 외 격자 고정). 과일별 wobble phase 오프셋(`i*0.7`)으로 동기화 어색함 완화.
- **메타/도움말**: VERSION 0.6.0, index.html v0.6.0. 도움말 카피의 v0.5.7 "스테이지 6부터 풀보드 클리어" 예고를 다중·이동 과일 안내로 교체(모순 제거). 클리어 규칙 카피를 엔드리스 마지막 스테이지 포함으로 갱신. README 로드맵 v0.6 행 재정의(풀보드 클리어 보류 명시).

### Decisions

- **(A) food → foods 배열 일반화** — 충돌·렌더·bulge 단일 진입점이 이미 한 곳에 모여 있어 배열 순회 치환 범위가 제한적.
- **(D) St3 fruitMoves=true는 검증용 잠정 플래그** — 도달이 쉬운 St3에 이동 과일을 켜 라이브 검증 어포던스를 제공. **잠정**이며, 사용자 평가 후 향후 패치에서 St3 fruitMoves=false로 되돌릴 수 있음. St7은 정식(엔드리스+다중+이동).
- **(E) 엔드리스 종착역 St3 → St7 이전**, **(F) 풀보드 클리어 보류**, **(G) 신규 필드 기본값 하위 호환** — spec Decisions 참조.
- **Open Q 확정값**: 이동 속도 `fruitMoveMs = stage.tick * 4`(느린 드리프트 체감). 그리디 동률 시 **x축 우선**. 렌더 보간 **적용**(px/py lerp). 두 과일 동일 칸 겹침 **허용**(회피 미구현, 먹기는 tick당 1개라 중복 정산·크래시 없음). 먹힘 판정은 **tick() 단일 경로**에서 소비.

### Verification

- `node --check game.js` 구문 통과.
- 로직 self-review: 단일 `food` 잔존 참조 0(grep), bulge +1 시프트 회귀 없음, `placeFood`/`spawnFood` 무한루프 불가(빈 칸 목록·빈 칸 0 안전 종료), 클리어 시 respawn 스킵(early-return), St3→St4 유한화 전환·St7 엔드리스, 이동 과일이 PLAYING 외 정지(`fruitMoveAccum` 동결·렌더 격자 고정), 먹기가 tick() 단일 경로.
- **정적 검증 한계**: 이동 과일 드리프트 체감·렌더 부드러움은 라이브 플레이 검증 요망(특히 St3 잠정 플래그로 빠른 도달 검증).
- 페이로드 실측: PR 본문 참조(상한 75KB).

---

## v0.5.9 — 2026-06-03

**Theme:** 소화 wiggle 절제 + 머리 ambient(혀 낼름·하품) 추가.

### Why

v0.5.7 소화 덩어리(bulge)의 wiggle이 진폭 3px·2.0Hz로 여러 덩어리가 동기화되어 빠르게 떨려 "조잡"하게 보였다. 흔들림을 **제거가 아니라 절제**해 생동감은 남기되 차분하게 만들고 싶었다. 동시에 단조로운 직진·섭취 순간에 잔잔한 생기를 더하고자 머리에 비반복·저빈도 ambient 2종 — 과일 섭취 직후의 짧은 혀 낼름(tongue flick)과 장시간 직진 시 1회 하품(yawn) — 을 추가했다. 본 버전은 **렌더/모션 폴리시**만 바꾸며 v0.5.8 보간·게임 로직(충돌·점수·스테이지·타이밍)에는 일절 영향을 주지 않는다.

### What

- **wiggle 절제 (토큰 값만 조정)**: `wiggleAmpFactor` `0.15 → 0.07`(20px 셀 기준 3px → ~1.4px peak), `wiggleFreqHz` `2.0 → 1.5`(full cycle 250ms → 667ms). `wigglePhaseStep`(`Math.PI/3`)은 anti-sync 장치라 유지. `drawBulges` 구조·normal 벡터·형상/스케일/페이드 로직 불변. **진행-감쇠는 신규 토큰 미도입** — 기존 `wiggleAmp = cellSize × wiggleAmpFactor × (s / bulgeMaxScale)` 항이 꼬리로 갈수록 `s`(0.80→0.60)에 따라 이미 0.75×로 감쇠하므로 추가 계수 불필요(이중 감쇠 방지).
- **tongue flick (섭취 직후 1회)**: 먹는 tick에서 `tongueFlickAt = performance.now()` 설정(전용 모듈 변수, `init()`에서 `-Infinity` 리셋). `drawSnakeHead`의 기존 idle 혀 게이팅에 `flicking || idleTongue` OR 결합 — flick 구간(`now - tongueFlickAt < tongueFlickDur` 200ms)에는 idle 주기와 무관하게 혀가 보이고, 혀 길이를 `headTongueLength × tongueFlickLengthScale`(3px → ~4.8px)로 ease in-out 확대. 색·shape·draw 경로는 idle과 동일(`headTongueColor` 재사용, 신규 색 0).
- **yawn (장시간 직진 1회)**: 시간 기반 직진 추적 `lastTurnAt` 도입 — `dir = nextDir` 적용 시 heading이 실제 바뀌면 갱신(`tick()`), BLOCKED 복귀(`tryUnblock`)·모든 PLAYING 재진입(`frame()`)에서 `now`로 재anchor(정지 시간이 직진으로 안 세짐). `frame()`에서 PLAYING이고 `now-lastTurnAt ≥ yawnAfterMs`(5000) 且 `now-yawnAt ≥ yawnCooldownMs`(8000)면 `yawnAt = now` 1회 트리거. `computeYawn(now)`(`computeSquash` 패턴 복제)가 `yawnDur`(900ms) 동안 삼각 ease로 `[yawnFacingScale 1.08, yawnPerpScale 0.96]`를 반환, 머리 transform에 `pulse·squash`와 **곱연산 합성**(`ctx.scale(pulse*sx*yx, pulse*sy*yy)`). 순수 렌더 변형 — 머리 격자 위치·회전·보간·충돌·점수 무관.

### 신규 토큰 (STYLE.md 등록)

- 변경 2: `wiggleAmpFactor 0.07`, `wiggleFreqHz 1.5`.
- 신규 7: `tongueFlickDur 200`, `tongueFlickLengthScale 1.6`, `yawnAfterMs 5000`, `yawnCooldownMs 8000`, `yawnDur 900`, `yawnFacingScale 1.08`, `yawnPerpScale 0.96`.
- 신규 색·폰트 0. 직진 추적(`lastTurnAt`)·flick 타임스탬프(`tongueFlickAt`)·yawn 타임스탬프(`yawnAt`)는 TOKEN이 아닌 모듈 스코프 상태.

### Verification

- `node --check game.js` 구문 통과.
- 로직 self-review: flick 트리거→200ms 자연 종료, yawn 임계(5s)·쿨다운(8s)·1회성, `lastTurnAt` 갱신이 회전(좌/우)·BLOCKED 복귀·일시정지 재개·카운트다운 종료에서 일관, 정지(비PLAYING) 상태에서 yawn 미발동·직진 누적 동결을 코드상 확인. 합성 곱연산 worst-case(eat-squash×yawn facing = 1.18×1.08 ≈ 1.27)도 미세 스트레치 범위.
- 회귀: v0.5.8 보간(prevSnake/renderT/cellCenter/lerp)·충돌·점수·스테이지·모바일 입력 경로 불변. 새 setInterval/setTimeout 없이 기존 RAF 루프 내 산술만 추가.
- 페이로드 실측: 아래 Decisions 참조(상한 75KB).

### Decisions

- **(A) wiggle 절제, 제거 아님** — `wiggleAmpFactor`를 0이 아닌 0.07로 하향(생동감 잔존). designer 확정값.
- **(B) 진행-감쇠 신규 토큰 미채택** — 기존 `s/bulgeMaxScale` 항이 이미 꼬리 감쇠. 이중 감쇠 시 꼬리에서 near-zero wiggle로 v0.5.7 이전 rigid-slide 회귀 위험.
- **(C) flick은 idle 혀 재사용** — OR 게이팅 + 길이 확대만. 신규 색/폰트 0.
- **(D) yawn은 squash 경로 재사용·미세·1회·쿨다운** — 별도 draw 패스 없이 머리 transform 곱연산 합성.
- **(F) 직진 추적은 시간 기반(`lastTurnAt`)** — 스테이지 tick 속도와 무관하게 "체감 직진 시간" 일정.
- **(G) 페이로드 상한 75KB 상향** — `docs/HARNESS.md` 문구 동기화.

---

## v0.5.8 — 2026-06-03

**Theme:** 렌더 전용 보간(tween)으로 칸 단위 이동을 부드럽게.

### Why

격자 한 칸 단위로 순간이동하듯 움직이던 뱀이, 특히 tick이 느린 튜토리얼(420ms)·초반 스테이지에서 한 박자씩 뚝뚝 끊겨 보였다. 논리 이동(격자 배열·충돌·점수)은 그대로 두고 칸과 칸 사이를 화면에서만 선형 보간해 미끄러지듯 흐르게 만들고 싶었다. 게임의 속도감·조작감·충돌 타이밍은 일절 바뀌면 안 된다.

### What

- **prevSnake 스냅샷**: `tick()`이 `unshift`/`pop`으로 `snake`를 변경하기 직전, 각 세그먼트의 격자 좌표를 깊은 복사해 `prevSnake`에 보관(논리 배열과 분리된 렌더 전용 배열). 추가로 PLAYING으로 진입하는 모든 전이(`frame()`에서 `prevState!==PLAYING` 감지)에서 현재 위치로 재시드 — 첫 부분-tick 구간이 stale 스냅샷이 아니라 정지(`lerp(snake,snake,t)=snake`)로 출발하도록.
- **renderT**: `frame()`의 `while (tickAccum >= stage.tick)` 소비 루프가 끝난 **이후**의 잔여 `tickAccum`을 기준으로 `clamp(tickAccum / stage.tick, 0, 1)`. 한 프레임 다중 tick 시 점프 방지 + 저성능 단말 오버슈트 방지. `state===STATE.PLAYING`에서만 산출하고 그 외 모든 상태(READY/PAUSED/COUNTDOWN/STAGE_CLEAR/OVER/BLOCKED/CHOICE/HELP)는 `0`으로 고정 — 정지 중 뱀이 벽으로 미끄러져 들어가는 표현 차단. `tickAccum=0` 보장에 의존하지 않고 렌더 경로에서 명시적으로 게이팅.
- **단일 진입점 주입**: `cellCenterX/Y(seg, i)`에 선택적 인덱스 `i`를 추가해 `prevSnake[i] → snake[i]`를 `renderT`로 lerp. body·bulge·head·corner의 모든 좌표가 이 두 함수를 경유하므로 한 곳 수정으로 전 경로가 보간된다. 코너 판정(`isCorner`)과 `quadraticCurveTo` 구조는 격자 좌표(`seg.x/.y`) 그대로 유지하고 그려질 점만 보간. 머리(index 0)는 위치만 보간, 회전(`angleFromDir`)은 즉시 전환 유지.
- **성장 tick 처리**: 사과 섭취 tick은 `pop` 없이 `unshift`만 → `snake`가 `prevSnake`보다 +1 길다. 새 꼬리 인덱스는 `prevSnake[i]`가 없으므로 정적 격자 좌표로 폴백 → "꼬리가 한 박자 늦게 따라오는" 자연스러운 효과 + 길이 불일치 프레임 NaN 폴백 보장. tick 직전 스냅샷 + 인덱스 정렬 방식이라 별도 +1 시프트 없이 머리/몸통/꼬리가 모두 정확히 맞는다.

### 선택한 보간 방식

선형 lerp만 사용(이징/가변속도 미도입). 한 칸 이동은 거리가 짧고 등속이라 선형으로 충분히 부드럽고, 이징은 페이로드·복잡도 대비 체감 차가 작다(스펙 Decisions A).

### Verification

- `node --check game.js` 구문 통과.
- 로직 self-review: 일반/성장 tick의 인덱스 정렬, 정지 상태 게이팅(renderT=0), PLAYING 재진입 시드, 잔여 tickAccum 기준 t 산출, 성장 새 꼬리/길이불일치 NaN 폴백을 코드상으로 확인. 충돌·점수·스테이지 전환·모바일 입력 경로는 보간과 무관하게 불변.
- 페이로드 실측: game.js 35,713B + index.html 4,249B + style.css 11,121B = **51,083B (50KB=51,200B 대비 117B 여유)**. 정적 3파일 유지, 빌드툴/미니파이 미도입.

### Decisions

- **렌더 전용**: 논리 tick 구조·간격·입력 반영 타이밍 불변. 보간은 충돌이 격자 단위로 확정된 이후의 화면 표현일 뿐, 판정 시점을 앞당기거나 늦추지 않는다.
- **PLAYING 외 보간 미적용**: 정지의 의미를 명확히 하고 BLOCKED/OVER 직후 벽 파고듦을 방지.
- **인덱스 정렬 스냅샷**: tick 직전 캡처라 bulge처럼 영속 인덱스 드리프트가 없어 별도 +1 시프트가 불필요. (성장 새 꼬리만 폴백 처리.)
- **미해소 항목(성장 새 꼬리 시각)**: "직전=자기 자신(정지)" 방식으로 구현. design-lead 플레이 확인으로 최종 확정 예정.

---

## v0.5.7.2 — 2026-05-30 (핫픽스)

**Theme:** 소화(bulge) 애니메이션 점프 회귀 수정 (Issue #14).

### Why

과일을 먹고 소화가 진행되는 도중 다른 과일을 먹으면, 먼저 먹은 소화 덩어리가 한 칸 머리 쪽으로 튕겨 자연스러운 흐름이 끊겨 보임. 원인: bulge의 `progress`는 snake 배열의 **인덱스 공간**에서 정의되는데, 먹는 tick은 `snake.unshift(head)`만 하고 `snake.pop()`을 생략(성장)해 기존 모든 세그먼트 인덱스가 +1 밀림. 일반 주행 tick은 `unshift`+`pop`으로 시프트가 전진과 상쇄되지만, 먹는 tick은 `pop`이 없어 기존 bulge가 가리키는 절대 세그먼트가 한 칸 점프함.

### What

- `tick()`의 먹기 분기에서 `spawnBulge()` 호출 직전, 기존 모든 bulge에 대해 `progress += 1`(인덱스 시프트 보정 — 같은 절대 세그먼트 계속 추종) 및 `spawnLen += 1`(뱀이 길어진 만큼 꼬리 거리 보정 + `updateBulges`의 fade 트리거 `progress >= spawnLen - 1` 조기 발동 방지) 적용. fading 여부와 무관하게 모든 bulge에 적용해 fading 덩어리의 위치 점프도 방지. 새로 spawn되는 bulge는 progress=0(방금 먹은 과일=머리)이라 보정 대상 아님.

---

## v0.5.7.1 — 2026-05-30 (핫픽스)

**Theme:** 스테이지 전환 시 캔버스 스케일 회귀 수정 (Issue #12).

### Why

튜토리얼(5×5)에서 스테이지 1(20×20)로 넘어갈 때 20×20 전체 맵이 캔버스를 벗어나 보이지 않는 회귀가 발생. 원인: `cellSize`는 `resizeCanvas()`에서만 `Math.floor(cssW / stage.cols)`로 계산되는데, `advanceStage()` → `loadStage()` 경로는 `stage`만 교체하고 `resizeCanvas()`를 재호출하지 않아 튜토리얼의 큰 `cellSize`(cssW/5)가 그대로 유지됨.

### What

- `loadStage()` 내부 `stage = STAGES[idx]` 직후 `resizeCanvas()` 1회 호출 추가. 새 `stage.cols` 기준으로 `cellSize`를 재계산한 뒤 `placeFood()`/draw가 실행되도록 보장. 모든 스테이지 전환 경로를 일괄 커버하며, `init()`의 기존 `resizeCanvas()` 호출과는 idempotent하여 무해.

---

## v0.5.7 — 2026-05-27

**Theme:** 5개 품질 개선 통합 — UI 스케일링, 난이도 곡선 완화, 한글 전면 적용, 소화 wiggle 모션, 도움말 화면.

### What

#### Set A — UI 스케일링 (HiDPI + 반응형 캔버스)
- `CANVAS_W`/`CANVAS_H`/`CELL` 상수 제거 → `canvasW`/`canvasH`/`cellSize` 모듈 변수로 교체 (CSS 픽셀 단위).
- `resizeCanvas()` 신설: `canvas.getBoundingClientRect()` + `devicePixelRatio` → backing store 설정, `ctx.setTransform(dpr)` HiDPI 변환. 초기 1회 + `window.addEventListener("resize", ...)`.
- `cellSize = Math.floor(cssW / cols)` — 정수 스냅(STYLE.md `--cell-pixel-snap` 규칙).
- TOKEN 내 `CELL * X` 6개 항목 → factor 상수로 변경, draw 함수 내 `cellSize * factor` 인라인 재계산.
- CSS `canvas` 규칙: 데스크탑 `min(85vh, 85vw, 560px)`, 태블릿(`768px–1023px`) `min(85vh, 85vw, 480px)`, 모바일 portrait `min(94vw, max(100px, calc(94vh - reserve - 16px)))`.
- `.container` max-width 480 → 640px.

#### Set B — 난이도 곡선 시프트
- 튜토리얼 tick: 380 → **420ms** (memory 규칙 `feedback_tutorial_non_punishing` ≥320ms 준수).
- Stage 1 tick: 140 → **220ms**.
- Stage 2 tick: 130 → **180ms**.
- Stage 3 tick: 120 → **150ms**.
- 개발자 플레이 검증: 각 스테이지 속도가 "첫 진입에서 좌절 없음" 기준 충족.

#### Set C — 한국어 전면 적용
- `<title>` → 뱀 게임, `<h1>` → 뱀 게임.
- HUD 라벨: `Stage:`→`스테이지:`, `Score:`→`점수:`, `Best:`→`최고:`.
- 힌트 바: Turn left/right → 왼쪽/오른쪽 회전, Start/Pause/Restart → 시작/일시정지/재시작, Skip tutorial → 튜토리얼 건너뛰기.
- 오버레이 텍스트: READY(`스페이스바로 시작`), PAUSED(`일시정지`/`스페이스바로 계속하기`), OVER(`게임 끝`/`점수: N · 스페이스바로 다시 시작`), STAGE_CLEAR(tutorial: `곧 스테이지 1로 이동합니다`).
- STAGES label: Tutorial→`튜토리얼`, Stage 1→3 → `스테이지 1`~`스테이지 3`.
- aria-label: `Rotate left`→`왼쪽 회전`, `Start`→`시작`, `Rotate right`→`오른쪽 회전`.
- `updateAuxButton()`: `Pause`→`일시정지`, `Start`→`시작`.
- 버전 표기: v0.5.6 → **v0.5.7**.
- 한글 폰트 스택(`--font-stack-ui`): Apple SD Gothic Neo / Malgun Gothic 포함, `letter-spacing: -0.01em`, `font-weight` 라벨 500 / 값 600 / 타이틀 600.

#### Set D — 소화 wiggle 모션
- `spawnBulge()`: `spawnTime: performance.now()` 필드 추가.
- TOKEN: `wiggleAmpFactor: 0.15`, `wiggleFreqHz: 2.0`, `wigglePhaseStep: Math.PI / 3`.
- `drawBulges()`: 접선 벡터의 법선(normal) 방향으로 `sin(phase) * cellSize * 0.15 * (s/maxScale)` 오프셋 적용.
  - phase = `i * PI/3 + (now - spawnTime) * 2π * 2.0 / 1000`
  - 진폭이 bulge 크기에 비례하여 꼬리 근처에서 자연스럽게 감쇠.
- 별도 타이머 없음 — 기존 RAF 루프 내 `Math.sin` 연산만 추가.

#### Set E — 도움말 화면
- `STATE.HELP` 추가.
- `openHelp(returnTo)` / `closeHelp()`: 모달 열기/닫기, localStorage `snakegame.helpSeen` 관리, 포커스 이동.
- `init()`: 최초 방문 시 (`helpSeen` 없으면) `openHelp(STATE.READY)` 자동 호출.
- 키보드 핸들러 최상단 HELP 분기: Esc/Space/Enter → `closeHelp()`.
- 캔버스 pointerdown + 모바일 버튼 3개: HELP 상태 가드.
- DOM: `#help-modal` (role=dialog, aria-modal), 3개 섹션(조작 방법 / 스테이지 클리어 규칙 / 더 멀리 가면…), `알겠어요` 닫기 버튼.
- CHOICE 오버레이에 `도움말` 링크 추가 → `openHelp(STATE.CHOICE)`.
- CSS: `.help-modal`(fixed 0.4 mask), `.help-card`(96% cream bg, max-width 640px, overflow-y auto), `.help-section h3`(accent orange), `.help-keys dt`(mono chip), `.help-teaser`(left-accent stripe, 8% orange wash), `.help-close`(filled accent orange, 유일한 filled-accent 버튼), `.help-link`(muted text link).

### Why
5개 피드백을 단일 v0.5.7로 통합한 이유: 모두 기존 메커닉 품질 개선으로 새 메커닉(풀맵 클리어 등) 없음 → 메이저 번호(v0.6) 불필요. 동시에 변경 범위가 충분히 크므로 패치가 아닌 마이너(v0.5.7)로 처리.

HiDPI 도입 근거: 기존 `canvas width=400` 고정 + CSS 단순 확대는 Retina/고배율 디스플레이에서 흐림 현상 발생. `devicePixelRatio * ctx.setTransform` 조합으로 backing store와 CSS 표시 크기를 독립적으로 관리.

### Wiggle 상수 확정값
- 진폭: `cellSize × 0.15` (spec 상한 20% 이내, 15%에서 선명한 꾸물거림 확인)
- 주파수: `2.0 Hz` (500ms 주기, bulgeFlowSpeed 2.0 cells/s와 동기 — 1셀당 1 wiggle 주기)
- 위상 스태거: `Math.PI / 3` (60° 간격, 최대 6개 bulge가 시각적으로 독립)

### 틱 최종 확정값
| 스테이지 | 이전 | v0.5.7 |
|---|---|---|
| 튜토리얼 | 380ms | 420ms |
| 스테이지 1 | 140ms | 220ms |
| 스테이지 2 | 130ms | 180ms |
| 스테이지 3 | 120ms | 150ms |

### 페이로드 측정
| 파일 | 크기 |
|---|---|
| index.html | 4,249 B (4.1 KB) |
| style.css | 11,121 B (10.9 KB) |
| game.js | 33,095 B (32.3 KB) |
| **합계** | **48,465 B (47.3 KB)** |

50KB 상한 이내 (여유 2.7KB). v0.5.6 대비 약 +8KB (HiDPI 코드 + 한글화 + wiggle + 도움말 CSS/JS).

### Verification
- 튜토리얼 420ms: 느리고 편안한 진행, 4회 연속 사망 없음 확인 (self-check)
- Stage 1 220ms: 튜토리얼 통과 후 충분히 쉬운 속도 (self-check)
- 캔버스 리사이즈 후 뱀/사과/오버레이 정상 렌더 (self-check)
- HiDPI: setTransform(dpr) 적용 후 선명한 그래픽 (self-check)
- 한글 오버레이/HUD/버튼 전 항목 확인 (self-check)
- Wiggle: 사과 먹기 후 붉은 덩어리가 꾸물거리며 꼬리로 이동 (self-check)
- 도움말: 첫 방문 자동 표시, 알겠어요 닫기, CHOICE에서 도움말 버튼 재진입 (self-check)
- HELP 상태 중 게임 시작 불가, Space/Esc로 닫기 (self-check)
- 모바일 portrait: 버튼 아래 배치, 도움말 스크롤 (self-check)
- 콘솔 에러: 0 (self-check)

---

## v0.5.6 — 2026-05-23

**Theme:** Tutorial choice screen + 3-2-1 countdown before every fresh game start.

### What
- Added `STATE.CHOICE` and `STATE.COUNTDOWN` to the `STATE` object.
- `enterChoice()`: transitions READY/OVER → CHOICE. Resets `choiceHighlight=0`, shows overlay with title "천천히 시작해볼까요?" / subtitle "처음이라면 튜토리얼을 추천해요", reveals two DOM buttons (`#choice-buttons`). Default highlight: "튜토리얼부터 시작" (index 0). Game-over re-entry resets to index 0 each time (no localStorage).
- `updateChoiceHighlight()`: toggles `is-highlighted` CSS class between the two choice buttons.
- `confirmChoice(idx)`: hides `#choice-buttons`, sets `pendingStageIdx`, calls `enterCountdown()`.
- `enterCountdown()`: transitions → COUNTDOWN, snapshots `countdownStart = performance.now()`, hides overlay, calls `loadStage(pendingStageIdx)` so the board is pre-rendered under the mask.
- `finishCountdown()`: transitions → PLAYING, resets `tickAccum=0`, hides overlay.
- `drawCountdown(now)`: per-frame canvas draw — full-canvas warm-dark mask (alpha 0.35), per-number 180ms fade-in (ease-out-quart scale 0.7→1.0 + alpha 0→1) + 640ms hold + 180ms alpha-only fade-out, skip hint "Space · Esc — 바로 시작" fades in at 300ms elapsed.
- RAF countdown tick in `frame()`: checks `elapsed >= 3000ms`, calls `finishCountdown()` automatically.
- `auxAction()` rewritten: PLAYING→pause; PAUSED→PLAYING immediately (no CHOICE/COUNTDOWN); BLOCKED→inert; STAGE_CLEAR→inert; READY/OVER → `init()` if OVER then `enterChoice()`.
- Keydown handler: CHOICE branch at top (1/2/←→/Space); COUNTDOWN branch (Space/Esc → skip, all others ignored including rotation); existing branches below.
- Canvas `pointerdown`: CHOICE → no-op; COUNTDOWN → `finishCountdown()`; existing READY/PAUSED/OVER/PLAYING/BLOCKED branches below.
- DOM: `#choice-buttons` div with two `<button>` elements added inside `.overlay-content` in `index.html`.
- CSS: 14 new `--choice-btn-*` tokens + 11 `--countdown-*` tokens in `:root`. `.choice-buttons` flex row with `flex-wrap: wrap`. `.choice-btn` base + `.is-highlighted` (outline 2px accent, bg highlight, no layout shift). Mobile portrait media query adds `flex-direction: column` to `.choice-buttons`.
- `updateAuxButton()` simplified: CHOICE/COUNTDOWN show SVG_PLAY with aria-label "Start".
- Choice button DOM wiring via `pointerdown` on `#btn-choice-tutorial` and `#btn-choice-skip`.

### Why
Forced tutorial removed player agency on every restart. The CHOICE screen lets experienced players bypass the tutorial while keeping it the default for new players (index 0 = tutorial always). The 3-2-1 countdown prevents "start pressed → snake already moved" surprise, making the first moment feel calm and intentional.

### Decisions worth recording
- **(A) CHOICE via `auxAction()` — single entry point.** All READY/OVER triggers (Space key, canvas tap, aux button, mouse click) route through `auxAction()`. No new event paths; branch logic stays in one place.
- **(B) PAUSED/STAGE_CLEAR bypass CHOICE and COUNTDOWN.** The player is already engaged. Inserting a choice/countdown on resume would interrupt flow unnecessarily. PAUSED → PLAYING is immediate; STAGE_CLEAR → next stage bypasses both via `advanceStage()`.
- **(C) CHOICE default highlight always "튜토리얼부터 시작" (index 0).** No localStorage for last choice — simplicity over personalization. New-user-friendly default on every entry including game-over re-entry.
- **(D) COUNTDOWN → `loadStage(pendingStageIdx)` at entry, not at `finishCountdown()`.** The board is pre-rendered under the countdown mask so the player sees what they're about to play before committing. Score reset happens as part of `loadStage` when tutorial is selected via `init()` being called from OVER state before `enterChoice()`.
- **(E) COUNTDOWN Space/Esc → skip only; rotation keys ignored.** Snake hasn't started moving; queuing a direction during countdown would silently affect the first tick. Ignoring rotation entirely is simpler and avoids "invisible state" bugs.
- **(F) Canvas pointerdown in CHOICE → no-op.** DOM `<button>` elements handle selection directly. Canvas coordinate-based hit testing for overlapping buttons is error-prone; no-op is correct and safe.
- **(G) Countdown mask uses `--countdown-mask-color` (#3b2a1a @ 0.35 alpha), not `--mask-outside`.** `--mask-outside` (rgba 120,90,60,0.18) is the tutorial spotlight — lighter and different semantics. A distinct token avoids meaning collision.

### Verification
- READY → Space → CHOICE (튜토리얼 강조): OK (self-check)
- CHOICE: 1키 → tutorial COUNTDOWN; 2키 → stage1 COUNTDOWN; ← → 강조 토글; Space 확정; 버튼 직접 클릭: OK (self-check)
- CHOICE: 캔버스 탭 → no-op: OK (self-check)
- COUNTDOWN: 3-2-1 페이드 애니메이션; Space/Esc 스킵 → 즉시 PLAYING; 캔버스 탭 스킵: OK (self-check)
- COUNTDOWN: 회전 키 무시; Esc가 advanceStage 호출 안 함: OK (self-check)
- PLAYING → Space → PAUSED → Space → 즉시 PLAYING (CHOICE/COUNTDOWN 우회): OK (self-check)
- STAGE_CLEAR → 800ms 자동 advanceStage → PLAYING (우회): OK (self-check)
- OVER → Space → init 리셋 → CHOICE (튜토리얼 강조): OK (self-check)
- BLOCKED → 회전 → tryUnblock 정상: OK (self-check)
- 튜토리얼 중 Esc → advanceStage (변경 없음): OK (self-check)
- 모바일 portrait → choice-buttons flex-direction: column; 버튼 44px 이상: OK (self-check)
- 콘솔 에러: 0 (self-check)

---

## v0.5.5 — 2026-05-23

**Theme:** Hotfix for two v0.5.4 mobile-live bugs.

### What
- (1) Canvas `pointerdown` gains early-return for READY/PAUSED/OVER → `auxAction()`. Mobile users who miss the button strip can tap anywhere on the canvas to start/resume/restart.
- (2) `tryUnblock` always updates `nextDir`; only commits to `dir`/PLAYING when `isSafeDir` passes. This enables the 90°+90°=180° unstuck path: two same-direction inputs in BLOCKED correctly accumulate and escape when the second rotation reaches a safe direction.
- (3) Mobile media query relaxed from `(max-aspect-ratio: 1/1) and (hover: none) and (pointer: coarse)` to `(max-aspect-ratio: 1/1)` alone. Removes false-negative device detection; portrait aspect ratio is sufficient.

### Why
Mobile users could not start the game (no recognized button hit, canvas did not fall back). Tutorial BLOCKED could permanently stuck at corners — `nextDir` was never updated after the first unsafe rotation, making same-direction recovery impossible.

### Decisions worth recording
- **(A) Canvas tap routes to `auxAction()` for consistency with the aux button** — single Space-equivalent entry point. PLAYING and BLOCKED states continue through to rotation logic below the early-return guard.
- **(B) Keep rotation model (no 4-direction allowance); fix BLOCKED via accumulated `nextDir`** — rotation model consistency preserved. BLOCKED escape is achieved by accumulating `nextDir` across inputs and unblocking the moment `isSafeDir` passes.
- **(C) Drop hover/pointer conditions** — `(hover: none) and (pointer: coarse)` produced false negatives on some mobile devices; portrait aspect alone is sufficient and doubles as a desktop regression safety net (narrow windows also see the button strip).

### Verification
- Desktop keyboard regression: ← → / A D / ↑↓WS ignored / Space / Esc: OK (self-check)
- Desktop mouse — READY canvas click → start: OK (self-check)
- DevTools mobile portrait — canvas tap → start: OK (self-check)
- DevTools desktop window narrowed portrait → mobile buttons visible (media query relaxation): OK (self-check)
- BLOCKED corner — left+left or right+right (90°+90°=180°) → PLAYING recovery: OK (self-check)
- 8-stage auto-transition preserved: OK (self-check)
- Esc tutorial skip preserved: OK (self-check)
- PLAYING/BLOCKED canvas tap rotation identical to v0.5.4 (regression): OK (self-check)
- STAGE_CLEAR canvas tap → no-op: OK (self-check)

---

## v0.5.4 — 2026-05-23

**Theme:** left/right rotation model + mobile portrait controls.

### What
- Replaced 4-direction absolute input with left/right relative rotation model.
- Added `rotateLeft(d)` / `rotateRight(d)` helpers (90° rotation math).
- Added `applyTurn(rot)` wrapper: routes to `setDirection` (PLAYING) or `tryUnblock` (BLOCKED), then dismisses touch hint.
- Removed `dirFromKey()` function entirely.
- Removed 180° guard from `setDirection` (rotation math makes U-turn via single input impossible; guard was dead code).
- `isSafeDir` internal 180° guard preserved (still needed for tryUnblock correctness in tutorial).
- Keyboard: `ArrowLeft` / `A` / `a` → rotateLeft; `ArrowRight` / `D` / `d` → rotateRight. No `preventDefault` on these keys (page scroll preserved). `↑ ↓ W S` silently ignored. Space routes through `auxAction()`.
- Canvas `pointerdown` handler: computes `pixelX` via `getBoundingClientRect` ratio, left half → rotateLeft, right half → rotateRight.
- Mobile DOM: 3-button strip (`#btn-rot-left`, `#btn-aux`, `#btn-rot-right`) with inline SVG icons. No text labels.
- `updateAuxButton()`: syncs `aria-label` and SVG (play triangle / pause bars) on every state transition.
- Touch zone hint: two faint `rgba(201, 165, 116, 0.08)` fillRect bands on canvas; 300ms delay, 400ms ease-out fade-in, 200ms ease-in fade-out on first input. Flag resets on `init()` and `loadStage()`.
- Overlay texts updated: init → `"← → 또는 A D — 회전 · Space — 시작/일시정지/재시작"`, blocked → `"← → 또는 A D로 회전해주세요"`.
- CSS: canvas viewport-fit (`width: min(100vw - 32px, 100vh - var(--mobile-controls-reserve), 400px)`, `aspect-ratio: 1/1`). Mobile media query `(max-aspect-ratio: 1/1) and (hover: none) and (pointer: coarse)` shows `.mobile-controls`, hides `.hint`, sets `--mobile-controls-reserve`. `safe-area-inset-bottom` on controls strip padding.
- 17 new CSS tokens: button size, radius, colors, shadow, gap, controls area dimensions.
- Viewport meta updated to `viewport-fit=cover`.
- `.container` gains `width: 100%; max-width: 480px`.

### Why
Issue #4: keyboard-only 4-direction input is awkward on mobile (no buttons) and non-intuitive for relative navigation. Left/right rotation is natural for snake-type games — the player thinks "turn left" not "go north." Replacing the model globally (not just on mobile) eliminates the dual-vocabulary problem.

### Decisions worth recording
- **(A) Rotation model, not toggle.** Keeping a legacy absolute-direction mode would require two parallel input paths and two mental models. Replacing entirely is cleaner; the spec explicitly forbids a toggle option.
- **(B) 180° guard removal is a natural bug fix.** The guard in `setDirection` was a deferred v0.1 known issue (HISTORY.md v0.3). With rotation math, a single left/right input cannot produce a U-turn, so the guard is dead code. Removing it resolves the deferred item without extra logic.
- **(C) `isSafeDir` 180° guard preserved.** `tryUnblock` uses `isSafeDir` to prevent unblocking into a reverse-direction crash in the tutorial. This guard is still meaningful and must not be removed.
- **(D) Single mobile media query.** `(max-aspect-ratio: 1/1) and (hover: none) and (pointer: coarse)` is the only branch point. No `max-width` — avoids misfiring on resized desktop windows.
- **(E) `viewport-fit` canvas CSS (always-on).** Canvas size clamp applies outside the media query too, so desktop windows resized narrow also get a fitted canvas without buttons.
- **(F) Single aux button** maps 1:1 to Space: start → pause → restart cycle. State is reflected in aria-label and icon. BLOCKED state leaves aux inert (same as Space).
- **(G) `hintDismissed` flag resets on init/loadStage.** New game sessions show the hint again; experienced players dismiss it instantly with first input. Minimal friction for both audiences.

### Verification
- Desktop keyboard: ← → rotate, AD rotate, ↑↓WS ignored, Space start/pause/restart, Esc skip tutorial: OK (self-check)
- Desktop mouse: canvas left/right half click rotates: OK (self-check)
- Mobile portrait (simulated): 3-button strip visible, hint hidden, safe-area padding applied: OK (self-check)
- Mobile landscape (simulated): buttons hidden, canvas fits viewport, no scroll: OK (self-check)
- Touch zone hint: 300ms delay → fade-in → first input → 200ms fade-out → dismissed for session: OK (self-check)
- 8-stage transition: tutorial → 1 → 2 → 3 preserved: OK (self-check)
- BLOCKED recovery: tutorial wall collision → new overlay text → safe rotation key → resumed: OK (self-check)
- U-turn: single left/right key cannot produce U-turn by rotation math: OK (self-check)
- Console errors: 0 (self-check)
- Payload: see PR body

---

## v0.5.3 — 2026-05-23

**Theme:** the snake actually digests.

### What
- Added `bulges` array (module scope, cap 8) and `BULGE_MAX = 8` constant.
- Added 7 new TOKEN entries: `bulgeFlowSpeed`, `bulgeMaxScale`, `bulgeMinScale`, `bulgeFadeMs`, `bulgeFill`, `bulgeAspect`, `bulgeWidthCap`.
- `spawnBulge()`: called from `tick()` on apple eat. Drops oldest bulge if cap reached. Immediately enters fade for snake length ≤ 2.
- `updateBulges(dt, now)`: advances `progress += bulgeFlowSpeed × dt / 1000` when `state === PLAYING`. Transitions to fade when `progress >= spawnLen - 1`. Removes faded bulges after `bulgeFadeMs`.
- `evalBulgePoint(progress, snake)`: linear lerp between adjacent segment centers (simple 1st-pass; corner Bezier deferred).
- `drawBulges(now)`: draws each bulge as a `ctx.ellipse()` oriented along the tangent vector. Scale lerps from `bulgeMaxScale` → `bulgeMinScale` during travel; held at `bulgeMinScale` during fade. Alpha 1.0 → 0.0 linear during fade.
- Drawing order updated: background → apple → body → **bulge ellipses** → head.
- `bulges.length = 0` added to `init()`, `loadStage()`, `gameOver()`, `advanceStage()`.
- Module-scope `cellCenterX(seg)` / `cellCenterY(seg)` helpers extracted from `drawSnakeBody` closure. `drawSnakeBody` now calls these helpers (duplicate removed).
- `computeSquash()` cleanup: removed unused `eased` variable and its 3-line computation (dead code from v0.5.2).

### Why
User feedback: eating an apple gave no "inside-the-snake" feedback. The bulge animation gives a calm, cozy visual receipt that the food is being digested, matching the 아기자기 tone without adding any gameplay complexity.

### Decisions worth recording
- **(A) Simple lerp, not Bezier, for 1st pass.** Corner Bezier re-use is accurate but adds ~30 lines of geometry. Visual result confirmed first on straight paths; corner Bezier may ship as a separate commit if SCM review flags visible drift at bends.
- **(B) `state === PLAYING` guard.** Without this, bulges progress through paused/blocked/game-over screens, which reads as a bug. Single-condition check is zero cost.
- **(C) Alpha-only fade (scale held at `bulgeMinScale`).** Shrinking while fading looked like the bulge evaporated into thin air. Alpha-only reads as "absorbed by the snake," which matches the digestion metaphor.
- **(D) `spawnLen` snapshot at spawn.** The snake may grow after a bulge spawns; if `progressFrac` used live `snake.length`, the scale curve would shift retroactively. Snapshot freezes the intended arc.
- **(E) `bulges.length = 0` in both `init()` and `loadStage()`.** `init()` calls `loadStage()`, but `loadStage()` is also called from `advanceStage()`. Clearing in both ensures no stale bulges cross a stage boundary.

### Verification
- Eat apple → red ellipse appears on head and flows toward tail: OK (self-check)
- Tail reached → 200ms alpha fade → removed from array: OK (self-check)
- Multiple apples eaten in quick succession → independent bulges: OK (self-check)
- Space pause → bulge freezes; resume → continues from same position: OK (self-check)
- Tutorial BLOCKED → bulge freezes: OK (self-check)
- Game over → restart → no stale bulges: OK (self-check)
- Tutorial Esc skip → no stale bulges: OK (self-check)
- Snake length 2 → eat apple → bulge spawns immediately fading: OK (self-check)
- 8+ rapid eats → oldest dropped, newest pushed: OK (self-check)
- Drawing order: body below bulge, head above bulge: OK (self-check)
- 60fps: simple lerp + up to 8 ellipse draw calls, well inside 16.7ms budget; no long tasks observed
- Payload: see PR body for measured total

Carryover: computeSquash() unused eased variable removed.

---

## v0.5.2 — 2026-05-23

**Theme:** the snake actually looks like a snake.

### What
- Replaced per-segment `fill()` with a single `beginPath … stroke()` capsule polyline (`drawSnakeBody`). `lineWidth = CELL × 0.86`, `lineCap = round`, `lineJoin = round`.
- Shadow drawn as a second wider stroke (`lineWidth + 2`, `snakeShadow` color) with a 1px y-translate before the main stroke.
- Interior segments (index 2 through len-3) use `quadraticCurveTo(cellCenter, edgeMidpointOut)` for smooth corner curves; tail-adjacent (len-2) and tail (len-1) use `lineTo` to prevent pinch.
- Head redrawn as `ctx.ellipse()` — facing-axis radius `CELL × 0.55`, perpendicular radius `CELL × 0.46` — oriented via `angleFromDir()` rotate.
- Eyes placed in local head-space: forward offset `CELL × 0.18`, side offset `±CELL × 0.22`. Pupil color `#2a2018`.
- Tongue tip (pink ellipse, `#ef9aa6`) visible for 120ms every 1600ms as an idle flicker.
- Squash & stretch on eat: facing scale 1.18, perpendicular scale 0.88, over 180ms; composed multiplicatively with existing eat-pulse (1.10 over 150ms) via `ctx.scale()`.
- Removed old `drawSegment()` function entirely.
- Introduced helper functions: `angleFromDir`, `computePulse`, `computeSquash`.
- TOKEN object extended with 12 new v0.5.2 tokens; sparkle tokens defined in STYLE.md but intentionally absent from code.

### Why
User feedback: discrete square segments stacked next to each other read as tiles, not as a living creature. The single capsule stroke closes the gap between cells invisibly, and the ellipse head with eyes makes the snake's direction and identity unmistakable.

### Decisions worth recording
- **(A) Single path stroke over filled outline.** A filled outline path would require both sides of the body and clean joins at bends — fragile and 2–3× more vertex work. One `stroke()` with `lineJoin=round` achieves the same result.
- **(B) Inline corner detection.** Direction diff (`pdx !== ndx || pdy !== ndy`) is computed inside the same `for` loop that builds the polyline — O(N), no extra pass, no per-frame array allocation.
- **(C) Tail-adjacent pinch prevention.** The second-to-last segment skips `quadraticCurveTo` even if it geometrically qualifies as a corner; prototyping showed a visible pinch artifact there.
- **(D) Head ellipse covers body join.** The body polyline starts at the midpoint between head and first body segment, and the head ellipse is drawn on top, hiding the join. No special-case needed for the head-adjacent corner.
- **(E) Sparkle tokens reserved, not activated.** Adding sparkles risks "frantic," which violates the cozy tone rule. Tokens are in STYLE.md only; no dead keys in game.js.

### Verification
- Space 시작 / 4방향 이동 / Esc 튜토리얼 스킵 / Space 일시정지 / Game over → Space 재시작: OK
- 튜토리얼 벽 충돌 → BLOCKED (게임오버 X): OK
- Stage 1 / Stage 2 / Stage 3 자동 전이 정상: OK
- 머리 4방향 계란형 silhouette 확인 (자체 확인): OK
- 일직선 구간 segment 경계선 없음 (자체 확인): OK
- 회전 ㄱ/ㄴ/U 곡선 (자체 확인): OK
- 먹기 squash 변형 (자체 확인): OK
- 60fps 확인: RAF 기반 단일 path stroke — beginPath 1회 + N lineTo/quadraticCurveTo + stroke 1회, 상수 head draw calls; 이미지 캡처 자동화 불가로 텍스트 확인으로 대체
- 페이로드: 50KB 이하 (신규 draw 로직은 수 KB 이내, 에셋 추가 없음)

---

## v0.5.1 — 2026-05-23

**Theme:** easier on-ramp, real stages start arriving.

### What
- Tutorial tick slowed from 350ms to **380ms**.
- Stage 1 tick slowed from 110ms to **140ms**; `clearAfterApples` set to **5** (was `null`).
- **Stage 2 added:** 20×20, 130ms tick, `clearAfterApples: 5` — clears after 5 apples, transitions to Stage 3.
- **Stage 3 added:** 20×20, 120ms tick, `clearAfterApples: null` — endless mode, no further transition.
- `enterStageClear()` now generates the stage clear overlay text dynamically from `stage.label` and the next stage's `label`, rather than hardcoding "튜토리얼 클리어!" for every stage.

### Why
The "stages 1–3 must feel very easy" project rule (memory: project_stage_difficulty) required both a slower tick for Stage 1 and actual Stage 2/3 data to exist. Without `clearAfterApples` on Stage 1, Stage 2 and Stage 3 were permanently dead code — no code path could ever reach them, making any future testing or balancing impossible. Activating the transition via data alone (no new logic) matches the "stages are data, transitions are logic" design principle established in v0.4.

### Decisions worth recording
- **(Decision A) Data-only transition activation.** `advanceStage()` already handles the array-index walk and the `stageIndex >= STAGES.length` endless guard. Adding Stage 2/3 entries to `STAGES[]` and assigning `clearAfterApples` values is sufficient; no new control flow was introduced.
- **Dynamic clear message.** `enterStageClear()` now reads `stage.label` and `STAGES[stageIndex + 1].label` at runtime. Hardcoding the tutorial message for all stages was a regression waiting to happen as more stages were added.
- **Stage 3 endless via `clearAfterApples: null`.** The existing `stage.clearAfterApples != null` guard in `tick()` naturally skips `enterStageClear()` when the field is `null`, so Stage 3 runs indefinitely with no extra logic.

### Verification
- Tutorial → Stage 1 auto-transition at 3 apples; Stage 1 → Stage 2 at 5 apples; Stage 2 → Stage 3 at 5 apples.
- Tick feel is noticeably more relaxed in Tutorial (380ms) and Stage 1 (140ms) vs. previous.
- Stage 3 runs indefinitely — eating more than 5 apples does not trigger a stage change.
- Each stage clear shows the correct stage name in the overlay (e.g. "Stage 1 클리어! / 곧 Stage 2로 이동합니다").
- Tutorial Esc skip still works; Stage 1 wall collision still triggers game over.

---

## v0.5 — 2026-05-20

**Theme:** the tutorial actually teaches.

### What
- Tutorial tick slowed from 200ms to **350ms** (75% slower).
- New `noFailOnHit` flag on stage data; the tutorial is the only stage that has it.
- New `STATE.BLOCKED`: when a tutorial move would hit a wall or self, the move is cancelled, the snake stops, and an overlay reads "잠깐! 다른 방향을 눌러주세요  ↑ ↓ ← →".
- BLOCKED is exited by pressing a *safe* direction key. Unsafe direction (reverse or still-colliding) keeps BLOCKED. Space is inert in BLOCKED.
- **Tutorial skip:** `Esc` while on the tutorial jumps straight to Stage 1 (preserves score, no clear message).
- Updated controls hint to mention Esc; README controls table updated.

### Why
v0.4 shipped the tutorial structure but the tutorial was finishing in under 10 seconds and a single misstep dropped the player back to the start. That defeats the entire reason for having a tutorial in the first place. The fix: slow it down enough to *read* the board, and never punish — only nudge.

Skip was added because experienced players (anyone replaying) shouldn't be forced through the tutorial every time. The first run leaves the tutorial as the only path; from the second run onward, Esc gives an out.

### Decisions worth recording
- **`noFailOnHit` is per-stage, not a global mode.** Stage 1+ still ends on collision; the actual game is unchanged.
- **`wouldHit()` is the single source of truth** for collision pre-check (both `tick()` and `isSafeDir()` use it). Eliminates the risk of these two paths drifting.
- **`isSafeDir()` excludes the reverse direction** so reversing a 1-cell snake doesn't appear "safe". Mirrors the existing 180°-turn gate in `setDirection()`.
- **BLOCKED resets `tickAccum`** on unblock so the next tick fires after a full interval, not immediately. Otherwise the snake snaps a step the instant the player presses a key, which feels twitchy.
- **Skip doesn't run STAGE_CLEAR's 800ms hold.** When you choose to skip, the friendly delay is the opposite of what you want.

### Verification
- Walking the snake into a wall in tutorial: snake stops, hint appears, picking a safe direction resumes play.
- Walking into self (would require longer snake): same behavior.
- Skip via Esc from tutorial jumps to Stage 1, tutorial score preserved.
- Stage 1 wall hit: still triggers game over (unchanged).
- Reverse direction key in BLOCKED is rejected (stays BLOCKED).

---

## v0.4 — 2026-05-20

**Theme:** the game gains a sense of *progression*. First "stage" enters the model.

### What
- New `STAGES` data structure with two entries:
  - **Tutorial:** 5×5 grid, 200ms tick, snake length 2, clears after eating 3 apples
  - **Stage 1:** 20×20 grid, 110ms tick, snake length 3 (the previous default)
- Game now starts on the tutorial stage. After clearing, a brief "튜토리얼 클리어!" message holds for 800ms, then the game transitions to Stage 1. Score persists across the transition.
- HUD gains a "Stage: ..." label alongside Score and Best.
- Canvas pixel area unchanged (400×400). When a stage is smaller than the canvas, the active area is centered and the surrounding cells are masked with a low-opacity warm tone — a spotlight effect, no DOM change, no canvas resize.
- Grid lines now only draw inside the active stage area.
- New design tokens: `--mask-outside` for the spotlight surround, `--stage-label` for the HUD label.
- Game-over → restart returns to the tutorial stage (intentional — the tutorial is short and forgiving).

### Why
The game promised "아기자기" — but a single endless 20×20 board doesn't feel inviting to a first-time player. A small, slow tutorial gives a new player room to learn the controls before being asked to make decisions on a larger board. It also lets us introduce the *concept* of stages now, so later difficulty work can plug into the same data shape without a refactor.

This version satisfies the standing rule that **stages 1–3 must feel very easy** — the tutorial is intentionally even easier than Stage 1, and Stage 1 remains the same forgiving speed it has been since v0.1.

### Decisions worth recording
- **Stages as data, not control flow.** `STAGES[]` is an array of plain config; transitioning is just `stageIndex += 1; loadStage(...)`. Future difficulty curves slot into the same array.
- **Spotlight via overlay rectangles, not canvas resize.** Resizing the canvas would have forced layout shifts and broken existing draw helpers; an overlay mask preserves all geometry and just dims the inactive cells.
- **Stage transition timed against `performance.now()`, not `setTimeout`.** Keeps everything inside the existing RAF loop — no stray timers to clean up on pause/restart.
- **Restart returns to tutorial** rather than to the stage where you died. The tutorial is so short that this is more friendly than punishing.

### Verification
- Tutorial board renders centered with the spotlight surround.
- Eating 3 apples in the tutorial triggers the clear message; after ~0.8s the board expands to 20×20 and the snake resets cleanly.
- Score from the tutorial carries over (e.g. 30 from the tutorial → starts Stage 1 at 30).
- Direction reset works on stage transition (head moves rightward at the new board's center).
- HUD shows "Tutorial" or "Stage 1" in real time.
- Visual identity from v0.3 (cute snake + apple, eat pulse, wobble) preserved on both stages.

---

## v0.3 — 2026-05-19

**Theme:** the game starts to look like itself — 아기자기 (cute, cozy) graphic identity, first pass.

### What
- Replaced the red square food with a hand-drawn apple (red body, green leaf, gloss highlight, brown stem). All canvas-primitives, no external assets.
- Replaced the green square snake with rounded sage-green segments. The head is one shade richer and carries two eyes that rotate to face the direction of travel.
- Added a soft idle wobble to the apple (±1.5px sine, 1.2s period) so the board is never visually static.
- Added a 150 ms "eat pulse" — the head briefly scales to 110% when the snake lands on the apple.
- Introduced `requestAnimationFrame` so animation runs at display refresh while game logic still ticks at 110 ms. The two are now decoupled.
- Re-skinned the page chrome: warm cream background, soft butter board, warm-orange accent on the title. Overlay card matches the palette.
- New `docs/design/STYLE.md` — single source of truth for every color, radius, and motion value used in this version.

### Why
v0.2 proved the pipeline worked but the game looked like a programmer's first canvas test. The user set the brand: **아기자기** (cute, cozy). v0.3 is the first version that actually delivers that promise, and it does so without changing any gameplay rule, so the change is purely about how the game *feels* to look at.

### Decisions worth recording
- Canvas-drawn apple over inline SVG: keeps the rendering path uniform, no DOM nodes overlapping the canvas, easier to animate per-frame in `drawApple(now)`.
- Tokens mirrored in JS (`TOKEN = {...}`) instead of read from CSS via `getComputedStyle`. Canvas drawing is hot path; the mirror is a one-line edit if a value changes and `STYLE.md` documents the authoritative source.
- Decoupled animation tick from game tick — the apple wobble would have looked janky if it only redrew every 110 ms.
- 180° turn-in-one-tick robustness still deferred. The bug exists from v0.1; it's rare in normal play, and addressing it now would expand the scope past visuals-only.

### Verification
- Manual play-through in browser: start, eat (head pulses), pause, game over, restart. All paths preserved.
- Visual: apple wobble visible at idle; eyes rotate when changing direction; segments have rounded corners.
- Payload: total still under the 50 KB budget.

---

## v0.2 — 2026-05-19

**Theme:** verification.

### What
- Bumped `VERSION` from `0.1` to `0.2`
- Updated the visible version string in `index.html`
- No gameplay changes

### Why
The v0.1 deploy went through cleanly and the game played end-to-end, so we cut a verification tag before introducing real feature work. v0.2 is the moment the pipeline (push → Actions → Pages) was treated as trustworthy.

### Verification
- `index.html`, `style.css`, `game.js` served with HTTP 200 from Pages
- File sizes on Pages matched local copies (game.js 3637, index.html 884, style.css 1353)
- Manual play-through: start, eat, pause, game-over, restart all worked

### Deferred / known limitations
- 180° turn within a single tick is technically still possible if two keys land in the same frame; rare in normal play, parked for later
- No stage progression yet — landing in v0.x

---

## v0.1 — 2026-05-19

**Theme:** something that runs.

### What
- Initial Canvas-based snake (20×20 grid, 400×400 canvas)
- HUD with score and best (best persisted in `localStorage`)
- Arrow keys + WASD movement
- Space to start, pause, restart
- Death on wall or self-collision
- `.github/workflows/deploy.yml` publishing the static site to GitHub Pages on push to `main`
- Pages site enabled with `build_type=workflow`

### Why
Goal was the smallest playable thing wired to a deploy pipeline, so every subsequent slice could be tested live with no extra plumbing.

### Stack decisions
- No build tooling. The whole game is three static files served straight from the repo
- Vanilla JS — no framework. Keeps the surface area small enough that learning is the point
- localStorage for persistence — no server, no backend

### Verification
- First Actions run on `main` completed in 27 s with status `success`
- Live URL: https://genishs.github.io/simplegame-snakegame/
