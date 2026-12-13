# Tag 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 짧은 꼬리표입니다. 할 일, 끝난 상태, 측정 방식(센서·추정), 사용자 입력·예시 데이터를 표시합니다. 버튼이 아니라 누를 수 없습니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Tag** (node `1279:5482`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1279-5482 |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `Tag`
- Section Title의 오른쪽 표시, History Item의 오른쪽 표시 안에도 들어 있습니다. (Page Title 안의 예시 데이터 표시는 2026-12-10 컴포넌트에서 빠짐)

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | 값 |
|---|---|---|
| 위·아래 여백 | Spacing/Inset/XS | 4 |
| 좌·우 여백 | Spacing/Inset/S | 8 |
| 글자 | Body/Small/Medium (Need만 SemiBold) | 10/14 |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Kind` | Variant | `Need` · `Done` · `Sensor` · `Estimate` · `Neutral` | Need |
| `Label` | 텍스트 | 짧은 표시 낱말 | 확인 필요 |

| Kind | 모양 | 모서리 | 글자 | 쓰는 경우 |
|---|---|---|---|---|
| `Need` | Surface/Inverse/Primary 채움 | Pill/Full | Foreground/Inverse/Primary, SemiBold | 해야 할 일: 확인 필요, 점검 필요, 기록 필요 |
| `Done` | Border/Neutral/Primary 1px | Pill/Full | Foreground/Neutral/Secondary | 끝난·꺼진 상태: 완료, 등록 완료, 공유 꺼짐, 기준 잠김 |
| `Sensor` | Border/Neutral/Strong 1px | Control/Default | Foreground/Neutral/Primary | 센서가 직접 잰 값 |
| `Estimate` | Border/Neutral/Strong 1px 점선 | Control/Default | Foreground/Neutral/Primary | 시스템이 추정한 값 |
| `Neutral` | Surface/Neutral/Tertiary 채움 | Control/Default | Foreground/Neutral/Primary | 사용자 입력, 예시 데이터, 개수, 예시 기준 |

- 측정값의 근거를 밝힐 때 `Sensor`와 `Estimate`를 구분합니다. 모양(실선·점선)과 낱말로 구분되고 색은 같습니다.
- 상태 판정(안전·주의·위험)에는 Tag를 쓰지 않고 Status Label을 씁니다.

**바꾸면 안 되는 것**: 여백, 모서리, 테두리, 글자 스타일, 색.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 **◇ Tag**와 `Kind`, `Label`이 보여야 합니다.
2. 낱말 뜻과 Kind가 맞는지 봅니다(예: "확인 필요"는 Need, "센서 측정"은 Sensor).

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 2-1 센서A 1시간~평일 (16개 화면) | 16 (화면마다 1) | Done 1 | 없음 |
| 4-1. 기록 · 목록 | 4 | Need 2, Done 2 | 없음 |
| 4-2. 기록 · 상세 | 3 | Need 1, Sensor 1, Estimate 1 | 없음 |
| 4-3. 기록 · 사후 관리 | 6 | Need 2, Neutral 2, Done 2 | 없음 |
| 5-1. 설정 · 메인 | 3 | Done 2, Need 1 | 없음 |
| 5-3. 설정 · 센서 상태 (오류 · 측정 불가) | 2 | Sensor 1, Need 1 | 없음 |
| 5-4. 설정 · 블루투스 끄기 확인 시트 | 3 | Done 2, Need 1 | 없음 |
| 6-1. 마이페이지 · 메인 | 1 | Done 1 | 없음 |
| 6-2. 마이페이지 · 나의 안전 프로필 | 2 | Neutral 2 | 없음 |
| 6-3. 마이페이지 · 건강 및 안전 정보 | 2 | Neutral 2 | 없음 |
| 6-4. 마이페이지 · 웨어러블 기기 | 2 | Sensor 1, Need 1 | 없음 |
| 6-5. 마이페이지 · 알림 설정 | 1 | Done 1 | 없음 |
| 6-6. 마이페이지 · 보호자 관리 | 1 | Neutral 1 | 없음 |
| 6-9. 마이페이지 · 공유 동의 시트 | 1 | Neutral 1 | 없음 |
| 6-1A. 마이페이지 · 메인 (안전 설정은 설정 탭으로 연결) | 1 | Done 1 | 없음 |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- `<span>`으로 만듭니다. 누를 수 없으므로 버튼 역할을 주지 않습니다.
- 앞 글자와 이어 읽히도록 같은 묶음 안에 둡니다.

### 4-2. 키보드 / 4-3. 포커스
- 해당 없음 (누를 수 없음).

### 4-4. 색 대비 (실측)
| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| Need 흰 글자 / 남색 | 11.67:1 | 4.5 | 통과 |
| Done 회색 글자 / 흰 카드 | 5.47:1 | 4.5 | 통과 |
| Sensor·Estimate 남색 글자·테두리 / 흰 카드 | 11.67:1 | 4.5 | 통과 |
| Neutral 남색 글자 / 회색 채움 | 9.03:1 | 4.5 | 통과 |
| Done 테두리 / 흰 카드 | 1.29:1 | 장식 | — |

### 4-5. 긴 텍스트
- 한 줄, **한글 약 10자 이하**로 씁니다. 예시 데이터 표시만 예외로 약 20자까지 씁니다.
- 말줄임(…)이나 글자 크기 축소는 쓰지 않습니다.

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ [Tag Kind=Need Label="확인 필요"]
✅ [Tag Kind=Estimate Label="시스템 추정"]
✅ [Tag Kind=Neutral Label="예시 데이터 · 실제 정보가 아닙니다"]
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| Tag로 "위험"을 빨갛게 표시 | 상태 판정은 Status Label 몫, 색 덮어쓰기 | Status Label |
| 누르면 이동하는 Tag | 누를 수 있는지 알 수 없음 | Button 또는 Settings Row |
| 추정값에 `Sensor`를 붙임 | 근거를 잘못 전달 | `Estimate` |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | 테두리가 있는 Kind(Done·Sensor·Estimate)는 높이 24, 채움 Kind는 22로 2px 다름 | 높이를 맞출지 결정 |
| 2 | Done 테두리 대비 1.29:1 (장식으로 봄) | 대비 기준 결정 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. 시안의 임시 Tag/*, Method Tag, Example Banner를 컴포넌트로 만듦. Kind 5종 |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x, 설정 5-x, 마이페이지 6-x), 점검 결과 다시 셈 |
| 2026-12-10 | Page Title 안 예시 데이터 표시(Example Banner)로 다시 넣음 |
| 2026-12-10 | Page Title에서 예시 데이터 표시가 빠진 것을 반영 |
