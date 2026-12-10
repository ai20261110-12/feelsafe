# Button 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 이 문서는 Button을 쓰는 사람(디자이너·개발자)과 Button을 만든 시스템 사이의 약속입니다. 여기에 적힌 대로만 쓰면 화면 어디서든 같은 모양과 동작이 보장됩니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Button** (node `1198:1507`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1198-1507 |
| 컴포넌트 키 | `f37b598b0c22371d824538caeb7c9d463c79a132` |

**가져오는 방법**

- 같은 파일 안: Assets 패널 → Local components → `Button`을 끌어다 놓습니다.
- 다른 파일: 이 파일을 라이브러리로 게시한 뒤, 그 파일에서 라이브러리를 켜고 `Button`을 가져옵니다.
- 다른 버튼을 복사해 붙여넣어도 되지만, 붙여넣은 것이 **Button의 인스턴스**인지 꼭 확인합니다(3장 참고).

**코드에서 쓰는 이름**

아직 코드 컴포넌트는 없습니다. 구현할 때는 아래 CSS 변수(토큰의 코드 이름)를 그대로 씁니다.

| 용도 | 토큰 | CSS 변수 | 값 |
|---|---|---|---|
| 높이 (Large) | Size/Button/Height | `var(--size-button-height)` | 44 |
| 너비 (Large) | Size/Button/Width | `var(--size-button-width)` | 158 |
| 모서리 | Radius/Control/Default | `var(--radius-control-default)` | 8 |
| 위·아래 여백 (Large) | Spacing/Inset/M | `var(--spacing-inset-m)` | 12 |
| 좌·우 여백 (Large) | Spacing/Inset/3XL | `var(--spacing-inset-3xl)` | 36 |
| 위·아래 여백 (Small) | Spacing/Inset/XS | `var(--spacing-inset-xs)` | 4 |
| 좌·우 여백 (Small) | Spacing/Inset/M | `var(--spacing-inset-m)` | 12 |

---

## 2. 속성과 넣을 수 있는 값

### 2-1. 속성 목록

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Label` | 텍스트 | 버튼에 보일 글자 (4장의 길이 규칙을 따름) | 버튼 |
| `Style` | Variant | `Brand` · `Inverse` · `Neutral` | Brand |
| `Size` | Variant | `Large` · `Small` | Large |
| `State` | Variant | `Default` · `Pressed` · `Disabled` | Default |

### 2-2. 허용되는 조합

`Style`과 `Size`는 아무렇게나 섞을 수 없습니다. **존재하는 조합은 아래 3가지뿐**이며, 각각 `State` 3가지를 가집니다(모두 9개).

| Style | Size | 언제 쓰나 | 시안 속 실제 사용 |
|---|---|---|---|
| `Brand` | `Large` | 화면의 핵심 행동 1개 | CSV 다운로드 |
| `Inverse` | `Large` | Brand 옆의 보조 행동 | 새로고침 |
| `Neutral` | `Small` | 카드 안의 작은 부가 행동 | 연결 테스트 |

- `Brand + Small`, `Inverse + Small`, `Neutral + Large`는 **없습니다.** Figma에서 고르면 가장 가까운 Variant로 바뀌거나 경고가 뜹니다. 필요하면 시스템에 요청합니다.
- 한 화면(또는 한 버튼 묶음)에 `Brand`는 **하나만** 둡니다.

### 2-3. Variant별 모양 (토큰 기준)

| Style | State | 배경 | 글자 색 | 글자 스타일 |
|---|---|---|---|---|
| Brand | Default | Surface/Brand/Primary (#0F8577) | Foreground/Inverse/Primary (#FFFFFF) | Body/Medium/SemiBold (12/18) |
| Brand | Pressed | Surface/Brand/Primary + Surface/Overlay/Pressed (검정 12%) | Foreground/Inverse/Primary | Body/Medium/SemiBold |
| Brand | Disabled | Surface/Neutral/Tertiary (#DCE3EC) | Foreground/Neutral/Secondary (#5B6B7C) | Body/Medium/SemiBold |
| Inverse | Default | Surface/Inverse/Primary (#173B57) | Foreground/Inverse/Primary | Body/Medium/SemiBold |
| Inverse | Pressed | Surface/Inverse/Primary + Surface/Overlay/Pressed | Foreground/Inverse/Primary | Body/Medium/SemiBold |
| Inverse | Disabled | Surface/Neutral/Tertiary | Foreground/Neutral/Secondary | Body/Medium/SemiBold |
| Neutral | Default | Surface/Neutral/Tertiary | Foreground/Neutral/Primary (#173B57) | Caption/Small/SemiBold (8/12) |
| Neutral | Pressed | Surface/Neutral/Tertiary + Surface/Overlay/Pressed | Foreground/Neutral/Primary | Caption/Small/SemiBold |
| Neutral | Disabled | Surface/Neutral/Tertiary | Foreground/Neutral/Secondary | Caption/Small/SemiBold |

### 2-4. 크기

| Size | 너비 | 높이 | 너비 규칙 |
|---|---|---|---|
| Large | 158 (고정, 토큰) | 44 (고정, 토큰) | 글자가 짧아도 158 유지 |
| Small | 글자에 맞춤 (Hug) | 20 (고정, 토큰 없음) | 글자 + 좌우 12 |

### 2-5. 바꾸면 안 되는 것

인스턴스에서 바꿔도 되는 것은 **`Label` 글자와 위 3개 Variant뿐**입니다. 아래는 바꾸지 않습니다.

- 배경색, 글자 색, 글자 크기·굵기·자간
- 여백, 모서리, 높이
- Large의 너비 (부모 레이아웃에서 Fill로 늘리는 것도 포함)
- 그림자, 테두리, 투명도 추가
- 레이어 분리(Detach)

---

## 3. 제대로 썼는지 확인하는 방법

### 3-1. Figma에서 버튼 하나 확인

1. 버튼을 선택하면 오른쪽 패널 맨 위에 **◇ Button**과 `Style / Size / State / Label`이 보여야 합니다. 보이지 않으면 인스턴스가 아니므로 실패입니다.
2. 인스턴스 메뉴의 **Reset all changes**가 비활성이거나, 눌러도 `Label` 글자만 되돌아가야 합니다. 다른 값이 바뀌면 덮어쓴 값이 있으므로 실패입니다.
3. Dev Mode에서 배경·여백·모서리를 눌렀을 때 `var(--…)` 토큰 이름이 보여야 합니다. `#0F8577`처럼 원시값만 보이면 실패입니다.
4. Style과 Size 조합이 2-2 표의 3가지 중 하나여야 합니다.

### 3-2. 화면 단위 확인

| 확인 항목 | 통과 기준 |
|---|---|
| Brand 개수 | 한 화면(버튼 묶음)에 1개 이하 |
| Large 버튼 너비 | 모두 158 |
| Label 길이 | 4-3의 길이 규칙 안 (잘리거나 줄바꿈 없음) |
| 버튼처럼 보이는 다른 레이어 | 0개 (모든 버튼이 Button 인스턴스) |
| 터치 영역 | 4-1 기준 충족 |

### 3-3. 현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 2-1 센서A (20개 화면) | 40 (화면마다 2) | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 2-2 센서B (4개 화면) | 8 (화면마다 2) | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 0-0. 로그인 | 2 | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 0-1. 로그인 · 오류 | 2 | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 3-0. 신체 지도 (긴 스크롤 · 컴포넌트) | 2 | Inverse,Large,Default 1, Brand,Large,Default 1 | 없음 |
| 4-2. 기록 · 상세 | 1 | Brand,Large,Default 1 | 없음 |
| 4-3. 기록 · 사후 관리 | 2 | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 6-1. 마이페이지 · 메인 | 1 | Inverse,Large,Default 1 | 없음 |
| 6-2. 마이페이지 · 나의 안전 프로필 | 1 | Brand,Large,Default 1 | 없음 |
| 6-3. 마이페이지 · 건강 및 안전 정보 | 1 | Brand,Large,Default 1 | 없음 |
| 6-4. 마이페이지 · 웨어러블 기기 | 2 | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 6-6. 마이페이지 · 보호자 관리 | 1 | Inverse,Large,Default 1 | 없음 |
| 6-9. 마이페이지 · 공유 동의 시트 | 3 | Inverse,Large,Default 2, Brand,Large,Default 1 | 없음 |
| 5-2. 설정 · 위험 감지 기준 (잠김) | 1 | Inverse,Large,Default 1 | 없음 |
| 5-3. 설정 · 센서 상태 (오류 · 측정 불가) | 2 | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 5-4. 설정 · 블루투스 끄기 확인 시트 | 2 | Brand,Large,Default 1, Inverse,Large,Default 1 | 없음 |
| 6-1A. 마이페이지 · 메인 (안전 설정은 설정 탭으로 연결) | 1 | Inverse,Large,Default 1 | 없음 |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 터치 영역

- **Large (158×44)**: 44×44 이상이라 기준을 충족합니다.
- **Small (높이 20)**: WCAG 2.2의 최소 대상 크기(24×24)보다 작습니다. 구현할 때는 보이는 크기는 그대로 두고 **눌리는 영역을 최소 24×24, 권장 44×44로 넓혀야** 합니다(투명 여백 또는 `min-height`, 주변 간격 확보).

### 4-2. 키보드

| 키 | 동작 |
|---|---|
| `Tab` / `Shift+Tab` | 버튼으로 이동 / 이전으로 이동 (화면을 읽는 순서대로) |
| `Enter`, `Space` | 버튼 실행 |
| Disabled 상태 | Tab으로 건너뜀. 단, 왜 비활성인지 알려야 하면 `aria-disabled="true"`로 두고 초점은 받게 함 |

- 구현은 `<button>` 요소를 씁니다. `<div>`에 클릭만 붙이면 반례입니다(5-2).
- Pressed는 누르는 동안만 보이는 상태입니다. 켜짐/꺼짐을 나타내는 용도로 쓰지 않습니다.

### 4-3. 포커스

- **지금 컴포넌트에는 Focus 상태가 없습니다.** 키보드 사용자는 현재 버튼이 어디인지 볼 수 없으므로 추가해야 합니다.
- 요구 사항:
  - 포커스 표시는 버튼 밖으로 보이는 테두리(링)로, 두께 2px 이상, 버튼과 2px 이상 떨어지게 합니다.
  - 링과 바로 옆 배경의 대비가 3:1 이상이어야 합니다.
  - 마우스로 눌렀을 때는 숨기고 키보드로 왔을 때만 보이게 합니다(`:focus-visible`).
- 필요한 것: 포커스 링 색 토큰(예: `Border/Focus/Primary`)과 `State=Focus` Variant. **아직 정하지 않은 값이라 만들지 않았습니다.**

### 4-4. 긴 텍스트

| Size | 글자가 들어가는 너비 | 한글 기준 약 |
|---|---|---|
| Large | 158 − 좌우 36×2 = **86px** | 7자 (예: "CSV 다운로드") |
| Small | 너비가 글자에 맞춰 늘어남 | 제한 없음, 단 카드 너비 안 |

- Large에서 7자를 넘으면 글자가 버튼 밖으로 넘칩니다(줄바꿈·말줄임 설정 없음). 규칙:
  1. 먼저 **문구를 줄입니다** ("데이터 CSV로 다운로드" → "CSV 다운로드").
  2. 줄일 수 없으면 **글자 크기를 줄이거나 너비를 덮어쓰지 말고** 시스템에 새 크기를 요청합니다.
  3. 말줄임(…)은 쓰지 않습니다. 버튼 이름이 잘리면 무엇을 하는지 알 수 없습니다.
- 글자 확대 200%(접근성 설정)에서도 잘리면 안 됩니다. 코드에서는 높이를 `min-height`로, 너비를 `min-width`로 두어 늘어날 수 있게 합니다.
- 화면에 보이는 글자와 스크린리더가 읽는 이름이 같아야 합니다. 아이콘만 있는 버튼은 이 컴포넌트의 범위가 아닙니다.

### 4-5. 색 대비 (실측)

| 조합 | 대비 | 기준 (작은 글자 4.5:1) |
|---|---|---|
| Brand: 흰 글자 / #0F8577 | 4.52:1 | 통과 (여유 거의 없음) |
| Brand Pressed | 5.58:1 | 통과 |
| Inverse: 흰 글자 / #173B57 | 11.67:1 | 통과 |
| Neutral: #173B57 / #DCE3EC | 9.03:1 | 통과 |
| Disabled: #5B6B7C / #DCE3EC | 4.23:1 | 비활성은 기준 예외, 읽을 수는 있음 |
| Neutral 배경 / 흰 화면 | 1.29:1 | 버튼 경계가 흐림 → 글자와 위치로 버튼임을 알 수 있게 배치 |

- Brand 배경 토큰을 조금이라도 밝게 바꾸면 4.5:1 아래로 떨어집니다. 색을 바꿀 때 반드시 다시 잽니다.
- Neutral Small 글자는 8px입니다. 대비는 충분하지만 매우 작으므로 핵심 행동에는 쓰지 않습니다.

---

## 5. 예시

### 5-1. 정상 사용

```text
✅ 화면 하단 행동 묶음
[Button Style=Brand   Size=Large State=Default Label="CSV 다운로드"]
[Button Style=Inverse Size=Large State=Default Label="새로고침"]
   → Brand는 1개, 두 버튼 모두 158×44, Label만 바꿈

✅ 데이터가 없어 내려받을 수 없을 때
[Button Style=Brand Size=Large State=Disabled Label="CSV 다운로드"]
   → 색을 직접 흐리게 하지 않고 State를 바꿈

✅ 기기 카드 안의 부가 행동
[Button Style=Neutral Size=Small State=Default Label="연결 테스트"]
   → 눌리는 영역은 코드에서 24×24 이상으로 확보
```

```html
<!-- 코드 예 (참고용) -->
<button class="btn btn--brand btn--large" type="button">CSV 다운로드</button>
<button class="btn btn--brand btn--large" type="button" disabled>CSV 다운로드</button>
```

### 5-2. 시스템을 우회하는 반례

| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| 버튼을 Detach한 뒤 글자만 수정 | 시스템이 바뀌어도 반영되지 않음, 확인 불가 | 인스턴스로 다시 넣고 `Label`만 바꿈 |
| 비활성 표현을 위해 투명도 50% 적용 | Disabled 토큰과 다른 색, 대비 계산 깨짐 | `State=Disabled` |
| 배경을 `#0F8577`로 직접 칠한 사각형 + 글자 | 토큰 연결 없음, 키보드·스크린리더 지원 없음 | Button 인스턴스 |
| 긴 문구를 넣으려고 Large 너비를 200으로 늘림 | 버튼 너비 규칙(158) 위반, 화면마다 크기 달라짐 | 문구를 줄이거나 새 크기 요청 |
| 긴 문구를 넣으려고 글자 크기를 10px로 줄임 | 텍스트 스타일 우회, 가독성 저하 | 위와 같음 |
| 한 화면에 Brand 버튼 3개 | 무엇이 핵심 행동인지 사라짐 | Brand 1개 + 나머지는 Inverse |
| `Neutral`을 Large처럼 쓰려고 높이 44로 덮어씀 | 없는 조합을 억지로 만듦 | 필요하면 `Neutral/Large` Variant 요청 |
| 선택된 탭·토글 표시에 `Pressed` 사용 | Pressed는 누르는 순간 피드백 | Chip `State=Selected` 등 맞는 컴포넌트 |
| 코드에서 `<div onclick>`로 구현 | Tab 이동·Enter/Space 실행 불가 | `<button>` 사용 |

---

## 6. 알려진 문제 (시스템 쪽에서 고칠 것)

| # | 문제 | 영향 | 제안 |
|---|---|---|---|
| 1 | Label 글자에 **텍스트 스타일이 연결되어 있지 않음** (값은 Body/Medium/SemiBold, Caption/Small/SemiBold와 같음) | 글자 스타일을 바꿔도 버튼에 반영 안 됨 | 9개 Variant의 Label에 해당 스타일 연결 |
| 2 | `Label` 속성이 **Default Variant 3개에만 연결**되어 있음 (Pressed·Disabled는 연결 안 됨) | State를 바꾸면 Label 입력란이 사라질 수 있음 | 6개 Variant의 Label에도 속성 연결 |
| 3 | Focus 상태 없음 | 키보드 사용자 위치 파악 불가 | 4-3 참고, 토큰 결정 후 추가 |
| 4 | Small 높이 20에 토큰 없음, 터치 영역 부족 | 4-1 | 크기 토큰 결정 |
| 5 | 컴포넌트 설명(Description)이 만들 때 문구 그대로 ("text styles not tokenized yet" 등) | 쓰는 사람이 잘못된 정보를 봄 | 이 문서 요약으로 교체 |

---

## 7. 변경 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. Button 9개 Variant 기준 |
| 2026-12-10 | 모든 변형의 라벨에 텍스트 스타일 연결(Large: Body/Medium/SemiBold, Small: Caption/Small/SemiBold, 글자 크기·굵기 동일) |
| 2026-12-10 | 로그인 화면 번호 변경 반영(3-1·3-2 → 0-0·0-1) |

## 변경 기록 — 2026-12-10 (02 설계 7 · 8차 결정)

> 앞 본문은 그대로 두고, 이 절이 앞 내용보다 우선한다.

- **초점 링**: `Border/Focus/Ring`(남색) 2px, 바깥 간격 2px. 줄 단위 요소는 안쪽에 그린다. 앞의 "포커스 토큰 없음" 문구를 대신한다.
