# Key Value Row 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 이름과 값을 한 줄에 보여줍니다. 값 대신 상태(Status Label 1~2개)를 보여줄 수도 있습니다. 기록 상세(4-2), 기기 정보(6-4), 동의·확인 시트(6-9·5-4), 위험 기준(5-2)이 기준입니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Key Value Row** (node `1281:5505`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1281-5505 |

**가져오는 방법**
- 카드 안 목록은 `Divider=On`을 세로로 이어 붙입니다.
- 회색 요약 상자나 시트 안에서는 `Divider=Off`를 `Spacing/Gap/XS` 간격으로 놓습니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | 값 |
|---|---|---|
| 너비 | **원시값** (놓는 곳에 따라 Fill) | 324 |
| 위·아래 여백 (Divider=On) | Spacing/Inset/S | 8 |
| 아래 구분선 (Divider=On) | Border/Neutral/Primary 1px | #DCE3EC |
| 이름과 값 사이 | Spacing/Gap/S | 8 |
| 값·단위 사이, 상태 두 줄 사이 | Spacing/Gap/XS | 4 |
| 이름 | Body/Small/Regular, Foreground/Neutral/Secondary | 10/14 |
| 값 | Body/Medium/SemiBold, Foreground/Neutral/Primary | 12/18 |
| 단위 글자 | Body/Small/Regular, Foreground/Neutral/Primary | 10/14 |
| 단위 아이콘 | ℃·kPa·G·cm 아이콘 8 | — |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Divider` | Variant | `On` · `Off` | On |
| `Key` | 텍스트 | 항목 이름 | 위험 종류 |
| `Value` | 텍스트 | 값 (숫자 또는 짧은 낱말) | 압력 |
| `Show Value` | Boolean | 켬 · 끔 | 켬 |
| `Unit` · `Show Unit` | 텍스트 · Boolean | 분, 회 같은 글자 단위 | 분 · 끔 |
| `Unit Icon` · `Show Unit Icon` | 아이콘 교체 · Boolean | `fluent:…celsius`, `Unit/kPa`, `Unit/G`, `Unit/cm` | ℃ · 끔 |
| `Show Status` · `Show Second Status` | Boolean | 상태 1개 · 2개 | 끔 · 끔 |
| (Status · Second Status) | 안쪽 Status Label | Status, Label | Warning 주의 · Danger 위험 |

- **값에는 숫자만 넣고 단위는 Unit 또는 Unit Icon으로 따로 둡니다** (DESIGN.md Typography).
- 값 대신 상태를 보여줄 때는 `Show Value`를 끄고 `Show Status`를 켭니다. 판정 기준처럼 두 단계를 보여줄 때만 `Show Second Status`를 켭니다.

**바꾸면 안 되는 것**: 여백, 구분선, 글자 스타일, 색.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 **◇ Key Value Row**와 속성이 보여야 합니다.
2. 값 칸에 단위가 섞여 있지 않은지 봅니다.
3. 목록은 `On`, 요약 상자 안은 `Off`인지 봅니다.

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 4-2. 기록 · 상세 | 10 | On 10 | 아이콘 색(토큰) |
| 6-4. 마이페이지 · 웨어러블 기기 | 1 | Off 1 | 없음 |
| 6-9. 마이페이지 · 공유 동의 시트 | 4 | Off 4 | 없음 |
| 5-2. 설정 · 위험 감지 기준 (잠김) | 6 | On 6 | 없음 |
| 5-3. 설정 · 센서 상태 (오류 · 측정 불가) | 1 | Off 1 | 없음 |
| 5-4. 설정 · 블루투스 끄기 확인 시트 | 3 | Off 3 | 없음 |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- 목록 전체는 `<dl>`, 이름은 `<dt>`, 값은 `<dd>`입니다.
- 단위 아이콘은 `aria-label`로 단위를 읽게 합니다(예: "섭씨 도", "킬로파스칼").

### 4-2. 키보드 / 4-3. 포커스
- 해당 없음 (누를 수 없음).

### 4-4. 색 대비 (실측)
| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| 값 남색 / 흰 카드 | 11.67:1 | 4.5 | 통과 |
| 이름 회색 10px / 흰 카드 | 5.47:1 | 4.5 | 통과 |
| 이름 회색 10px / 회색 요약 상자(#F4F7FA) | 5.09:1 | 4.5 | 통과 |

### 4-5. 긴 텍스트
- 이름 **한글 약 10자 이하**, 값 **한 줄**. 이름과 값이 합쳐 324를 넘지 않게 씁니다.
- 말줄임(…)이나 글자 크기 축소는 쓰지 않습니다.

---

## 5. 예시
```text
✅ [Key Value Row Divider=On Key="피부 온도 최고" Value="38.5" Show Unit Icon Unit Icon=℃]
✅ [Key Value Row Divider=On Key="피부 온도" Show Value=false Show Status Show Second Status Status=(Warning,"주의 40℃ 이상") Second Status=(Danger,"위험 45℃ 이상")]
✅ [Key Value Row Divider=Off Key="받는 사람" Value="김보호 (딸)"]
```

| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| Value에 "38.5℃"처럼 단위를 함께 씀 | 값·단위 분리 규칙 위반 | Unit Icon |
| 상태를 값 글자 색으로 표시 | 색만으로 전달, 덮어쓰기 | Show Status |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | 5-2 기준 문구("주의 40℃ 이상")는 상태 낱말 안에 단위가 들어 있음 | 설명 문구로 볼지, 값·단위로 나눌지 결정 |
| 2 | 시트 안 값이 12px로 커져 시트 높이가 약간 늘어남 | 이대로 둘지 확인 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. 7-2 KV Row, 8-4 Last Received, 8-9·9-4 Item, 9-2 Criteria Row를 하나로 합침 |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x, 설정 5-x, 마이페이지 6-x), 점검 결과 다시 셈 |
| 2026-12-10 | Bottom Sheet 컴포넌트 안 목록 줄로 들어감(5-4·6-9의 7줄이 Bottom Sheet 인스턴스 안으로 옮겨짐, 값 그대로) |

## 변경 기록 — 2026-12-10 (02 설계 7 · 8차 결정)

> 앞 본문은 그대로 두고, 이 절이 앞 내용보다 우선한다.

- **카드 안 줄 사이 간격**: 카드 안 목록은 줄 사이 `Gap/L`(16)을 둔다(시안 값). Bottom Sheet 안 목록은 간격 없음 그대로.
