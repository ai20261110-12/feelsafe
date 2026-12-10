# Status Label 컴포넌트 계약

> FeelSafe 디자인 시스템 · 작성일 2026-12-08
> 상태 점과 상태 낱말 한 쌍입니다. 색만으로 상태를 알리지 않도록, 점 옆에 항상 낱말을 둡니다. 위험 이력, 센서 상태, 위험 기준 등 6~9번 화면 전체에서 씁니다.

---

## 1. 어디에서 가져오는지

| 항목 | 값 |
|---|---|
| Figma 파일 | FeelSafe 시안 (`WW4sppG5H59Qlz6SuAEFn7`) |
| 페이지 | Page 2 |
| 컴포넌트 세트 | **Status Label** (node `1279:5466`) |
| 링크 | https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1279-5466 |

**가져오는 방법**
- 같은 파일: Assets 패널 → Local components → `Status Label`
- Section Title의 오른쪽 표시(`Trailing`), Sensor Status Row, Key Value Row 안에도 들어 있습니다. 그 안에서는 바깥에서 `Status`와 `Label`을 바꿀 수 있습니다.

**코드에서 쓰는 이름**

| 용도 | 토큰 / 스타일 | 값 |
|---|---|---|
| 점과 낱말 사이 | Spacing/Gap/XS `var(--spacing-gap-xs)` | 4 |
| 점 크기 | **원시값 (크기 토큰 없음)** | 8 × 8 |
| 낱말 | Body/Small/Medium, Foreground/Neutral/Primary | 10/14 |
| 점 색 (Safe) | Surface/Safe/Primary | #20B8A6 |
| 점 색 (Warning) | Surface/Warning/Primary | #F5B942 |
| 점 색 (Danger) | Surface/Danger/Primary | #E85D5D |
| 점 색 (None) | Surface/Neutral/Tertiary | #DCE3EC |

---

## 2. 속성과 넣을 수 있는 값

| 속성 | 종류 | 넣을 수 있는 값 | 기본값 |
|---|---|---|---|
| `Status` | Variant | `Safe` · `Warning` · `Danger` · `None` | Safe |
| `Label` | 텍스트 | 상태 낱말 | 정상 |

| Status | 쓰는 경우 | 낱말 예 |
|---|---|---|
| `Safe` | 측정값 판정 안전, 센서 정상 작동, 기기 연결됨 | 정상, 정상 작동, 연결됨 |
| `Warning` | 측정값 판정 주의 | 주의, 주의 40℃ 이상 |
| `Danger` | 측정값 판정 위험, **센서 오류** (DESIGN.md Colors) | 위험, 오류 |
| `None` | 측정 불가 | 측정 불가 |

- 상태는 판정으로만 고릅니다. 낱말과 점 색이 같은 판정이어야 합니다.
- 낱말 굵기는 Medium 하나입니다. History Item 안의 상태 낱말과 같습니다(2026-12-08 통일, 6장).

**바꾸면 안 되는 것**: 점 크기·색, 글자 스타일. 점 색만 덮어써 상태를 만들지 않고 `Status`를 바꿉니다.

---

## 3. 제대로 썼는지 확인하는 방법

1. 선택하면 **◇ Status Label**과 `Status`, `Label`이 보여야 합니다.
2. 점 색과 낱말의 판정이 같은지 봅니다 (빨간 점 + "위험" 또는 "오류").
3. 점만 있고 낱말이 없는 곳이 없는지 봅니다.

**화면에서 쓰는 레이어 이름**: 화면에서는 이 컴포넌트의 인스턴스가 `Status Tag`(기록 상세·통계, 신체 지도 목록) 또는 `Status`(Sensor Status Row·Key Value Row 안)라는 이름으로 들어 있습니다. 이름만 다르고 같은 Status Label입니다. 새로 놓을 때는 이름을 `Status Label`로 둡니다.

**현재 시안 점검 결과 (2026-12-10, 전체 화면 다시 셈)**

| 화면 | 개수 | 변형 | 덮어쓴 값 |
|---|---|---|---|
| 2-1 센서A 실시간 (4개 화면) | 4 (화면마다 1) | Safe 1 | 없음 |
| 2-2 센서B (4개 화면) | 4 (화면마다 1) | Safe 1 | 없음 |
| 3-0. 신체 지도 (긴 스크롤 · 컴포넌트) | 3 | Danger 2, Warning 1 | 없음 |
| 4-4. 기록 · 통계·패턴 | 3 | Danger 1, Warning 2 | 없음 |
| 4-2. 기록 · 상세 | 2 | Danger 1, None 1 | 없음 |
| 6-1. 마이페이지 · 메인 | 1 | Safe 1 | 없음 |
| 6-4. 마이페이지 · 웨어러블 기기 | 6 | Safe 4, Danger 1, None 1 | 없음 |
| 6-6. 마이페이지 · 보호자 관리 | 1 | Safe 1 | 없음 |
| 6-9. 마이페이지 · 공유 동의 시트 | 1 | Safe 1 | 없음 |
| 5-1. 설정 · 메인 | 5 | Safe 3, Danger 1, None 1 | 없음 |
| 5-2. 설정 · 위험 감지 기준 (잠김) | 11 | Warning 5, Danger 6 | 없음 |
| 5-3. 설정 · 센서 상태 (오류 · 측정 불가) | 6 | Safe 4, Danger 1, None 1 | 없음 |
| 5-4. 설정 · 블루투스 끄기 확인 시트 | 5 | Safe 3, Danger 1, None 1 | 없음 |
| 6-1A. 마이페이지 · 메인 (안전 설정은 설정 탭으로 연결) | 1 | Safe 1 | 없음 |

- "아이콘 색(토큰)"은 인스턴스 안 아이콘 색을 같은 토큰으로 바꾼 것으로, 허용된 방식입니다. "너비 토큰 연결"은 너비를 `Size/Card/Width`에 연결한 것입니다.

---

## 4. 접근성 요구사항

### 4-1. 구현 구조
- 점은 `aria-hidden="true"`입니다. 상태는 낱말로 읽힙니다.
- 낱말만으로 뜻이 모자라면(예: "정상") 앞 글자와 함께 읽히게 묶습니다. 예: "피부 온도, 정상 작동".

### 4-2. 키보드
- 누를 수 없는 표시입니다. `Tab` 이동 대상이 아닙니다.

### 4-3. 포커스
- 해당 없음.

### 4-4. 색 대비 (실측)
| 조합 | 대비 | 기준 | 결과 |
|---|---|---|---|
| 낱말 남색 / 흰 카드 | 11.67:1 | 4.5 | 통과 |
| 점 | — | 상태는 낱말로 전달 | 해당 없음 |

### 4-5. 긴 텍스트
- 낱말은 한 줄로 씁니다. 기준값을 함께 쓸 때도 **한글 약 12자 이하**로 씁니다(예: "위험 같은 부위 2시간").
- 말줄임(…)이나 글자 크기 축소는 쓰지 않습니다.

---

## 5. 예시

### 5-1. 정상 사용
```text
✅ [Status Label Status=Danger Label="오류"]
✅ [Status Label Status=None   Label="측정 불가"]
```
```html
<span class="status"><span class="dot danger" aria-hidden="true"></span>오류</span>
```

### 5-2. 시스템을 우회하는 반례
| ❌ 반례 | 왜 안 되나 | 이렇게 고칩니다 |
|---|---|---|
| 점만 두고 낱말을 지움 | 색으로만 상태 전달 | 낱말 유지 |
| `Warning`의 점만 빨강으로 덮어씀 | 점과 낱말 판정이 어긋남 | `Status=Danger` |
| 낱말을 상태 색 글자로 칠함 | 대비 미달(청록·노랑 글자) | 낱말은 남색 그대로 |

---

## 6. 알려진 문제

| # | 문제 | 제안 |
|---|---|---|
| 1 | 점 8이 원시값 | 크기 토큰 결정 |
| 2 | 6-x·5-1의 상태 낱말이 SemiBold였던 것을 Medium으로 통일함 → 해당 화면 글자 굵기가 조금 가늘어짐 | 이대로 확정할지 확인 |
| 3 | Connection Status(홈·센서 화면)와 역할이 겹침 | Connection Status를 Status Label로 바꿀지 결정 |
| 4 | History Item 컴포넌트 안의 `Status Tag`는 Status Label 인스턴스가 아니라 점 + 글자로 직접 만든 것(모양은 같음, 글자 Body/Small/Medium) | History Item 안을 Status Label 인스턴스로 바꿀지 결정 |

## 7. 변경 기록
| 날짜 | 내용 |
|---|---|
| 2026-12-08 | 첫 작성. 시안의 임시 Status·Status Tag를 컴포넌트로 만듦. Status 4종 |
| 2026-12-10 | 화면 번호 변경 반영(신체 지도 3-0, 기록 4-x, 설정 5-x, 마이페이지 6-x), 점검 결과 다시 셈 |
| 2026-12-10 | 화면 레이어 이름 `Status Tag` · `Status`가 이 컴포넌트임을 적음. History Item 안의 직접 만든 Status Tag를 알려진 문제에 기록 |
