# FeelSafe 디자인 시스템 목차

이 문서는 디자인 시스템 파일들의 목차입니다. 값과 속성은 여기 적지 않으니 각 파일에서 확인하세요.

- Figma 원본: [FeelSafe 시안 › Page 2](https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1021-1422)

---

## 토큰

- [디자인 시스템 값 목록](<디자인 시스템 값 목록.md>): 이름 규칙, 등록된 토큰과 스타일 목록, 결정 기록과 남은 결정, 토큰을 만들기 전의 원래 값입니다.
- [Figma Variables](https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1021-1422): 실제로 쓰는 토큰이 등록된 곳입니다(Atomic, Semantic, Dimension, Typography). 위 문서와 다르면 이쪽이 기준입니다.
- [Figma 텍스트·효과 스타일](https://www.figma.com/design/WW4sppG5H59Qlz6SuAEFn7/?node-id=1021-1422): 글자 스타일과 그림자(Elevation) 스타일이 등록된 곳입니다.

---

## 컴포넌트

### 화면 뼈대
- [Header](<Header 컴포넌트 계약.md>): 화면 맨 위의 상태 표시줄, 로고, 알림·프로필 버튼입니다.
- [Navigation](<Navigation 컴포넌트 계약.md>): 화면 맨 아래 다섯 칸 탭바입니다.
- [Page Title](<Page Title 컴포넌트 계약.md>): Header 아래의 뒤로 가기(선택)와 화면 제목 한 줄입니다.
- [Section Title](<Section Title 컴포넌트 계약.md>): 카드 안 묶음 제목 한 줄입니다(아이콘 선택 + 제목 + 오른쪽 표시 선택).

### 동작
- [Button](<Button 컴포넌트 계약.md>): 화면의 주요 행동과 보조 행동을 실행하는 버튼입니다.
- [Chip](<Chip 컴포넌트 계약.md>): 여러 선택지 중 하나를 고르는 작은 선택 버튼입니다.
- [Input](<Input 컴포넌트 계약.md>): 라벨, 입력 상자, 오류 문구로 된 글자 입력칸입니다.
- [Memo Field](<Memo Field 컴포넌트 계약.md>): 라벨과 여러 줄 입력 상자로 된 메모 칸입니다.
- [Check Item](<Check Item 컴포넌트 계약.md>): 여러 개를 함께 고를 수 있는 체크 항목입니다.
- [Photo Slot](<Photo Slot 컴포넌트 계약.md>): 피부 상태 사진을 추가하거나 보여주는 96 칸입니다.

### 설정
- [Settings Row](<Settings Row 컴포넌트 계약.md>): 아이콘(선택)·제목·설명과 현재 값 + 화살표 또는 스위치로 된 설정 목록 한 줄입니다.
- [Toggle](<Toggle 컴포넌트 계약.md>): Settings Row 안에서 설정을 켜고 끄는 스위치입니다.

### 상태·수치 표시
- [Status Card](<Status Card 컴포넌트 계약.md>): 측정값 하나와 안전·주의·위험 상태를 보여주는 큰 색 카드입니다. 숫자 값과 글자 값(예: 비접촉 안전) 모두 됩니다.
- [Sensor Value Row](<Sensor Value Row 컴포넌트 계약.md>): 센서 이름·값·단위를 한 줄로 보여주고, 더하기를 누르면 팝업이 열리는 알약 모양 줄입니다.
- [Sensor Status Row](<Sensor Status Row 컴포넌트 계약.md>): 센서 하나가 정상 작동·오류·측정 불가인지와 사유를 보여주는 줄입니다.
- [Connection Status](<Connection Status 컴포넌트 계약.md>): 워치가 연결됐는지 점과 한 줄 글자로 보여줍니다.
- [Status Label](<Status Label 컴포넌트 계약.md>): 상태 점과 상태 낱말 한 쌍입니다. 화면 레이어 이름 `Status Tag`·`Status`도 이 컴포넌트입니다.
- [Tag](<Tag 컴포넌트 계약.md>): 할 일·끝난 상태·센서/추정 근거·예시를 알리는 짧은 꼬리표입니다.
- [Key Value Row](<Key Value Row 컴포넌트 계약.md>): 이름과 값(또는 상태)을 한 줄에 보여줍니다.
- [History Item](<History Item 컴포넌트 계약.md>): 시간, 부위·위험 종류, 상태 점과 낱말로 된 위험 이력 한 줄입니다.
- [Sensor Chart](<Sensor Chart 컴포넌트 계약.md>): 센서 통합 모니터링의 그래프입니다(센서 4가지 × 실시간·1시간·6시간·24시간·평일).
- [Record Chart](<Record Chart 컴포넌트 계약.md>): 기록 화면 그래프 3종입니다(요일별 위험 횟수 막대, 노출 시간 꺾은선, 기록 상세 온도·압력).
- [Date Row](<Date Row 컴포넌트 계약.md>): 기록 목록에서 날짜를 하루씩 옮기는 줄입니다(이전 날 · 날짜 · 다음 날).
- [Legend Item](<Legend Item 컴포넌트 계약.md>): 신체 지도·그래프 범례 한 칸입니다.
- [Repeat Badge](<Repeat Badge 컴포넌트 계약.md>): 신체 지도에서 반복 위험 횟수를 보여주는 작은 원입니다.

### 카드·알림
- [Card](<Card 컴포넌트 계약.md>): 단계 배지, 감지 내용, 화살표로 된 단계 카드이고 누르면 상세로 이동합니다.
- [Notice Box](<Notice Box 컴포넌트 계약.md>): 점검 방법, 잠금 알림, 설정 묶음 띠에 쓰는 남색 안내 상자입니다. 화면 레이어 이름 `Group Band/…`도 이 컴포넌트입니다.
- [Meta Text](<Meta Text 컴포넌트 계약.md>): 두 정보를 가운데 점으로 이은 "A • B" 보조 문구입니다.
- [Popup](<Popup 컴포넌트 계약.md>): 화면 위에 반투명하게 뜨는 상황 안내 문구와 수치 두 칸입니다.
- [Popup Stat](<Popup Stat 컴포넌트 계약.md>): Popup 안에서 수치 하나를 보여주는 어두운 칸입니다.
- [Bottom Sheet](<Bottom Sheet 컴포넌트 계약.md>): 화면 아래에서 올라와 위험 감지를 멈추거나 정보를 내보내기 전에 확인받는 시트입니다(Confirm · Consent).

### 사람
- [Avatar](<Avatar 컴포넌트 계약.md>): 사람 프로필 원입니다(Large · Default).

---

## 아직 계약 파일이 없는 것

- Device Connection: 기기 이름과 연결 상태를 보여주는 카드형 줄입니다. 컴포넌트는 있지만 마이페이지(6-1·6-4)와 설정(5-3)의 기기 카드는 배터리 막대 때문에 이 컴포넌트를 쓰지 않고 직접 만든 상태입니다(알려진 문제, 값 목록 ③).
- Icon Button: 메인 컴포넌트가 캔버스에서 빠져 있어 정리가 필요합니다. (옛 Section Header · Page Title은 새 Section Title · Page Title로 대체)
- 아이콘·로고: `Icon/…`, `Logo/…`, `Unit/…`(kPa·G·cm) 컴포넌트와 가져온 아이콘 컴포넌트들(설정 탭 아이콘 32개 포함)입니다.
- 화면 번호: 0-0·0-1 로그인, 1 홈, 2-1·2-2 센서, 3-0 신체 지도, 4-1~4-4 기록, 5-1~5-4 설정, 6-1~6-9·6-1A 마이페이지 (2026-12-10 기준).
- 컴포넌트로 만들지 않은 화면 요소: 신체 그림, 배터리·비율 막대, 한 화면에서만 쓰는 줄(Metric, Repeat Row, Ratio Row, Recheck Row, Profile Row, Guardian Row, Record Row).
