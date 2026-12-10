# Memo Field 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 여러 줄을 쓰는 메모 입력칸입니다. 라벨과 입력 상자가 한 묶음입니다. Input과 같은 테두리 규칙을 따릅니다. 피부 상태 기록(3-0), 사후 관리(4-3), 건강·안전 정보(6-3)가 기준입니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Memo Field** (node `1253:2071`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1253-2071 |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `Memo Field`
- 카드 안에 너비 324로 놓습니다. 한 줄짜리 입력은 Memo Field가 아니라 [Input](<Input 컴포넌트 계약.md>)을 씁니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | 값 |
|---|---|---|
| 너비 | **원시값 (크기 토큰 없음)** | 324 |
| 글자 칸 높이 | **원시값** | 72 (4줄 × 18) |
| 라벨과 상자 사이 | Spacing/Gap/XS `var(--spacing-gap-xs)` | 4 |
| 상자 위·아래 여백 | Spacing/Inset/M `var(--spacing-inset-m)` | 12 |
| 상자 좌·우 여백 | Spacing/Inset/L `var(--spacing-inset-l)` | 16 |
| 상자 모서리 | Radius/Control/Default `var(--radius-control-default)` | 8 |
| 상자 배경 | Surface/Neutral/Primary | #FFFFFF |
| 라벨 | Body/Medium/SemiBold, Foreground/Neutral/Primary | 12/18 |
| 입력 글자 | Body/Medium/Regular | 12/18 |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Label` | 텍스트 | 칸 이름 | 메모 |
| `Text` | 텍스트 | 안내 글자 또는 입력된 내용 | 피부 색, 통증, 붓기 등을 적어 주세요. |
| `State` | Variant | `Default` · `Focus` | Default |
| `Content` | Variant | `Placeholder` · `Filled` | Placeholder |

| State | 상자 테두리 |
|---|---|
| `Default` | Border/Neutral/Primary 1px |
| `Focus` | Border/Neutral/Strong 2px |

| Content | 입력 글자 색 | 쓰는 경우 |
|---|---|---|
| `Placeholder` | Foreground/Neutral/Secondary | 비어 있어 안내 글자를 보여줄 때 |
| `Filled` | Foreground/Neutral/Primary | 내용이 입력됐을 때 |

- 메모는 선택 입력이라 **오류 상태가 없습니다.**
- 상자 높이(96)는 고정입니다. 4줄이 넘으면 상자 안에서 스크롤됩니다(코드).

**바꾸면 안 되는 것**: 너비 324, 높이, 모서리, 여백, 색, 글자 스타일.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 **◇ Memo Field**와 4개 속성이 보여야 합니다.
2. **Reset all changes**를 누르면 `Label`·`Text` 글자만 되돌아가야 합니다.
3. 비어 있는 칸은 `Placeholder`, 내용이 있는 칸은 `Filled`인지 봅니다.
4. 너비가 324이고 같은 화면의 버튼 줄과 양 끝선이 맞는지 봅니다.

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 3-0. 신체 지도 (긴 스크롤 · 컴포넌트) | 1 | Default,Placeholder 1 | 없음 |
| 4-3. 기록 · 사후 관리 | 1 | Default,Filled 1 | 없음 |
| 6-3. 마이페이지 · 건강 및 안전 정보 | 1 | Default,Filled 1 | 없음 |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- `<label for>`와 `<textarea>`로 만듭니다. 안내 글자를 라벨 대신 쓰지 않습니다.
- 공유 여부 같은 안내(예: "보호자와 공유하지 않는 한 나만 볼 수 있어요")는 `aria-describedby`로 연결합니다.

### 4-2. 키보드
| 키 | 동작 |
|---|---|
| `Tab` / `Shift+Tab` | 칸으로 이동 / 칸에서 나가기 |
| `Enter` | 줄바꿈 (제출하지 않음) |

### 4-3. 포커스
- `State=Focus`는 남색 2px 테두리(Border/Neutral/Strong)입니다. 대비는 11.67:1입니다.

### 4-4. 색 대비 (실측)
| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| 입력 글자 남색 / 흰 상자 | 11.67:1 | 4.5 | 통과 |
| 안내 글자 회색 / 흰 상자 | 5.47:1 | 4.5 | 통과 |
| 포커스 테두리 남색 / 흰 배경 | 11.67:1 | 비텍스트 3.0 | 통과 |
| **기본 테두리 / 흰 배경** | **1.29:1** | 비텍스트 3.0 | **미달** |

### 4-5. 긴 텍스트
- 글자 칸은 324 − 좌우 32 = **292px**, 4줄입니다. 안내 글자는 **두 줄 이하**로 씁니다.
- 글자 수 제한은 아직 정하지 않았습니다(6장).
- 말줄임(…)이나 글자 크기 축소는 쓰지 않습니다.

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ 비어 있는 메모
[Memo Field State=Default Content=Placeholder Label="메모" Text="피부 색, 통증, 붓기 등을 적어 주세요."]

✅ 입력 중
[Memo Field State=Focus Content=Filled Label="메모" Text="엉치뼈 쪽이 조금 붉어짐"]
```
```html
<label for="memo">메모</label>
<textarea id="memo" rows="4" placeholder="피부 색, 통증, 붓기 등을 적어 주세요."></textarea>
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| 한 줄 입력(이름 등)에 Memo Field 사용 | 높이가 커서 여러 줄을 써야 하는 것처럼 보임 | Input |
| 내용이 길다고 상자 높이를 늘림 | 높이 규칙 위반, 화면마다 달라짐 | 상자 안 스크롤 |
| 내용이 있는데 `Placeholder`로 둠 | 입력 내용이 흐린 회색으로 보임 | `Content=Filled` |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | 너비 324, 글자 칸 높이 72가 원시값 | 크기 토큰 결정 |
| 2 | 기본 테두리 대비 1.29:1 | 대비 기준 결정 (Input과 함께) |
| 3 | 글자 수 제한과 남은 글자 수 표시 여부를 정하지 않음 | 결정 |
| 4 | `Text` 기본값이 피부 상태 기록에 묶여 있음 | 쓸 때 상황에 맞게 입력 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. State 2종 × Content 2종 |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x, 설정 5-x, 마이페이지 6-x), 점검 결과 다시 셈 |

## 변경 기록 — 2026-12-10 (02 설계 7 · 8차 결정)

> 앞 본문은 그대로 두고, 이 절이 앞 내용보다 우선한다.

- **테두리 대비**: 기본(안 고름 · 꺼짐 · 빈칸) 테두리는 `Border/Control/Default`(남색 60%, 흰 바탕 3.62:1, 통과)로 바뀐다. 앞 대비 표의 1.29:1 · 2.47:1 "미달"은 이 토큰으로 해결된다.
