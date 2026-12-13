# FeelSafe

감각이 둔한 부위의 온도 · 압력 · 충격 위험을 알려 주는 워치 연동 앱의 **화면 구현 예시**입니다.
Figma 시안(휴대폰 402 폭)을 HTML · CSS · 바닐라 JS로 옮겼고, 디자인 토큰과 컴포넌트 계약 문서를 기준으로 만들었습니다.

- 화면 21개 (HTML 16개): 로그인, 홈, 통합 센서, 신체 지도, 기록 · 기록 상세 · 사후 관리 · 통계, 설정, 마이페이지
- 휴대폰 폭 360 ~ 430 대응, 키보드 · 스크린리더 · 대비 기준 확인
- 서버 · 실제 데이터 없음. 모든 값은 예시 데이터입니다

**바로 보기:** https://ai20261110-12.github.io/feelsafe/ (GitHub Pages, 홈 화면에서 시작)

## 실행

빌드 과정이 없습니다. 폴더를 정적 웹 서버로 열면 `index.html`이 홈(`home.html`)으로 바로 넘어갑니다.
파일을 브라우저로 바로 열면(`file://`) 일부 스크립트가 막힐 수 있으니 로컬 서버를 권장합니다.

```powershell
# 예: Windows PowerShell 5.1에서 (읽기 전용, localhost:8402)
powershell -ExecutionPolicy Bypass -File docs/ai-workflow/evidence/04-serve.ps1 -Root .
```

다른 정적 서버(예: VS Code Live Server)를 써도 됩니다.

- 로그인 없이 홈에서 시작합니다. 로그인 화면(0-0 · 0-1)은 `login.html`에 남아 있지만 앱 안에서는 연결하지 않습니다. 이 화면의 **데모 계정**은 `js/config.js`에 있고, 실제 계정이 아닙니다.

## 폴더

| 경로 | 내용 |
|---|---|
| `*.html` | 화면 16개 (`index.html` = 홈으로 이동, `login.html` = 로그인, 연결 안 함) |
| `css/tokens.css` | 디자인 토큰 (Figma Variables 이름 그대로) |
| `css/base.css` · `css/components.css` | 기본 스타일 · 컴포넌트 29종 |
| `css/<화면>.css` · `js/<화면>.js` | 화면별 스타일 · 동작, `js/common.js`는 공용 |
| `assets/` | 아이콘 · 그래프 · 이미지 (SVG · PNG), 글꼴 |
| `DESIGN.md` · `index.md` · `* 컴포넌트 계약.md` · `디자인 시스템 값 목록.md` | 디자인 시스템 규칙과 결정 기록 |
| `docs/ai-workflow/` | 작업 기록: 조사(01) · 설계(02) · 구현(03) · 검증(04)의 프롬프트와 결과 |

## 작업 기록 (AI 협업 4단계)

`docs/ai-workflow/`에 단계마다 **입력한 프롬프트 원문**과 **결과 리포트**를 한 쌍으로 남겼습니다. 단계별 승인 상태는 [docs/ai-workflow/README.md](docs/ai-workflow/README.md)에 있습니다.

| 단계 | 프롬프트 | 리포트 | 내용 |
|---|---|---|---|
| 01 리서치 | [01](docs/ai-workflow/prompts/01-research.md) | [01](docs/ai-workflow/reports/01-research.md) | Figma 시안 · 디자인 시스템 · 기존 코드 조사 |
| 02 설계 | [02](docs/ai-workflow/prompts/02-design.md) | [02](docs/ai-workflow/reports/02-design.md) | 화면별 핵심 행동 · 적용 규칙 · 정할 것 · 충돌 |
| 03 구현 | [03](docs/ai-workflow/prompts/03-implementation.md) | [03](docs/ai-workflow/reports/03-implementation.md) | 차수별 구현 결과와 확인 (1 ~ 21차) |
| 04 검증 | [04](docs/ai-workflow/prompts/04-verification.md) | [04](docs/ai-workflow/reports/04-verification.md) | 시안 일치 · 동작 · 접근성 · 기기 크기 검증 (1 ~ 5차) |

00 작업 공간([프롬프트](docs/ai-workflow/prompts/00-workspace.md) · [리포트](docs/ai-workflow/reports/00-workspace.md))은 폴더 정리와 GitHub 올리기 준비 기록입니다.

### 검증 근거와 결과

- `docs/ai-workflow/evidence/`: 화면 스크린샷, Figma · 구현 · 차이 비교 그림(`04-v5-*`), 검증용 스크립트(`04-serve.ps1` 로컬 서버, `04-v5-compare.ps1` 그림 비교)
- 04 검증 5차(최종): 6개 기기 크기 · 입력 · 상태 · 접근성 · 회귀 검사 **FAIL 0**
- 사람이 직접 해야 해서 확인하지 못한 것: 스크린리더 · 실제 휴대폰 · 사진 고르기 · CSV 내려받기 · 글자 200%
- 알려진 문제: 꺼진 Toggle의 경계 대비 1.29:1 (시안에 맞춰 테두리를 뺌, 03 구현 21차)

## 글꼴

[Pretendard](https://github.com/orioncactus/pretendard) v1.3.9 (SIL Open Font License 1.1). 파일과 사용 허가 문서는 `assets/fonts/`에 있습니다.
