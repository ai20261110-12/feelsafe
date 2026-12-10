# 00 작업 공간 — 프롬프트 원문

> 실제로 입력한 프롬프트를 수정 없이 붙인다. 여러 차례면 순서대로 남긴다.
> 작업 공간과 기록 방식에 대한 지시라 단계 01~04 앞에 00으로 둔다.

## 1차 (2026-12-10) — 04 검증 승인 뒤 입력

```text
현재 실습용 프로젝트 폴더를 확인하고 작업 공간으로 사용해줘.

docs/ai-workflow/ 아래 README.md, prompts/, reports/, evidence/를 준비해.
 각 단계에서 내가 입력한 프롬프트 원문을 prompts/에 저장해.

결과·근거·미해결 사항·승인 상태는 reports/에 같은 번호로 기록해.
 README에는 파일 링크, 진행 상태, 다음 단계, 검증 기준을 정리해.
 기존 기록을 보존하고 비밀키·개인정보는 저장하지 마.

조사·결정 단계에서는 문서 기록만 허용하며 구현 코드는 수정하지 마.
 GitHub 연결과 업로드는 최종 검증이 끝날 때까지 하지 마.
```

## 2차 (2026-12-10) — W1(Figma 주소 속 파일 이름) 결정

AI가 "Keep the Figma file name in prompt 01 as is?" (선택지: 그대로 두기 / 이름 가리기)라고 물은 데 대한 답:

```text
그대로 두기
```

## 3차 (2026-12-10) — R5 GitHub 준비 시작 (02 설계 9차 R5)

AI가 "Start R5 GitHub prep?" (선택지: R5 시작 / 나중에)라고 물은 데 대한 답:

```text
R5 시작
```

AI가 올릴 파일을 검사한 뒤 네 가지를 물은 데 대한 답 (선택지에서 고름):

```text
공개 범위: 비공개 (Recommended)
저장소 이름: feelsafe
Figma 파일 이름(사람 이름 형태)과 파일 키 · 링크: 이름만 가리기 (Recommended)
js/config.js 데모 비밀번호와 .claude/: 데모 그대로, .claude 빼기 (Recommended)
```

## 4차 (2026-12-10) — R6 GitHub 연결 · 업로드 시작

AI가 "Start R6: create the private feelsafe repo and upload?" (선택지: R6 시작 / 먼저 확인)라고 물은 데 대한 답:

```text
R6 시작
```

