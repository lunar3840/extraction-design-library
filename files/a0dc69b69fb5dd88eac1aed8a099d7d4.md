---
library_ready: true — 2026-12-18 사용자 게시 허락
library_topic_id: topic:outputs/change_records/2026-10-22/four-character-chips-idle
library_category: 캐릭터
library_subcategory: 리깅·애니메이션
library_kind: 변경 결과
library_instruction_date: 2026-12-17
library_round_order: 2026-12-17-03
library_round_summary: 사용자 승인("응 기본으로 해줘")으로 에델 어깨 8회차를 기본 적용. 어깨 데이터를 7c + 7f 강(3,472항목)으로 바꿔 기본 켬, 피부 화면 AO 덜기 1을 빌드·편집기 기본 켬, 몸통·팔 텍스처 두 장을 T5로 교체(원본·.meta 백업, GUID 그대로). 메뉴는 끄기 전용(비교용)으로 바뀜. 확인 Play에서 시작 로그로 세 가지가 켜진 것을 확인했고, 적용 후 화면은 미리보기와 같고(평균 0.00~0.25), 되돌린 화면은 적용 전과 같음. 인벤토리 초상도 정상. 겨드랑이 쪽 팔 윤곽의 외곽선과 총 든 자세의 아래팔 닿음은 남음.
library_publish_status: published — 2026-12-18 기획 라이브러리 게시(사용자 허락 12-18 00:24 KST)
---
# 에델 어깨 8회차 기본 적용: 7c + 7f 데이터, 피부 AO 덜기 1, 텍스처 T5 (2026-12-17 지시)

## 사용자 지시 (원문, 12-17 15:32 KST)

> 응 기본으로 해줘

- 15:2x 보고 끝의 질문에 대한 승인이다. 질문은 다음 세 가지를 에델 기본 상태로 적용할지였다.
  1. 어깨 후보 데이터를 7c + 7f 강으로 바꾸고 켜기
  2. 피부 AO 덜기를 1로 켜기
  3. 게임 텍스처 두 장을 T5 사본으로 교체하기(원본 백업)
- 근거 기록:
  - `outputs/change_records/2026-12-16/edel-shoulder-dent-ao/`: 피부 AO 덜기, 7c, T5
  - `2026-12-17/edel-shoulder-candidate-anim-check/`: 애니메이션 점검
  - `2026-12-17/edel-shoulder-boundary-soften/`: 7f

## 결론

1. **세 가지가 이제 에델의 기본 상태다.**
   - 빌드와 편집기 모두 켜진 채로 시작한다.
   - 편집기에서는 메뉴로 끌 수 있다(비교용):
     - `Escape > 캐릭터 > 에델 어깨 이음선 다듬기 (2026-12-17 적용)`
     - `Escape > 캐릭터 > 에델 피부 화면 AO 줄이기 (2026-12-17 적용)`
   - 후보 시절의 켜기 키는 더 이상 읽지 않는다.
2. **확인 Play(apl1)의 시작 로그:** 수정 켬, 어깨 데이터 켬, 데이터 항목 3,472개(7c + 7f), 피부 AO 덜기 1(셰이더 전역값 1)이다.
3. **화면 일치:**
   - 적용 후 화면은 15:2x에 보여 드린 실행 중 미리보기(후보 묶음 + 7f 강)와 같다. 근접 평균 차이는 0.00~0.25다. 차이는 머리카락 위치 때문이다.
   - 세 가지를 Play 중에만 되돌린 화면(백업 텍스처 사용)은 적용 전 게임 화면과 같다(0.00~0.04). 머리카락이 움직인 장면만 다르다.
4. **인벤토리 초상:** 적용 상태로 그려지고 깨짐이 없다(`apply_inventory_portrait.jpg`, `after/after_applied_inventory_portrait.png`).
5. **그대로 남는 것:**
   - 겨드랑이 쪽에서 팔이 가슴을 가리는 윤곽과, 그 위에 그려지는 게임 외곽선
   - 총 든 자세에서 아래팔이 가슴에 닿는 것(원래부터 있음)

## 바꾼 것

| 파일 | 전 md5 | 후 md5 | 변경 |
|---|---|---|---|
| `Assets/Escape/Runtime/EdelShoulderCandidate.cs` | 7df7e7e1c4bf9080c84ad1c8cfd65e41 | 3791824719170e170562f273fc3e08ce | 아래 1 |
| `Assets/Escape/Editor/CharacterC01/EdelShoulderCandidateMenu.cs` | 9a3867e13a11cb928c500b241acc655f | 020a572e2d48b07a4bc70846d9565741 | 아래 2 |
| `Assets/Escape/Resources/SD/ProMotion/Edel/Candidates/EdelShoulderFill.bytes` | 132d51d96efce4d5fe9beff43ccc8934 (7c) | 6c21dbe519678e7db71922b2622bd632 (7c + 7f 강) | 데이터 교체 |
| `Assets/Escape/Art/Roster20261022/Edel/Textures/Edel_BaseColor_HairClean_v17.png` | f794c4f8581554319f7e1e9bd3d68c5c | 2b2e7956a55e8cd5b538f2c8fa84c6f3 (T5) | 텍스처 교체, .meta 그대로 |
| `Assets/Escape/Art/Roster20261022/Edel/Textures/Body_Skin_Clean.png` | 37f08cb9e40409bc058a6e8588ba7c48 | fc05aaa9a62f8bc66f45926e9311bdb0 (T5) | 텍스처 교체, .meta 그대로 |
| `Assets/Escape/Runtime/Diagnostics/C01Capture/C01GaitProbe.cs` (진단, 편집기 전용) | 2b2678a867e417b8435495a7aa3ba439 (r30) | 319cdeeb78671567d65f676169dc2417 (r31) | 확인 모드 `apply17` |

1. **EdelShoulderCandidate:**
   - 어깨 데이터 스위치(`SmoothShoulders`)의 기본값을 켬으로 바꿨다.
   - 편집기에서는 끄기 키 `Escape.EdelShoulderFill.Off`, `Escape.EdelSkinSsao.Off`가 없으면 켠다.
     - 피부 AO 덜기는 Play를 시작할 때마다 1(또는 끄기 키가 있으면 0)을 전역값으로 다시 쓴다.
   - 빌드에서는 첫 장면을 읽기 전에 피부 AO 덜기 1을 전역값으로 한 번 쓴다(`ApplyBuildDefaults`).
   - 머리 주석에 7c, 8a, 8b(7f)와 2026-12-17 적용을 적었다.
2. **메뉴:**
   - 두 항목의 이름을 "… (2026-12-17 적용)"으로 바꾸고, 켜진 동안 체크되게 했다. 해제하면 이 편집기에서만 끈다.
   - 편집기가 스크립트를 다시 읽을 때 피부 AO 전역값을 선택대로 맞추는 처리를 넣었다. 편집 모드 화면도 같게 보이게 하려는 것이다.
- **백업:** 바꾸기 전 파일 전부를 `source/before/`에 두었다(텍스처와 .meta는 `source/before/textures/`). 바꾼 뒤 사본은 `source/after/`에 있다.
- **바꾸지 않은 것:** 셰이더(12-16 그대로, 103e9c13…), `OriginalDqSkin.cs`, 재질, 씬, 프리팹, `PC_Renderer.asset`(SSAO·외곽선 설정).
  - `Art/C01Motion/Edel/Textures/`의 사본 두 장도 그대로다. 그 건은 12-13부터 따로 대기 중이다.
- Unity가 텍스처 두 장과 데이터 1개를 다시 들여왔다(Editor.log `Imports: total=3`).

## 확인

- **오류:** 컴파일 오류 0건(경고는 다른 파일의 기존 CS0162뿐)이다. 촬영 로그와 Editor.log에 예외가 없다.
- **확인 Play(apl1):**
  - 자세 7(대기, 걷기 0.30·0.43초, 총 든 대기, 조준, 맨손 인사, 맨손 대기) × 적용 전·후 × 5구도를 게임 외곽선 포함으로 찍었다.
  - 이어서 인벤토리 초상을 찍었다(768×1152, 그려짐, 부위 13).
- **편집기 잠금:** 06:36:43Z~06:39:01Z. 씬 저장은 없다. Unity는 열어 둔 채로 두었다.

## 사진과 자료

- `apply_before_after.jpg`: 대기 자세의 적용 전·후다(정면, 양쪽 어깨).
- `apply_poses.jpg`: 다른 자세 6장면의 적용 전·후다.
- `apply_inventory_portrait.jpg`: 적용 상태의 인벤토리 초상이다.
- `before/before_*`: 적용 전 상태다. 세 가지를 Play 중에만 되돌리고 백업 텍스처를 넣었다.
- `after/after_applied_*`: 적용 후 게임 그대로다. 7자세 × 정면·오른 어깨·왼 어깨와 초상이 있다.
- 원본 촬영: `captures/gait_apl1`, `apl1_views.tar`, CSV.

## 남은 일

- 겨드랑이 쪽 팔 윤곽의 외곽선을 에델 피부끼리만 약하게 할지 정하기. 외곽선 셰이더를 고쳐야 하고 게임 전체에 걸린다.
- 총 든 자세에서 아래팔이 가슴에 닿는 것을 따로 고칠지 정하기.
- `Art/C01Motion/Edel/Textures/` 사본 두 장 교체 여부.
- 라이브러리 게시 여부(허락 전).

## 라이브러리

- library_topic_id: topic:outputs/change_records/2026-10-22/four-character-chips-idle
- library_category: 캐릭터
- library_subcategory: 리깅·애니메이션
- library_kind: 변경 결과
- library_round_summary: 사용자 승인("응 기본으로 해줘")으로 에델 어깨 8회차를 기본 적용. 어깨 데이터를 7c + 7f 강(3,472항목)으로 바꿔 기본 켬, 피부 화면 AO 덜기 1을 빌드·편집기 기본 켬, 몸통·팔 텍스처 두 장을 T5로 교체(원본·.meta 백업, GUID 그대로). 메뉴는 끄기 전용(비교용)으로 바뀜. 확인 Play에서 시작 로그로 세 가지가 켜진 것을 확인했고, 적용 후 화면은 미리보기와 같고(평균 0.00~0.25), 되돌린 화면은 적용 전과 같음. 인벤토리 초상도 정상. 겨드랑이 쪽 팔 윤곽의 외곽선과 총 든 자세의 아래팔 닿음은 남음.
- library_publish_status: published — 2026-12-18 기획 라이브러리 게시(사용자 허락 12-18 00:24 KST)
- library_ready: true — 2026-12-18 사용자 게시 허락
- library_instruction_date: 2026-12-17
- library_round_order: 3
