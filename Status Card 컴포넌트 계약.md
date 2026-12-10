# Status Card 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 측정값 하나와 그 상태(안전·주의·위험)를 큰 색 카드로 보여줍니다. 홈 화면의 가로 카드 줄에 쓰입니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Status Card** (node `1215:1626`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1215-1626 |
| 컴포넌트 키 | `dfba6b3fce3e6f8a9a9b03e87e62d769cf3abedf` |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `Status Card`
- 다른 파일: 라이브러리로 게시 → 라이브러리 켜기 → `Status Card`
- 여러 장을 놓을 때는 가로 Auto layout 안에 넣고 카드 사이 간격은 Spacing/Gap/S(8)로 둡니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | CSS 변수 | 값 |
|---|---|---|---|
| 너비 | Size/StatusCard/Width | `var(--size-statuscard-width)` | 167 |
| 높이 | Size/StatusCard/Height | `var(--size-statuscard-height)` | 160 |
| 안쪽 여백 (사방) | Spacing/Inset/XL | `var(--spacing-inset-xl)` | 20 |
| 값과 설명 사이 (`Value Type=Text`만) | Spacing/Gap/S | `var(--spacing-gap-s)` | 8 |
| 모서리 | Radius/Container/Large | `var(--radius-container-large)` | 36 |
| 이름 (Label) | Body/Medium/SemiBold | — | 12/18 |
| 값 (Value) — 숫자 | Display/Medium/SemiBold | — | 40/48 |
| 값 (Value) — 글자 (`Value Type=Text`) | Title/Large/SemiBold | — | 시안 실측 31 높이 |
| 이름 두 개 (Label Pair) | Meta Text + Body/Small/SemiBold | — | 10/14 |
| 단위 글자 (Unit Text) | Body/Small/Regular | — | 10/14 |
| 설명 (Caption) | Body/Small/Regular | — | 10/14 |
| 이름·설명 색 | Foreground/Neutral/Primary | `var(--foreground-neutral-primary)` | #173B57 |
| 값 색 | Foreground/Inverse/Primary | `var(--foreground-inverse-primary)` | #FFFFFF |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Label` | 텍스트 | 측정 항목 이름 (4-5 길이 규칙) | 현재 신체 온도 |
| `Value` | 텍스트 | 숫자와 부호·소수점 (단위 제외) | 36.5 |
| `Caption` | 텍스트 | 상태를 말로 설명 (예: 정상 체온, 옷차림 주의) | 정상 체온 |
| `Unit Icon` | 아이콘 교체 | 단위 아이콘 (고를 수 있는 목록: ℃ · G · cm/m) | ℃ |
| `Show Label` | Boolean | 이름 한 개 표시 | 켬 |
| `Show Label Pair` | Boolean | 이름 두 개를 점(•)으로 이어 표시 (예: 충격•움직임). 켤 때는 `Show Label`을 끕니다 | 끔 |
| (Label Pair) `Primary` · `Secondary` | 텍스트 | 점 앞·뒤 이름 | 충격 · 움직임 |
| `Show Unit Icon` | Boolean | 단위 아이콘 표시 | 켬 |
| `Show Unit Text` | Boolean | 단위를 글자로 표시 (아이콘이 없는 단위). 켤 때는 `Show Unit Icon`을 끕니다 | 끔 |
| `Unit Text` | 텍스트 | 단위 글자 | kPa |
| `Show Caption` | Boolean | 설명 한 줄 표시 | 켬 |
| `Show Caption Pair` | Boolean | 설명 두 개를 점(•)으로 이어 표시. 켤 때는 `Show Caption`을 끕니다 | 끔 |
| (Caption Pair) `Primary` · `Secondary` | 텍스트 | 점 앞·뒤 설명 | 주의 · 자세 유지 2시간 |
| `Status` | Variant | `Safe` · `Warning` · `Danger` | Safe |
| `Value Type` | Variant | `Number` (숫자 값) · `Text` (글자 값, 예: 비접촉 안전) | Number |

### Status별 모양

| Status | 배경 | 그림자 (효과 스타일) | 의미 |
|---|---|---|---|
| `Safe` | Surface/Safe/Primary #20B8A6 | Elevation/Status/Safe | 정상 범위 |
| `Warning` | Surface/Warning/Primary #F5B942 | Elevation/Status/Warning | 주의 필요 |
| `Danger` | Surface/Danger/Primary #E85D5D | Elevation/Status/Danger | 즉시 조치 |

### 값을 정하는 규칙
- `Status`는 **측정값의 판정 결과**로 정합니다. 보기 좋은 색으로 고르지 않습니다.
  - 결정된 사례: 주변 온도 −5°C는 `Danger`
- `Caption`은 `Status`와 뜻이 같아야 합니다. `Danger`인데 "정상"이라고 쓰지 않습니다.
- `Value Type=Number`의 `Value`에는 숫자만 넣습니다. 단위는 `Unit Icon`(아이콘이 없으면 `Unit Text`)으로 보여줍니다.
- 측정값이 숫자가 아니라 상태 문구일 때(예: 비접촉 안전)만 `Value Type=Text`를 씁니다.
- 이름·설명을 두 개로 나눌 때는 Pair를 켜고 한 개짜리는 끕니다. 둘 다 켜지 않습니다.
- Label Pair·Caption Pair는 Meta Text 컴포넌트를 안에 넣은 것입니다(Label Pair만 글자 굵기 SemiBold).

**구조**: 위에 이름 줄(Header), 아래에 값·설명 묶음(Body, 줄 사이 0 · 글자 값일 때 8). 값은 설명 바로 위에 붙습니다.

**바꾸면 안 되는 것**: 배경·글자 색, 그림자, 크기(167×160), 여백, 모서리, 글자 스타일. 글자 위치를 옮기는 것도 하지 않습니다.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 오른쪽 패널에 **◇ Status Card**와 속성(Status, Value Type, Label, Value, Caption, Unit Icon, Show… 6개, Unit Text)이 보여야 합니다.
2. **Reset all changes**를 누르면 `Label`·`Value`·`Caption`·`Unit Icon` 내용만 되돌아가야 합니다. 다른 것이 바뀌면 덮어쓴 값이 있으므로 실패입니다.
3. `Status`와 `Caption`의 뜻이 맞는지 봅니다.
4. 같은 줄의 카드가 모두 167×160이고 간격이 같아야 합니다.
5. 글자가 카드 밖으로 넘치지 않아야 합니다(4-5).

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 1. 홈 | 5 | Safe·Number 1, Danger·Number 2, Warning·Number 1, Safe·Text 1 | 없음 (속성으로만 설정) |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 색만으로 상태를 알리지 않기
- 상태를 배경색만으로 알리면 색을 구분하지 못하는 사용자는 알 수 없습니다. **`Caption` 글자에 상태가 드러나야 합니다** (예: "정상 체온", "옷차림 주의").
- 코드에서는 카드 전체를 하나의 문장으로 읽게 합니다: "현재 신체 온도 36.5도, 정상 체온, 안전".
- 단위 아이콘은 장식(`aria-hidden`)으로 두되, 단위는 **글자로 이름에 넣습니다** ("도", "킬로파스칼").

### 4-2. 키보드
- **정보만 보여주는 카드**라면 초점을 받지 않습니다(Tab에 걸리지 않음).
- **눌러서 상세로 가는 카드**라면 카드 전체를 하나의 링크/버튼으로 만들고 `Enter`로 이동합니다. 카드 안에 다른 버튼을 넣지 않습니다.
- 홈처럼 카드 줄이 가로로 스크롤되면, 스크롤 영역에 `role="region"`, `aria-label="상태 요약"`, `tabindex="0"`을 줘서 키보드 화살표로 스크롤할 수 있게 합니다.

### 4-3. 포커스
- 누를 수 있는 카드일 때만 필요합니다. 지금 Focus 모양은 없습니다.
- 카드 바깥 2px 이상 떨어진 링, 모서리 36을 따라가게, 화면 배경과 3:1 이상.
- 포커스 링 색 토큰이 아직 없습니다. **정하지 않은 값이라 만들지 않았습니다.**

### 4-4. 색 대비 (실측) — 고쳐야 할 부분이 있습니다

| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| Safe: 남색 이름 / 청록 | 4.71:1 | 4.5 | 통과 |
| **Safe: 흰 값 / 청록** | **2.48:1** | 큰 글자 3.0 | **실패** |
| Warning: 남색 이름 / 노랑 | 6.61:1 | 4.5 | 통과 |
| **Warning: 흰 값 / 노랑** | **1.76:1** | 3.0 | **실패** |
| **Danger: 남색 이름·설명 / 빨강** | **3.42:1** | 4.5 | **실패** |
| Danger: 흰 값 / 빨강 | 3.41:1 | 3.0 | 통과 |

- 값(40px)은 큰 글자라 3:1이 기준이지만 Safe·Warning에서 못 미칩니다.
- Danger 카드의 12px 이름과 10px 설명도 기준에 못 미칩니다.
- 색 토큰을 어떻게 고칠지는 정해야 할 일이라 **값을 바꾸지 않았습니다.** (예: 값 글자를 남색으로, 배경을 더 진한 단계로 등)

### 4-5. 긴 텍스트
글자 칸은 줄바꿈이 없고 너비가 글자에 맞춰 늘어나, **길어지면 카드 밖으로 넘칩니다.**

| 칸 | 쓸 수 있는 너비 | 길이 한계 (약) |
|---|---|---|
| Label (12px) | 135 − 아이콘 12 − 여유 = 약 119px | 한글 9자 |
| Value (40px) | 135px | 숫자·기호 5자 (예: "−12.5") |
| Caption (10px) | 135px | 한글 13자 |

- 넘치면 먼저 문구를 줄입니다. 글자 크기를 줄이거나 카드를 넓히지 않습니다.
- 말줄임(…)은 쓰지 않습니다. 값이 잘리면 잘못된 수치로 읽힙니다.
- 글자 확대 200%에서는 코드에서 카드 높이를 `min-height`로 두고 Label·Caption은 줄바꿈되게 합니다(값은 줄바꿈하지 않음).

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ 정상 체온
[Status Card Status=Safe   Label="현재 신체 온도" Value="36.5" Caption="정상 체온"   Unit Icon=℃]

✅ 영하 주변 온도 (결정 사항: −5°C = Danger)
[Status Card Status=Danger Label="현재 주변 온도" Value="-5"   Caption="옷차림 주의" Unit Icon=℃]
```
```html
<article class="status-card status-card--danger" aria-label="현재 주변 온도 영하 5도, 옷차림 주의, 위험">
  <h3>현재 주변 온도</h3><svg aria-hidden="true">…</svg>
  <p class="value">-5</p>
  <p class="caption">옷차림 주의</p>
</article>
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| −5°C인데 보기 좋다고 `Safe` | 판정과 색이 다름, 위험을 놓침 | 판정 규칙대로 `Danger` |
| `Status=Danger` + Caption "정상" | 색과 글이 서로 다른 말을 함 | Caption을 상태에 맞춤 |
| `Value`에 "36.5℃"처럼 단위까지 넣음 | 아이콘과 단위 중복, 너비 초과 | 숫자만, 단위는 `Unit Icon` |
| kPa를 보여주려고 Value 옆에 글자 레이어 추가 | 컴포넌트 구조 우회 | `Show Unit Icon` 끄고 `Show Unit Text` 켜기 |
| `Show Label`과 `Show Label Pair`를 둘 다 켬 | 이름이 두 번 나옴 | 하나만 켜기 |
| 배경색을 다른 주황으로 덮어씀 | 상태 색 체계 깨짐 | `Status` 변경 |
| 긴 Label을 넣으려고 글자 크기 10px로 축소 | 텍스트 스타일 우회 | 문구 줄이기 |
| 카드 너비를 180으로 늘림 | 같은 줄 카드끼리 크기 다름 | 167 유지 |
| 정보 카드인데 코드에서 `tabindex="0"`만 줌 | 눌러도 아무 일 없는 초점 | 정보용은 초점 없음, 누를 수 있으면 링크로 |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | Safe·Warning 값 글자, Danger 이름·설명 대비 미달 (4-4) | 색 조합 결정 후 Semantic 토큰 조정 |
| 2 | ~~`Value Type` 선택지가 `Number` 하나뿐~~ | 2026-12-10 `Text` Variant 3개 추가로 해결 |
| 3 | ~~`Unit Icon` 고를 수 있는 목록 없음~~ | 2026-12-10 ℃ · G · cm/m 지정, kPa는 `Unit Text`로 해결 |
| 4 | ~~홈 카드 직접 제작~~ → 2026-12-10 인스턴스로 교체, 배치·여백(20)을 맞춤. 남은 차이 1~3px(직접 만든 카드의 이름 줄이 값보다 2px 안쪽, 위·아래 19였던 것) | 그대로 둠 |
| 5 | Focus 상태 없음 (누를 수 있는 카드일 경우) | 포커스 토큰 결정 후 추가 |
| 6 | 컴포넌트 설명(Description)이 비어 있음 | 이 문서 요약 입력 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. Status 3종 × Value Type=Number 기준 |
| 2026-12-10 | 점검 결과 다시 셈(사용 화면 없음) |
| 2026-12-10 | `Value Type=Text` Variant 3개(값 Title/Large/SemiBold), Show Label / Show Label Pair / Show Unit Icon / Show Unit Text / Unit Text / Show Caption / Show Caption Pair 속성, Unit Icon 목록 추가. 기본값은 이전과 같은 모양. 홈 카드 5개를 인스턴스로 교체(글자 그대로) |
| 2026-12-10 | 값·설명을 Body 묶음(줄 사이 0)으로 묶어 아래에 붙임. 홈에서 직접 만든 카드와 같은 배치(여백만 16 대 약 20 차이) |
| 2026-12-10 | 안쪽 여백을 Spacing/Inset/XL(20, 새로 등록)로 변경, 글자 값 Variant의 값-설명 사이 Spacing/Gap/S(8). 홈 카드와 1~3px 안에서 같음 |
