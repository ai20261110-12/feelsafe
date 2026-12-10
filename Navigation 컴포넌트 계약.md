# Navigation 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 화면 맨 아래 탭바입니다. 이 문서대로 쓰면 어느 화면에서든 같은 탭바가 보이고, 지금 어디에 있는지가 항상 맞게 표시됩니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Navigation** (node `1216:1658`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1216-1658 |
| 컴포넌트 키 | `9c5eae518f142521c334e963f72da89d46802096` |
| 탭 아이콘 (24×24) | 홈 `ant-design:home-filled` · 센서 `material-symbols:compass-calibration` · 신체 지도 `bi:person-arms-up` · 기록 `uix-solid:build-log` · 설정 `ic:baseline-settings` |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `Navigation`
- 다른 파일: 이 파일을 라이브러리로 게시 → 라이브러리 켜기 → `Navigation`
- 화면 프레임(402 너비) 맨 아래에 붙여 놓고, 제약(Constraints)은 **아래 고정(Bottom)**, 좌우 **Left & Right**로 둡니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 | CSS 변수 | 값 |
|---|---|---|---|
| 탭바 너비 | Size/TabBar/Width | `var(--size-tabbar-width)` | 402 |
| 탭바 높이 | Size/TabBar/Height | `var(--size-tabbar-height)` | 64 |
| 선택 표시 너비 | Size/TabIndicator/Width | `var(--size-tabindicator-width)` | 56 |
| 선택 표시 높이 | Size/TabIndicator/Height | `var(--size-tabindicator-height)` | 40 |
| 선택 표시 모서리 | Radius/Container/Small | `var(--radius-container-small)` | 12 |
| 탭 사이 간격 | Spacing/Gap/4XL | `var(--spacing-gap-4xl)` | 48 |
| 위·아래 여백 | Spacing/Inset/M | `var(--spacing-inset-m)` | 12 |
| 좌·우 여백 | Spacing/Inset/3XL | `var(--spacing-inset-3xl)` | 36 |
| 탭바 배경 | Surface/Neutral/Primary | `var(--surface-neutral-primary)` | #FFFFFF |
| 선택 표시 배경 | Surface/Inverse/Primary | `var(--surface-inverse-primary)` | #173B57 |
| 선택된 탭 아이콘·글자 | Foreground/Inverse/Primary | `var(--foreground-inverse-primary)` | #FFFFFF |
| 나머지 탭 아이콘·글자 | Foreground/Neutral/Primary | `var(--foreground-neutral-primary)` | #173B57 |
| 탭 이름 글자 | 텍스트 스타일 Body/Medium/Medium | — | 12/18, 자간 −0.4 |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Active` | Variant | `Home` · `Sensor` · `Body Map` · `History` · `Settings` | Home |

- 속성은 **`Active` 하나뿐**입니다. 탭 이름(홈·센서·신체 지도·기록·설정)과 아이콘은 바꿀 수 없습니다.
- `Active`는 **지금 보고 있는 화면이 속한 탭**과 같아야 합니다.

| Active | 선택 표시 위치 | 이 값을 쓰는 화면 |
|---|---|---|
| `Home` | 홈 | 1. 홈 |
| `Sensor` | 센서 | 2-1. 센서A, 2-2. 센서B와 그 하위 화면 |
| `Body Map` | 신체 지도 | 신체 지도 화면 |
| `History` | 기록 | 기록 화면 |
| `Settings` | 설정 | 설정 화면 |

**바꾸면 안 되는 것**: 탭 이름·순서·아이콘, 선택 표시의 크기·색·위치, 배경색, 높이, 여백. 탭을 더하거나 빼야 하면 시스템에 요청합니다.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 오른쪽 패널에 **◇ Navigation**과 `Active`가 보여야 합니다. 안 보이면 인스턴스가 아니므로 실패입니다.
2. **Reset all changes**를 눌러도 아무것도 바뀌지 않아야 합니다. 이 컴포넌트는 덮어쓸 값이 없습니다.
3. `Active` 값이 화면 이름과 맞아야 합니다(2장 표). 센서 화면인데 `Home`이 켜져 있으면 실패입니다.
4. 화면 맨 아래에 붙어 있고, 위치가 y = 화면 높이 − 64여야 합니다.
5. 한 화면에 Navigation은 **하나만** 있어야 합니다.

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 1. 홈 · 통합 안전 모니터링 | 1 | Home 1 | 아이콘 색(토큰) |
| 2-1 센서A (20개 화면) | 20 (화면마다 1) | Sensor 1 | 아이콘 색(토큰) |
| 2-2 센서B (4개 화면) | 4 (화면마다 1) | Sensor 1 | 아이콘 색(토큰) |
| 3-0. 신체 지도 | 1 | Body Map 1 | 없음 |
| 4-1 ~ 4-4 기록 (4개 화면) | 4 (화면마다 1) | History 1 | 없음 |
| 5-1 ~ 5-4 설정 · 6-1 ~ 6-9 · 6-1A 마이페이지 (14개 화면) | 14 (화면마다 1) | Settings 1 | 없음 |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- `<nav aria-label="주요 메뉴">` 안에 링크 5개를 둡니다. 탭 전환이 아니라 **화면 이동**이므로 `role="tablist"`를 쓰지 않습니다.
- 지금 화면의 링크에 `aria-current="page"`를 붙입니다. 선택 상태를 **색만으로 알리지 않기** 위한 것입니다(화면에서는 선택 표시 모양 + 색, 스크린리더에는 aria-current).
- 아이콘은 장식이므로 `aria-hidden="true"`이고, 링크 이름은 화면에 보이는 탭 이름과 같게 둡니다.

### 4-2. 키보드
| 키 | 동작 |
|---|---|
| `Tab` / `Shift+Tab` | 왼쪽부터 홈 → 센서 → 신체 지도 → 기록 → 설정 순서로 이동 |
| `Enter` | 해당 화면으로 이동 |

- 탭바는 화면 내용보다 **뒤에** 읽히게 둡니다(본문 → 탭바).

### 4-3. 포커스
- **지금 포커스 모양이 없습니다.** 키보드로 이동하면 각 탭 둘레에 링이 보여야 합니다.
  - 두께 2px 이상, 링과 바로 옆 배경의 대비 3:1 이상
  - 선택된 탭(남색 위)에서도 보여야 하므로 남색 바깥에 흰 간격을 두거나 두 겹 링을 씁니다.
  - `:focus-visible`에서만 표시합니다.
- 포커스 링 색 토큰이 아직 없습니다. **정하지 않은 값이라 만들지 않았습니다.**

### 4-4. 터치 영역
- 지금 탭 하나의 크기는 글자 너비(24~43) × 42입니다. 44×44보다 작습니다.
- 코드에서는 탭바 너비를 5등분해(약 80×64) **각 탭의 누를 수 있는 영역을 넓혀야** 합니다. 보이는 모습은 그대로입니다.

### 4-5. 긴 텍스트
- 탭 이름 칸은 너비가 고정되어 있어, 길어지면 **두 줄로 꺾여 탭바 밖으로 넘칩니다**.
- 규칙: 탭 이름은 **한글 4자(공백 포함 5자) 이하**로 둡니다. 가장 긴 "신체 지도"(43px)가 선택 표시(56) 안에 들어가는 한계입니다.
- 말줄임(…)과 글자 크기 축소는 쓰지 않습니다.
- 글자 확대 200%에서는 탭바 높이를 `min-height`로 두어 늘어나게 하고, 선택 표시도 함께 커지게 합니다.

### 4-6. 색 대비 (실측)
| 조합 | 대비 | 기준 |
|---|---|---|
| 흰 글자 / 선택 표시 남색 | 11.67:1 | 4.5:1 통과 |
| 남색 글자 / 흰 탭바 | 11.67:1 | 4.5:1 통과 |
| 선택 표시 / 흰 탭바 | 11.67:1 | 비텍스트 3:1 통과 |

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ 홈 화면
[Navigation Active=Home]   ← 화면 맨 아래, 덮어쓴 값 없음

✅ 센서 상세(센서B) 화면
[Navigation Active=Sensor] ← 하위 화면도 상위 탭을 켬
```
```html
<nav aria-label="주요 메뉴" class="tabbar">
  <a href="/home">홈</a>
  <a href="/sensor" aria-current="page">센서</a>
  <a href="/body-map">신체 지도</a>
  <a href="/history">기록</a>
  <a href="/settings">설정</a>
</nav>
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| 센서 화면에 `Active=Home` | 사용자가 위치를 잘못 앎 | 화면이 속한 탭으로 `Active` 설정 |
| 선택 표시 사각형을 직접 옮겨 다른 탭을 켬 | 아이콘·글자 색은 그대로라 상태가 섞임 | `Active` 변경 |
| Detach 후 탭 이름을 "알림"으로 바꿈 | 다른 화면과 탭 구성이 달라짐 | 시스템에 탭 변경 요청 |
| 선택 표시 너비를 44로 덮어씀 | 토큰(56)과 화면마다 달라짐 | 덮어쓰지 않음 |
| 탭바를 화면 중간이나 위에 배치 | 위치 약속 위반 | 화면 맨 아래 고정 |
| 코드에서 `<div onclick>` 5개 | Tab 이동·Enter 실행·현재 위치 안내 불가 | `<nav>` + `<a aria-current>` |
| 선택 탭을 색만 바꿔 표시 | 색을 구분 못 하는 사용자가 알 수 없음 | 선택 표시 모양 + aria-current |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | Focus 상태 없음 | 포커스 링 토큰 결정 후 추가 |
| 2 | 탭 하나의 터치 영역이 44×44보다 작음 | 코드에서 5등분 영역, 또는 컴포넌트에서 각 탭 너비 확장 |
| 3 | 원본 센서 화면의 탭바가 "홈" 선택 상태 | 원본 수정 시 `Active=Sensor` 인스턴스로 교체 |
| 4 | 컴포넌트 설명(Description)이 비어 있음 | 이 문서 요약 입력 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. Active 5개, 선택 표시 너비 56 기준 |
| 2026-12-08 | 탭 아이콘 교체: 센서 `energy-icons:sensor-20-bold` → `material-symbols:compass-calibration`, 기록 `material-symbols:acute-outline` → `uix-solid:build-log` |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x, 설정 5-x, 마이페이지 6-x), 점검 결과 다시 셈 |

## 변경 기록 — 2026-12-10 (02 설계 7 · 8차 결정)

> 앞 본문은 그대로 두고, 이 절이 앞 내용보다 우선한다.

- **초점 링**: `Border/Focus/Ring`(남색) 2px, 바깥 간격 2px. 줄 단위 요소는 안쪽에 그린다. 앞의 "포커스 토큰 없음" 문구를 대신한다.
