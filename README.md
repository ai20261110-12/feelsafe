# FeelSafe

감각이 둔한 부위의 온도 · 압력 · 충격 위험을 알려 주는 워치 연동 앱의 **화면 구현 예시**입니다.
Figma 시안(휴대폰 402 폭)을 HTML · CSS · 바닐라 JS로 옮겼고, 디자인 토큰과 컴포넌트 계약 문서를 기준으로 만들었습니다.

- 화면 21개 (HTML 16개): 로그인, 홈, 통합 센서, 신체 지도, 기록 · 기록 상세 · 사후 관리 · 통계, 설정, 마이페이지
- 휴대폰 폭 360 ~ 430 대응, 키보드 · 스크린리더 · 대비 기준 확인
- 서버 · 실제 데이터 없음. 모든 값은 예시 데이터입니다

## 실행

빌드 과정이 없습니다. 폴더를 정적 웹 서버로 열고 `index.html`(로그인)에서 시작합니다.
파일을 브라우저로 바로 열면(`file://`) 일부 스크립트가 막힐 수 있으니 로컬 서버를 권장합니다.

```powershell
# 예: Windows PowerShell 5.1에서 (읽기 전용, localhost:8402)
powershell -ExecutionPolicy Bypass -File docs/ai-workflow/evidence/04-serve.ps1 -Root .
```

다른 정적 서버(예: VS Code Live Server)를 써도 됩니다.

- 로그인은 **데모 계정**입니다. 아이디와 비밀번호는 `js/config.js`에 있고, 실제 계정이 아닙니다.

## 폴더

| 경로 | 내용 |
|---|---|
| `*.html` | 화면 16개 (`index.html` = 로그인) |
| `css/tokens.css` | 디자인 토큰 (Figma Variables 이름 그대로) |
| `css/base.css` · `css/components.css` | 기본 스타일 · 컴포넌트 29종 |
| `css/<화면>.css` · `js/<화면>.js` | 화면별 스타일 · 동작, `js/common.js`는 공용 |
| `assets/` | 아이콘 · 그래프 · 이미지 (SVG · PNG), 글꼴 |
| `DESIGN.md` · `index.md` · `* 컴포넌트 계약.md` · `디자인 시스템 값 목록.md` | 디자인 시스템 규칙과 결정 기록 |
| `docs/ai-workflow/` | 작업 기록: 조사(01) · 설계(02) · 구현(03) · 검증(04)의 프롬프트와 결과 |

## 글꼴

[Pretendard](https://github.com/orioncactus/pretendard) v1.3.9 (SIL Open Font License 1.1). 파일과 사용 허가 문서는 `assets/fonts/`에 있습니다.
