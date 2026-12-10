# Settings Row 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 설정 목록의 한 줄입니다. 아이콘(선택), 제목, 설명(선택), 오른쪽 끝의 현재 값 + 화살표 또는 스위치로 되어 있습니다. 마이페이지와 설정 탭이 기준입니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Settings Row** (node `1269:3152`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1269-3152 |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `Settings Row`
- 카드(흰 바탕, `Elevation/Card/Default`) 안에 세로로 이어 붙입니다. 줄 사이 간격은 두지 않고, 각 줄 아래 구분선이 줄을 나눕니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | 값 |
|---|---|---|
| 너비 | **원시값 (크기 토큰 없음)** | 324 |
| 위·아래 여백 | Spacing/Inset/M `var(--spacing-inset-m)` | 12 |
| 좌·우 여백 | 없음 (0) | 0 |
| 글자 묶음과 오른쪽 끝 사이 | Spacing/Gap/M `var(--spacing-gap-m)` | 12 |
| 제목과 설명 사이 | Spacing/Gap/XS `var(--spacing-gap-xs)` | 4 |
| 현재 값과 화살표 사이 | Spacing/Gap/S `var(--spacing-gap-s)` | 8 |
| 아래 구분선 | Border/Neutral/Primary 1px | #DCE3EC |
| 제목 | Body/Medium/SemiBold, Foreground/Neutral/Primary | 12/18 |
| 설명 | Body/Small/Regular, Foreground/Neutral/Secondary | 10/14 |
| 현재 값 | Body/Small/Regular, Foreground/Neutral/Secondary | 10/14 |
| 화살표 | `material-symbols:arrow-forward-ios` 12 × 12, Foreground/Neutral/Primary | — |
| 앞 아이콘 | `material-symbols:…` **20 × 20 (원시값)**, Foreground/Neutral/Primary. 아이콘과 제목 사이는 Spacing/Gap/M | 12 |
| 스위치 | Toggle 인스턴스 | [Toggle 컴포넌트 계약](<Toggle 컴포넌트 계약.md>) |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Type` | Variant | `Navigate` · `Toggle` | Navigate |
| `Show Icon` | Boolean | 켬 · 끔 | 끔 |
| `Icon` | 아이콘 교체 | `material-symbols:…` 아이콘 컴포넌트 (`Show Icon`이 켜졌을 때만 보임) | material-symbols:notifications |
| `Title` | 텍스트 | 설정 이름 | 음성 알림 |
| `Description` | 텍스트 | 설정이 하는 일 한 줄 | 위험이 감지되면 소리로 알려줍니다. |
| `Show Description` | Boolean | 켬 · 끔 | 켬 |
| `Value` | 텍스트 | 현재 값 (`Type=Navigate`에서만 보임). 비워 두면 화살표만 보임 | 켜짐 |
| `Toggle → State` | Variant (안쪽 인스턴스) | `On` · `Off` (`Type=Toggle`에서만) | On |

| Type | 오른쪽 끝 | 누르면 | 쓰는 경우 |
|---|---|---|---|
| `Navigate` | 현재 값 + › | 하위 화면으로 이동 | 고를 것이 여러 개이거나 따로 화면이 필요한 설정 |
| `Toggle` | 스위치 | 바로 켜기/끄기 | 켜짐·꺼짐 두 가지뿐인 설정 |

- 위험과 관련된 설정 묶음은 카드 위에 남색 "안전 설정" 띠와 설명을 둡니다(마이페이지 계획에서 승인). 띠는 [Notice Box](<Notice Box 컴포넌트 계약.md>)(`Show Icon` 끔, 너비 `Size/Card/Width`)입니다. 일반 설정 묶음에는 띠를 두지 않습니다.
- 카드 맨 위 묶음 제목은 [Section Title](<Section Title 컴포넌트 계약.md>)입니다.
- 설명이 필요 없는 줄(이름, 로그아웃 등)은 `Show Description`을 끕니다. 줄 높이는 내용에 따라 줄어듭니다.
- **아이콘은 한 카드 안에서 모두 켜거나 모두 끕니다.** 설정 탭(5-x)은 모든 줄에 켜고, 마이페이지(6-x)는 끈 채로 둡니다. 아이콘 색은 바꾸지 않습니다.
- 설정 탭에서 쓰는 아이콘은 Page 2의 `Icons / Settings (material-symbols)` 묶음에 있습니다(32개).

**바꾸면 안 되는 것**: 너비 324, 여백, 구분선, 글자 스타일, 색. 줄 사이에 간격을 넣지 않습니다.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 **◇ Settings Row**와 `Type`, `Title`, `Description`, `Show Description`, `Value` 속성이 보여야 합니다.
2. **Reset all changes**를 누르면 글자와 Boolean만 되돌아가야 합니다.
3. 하위 화면이 있는 줄은 `Navigate`, 바로 켜고 끄는 줄은 `Toggle`인지 봅니다.
4. 같은 카드 안 줄들의 양 끝이 맞는지(324) 봅니다.

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 6-1. 마이페이지 · 메인 | 7 | Navigate 7 | 아이콘 색(토큰) |
| 6-2. 마이페이지 · 나의 안전 프로필 | 3 | Navigate 3 | 아이콘 색(토큰) |
| 6-3. 마이페이지 · 건강 및 안전 정보 | 3 | Navigate 3 | 아이콘 색(토큰) |
| 6-5. 마이페이지 · 알림 설정 | 8 | Toggle 5, Navigate 3 | 아이콘 색(토큰) |
| 6-6. 마이페이지 · 보호자 관리 | 1 | Toggle 1 | 없음 |
| 6-7. 마이페이지 · 개인정보 및 데이터 | 10 | Navigate 10 | 아이콘 색(토큰) |
| 6-8. 마이페이지 · 고객 지원 | 6 | Navigate 6 | 아이콘 색(토큰) |
| 6-9. 마이페이지 · 공유 동의 시트 | 1 | Toggle 1 | 없음 |
| 5-1. 설정 · 메인 | 27 | Toggle 10, Navigate 17 (아이콘 켬) | 아이콘 색(토큰) |
| 5-4. 설정 · 블루투스 끄기 확인 시트 | 27 | Toggle 10, Navigate 17 (아이콘 켬) | 아이콘 색(토큰) |
| 6-1A. 마이페이지 · 메인 (안전 설정은 설정 탭으로 연결) | 7 | Navigate 7 | 아이콘 색(토큰) |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- `Navigate`: 줄 전체를 하나의 `<a>` 또는 `<button>`으로 만듭니다. 이름은 "제목, 현재 값" 순서로 읽힙니다. 화살표와 앞 아이콘은 `aria-hidden="true"`입니다.
- `Toggle`: 스위치에 `role="switch"`를 주고 제목·설명을 `aria-labelledby`·`aria-describedby`로 연결합니다. 줄 어디를 눌러도 스위치가 바뀌게 합니다.
- 목록 전체는 `<ul>`, 줄 하나는 `<li>`로 묶습니다.

### 4-2. 키보드
| 키 | 동작 |
|---|---|
| `Tab` / `Shift+Tab` | 줄 사이 이동 (위에서 아래 순서) |
| `Enter` | `Navigate` 줄: 하위 화면 열기 |
| `Space` | `Toggle` 줄: 켜기/끄기 |

### 4-3. 포커스
- **포커스 모양이 없습니다.** 시스템에 포커스 토큰이 아직 없습니다(6장).

### 4-4. 색 대비 (실측)
| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| 제목 남색 / 흰 카드 | 11.67:1 | 4.5 | 통과 |
| 설명·현재 값 회색 10px / 흰 카드 | 5.47:1 | 4.5 | 통과 |
| 화살표 남색 / 흰 카드 | 11.67:1 | 비텍스트 3.0 | 통과 |
| 구분선 / 흰 카드 | 1.29:1 | 장식 (기준 없음) | — |

### 4-5. 긴 텍스트
- `Navigate`: 제목·설명 칸은 324 − 오른쪽 끝 너비 − 12입니다. 현재 값이 길수록 좁아집니다.
- 제목은 **한 줄**, 설명은 **두 줄 이하**, 현재 값은 **한글 약 10자 이하**로 씁니다.
- 말줄임(…)이나 글자 크기 축소는 쓰지 않습니다.

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ 하위 화면으로 가는 줄
[Settings Row Type=Navigate Title="웨어러블 기기" Description="연결 상태 · 센서 점검" Value="점검 필요 1"]

✅ 설명 없는 줄
[Settings Row Type=Navigate Title="로그아웃" Show Description=false Value=""]

✅ 바로 켜고 끄는 줄
[Settings Row Type=Toggle Title="음성 알림" Description="위험 내용을 소리로 읽어 줍니다" Toggle.State=On]
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| 하위 화면이 있는데 `Toggle`로 둠 | 세부 설정에 갈 길이 없음 | `Navigate` |
| 줄 사이에 간격을 넣어 카드처럼 띄움 | 목록 모양이 화면마다 달라짐 | 간격 없이 이어 붙임 |
| 현재 값을 색(빨강 등)으로 강조 | 텍스트 색 덮어쓰기, 색으로만 상태 전달 | 글자로 상태를 씀 ("점검 필요 1") |
| 너비를 354로 늘림 | 카드 안쪽 끝선과 어긋남 | 324 유지 |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | 너비 324, 화살표 12, 앞 아이콘 20이 원시값 | 크기 토큰 결정 |
| 2 | 포커스·눌림 상태 없음 | 포커스 토큰, 눌림 상태(`Overlay/Pressed` 사용 여부) 결정 |
| 3 | `Navigate`에서 현재 값만 따로 강조할 방법 없음 (예: 점검 필요) | 필요하면 상태 표시 방식 결정 |
| 4 | 위험 관련 줄인지 아닌지가 컴포넌트 속성이 아니라 묶음 위 띠로만 구분됨 | 이대로 둘지 결정 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. Type 2종 (Navigate/Toggle) |
| 2026-12-08 | `Show Icon`(기본 끔)과 `Icon`(아이콘 교체) 속성 추가. 기존 화면 변화 없음 |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x, 설정 5-x, 마이페이지 6-x), 점검 결과 다시 셈 |

## 변경 기록 — 2026-12-10 (02 설계 7 · 8차 결정)

> 앞 본문은 그대로 두고, 이 절이 앞 내용보다 우선한다.

- **카드 안 줄 사이 간격**: 카드 안 목록은 줄 사이 `Gap/L`(16)을 둔다(시안 값). 앞의 "간격 없음"은 시트 안 목록에만 적용한다.
- **초점 링**: `Border/Focus/Ring`(남색) 2px, 바깥 간격 2px. 줄 단위 요소는 안쪽에 그린다. 앞의 "포커스 토큰 없음" 문구를 대신한다.
