---
library_ready: true — 2026-12-18 사용자 게시 허락
library_topic_id: topic:outputs/change_records/2026-10-22/four-character-chips-idle
library_category: 캐릭터
library_subcategory: 리깅·애니메이션
library_kind: 변경 결과
library_instruction_date: 2026-12-10
library_round_order: 2026-12-10-02
library_round_summary: 1회차 — PC C01 FBX(엘델·세린)를 Unity 후보로 들여와 전후 비교, 엘델 DQ 유지 근거 확인, 몸 재질 이름 맞춤. 2회차 — 몸 방향 규칙 적용(평소 걷는 방향, 좌클릭·우클릭 때만 커서, 커서만 움직이면 화면만), 세린 영향 본 5~7개를 살리도록 품질 설정 Unlimited.
library_publish_status: published — 2026-12-18 기획 라이브러리 게시(사용자 허락 12-18 00:24 KST)
---
# 캐릭터 C01 FBX Unity 들여오기 1·2단계 (A안) — 변경 기록

- 날짜: 2026-12-10 (KST)
- 작업 탭: 캐릭터 애니메이션·리깅 탭 (claude.ai 프로젝트 "익스트랙션 (노트북)")
- 1회차 성격: 후보. 게임 씬·게임 프리팹·플레이어 코드는 바꾸지 않았다. 게임 코드 변경은 `OriginalDqSkin.cs` 한 파일이고, 지금 엘델의 동작은 그대로다.
- 2회차 성격: 게임 적용. 사용자가 정한 몸 방향 규칙을 플레이어 코드에 넣고, 품질 설정의 영향 본 수를 바꿨다. 씬과 프리팹은 저장하지 않았다. 2회차 내용은 8장에 있다.

## 1. 사용자 지시 (원문)

- "캐릭터 애니메이션 및 리깅"
- "유니티에 적용은 했어? 적용 뿐 아니라 움직임 애니메이션 관련해서 유니티에서 수행해야할 작업도 있던걸로 기억하는데."
- (PC 쪽 메시지와 `00_Unity_남은작업_PC기준.md` 전달) "… 먼저 읽고, 재생 방식부터 정하자."
- 19:01 "노트북 켰음. 확인 부탁함. 유니티도 킴."
- "a로 가자"

- 20:22 "1안(추천): 좌클릭하면 커서 쪽으로 돌아서 쏩니다. 이걸로 가고, 우클릭해서 조준하면 그쪽으로 도는걸로. 클릭 안하고 커서만 옮기는 것은 화면은 그쪽으로 가지만 시야각이나 실제 캐릭터 움직임에는 영향가지 않는 방향으로. … 세린 몸의 일부 정점은 본을 5~7개 쓰는데 … 이거는 티가 안나긴해도 개선하는게 좋을 것 같은데..." (2회차)

A안의 뜻: 재생은 Animator(Generic)로 한다. DQ 스키닝은 엘델에만 남긴다(`OriginalDqSkin`을 새 몸에 맞춤). 세린은 Unity 기본 스키닝을 쓴다.
원문 전체: `SOURCE_REQUEST.md`

## 2. 의도

- PC에서 만든 C01 FBX를 게임에 넣기 전에, Unity에 그대로 들어오는지 확인한다. 엘델은 클립 125개, 세린은 101개다.
- 게임에 바로 끼우지 않고 후보 프리팹까지만 만든다.
- 지금 게임 캐릭터와 같은 포즈 비율(대기 0, 조준 대기 0, 재장전 50%, 걷기 25%)로 찍어 나란히 비교한다.

## 3. 바꾸기 전 상태

- 엘델: `EdelOriginalMotion`이 11/03 베이크 데이터(`OriginalMotionFrames.bytes`, 52본·134클립)를 재생한다. 스키닝은 `OriginalDqSkin`(DQ)이고 Animator는 꺼져 있다.
- 세린: Humanoid `SD.controller`의 4상태를 쓴다. 총 클립은 없다.
- C01 FBX는 Unity 프로젝트에 없었다.
- 바꾸기 전 캡처: `captures/before/`에 18장(b1, 19:29:52–19:30:00). 대표 이미지는 `before_edel_aim_front.png`, `before_serin_ready_front.png`.

## 4. 바꾼 것

### 새 에셋 (`Assets/Escape/Art/C01Motion/`)

| 경로 | 내용 |
|---|---|
| `Edel/EDEL_C01_Unity.fbx`, `Edel/EDEL_C01_Unity_takes.csv` | PC 묶음 03_Unity_FBX 원본 그대로 (SHA256 대조 통과본) |
| `Edel/Textures/` 9장 + `_materials.csv` | 같은 묶음의 EDEL_textures |
| `Serin/SERIN_C01_Unity.fbx`, `Serin/SERIN_C01_Unity_takes.csv` | 같은 묶음 |
| `Serin/Textures/` 4장 + `_materials.csv` | 같은 묶음의 SERIN_textures |
| `Edel/Materials/` 10개 | URP Lit 재질. 지금 게임 엘델 재질을 틀로 복사하고 새 텍스처를 연결했다 |
| `Serin/Materials/` 5개 | 지금 게임 세린의 `Serin_Atlas_Clean_v01`·`FACE_MouthCavity_Matte`를 틀로 썼다 |
| `Prefabs/C01_Edel_Candidate.prefab` | 새 FBX + `OriginalDqSkin` |
| `Prefabs/C01_Serin_Candidate.prefab` | 새 FBX (기본 스키닝) |

FBX 들여오기 설정은 `C01ImportSettings.cs`가 맡는다. 이 폴더에만, 첫 들여오기 때만 적용된다.

- 리그: Generic, 자체 아바타, `optimizeGameObjects` 끔
- 크기·축: globalScale 1, 파일 단위 사용, 축 변환 굽기
- 메시: 블렌드셰이프 포함, 읽기 가능, 영향 본 최대 8, 최소 가중치 0.001
- 애니메이션: 압축 끔. `takes.csv`에서 loop=True인 클립 33개씩 loopTime을 켬
- 루트 모션 노드: 엘델 `EDEL_V16_RIG/Root`, 세린 `SERIN_RIG/BoneRoot`
- 텍스처 최대 크기: 눈썹·속눈썹·눈꺼풀·흰자는 1024, 나머지는 4096

재질 이름 규칙(build b2): FBX 재질 이름이 게임에 없으면, 텍스처 이름과 같은 게임 재질 이름을 쓴다.

- 엘델 `E49_Body_Skin_Continuity`는 `Body_Skin_Clean`이 된다.
- 엘델 `E49_Innerwear_Continuity`는 `Innerwear_Bottom`이 된다.
- 이유: 게임의 툰 셰이딩(`ToonCharacterStyle`)은 이름이 `Body_Skin_Clean`인 재질만 피부 줄무늬를 부드럽게 한다. 1차 after(a1)에서는 이름이 달라서 몸에 얼룩 줄무늬가 생겼다. 비교: `comparison/skin_material_fix.jpg`

### 게임 코드 (1개)

`Assets/Escape/Runtime/OriginalDqSkin.cs`. 원본은 `source/before_edit/OriginalDqSkin.cs`에 있다.

- `SourceDeformOrder.bytes`는 11/03 몸일 때만 쓴다. 11/03 몸은 모프 이름이 `ProSource_*`로 시작한다. 새 몸은 Unity의 정점 순서를 그대로 쓴다.
- 모프 허용 수를 80에서 160으로 올렸다. 셰이더(`_ProActiveMorphs[80]`)는 0이 아닌 모프를 한 번에 80개까지만 섞는다. 넘치는 것은 버퍼를 넘기지 않고 건너뛴다(갱신·검증 둘 다).
- 지금 게임 엘델은 `ProSource_*` 몸이라 동작이 바뀌지 않는다.

### 도구 (편집기 전용)

- `Assets/Escape/Editor/CharacterC01/ClaudeCharC01.cs`: 요청 파일 다리. 명령은 ping·refresh·inspect·build·capture·restore·scene·stop이고, Play 중에는 거부한다.
- `Assets/Escape/Editor/CharacterC01/C01ImportSettings.cs`: 위 FBX·텍스처 들여오기 설정.
- `Assets/Escape/Runtime/Diagnostics/C01Capture/`의 `C01Paths`·`C01CaptureDriver`·`C01Poser`: 모두 `#if UNITY_EDITOR`.
  - 캡처 드라이버는 다리가 무장한 Play에서만 돈다(SessionState `ClaudeCharC01.CaptureArmed`).
  - 씬 복구는 delayCall이 아니라 Poll에서 한다(a1 뒤 복구 실패 대응).

## 5. 확인

점검 결과(`inspect_i1.txt`, `inspect_i2.txt`):

- 클립 수: 엘델 125개(반복 33개), 세린 101개(반복 33개). PC 문서와 같다.
- Generic 아바타가 유효하다. build 뒤 루트 모션 곡선이 생긴 것을 확인했다(예: `E51_U_Roll_Ball_RM`).
- 엘델 `Rest_Original`: Unity 정점 27,757개, 모프 89개, 영향 본 최대 4.
- 세린 `Body_Base`: 영향 본 최대 7, 4개를 넘는 정점 143개. `Basewear_Top_Surface`는 91개, `Basewear_Bottom_Surface`는 4개.
- 새 모델은 발끝이 −Z를 본다. 캡처에서는 발끝 방향으로 돌려 찍었다(보정 −170°, 10°는 서 있는 자세 때문).

캡처:

- 바꾼 뒤 캡처(a2): `captures/after_a2/`에 36장(20:12:06–20:12:13). 2회차 때 폴더 이름을 `after`에서 바꿨다.
- 대표 이미지: `after_edel_aim_front.png`, `after_serin_ready_front.png`.
- 비교 시트: `comparison/compare_{edel,serin}_{front,game,side}.jpg`.

DQ와 기본 스키닝 비교(`comparison/dq_vs_lbs_diff.jpg`):

- 엘델에서 두 방식이 다른 픽셀은 0.31~2.29%다.
- 차이가 몰린 곳은 손가락이다. 기본 스키닝은 손가락에 하얀 얼룩이 생기고, DQ는 깨끗하다. A안(엘델 DQ 유지)의 근거가 된다.

1차 after(a1)는 몸 재질 이름이 달랐을 때 찍은 것이다. `captures/after_a1_material_names_wrong/`에 보관했다.

## 6. 남은 것 / 확인 필요

- ~~좌클릭과 몸 방향 결정~~ → 20:22 1안으로 결정, 2회차에 적용(8장).
- 게임에 넣을 때 모델을 Y축으로 180° 돌려야 한다(새 FBX가 −Z를 본다).
- ~~`QualitySettings.skinWeights` FourBones~~ → 2회차에 Unlimited로 바꿨다(8장).
- 새 FBX에 없는 클립: 사망, 피격, 질주, 앉기, 기절, 총 꺼내기·넣기. 지금 게임은 `R_Die_F`, `R_Hit_Upper`, `R_Sprint`를 쓴다.
- 새 엘델은 팔·손이 몸통보다 조금 밝게 보인다. 원인은 아직 확인하지 못했다.
- 2단계 이후 할 일:
  - 총·탄창 소켓 연결(Weapon 본, 왼손)
  - 무기별 상체 레이어
  - 8방향 블렌드
  - 60° 규칙의 제자리 회전
  - 구르기·슬라이드
  - 발 미끄러짐을 막는 속도 맞춤
  - `EdelOriginalMotion`·`InventoryPortrait`·`SdWeaponPose` 정리
  - 새 몸에 맞춰 갑옷 맞춤을 다시 확인

## 7. 부수 효과

- AssetPostprocessor를 추가해서 프로젝트 전체 텍스처·모델이 한 번 다시 들어왔다(553초). 결과는 바뀌지 않았다.
- 첫 캡처가 실패해서 에디터가 잠깐 빈 씬에 있었다. 복구했다.
- a1 캡처 뒤 씬 복구가 실행되지 않았다. 그래서 20:00~20:06 약 7분 동안 에디터가 빈 캡처 씬에 있었다.
  - `scene` 명령으로 `StageA_Blockout.unity`를 다시 열었다.
  - 그 사이 Play한 탭은 없었다(Editor.log 확인).
  - 이후 복구 방식과 드라이버 무장을 고쳤고, a2에서는 정상 복구됐다.
- 첫 컴파일 때 ClaudeLongRaid 다리의 refresh를 써서, 그 로그에 한 줄이 남았다.
- 19:31~19:59에 홀로그램 지도 탭이 EDITOR_LOCK과 상관없이 Play를 반복했다. 이 작업은 그 사이사이에 넣었다.
- 참고: `StageA_Blockout`의 Play 시작 때 "Stage A map has no validated encounter layout" 예외가 난다. 오늘 에디터의 첫 Play부터 났으며, 이 작업과는 관계없다.

## 8. 2회차 (2026-12-10 21:36–21:44 KST) — 몸 방향 규칙, 세린 영향 본

### 8-1. 의도

- 평소에는 걷는 방향을 보고, 커서만 움직이면 화면만 그쪽으로 간다. 시야각과 캐릭터 움직임은 그대로다.
- 좌클릭하면 커서 쪽으로 돌아서 쏜다. 우클릭으로 조준하면 조준하는 동안 커서 쪽을 본다.
- 세린의 5~7본 가중치를 실행 때 잘리지 않게 한다(사용자: "티가 안나긴해도 개선").

### 8-2. 바꾸기 전 상태

- `PlayerMotor.Update`가 매 프레임 `FacePointer`로 몸을 커서 쪽으로 돌렸다. 커서를 움직이면 몸, 무기, 시야 원뿔이 모두 따라 돌았다.
  - 시야 원뿔은 `PlayerVisionController`가 `transform.forward`를 쓴다.
- 화면이 커서 쪽으로 가는 기능은 이미 `TopDownCamera`에 있었다(look-ahead). 이번에 바꾸지 않았다.
- `ProjectSettings/QualitySettings.asset`의 PC 단계는 `skinWeights: 4`였다.
- 바꾸기 전 영상: `captures/facing_before/` 105장, `facing_f1_before.csv`. 같은 입력 대본을 기존 규칙(`FacePointer` 매 프레임)으로 돌린 것이다.
- 초기 화각(좁은 화면) 시험본은 `captures/facing_before_f1_narrow/`에 있다. 시야 원뿔이 잘 안 보여서 화각을 넓혀 다시 찍었다.

### 8-3. 바꾼 것

| 파일 | 바꾼 내용 |
|---|---|
| `Assets/Escape/Runtime/PlayerMotor.cs` | `UpdateFacing(dt, move, aimIntent, attackIntent, pointer)`와 `FacingCursor`를 추가했다. 규칙: 우클릭 조준 중, 또는 좌클릭 공격 중과 뗀 뒤 `attackFacingHold`초 동안은 커서를 본다. 그 밖에는 걷는 방향으로 돈다(`turnSmoothness`). 서 있으면 보던 방향을 그대로 둔다. 구르는 동안은 돌지 않는다. 커서만 움직이면 `NotifyDirectControl`(대기 동작 끊기)을 부르지 않는다. `Simulate()`와 `FacePointer()`는 그대로다. |
| `Assets/Escape/Runtime/PlayerSettings.cs` | `attackFacingHold = 0.5` 추가. `turnSmoothness = 18`은 원래 있었는데 쓰이지 않던 값이라 이번에 걷는 방향 회전에 썼다. |
| `Assets/Escape/Runtime/Weapon/RifleController.cs` | `WantsAttackFacing(pointer)` 추가. 쏠 수 있을 때(`CanAttack`)이고 HUD 판 위가 아닐 때만 좌클릭으로 몸을 돌린다. |
| `Assets/Escape/Runtime/EdelOriginalMotion.cs` | 커서를 보고 있는 동안(`FacingCursor`)에는 걷기 다리를 방향별 조준 걷기(`R_AimWalk_*`)로 고른다. 일반 걷기와 상체 동작 중 걷기, 두 곳이다. |
| `ProjectSettings/QualitySettings.asset` | PC 단계 `skinWeights: 4 → 255`(Unlimited). 이 한 줄만 바뀌었다(diff 확인). |
| 도구 | `ClaudeCharC01.cs`에 `facing`·`skinreport`·`skinweights` 명령 추가. `Runtime/Diagnostics/C01Capture/C01FacingDemo.cs`(편집기 전용) 추가. |

원본은 `source/before_edit_step2/`, 바꾼 뒤는 `source/after_edit_step2/`, 패치 스크립트는 `source/tools/patch_game.py`에 있다.

### 8-4. 확인

몸 방향 (`facing_check.txt`, 같은 입력 대본 7초, 30fps):

| 구간 | 기존 | 변경 | 판정 |
|---|---|---|---|
| ① 커서만 움직임 | 몸 180° 따라 돎 | 0° (그대로) | PASS |
| ② 오른쪽(+X)으로 걷기, 커서는 왼쪽 | −90°(커서, 뒷걸음) | 90°(걷는 방향) | PASS |
| ③ 좌클릭 | −45°(커서) | −45°(커서) | PASS |
| ④ 클릭 뗌 | −45° 유지 | 0.5초 동안 −45°, 그 뒤 90° | PASS ×2 |
| ⑤ 우클릭 조준 | 0°(커서) | 0°(커서) | PASS |
| ⑥ 조준 뗌, 서서 커서만 움직임 | 128° 따라 돎 | 0° (그대로) | PASS |

- 영상: `comparison/facing_before_after.mp4`(왼쪽 기존, 오른쪽 변경, 시야 원뿔과 캐릭터 확대 포함).
- 장면 요약: `comparison/facing_key_moments.jpg`.
- 시험 캐릭터는 지금 동료로 잡힌 세린이다(SD 컨트롤러). 총은 들지 않았다.
- 엘델 다리 고르기(`EdelOriginalMotion`) 변경은 이 영상에 나오지 않는다. 화면으로는 확인하지 못했다.
- 실제 마우스 입력 연결(`Update`의 좌·우클릭 판정)은 대본이 아니라 코드 검토로만 확인했다. 실제 게임에서 손으로 확인이 필요하다.

세린 영향 본:

- `skinreport_s1.txt`: 프로젝트에서 4본을 넘게 들여오는 모델은 C01 FBX 2개뿐이다. `Resources/SD`·`EnemiesA` 캐릭터 프리팹 29개(스킨 렌더러 219개)에는 4본 넘는 정점이 없다. 그래서 지금 게임 화면은 바뀌지 않는다.
- FBX에서 계산한 결과(`comparison/serin_over4_map.png`):
  - 몸 140곳, 윗옷 85곳, 아랫옷 4곳.
  - 4개로 자를 때 잃는 가중치는 평균 2~3%, 최대 11%다.
  - 위치는 가슴 둘레 띠와 사타구니 양옆이다.
- 전후 캡처: a2(FourBones)와 a3(Unlimited, `captures/after_a3_unlimited/`)를 비교했다(`comparison/weights_before_after.jpg`).
  - 엘델: 36장 모두 픽셀이 같다(4본 이하).
  - 세린: 장마다 92~145픽셀(0.01%)이 바뀌었다. 윗옷 띠 가장자리가 Blender에서 만든 대로 움직인다.

### 8-5. 남은 것

- 실제 게임에서 손으로 확인할 것: 좌클릭으로 돌아서 쏘기, 0.5초 유지, 우클릭 조준, 커서만 움직일 때 화면만 따라가는지.
- 바뀐 게임 규칙:
  - 이제 어느 방향으로든 달릴 수 있다. 달리기는 몸 방향 60° 안에서만 되는데, 평소 몸이 걷는 방향을 보기 때문이다.
  - 좌클릭 뒤 0.5초 동안은 커서 반대쪽으로 달리지 못한다.
- 0.5초 값은 `PlayerDefaults.asset`의 `attackFacingHold`로 조절한다. 에셋에는 아직 이 값이 저장돼 있지 않아 코드 기본값이 쓰인다.
- 1단계에서 남은 일은 그대로다: C01 Animator 연결(8방향 블렌드, 60° 상체 규칙, 제자리 회전), 총 소켓, 빠진 클립, 발 미끄러짐 속도 맞춤 등.

### 8-6. 부수 효과

- 21:37:02에 `C01FacingDemo.cs`(편집기 전용)가 `PlayerSettings` 이름 충돌(UnityEditor.PlayerSettings)로 컴파일 오류를 냈다. 21:37:21에 고쳤다. 그 20초 동안 다른 탭이 Play에 들어가려 했다면 막혔을 수 있다.
- 20:25~21:29 B맵 탭이 잠금을 잡고 있어 기다렸다. 21:36 잠금을 받아 21:44에 반납했다.
- 시험은 매번 빈 씬에서 했고, 끝날 때마다 `StageA_Blockout.unity`로 돌아왔다(로그 확인).

## 라이브러리

- library_topic_id: topic:outputs/change_records/2026-10-22/four-character-chips-idle
- library_category: 캐릭터
- library_subcategory: 리깅·애니메이션
- library_kind: 변경 결과
- library_round_summary: 1회차 — PC C01 FBX(엘델·세린)를 Unity 후보로 들여와 전후 비교, 엘델 DQ 유지 근거 확인, 몸 재질 이름 맞춤. 2회차 — 몸 방향 규칙 적용(평소 걷는 방향, 좌클릭·우클릭 때만 커서, 커서만 움직이면 화면만), 세린 영향 본 5~7개를 살리도록 품질 설정 Unlimited.
- library_publish_status: published — 2026-12-18 기획 라이브러리 게시(사용자 허락 12-18 00:24 KST)
- library_ready: true — 2026-12-18 사용자 게시 허락
- library_instruction_date: 2026-12-10
- library_round_order: 2

## 추가 기록 (2026-12-13) — `captures/before/old_*` 덮어쓰기

12-13 에델 팔 점검(`outputs/change_records/2026-12-13/edel-arm-shape-check/`) 1단계에서 같은 촬영 도구로 `capture b3 before`를 실행했다. 이때 이 기록의 `captures/before/old_*`가 새 렌더로 다시 써졌다.

- `old_edel_aim_front.png`: md5 2aaaff64…, 이 폴더의 `before_edel_aim_front.png`와 같음
- `old_serin_ready_front.png`: md5 fbba5f48…, 이 폴더의 `before_serin_ready_front.png`와 같음

내용은 12-10과 같고 파일 날짜만 2026-12-12 21:17Z(UTC)로 바뀌었다. 촬영 도구(`C01CaptureDriver.cs`)는 이제 실행마다 `captures/<phase>_<tag>`에 따로 써서 이전 촬영을 덮어쓰지 않는다.
