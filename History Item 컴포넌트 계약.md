# History Item 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 위험 이력 한 줄입니다. 시간·날짜, 부위·위험 종류, 보조 문구, 상태 점과 상태 낱말로 되어 있습니다. 신체 지도의 위험 이력(3-0)이 기준입니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **History Item** (node `1253:2047`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1253-2047 |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `History Item`
- 카드 안에 세로로 이어 붙입니다. 줄 사이 간격은 두지 않고, 각 줄 아래 구분선이 줄을 나눕니다. 최신 이력이 위에 옵니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | 값 |
|---|---|---|
| 너비 | **원시값 (크기 토큰 없음)** | 324 (카드 안쪽 너비) |
| 오른쪽 표시 (선택) | Tag 인스턴스 + `material-symbols:arrow-forward-ios` 12, 사이 Spacing/Gap/S | — |
| 위·아래 여백 | Spacing/Inset/M `var(--spacing-inset-m)` | 12 |
| 칸 사이 (시간 · 내용 · 상태) | Spacing/Gap/M `var(--spacing-gap-m)` | 12 |
| 제목과 보조 문구 사이 | Spacing/Gap/XS `var(--spacing-gap-xs)` | 4 |
| 상태 점과 낱말 사이 | Spacing/Gap/XS `var(--spacing-gap-xs)` | 4 |
| 아래 구분선 | Border/Neutral/Primary 1px | #DCE3EC |
| 시간 | Body/Medium/SemiBold, Foreground/Neutral/Primary | 12/18 |
| 날짜 | Body/Small/Regular, Foreground/Neutral/Secondary | 10/14 |
| 제목 (부위 · 위험 종류) | Body/Medium/SemiBold, Foreground/Neutral/Primary | 12/18 |
| 보조 문구 | Meta Text 인스턴스 | [Meta Text 컴포넌트 계약](<Meta Text 컴포넌트 계약.md>) |
| 상태 점 | **원시값 8 × 8**, Surface/Safe·Warning·Danger/Primary | — |
| 상태 낱말 | Body/Small/Medium, Foreground/Neutral/Primary | 10/14 |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Status` | Variant | `Safe` · `Warning` · `Danger` | Safe |
| `Time` | 텍스트 | 시:분 | 14:20 |
| `Date` | 텍스트 | 월 일 | 12월 8일 |
| `Title` | 텍스트 | "부위 · 위험 종류" | 엉치뼈 · 압박 위험 |
| (Meta Text) `Primary` · `Secondary` | 텍스트 (안쪽 인스턴스) | 측정값, 지속 시간 등 두 정보 | — |
| `Show Trailing` | Boolean | 켬 · 끔 | 끔 |
| (Tag) `Kind` · `Label` | 안쪽 인스턴스 | 확인 필요(Need), 완료(Done) 등 | Need · 확인 필요 |

- `Show Trailing`을 켜면 오른쪽에 Tag와 › 가 붙고, 줄을 누르면 기록 상세로 이동하는 줄이 됩니다(4-1).

| Status | 상태 점 색 | 상태 낱말 |
|---|---|---|
| `Safe` | Surface/Safe/Primary | 정상 |
| `Warning` | Surface/Warning/Primary | 주의 |
| `Danger` | Surface/Danger/Primary | 위험 |

- **상태는 측정값 판정으로 고릅니다**(DESIGN.md Colors). 상태 낱말은 `Status`에 따라 정해지며 따로 바꾸지 않습니다.
- 값에는 숫자만 넣고 단위는 보조 문구 쪽에서 씁니다.

**바꾸면 안 되는 것**: 여백, 구분선, 글자 스타일, 상태 점 색과 낱말. 점 색만 덮어써 상태를 만들지 않고 `Status`를 바꿉니다.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 **◇ History Item**과 `Status`, `Time`, `Date`, `Title` 속성이 보여야 합니다.
2. **Reset all changes**를 누르면 글자만 되돌아가야 합니다.
3. 상태 점 색과 상태 낱말이 같은 판정인지 봅니다 (빨간 점 + "위험").
4. 최신 이력이 위에 있는지 봅니다.

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 3-0. 신체 지도 (긴 스크롤 · 컴포넌트) | 5 | Danger 2, Warning 3 | 없음 |
| 4-1. 기록 · 목록 | 4 | Danger 1, Warning 3 (Show Trailing 켬) | 아이콘 색(토큰) |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- 이력 목록은 `<ol>`(시간 순서), 줄 하나는 `<li>`로 만듭니다.
- 시간은 `<time datetime="2026-12-08T14:20">`으로 씁니다.
- 상태 점은 `aria-hidden="true"`이고, 상태는 낱말("위험")로 읽힙니다.
- `Show Trailing`이 꺼진 줄은 누를 수 없는 줄입니다. 켜진 줄은 줄 전체를 `<a>`(기록 상세로 이동)로 만들고, › 는 `aria-hidden="true"`입니다.

### 4-2. 키보드
- 누를 수 없는 줄이므로 `Tab` 이동 대상이 아닙니다. 스크린리더는 목록으로 읽습니다.

### 4-3. 포커스
- 해당 없음 (누를 수 없음). 누를 수 있게 정하면 포커스 모양이 필요합니다.

### 4-4. 색 대비 (실측)
| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| 시간·제목·상태 낱말 남색 / 흰 카드 | 11.67:1 | 4.5 | 통과 |
| 날짜·보조 문구 회색 10px / 흰 카드 | 5.47:1 | 4.5 | 통과 |
| 상태 점 | — | 상태는 낱말로 전달 | 해당 없음 |

### 4-5. 긴 텍스트
- 제목은 "부위 · 위험 종류" 형식으로 **한 줄**에 씁니다(한글 약 14자 이하).
- 보조 문구 길이 한계는 Meta Text 계약을 따릅니다.
- 말줄임(…)이나 글자 크기 축소는 쓰지 않습니다.

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ 위험 이력
[History Item Status=Danger  Time="14:20" Date="12월 8일" Title="엉치뼈 · 압박 위험"]
[History Item Status=Warning Time="09:05" Date="12월 7일" Title="오른손 · 고온 주의"]
```
```html
<ol>
  <li>
    <time datetime="2026-12-08T14:20">14:20</time> 12월 8일
    <strong>엉치뼈 · 압박 위험</strong>
    <span aria-hidden="true" class="dot danger"></span> 위험
  </li>
</ol>
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| 상태 낱말을 지우고 점만 남김 | 색으로만 상태 전달 | 낱말 유지 |
| `Warning` 줄의 점만 빨강으로 덮어씀 | 점과 낱말의 판정이 어긋남 | `Status=Danger` |
| 제목에 측정값과 단위를 함께 씀 | 제목 형식이 흐트러지고 길어짐 | 측정값은 보조 문구 |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | ~~너비 306 덮어쓰기~~ → 324로 맞춤 (2026-12-08 해결) | — |
| 2 | 상태 점 8이 원시값. 안쪽 상태 표시가 Status Label 인스턴스가 아니라 같은 모양의 레이어 | Status Label로 바꿀지 결정 |
| 3 | ~~기록 목록 A안·B안~~ → A안(History Item + 오른쪽 표시)으로 정해짐. 4-1에서 사용 중 (2026-12-10 확인) | — |
| 4 | `Safe` 이력이 실제로 필요한지 정하지 않음 (시안에는 Warning·Danger만 쓰임) | 필요 여부 결정 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. Status 3종 |
| 2026-12-08 | 너비 306 → 324. `Show Trailing`(Tag + ›, 기본 끔) 추가. 기존 화면 변화 없음 |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x). 4-1 목록이 A안으로 정해진 것 확인 |
