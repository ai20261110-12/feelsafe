# Input 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 아이디·비밀번호처럼 글자를 입력받는 칸입니다. 라벨, 입력 상자, 오류 문구가 한 묶음입니다. 로그인 화면이 기준입니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Input** (node `1245:1946`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1245-1946 |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `Input`
- 여러 개를 놓을 때는 세로 Auto layout에 넣고, 칸 사이는 `Spacing/Gap/L`로 둡니다. 묶음은 화면 가운데에 둡니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | 값 |
|---|---|---|
| 너비 | **원시값 (크기 토큰 없음)** | 324 |
| 라벨과 상자 사이, 상자와 오류 문구 사이 | Spacing/Gap/XS `var(--spacing-gap-xs)` | 4 |
| 상자 위·아래 여백 | Spacing/Inset/M `var(--spacing-inset-m)` | 12 |
| 상자 좌·우 여백 | Spacing/Inset/L `var(--spacing-inset-l)` | 16 |
| 상자 모서리 | Radius/Control/Default `var(--radius-control-default)` | 8 |
| 상자 배경 | Surface/Neutral/Primary | #FFFFFF |
| 라벨 | Body/Medium/SemiBold, Foreground/Neutral/Primary | 12/18 |
| 입력 글자 | Body/Medium/Regular | 12/18 |
| 오류 문구 | Body/Small/Regular, Foreground/Danger/Primary | 10/14 |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Label` | 텍스트 | 칸 이름 | 아이디 |
| `Text` | 텍스트 | 안내 글자 또는 입력된 값 | 아이디를 입력하세요 |
| `Error Message` | 텍스트 | 오류 문구 (`State=Error`일 때만 보임) | 아이디 또는 비밀번호가 올바르지 않습니다. 다시 입력해 주세요. |
| `State` | Variant | `Default` · `Focus` · `Error` | Default |
| `Content` | Variant | `Placeholder` · `Filled` | Placeholder |

| State | 상자 테두리 | 오류 문구 |
|---|---|---|
| `Default` | Border/Neutral/Primary 1px | 숨김 |
| `Focus` | Border/Neutral/Strong 2px | 숨김 |
| `Error` | Foreground/Danger/Primary 2px | 보임 |

| Content | 입력 글자 색 | 쓰는 경우 |
|---|---|---|
| `Placeholder` | Foreground/Neutral/Secondary | 비어 있어 안내 글자를 보여줄 때 |
| `Filled` | Foreground/Neutral/Primary | 값이 입력됐을 때 |

- 비밀번호 값은 `Text`에 가린 글자(•)로 넣습니다.
- 상태가 바뀌어도 상자 높이(42)는 그대로입니다. 테두리 두께가 레이아웃에 포함되지 않습니다.

**바꾸면 안 되는 것**: 너비 324, 모서리, 여백, 색, 글자 스타일. 테두리 색을 직접 덮어써 상태를 만들지 않습니다.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 **◇ Input**과 5개 속성이 보여야 합니다.
2. **Reset all changes**를 누르면 `Label`·`Text`·`Error Message` 글자만 되돌아가야 합니다.
3. 너비가 324인지, 같은 화면의 버튼 줄과 양 끝선이 맞는지 봅니다.
4. 비어 있는 칸은 `Placeholder`, 값이 있는 칸은 `Filled`인지 봅니다.
5. 오류가 있는 칸은 `State=Error`이고 오류 문구가 보이는지 봅니다.

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 0-0. 로그인 | 2 | Default,Placeholder 2 | 없음 |
| 0-1. 로그인 · 오류 | 2 | Default,Filled 1, Error,Filled 1 | 없음 |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- `<label for>`로 라벨과 입력칸을 연결합니다. 안내 글자를 라벨 대신 쓰지 않습니다.
- 오류 문구는 `aria-describedby`로 입력칸에 연결하고, 오류인 칸에는 `aria-invalid="true"`를 붙입니다. 문구가 나타날 때 스크린리더가 읽도록 `role="alert"`를 붙입니다.
- 비밀번호는 `type="password"`, 아이디는 알맞은 `autocomplete` 값을 씁니다.

### 4-2. 키보드
| 키 | 동작 |
|---|---|
| `Tab` / `Shift+Tab` | 칸 사이 이동 (위에서 아래 순서) |
| `Enter` | 폼 제출 (로그인 화면에서는 로그인) |

### 4-3. 포커스
- `State=Focus`는 남색 2px 테두리(Border/Neutral/Strong)입니다. 대비는 11.67:1입니다.
- **`State=Error`인 칸에 초점이 오면 포커스 모양이 따로 보이지 않습니다.** 오류와 포커스가 겹칠 때 무엇을 보여줄지 아직 정하지 않았습니다(6장).

### 4-4. 색 대비 (실측)
| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| 입력 글자 남색 / 흰 상자 | 11.67:1 | 4.5 | 통과 |
| 안내 글자 회색 / 흰 상자 | 5.47:1 | 4.5 | 통과 |
| 기본 테두리 / 흰 배경 | 1.29:1 | 비텍스트 3.0 | **미달** |
| 오류 테두리 빨강 / 흰 배경 | 3.41:1 | 비텍스트 3.0 | 통과 |
| **오류 문구 빨강 10px / 흰 배경** | **3.41:1** | 4.5 | **미달** |

### 4-5. 긴 텍스트
- 상자 안 글자 칸은 324 − 좌우 32 = **292px**이고, 넘치면 줄바꿈됩니다(상자 높이가 늘어남).
- 안내 글자는 **한글 약 22자 이하**로 씁니다. 입력된 값이 길면 코드에서는 한 줄 안에서 가로로 스크롤되게 합니다.
- 오류 문구는 324px 안에서 줄바꿈됩니다. **두 줄 이하**로 씁니다.
- 말줄임(…)이나 글자 크기 축소는 쓰지 않습니다.

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ 빈 칸
[Input State=Default Content=Placeholder Label="아이디" Text="아이디를 입력하세요"]

✅ 로그인 실패
[Input State=Default Content=Filled Label="아이디"   Text="feelsafe01"]
[Input State=Error   Content=Filled Label="비밀번호" Text="••••••••" Error Message="아이디 또는 비밀번호가 올바르지 않습니다. 다시 입력해 주세요."]
```
```html
<label for="pw">비밀번호</label>
<input id="pw" type="password" aria-invalid="true" aria-describedby="pw-error">
<p id="pw-error" role="alert">아이디 또는 비밀번호가 올바르지 않습니다. 다시 입력해 주세요.</p>
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| 입력칸을 일반 프레임으로 직접 그림 | 화면마다 모양이 달라짐 | Input 인스턴스 |
| 너비를 354로 늘림 | 버튼 줄과 끝선이 어긋남, 너비 규칙 위반 | 324 유지 |
| `Default`에서 테두리만 빨강으로 덮어씀 | 오류 문구가 안 보이고 상태 규칙 우회 | `State=Error` |
| 값이 있는데 `Placeholder`로 둠 | 입력값이 흐린 회색으로 보임 | `Content=Filled` |
| 라벨을 지우고 안내 글자만 둠 | 입력을 시작하면 무슨 칸인지 사라짐 | 라벨 유지 |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | 너비 324가 원시값 (크기 토큰 없음) | 크기 토큰 결정 |
| 2 | 오류 상태에서 포커스 모양이 보이지 않음 | 오류·포커스 우선순위 결정 |
| 3 | 기본 테두리 대비 1.29:1, 오류 문구 대비 3.41:1 | 대비 기준 결정 |
| 4 | "아이디 또는 비밀번호" 오류일 때 어느 칸을 Error로 할지 규칙 없음 | 오류 표시 범위 결정 |
| 5 | `Content` 기본 글자가 두 Variant에서 같음(`Text` 속성 하나) | 쓸 때 `Text`를 상황에 맞게 입력 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. State 3종 × Content 2종 |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x, 설정 5-x, 마이페이지 6-x), 점검 결과 다시 셈 |
| 2026-12-10 | 로그인 화면 번호 변경 반영(3-1·3-2 → 0-0·0-1) |

## 변경 기록 — 2026-12-10 (02 설계 7 · 8차 결정)

> 앞 본문은 그대로 두고, 이 절이 앞 내용보다 우선한다.

- **테두리 대비**: 기본(안 고름 · 꺼짐 · 빈칸) 테두리는 `Border/Control/Default`(남색 60%, 흰 바탕 3.62:1, 통과)로 바뀐다. 앞 대비 표의 1.29:1 · 2.47:1 "미달"은 이 토큰으로 해결된다.
- **너비**: 324는 최대 너비다. 화면이 좁으면 함께 줄어든다 (DESIGN.md 화면 폭 규칙).
