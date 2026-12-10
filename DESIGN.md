---
version: alpha
name: FeelSafe
description: FeelSafe 디자인 시스템. 토큰 이름은 Figma Variables의 이름과 같다.
colors:
  Color:
    Navy:
      "900": "#173B57"
      "900-A50": "rgba(23, 59, 87, 0.5)"
      "900-A45": "rgba(23, 59, 87, 0.45)"
      "900-A60": "rgba(23, 59, 87, 0.6)"
      "900-A90": "rgba(23, 59, 87, 0.9)"
    Gray:
      "600": "#5B6B7C"
      "200": "#DCE3EC"
      "50": "#F4F7FA"
    Base:
      White: "#FFFFFF"
      Black-A12: "rgba(0, 0, 0, 0.12)"
      Black-A25: "rgba(0, 0, 0, 0.25)"
    Teal:
      "700": "#0F8577"
      "500": "#20B8A6"
      "500-A40": "rgba(32, 184, 166, 0.4)"
      "50": "#E3F6F3"
    Amber:
      "900": "#7A4800"
      "800": "#A86400"
      "400": "#F5B942"
      "400-A40": "rgba(245, 185, 66, 0.4)"
      "400-A18": "rgba(245, 185, 66, 0.18)"
    Red:
      "700": "#B92B2B"
      "500": "#E85D5D"
      "500-A40": "rgba(232, 93, 93, 0.4)"
  Foreground:
    Neutral:
      Primary: "{colors.Color.Navy.900}"
      Secondary: "{colors.Color.Gray.600}"
    Inverse:
      Primary: "{colors.Color.Base.White}"
    Safe:
      Primary: "{colors.Color.Teal.500}"
      Strong: "{colors.Color.Teal.700}"
    Warning:
      Primary: "{colors.Color.Amber.400}"
      Strong: "{colors.Color.Amber.800}"
    Danger:
      Primary: "{colors.Color.Red.500}"
      Strong: "{colors.Color.Red.700}"
  Surface:
    Neutral:
      Primary: "{colors.Color.Base.White}"
      Secondary: "{colors.Color.Gray.50}"
      Tertiary: "{colors.Color.Gray.200}"
    Inverse:
      Primary: "{colors.Color.Navy.900}"
      Scrim: "{colors.Color.Navy.900-A50}"
    Brand:
      Primary: "{colors.Color.Teal.700}"
      Secondary: "{colors.Color.Teal.50}"
    Safe:
      Primary: "{colors.Color.Teal.500}"
    Warning:
      Primary: "{colors.Color.Amber.400}"
      Secondary: "{colors.Color.Amber.400-A18}"
    Danger:
      Primary: "{colors.Color.Red.500}"
      Strong: "{colors.Color.Red.700}"
    Overlay:
      Pressed: "{colors.Color.Base.Black-A12}"
      Popup: "{colors.Color.Navy.900-A60}"
      Popup-Strong: "{colors.Color.Navy.900-A90}"
  Border:
    Neutral:
      Primary: "{colors.Color.Gray.200}"
      Secondary: "{colors.Color.Navy.900-A45}"
      Strong: "{colors.Color.Navy.900}"
    Control:
      Default: "{colors.Color.Navy.900-A60}"
    Focus:
      Ring: "{colors.Color.Navy.900}"
    Warning:
      Primary: "{colors.Color.Amber.400}"
  Shadow:
    Neutral:
      Primary: "{colors.Color.Base.Black-A25}"
    Safe:
      Primary: "{colors.Color.Teal.500-A40}"
    Warning:
      Primary: "{colors.Color.Amber.400-A40}"
    Danger:
      Primary: "{colors.Color.Red.500-A40}"
typography:
  Display:
    Large:
      SemiBold: { fontFamily: Pretendard, fontSize: 64px, fontWeight: 600, lineHeight: 77px, letterSpacing: -0.4px }
    Medium:
      SemiBold: { fontFamily: Pretendard, fontSize: 40px, fontWeight: 600, lineHeight: 48px, letterSpacing: -0.4px }
  Title:
    Large:
      SemiBold: { fontFamily: Pretendard, fontSize: 24px, fontWeight: 600, lineHeight: 31px, letterSpacing: -0.4px }
      Bold: { fontFamily: Pretendard, fontSize: 24px, fontWeight: 700, lineHeight: 31px, letterSpacing: -0.4px }
    Medium:
      SemiBold: { fontFamily: Pretendard, fontSize: 20px, fontWeight: 600, lineHeight: 27px, letterSpacing: -0.4px }
    Small:
      SemiBold: { fontFamily: Pretendard, fontSize: 16px, fontWeight: 600, lineHeight: 25px, letterSpacing: -0.4px }
      Medium: { fontFamily: Pretendard, fontSize: 16px, fontWeight: 500, lineHeight: 25px, letterSpacing: -0.4px }
  Body:
    Medium:
      SemiBold: { fontFamily: Pretendard, fontSize: 12px, fontWeight: 600, lineHeight: 18px, letterSpacing: -0.4px }
      Medium: { fontFamily: Pretendard, fontSize: 12px, fontWeight: 500, lineHeight: 18px, letterSpacing: -0.4px }
      Regular: { fontFamily: Pretendard, fontSize: 12px, fontWeight: 400, lineHeight: 18px, letterSpacing: -0.4px }
    Small:
      SemiBold: { fontFamily: Pretendard, fontSize: 10px, fontWeight: 600, lineHeight: 14px, letterSpacing: -0.4px }
      Medium: { fontFamily: Pretendard, fontSize: 10px, fontWeight: 500, lineHeight: 14px, letterSpacing: -0.4px }
      Regular: { fontFamily: Pretendard, fontSize: 10px, fontWeight: 400, lineHeight: 14px, letterSpacing: -0.4px }
  Caption:
    Small:
      SemiBold: { fontFamily: Pretendard, fontSize: 8px, fontWeight: 600, lineHeight: 12px, letterSpacing: -0.4px }
      Regular: { fontFamily: Pretendard, fontSize: 8px, fontWeight: 400, lineHeight: 12px, letterSpacing: -0.4px }
spacing:
  Gap:
    XS: 4px
    S: 8px
    M: 12px
    L: 16px
    XL: 20px
    4XL: 48px
  Inset:
    XS: 4px
    S: 8px
    M: 12px
    L: 16px
    XL: 20px
    2XL: 24px
    3XL: 36px
  Margin:
    Screen: 24px
rounded:
  Control:
    Default: 8px
  Container:
    Small: 12px
    Medium: 24px
    Large: 36px
  Pill:
    Full: 9999px
---

# FeelSafe Design System

토큰 값은 위 Frontmatter에, 쓰임과 이유는 아래 본문에 있습니다. 컴포넌트의 정확한 속성은 각 계약 파일을 봅니다. 전체 목차는 [index.md](index.md)입니다.

## Overview

FeelSafe는 **판정을 정확하게 전하는** 인상이어야 합니다. 상태 색은 보기 좋아서가 아니라 측정값 판정으로 정해지고, 같은 판정은 언제나 같은 색입니다.

**놓치는 사람이 없는** 인상이어야 합니다. 상태는 색 하나에만 기대지 않고 글자로도 드러나고, 키보드와 스크린리더로도 같은 정보를 얻을 수 있습니다.

**흐트러지지 않는** 인상이어야 합니다. 글이 길면 잘라내거나 작게 줄이지 않고 문구를 다듬습니다. 화면마다 값을 새로 정하지 않고, 등록된 토큰과 컴포넌트만 씁니다.

## Colors

- **두 층으로 나뉩니다.**
  - `Color/…`는 실제 값을 가진 Atomic 층입니다. Figma에서 숨겨져 있어 디자인할 때 직접 고르지 않습니다.
  - 화면과 코드에서는 Atomic을 참조하는 Semantic 층(`Foreground`, `Surface`, `Border`, `Shadow`)만 씁니다.
- **무엇을 칠하느냐로 그룹을 고릅니다.**
  - 글자와 아이콘은 `Foreground`
  - 배경과 채움은 `Surface`
  - 테두리는 `Border`
  - 그림자 색은 `Shadow`
- **역할의 뜻**
  - `Neutral`: 기본
  - `Inverse`: 어두운 바탕 위 또는 어두운 채움
  - `Brand`: 브랜드 강조
  - `Safe` · `Warning` · `Danger`: 상태
  - `Overlay/Pressed`: 눌림 상태 위에 겹치는 판
- **상태 색은 판정으로만 고릅니다.** 상태는 Safe(청록), Warning(노랑), Danger(빨강) 세 단계입니다. 결정된 판정: 주변 온도 −5°C(영하)는 Danger입니다.
- **입력 오류에는 Danger를 씁니다.** 오류가 난 입력칸의 테두리는 `Foreground/Danger/Primary`로 칠합니다. 테두리는 원래 `Border` 그룹을 쓰지만, `Border`에 Danger 토큰이 없어서 정한 예외입니다.
- **센서 오류에도 Danger를 씁니다.** 센서가 신호를 보내지 않거나 고장 난 상태는 `Surface/Danger/Primary` 점과 "오류" 낱말로 표시합니다. 정상 작동은 `Surface/Safe/Primary` 점과 "정상 작동", 워치로 측정할 수 없는 항목은 `Surface/Neutral/Tertiary` 회색 점과 "측정 불가"입니다. 측정값 판정 외에 Danger를 쓰는 경우는 입력 오류와 센서 오류 두 가지뿐입니다.
- **색만으로 상태를 알리지 않습니다.** 상태를 나타내는 색 옆에는 상태를 말하는 글자나 스크린리더용 이름이 함께 있어야 합니다.
- **상태 색을 글자로 쓸 때는 `…/Strong`을 씁니다.** 흰 · 회색 바탕 위의 상태 글자(측정값, 상태 낱말)는 `Foreground/Safe·Warning·Danger/Strong`(대비 4.5:1 이상)입니다. 카드 바탕 · 점 · 그림 부위 · 그림자 같은 색 면은 `…/Primary` 그대로입니다. (2026-12-10 결정, 02 설계 7차 P1)
- **누르거나 입력하는 요소의 테두리는 `Border/Control/Default`입니다** (Input, Memo Field, Check Item, Toggle 꺼짐, Chip 안 고름, Photo Slot 빈칸. 대비 3.62:1). 카드 구분선 · 표 줄 · 장식 선은 `Border/Neutral/Primary`입니다. (P2)
- **초점 링은 `Border/Focus/Ring`입니다.** 두께 2px, 바깥 간격 2px이고, 줄 단위 요소(Settings Row 등)는 안쪽에 그립니다. (P15)
- **종합 상태는 원인 중 가장 높은 단계입니다** (정상 < 주의 < 위험). 홈 히어로 시안("주의")은 이 규칙과 다르므로, 시안을 고치기 전까지 화면은 그대로 둡니다. (P7)
- 홈 상단 그라데이션은 변수 하나에 담을 수 없어 토큰이 없습니다.

## Typography

- 글꼴은 Pretendard 하나이고, 자간은 모든 단계에서 같습니다. 굵기는 Typography/Weight 변수(숫자)를 따릅니다. 글자 크기와 행간은 정해진 8단계 안에서만 씁니다.
- 텍스트 스타일 이름은 `{단계}/{크기}/{굵기}`입니다. 스타일은 Typography 변수를 참조하므로, 글자에는 항상 텍스트 스타일을 연결합니다.
- 컴포넌트 안 글자가 어떤 스타일인지는 각 컴포넌트 계약에 정해져 있습니다. 인스턴스에서 바꾸지 않습니다.
- **글이 넘치면 문구를 줄입니다.** 말줄임(…), 글자 크기 축소, 칸 너비 덮어쓰기로 해결하지 않습니다. 컴포넌트별 길이 한계는 각 계약 4장에 있습니다.
- **값에는 숫자만 넣습니다.** 단위는 단위 아이콘이나 단위 칸으로 따로 보여줍니다(Status Card, Sensor Value Row).

## Layout & Spacing

- **간격은 역할로 고릅니다.**
  - `Gap`: 요소 사이
  - `Inset`: 안쪽 여백
  - `Margin`: 화면 여백
- 크기 이름(XS·S·M…)은 역할과 관계없이 같은 값을 뜻합니다. 간격 0에는 토큰을 쓰지 않습니다.
- **화면 좌우 여백은 `Margin/Screen`입니다.** 카드와 팝업은 이 여백 안쪽 콘텐츠 너비(`Size/Card/Width`)에 맞춰 놓습니다.
- **입력칸 너비는 324입니다.** 버튼 두 개를 가로로 놓은 줄(Button Large 두 개와 `Gap/S`)과 너비가 같아서, 입력칸과 버튼 줄의 양 끝선이 맞습니다. 입력칸과 버튼 줄은 화면 가운데에 둡니다.
- **휴대폰 폭 360~430에 맞춥니다.** 402는 기준 시안 폭입니다. `Size/Card/Width`(354) · 입력칸 324 · Status Card 167 같은 너비는 "최대 너비"로 쓰고, 화면이 좁으면 함께 줄어듭니다. 좌우 여백 `Margin/Screen`은 줄이지 않습니다. PC · 태블릿 시안은 없습니다. (2026-12-10 결정, 02 설계 7차 P5)
- **스위치 상태는 같은 탭 안에서 화면끼리 공유합니다.** 탭을 닫으면 시안 값으로 돌아갑니다. 개인정보와 입력한 글자는 담지 않습니다. (P9)
- **Header와 Navigation**
  - Header는 화면 맨 위, Navigation은 화면 맨 아래에 고정합니다. 한 화면에 각각 하나만 둡니다.
  - 페이지 제목과 뒤로 가기는 Header 안이 아니라 Header 아래 별도 영역에 둡니다.
  - Navigation의 선택 탭은 지금 화면이 속한 탭이고, 하위 화면에서도 상위 탭을 켭니다.

## Elevation & Depth

- 그림자는 효과 스타일 `Elevation/…`로만 넣고, 색은 `Shadow` 토큰을 씁니다.
- **상태 카드의 그림자는 카드의 상태를 따릅니다** (`Elevation/Status/Safe·Warning·Danger`). 상태를 바꾸면 그림자도 함께 바뀝니다.
- 일반 카드 그림자는 `Elevation/Card/Default`입니다.
- 단계 카드(Card)에는 그림자를 넣지 않습니다.

## Shapes

- **모서리는 무엇을 감싸느냐로 고릅니다.**
  - `Control/Default`: 버튼, 칩, 입력칸
  - `Container/Small`: 그래프 영역, 탭 선택 표시
  - `Container/Medium`: 팝업 계열
  - `Container/Large`: 카드 계열
  - `Pill/Full`: 높이와 관계없이 완전히 둥근 알약과 원
- 큰 모서리는 두 단계를 모두 유지합니다(결정 사항). 팝업 계열과 카드 계열을 구분하기 위해서입니다.

## Components

모든 컴포넌트는 인스턴스로 씁니다. 인스턴스에서는 글자, Variant, 아이콘 교체만 바꿉니다. 정확한 속성과 허용 값, 확인 방법, 접근성 요구사항은 각 계약 파일에 있습니다.

| 컴포넌트 | 언제 쓰나 | 계약 |
|---|---|---|
| Header | 화면 맨 위. Theme는 바로 뒤 배경으로 고름 (진한 히어로 위 OnHero, 밝은 배경 Light). 상태 표시줄은 시안용이며 앱 코드에서 그리지 않음 | [Header 컴포넌트 계약](<Header 컴포넌트 계약.md>) |
| Navigation | 화면 맨 아래 탭바. `Active`는 화면이 속한 탭 | [Navigation 컴포넌트 계약](<Navigation 컴포넌트 계약.md>) |
| Button | 행동 실행. 한 화면(묶음)에 Brand는 하나, 그 옆 보조 행동은 Inverse | [Button 컴포넌트 계약](<Button 컴포넌트 계약.md>) |
| Chip | 여러 선택지 중 하나 고르기. 한 묶음에 Selected는 정확히 하나 | [Chip 컴포넌트 계약](<Chip 컴포넌트 계약.md>) |
| Status Card | 측정값 하나와 그 판정 상태를 크게 보여줄 때 | [Status Card 컴포넌트 계약](<Status Card 컴포넌트 계약.md>) |
| Sensor Value Row | 센서 하나의 값을 한 줄로 보여줄 때. 오른쪽 더하기(+)를 누르면 그 센서의 팝업이 열림 (누르는 대상은 더하기 버튼) | [Sensor Value Row 컴포넌트 계약](<Sensor Value Row 컴포넌트 계약.md>) |
| Connection Status | 측정 기기의 연결 여부를 알릴 때. 상태 낱말은 글자에 남김 | [Connection Status 컴포넌트 계약](<Connection Status 컴포넌트 계약.md>) |
| Card | 단계 감지 내용을 보여주고 상세로 이동할 때 (카드 전체가 링크) | [Card 컴포넌트 계약](<Card 컴포넌트 계약.md>) |
| Meta Text | 두 정보를 가운데 점으로 이은 보조 문구 | [Meta Text 컴포넌트 계약](<Meta Text 컴포넌트 계약.md>) |
| Popup | 상황 안내와 관련 수치를 화면 위에 띄울 때. 앱이 띄우거나 Sensor Value Row의 더하기로 열리며, 닫기 버튼 없이 화면 아무 곳이나 누르면 닫힘. 초점을 팝업으로 옮기지 않음 | [Popup 컴포넌트 계약](<Popup 컴포넌트 계약.md>) |
| Popup Stat | Popup 안의 수치 한 칸 | [Popup Stat 컴포넌트 계약](<Popup Stat 컴포넌트 계약.md>) |
| Input | 아이디·비밀번호 같은 글자 입력. 라벨·입력 상자·오류 문구가 한 묶음이며, 상태는 기본·포커스·오류 | [Input 컴포넌트 계약](<Input 컴포넌트 계약.md>) |
| Memo Field | 여러 줄 메모 입력. Input과 같은 테두리 규칙이며 오류 상태는 없음. 한 줄 입력에는 Input을 씀 | [Memo Field 컴포넌트 계약](<Memo Field 컴포넌트 계약.md>) |
| Check Item | 여러 개를 함께 고를 때 (하나만 고를 때는 Chip). 너비 158로 한 줄에 두 개 | [Check Item 컴포넌트 계약](<Check Item 컴포넌트 계약.md>) |
| Settings Row | 설정 목록 한 줄. 하위 화면으로 가면 `Navigate`, 바로 켜고 끄면 `Toggle`. 앞에 아이콘을 넣을 수 있음(`Show Icon`). 위험 관련 설정 묶음 위에는 남색 "안전 설정" 띠를 둠 | [Settings Row 컴포넌트 계약](<Settings Row 컴포넌트 계약.md>) |
| Toggle | 켜기/끄기 스위치. 혼자 쓰지 않고 Settings Row 안에서 씀. 정보를 내보내는 스위치(보호자 공유 등)는 꺼진 상태로 시작하고, 동의 확인 시트를 거친 뒤에만 켜짐 | [Toggle 컴포넌트 계약](<Toggle 컴포넌트 계약.md>) |
| History Item | 위험 이력 한 줄. 상태 점과 상태 낱말을 함께 보여줌 | [History Item 컴포넌트 계약](<History Item 컴포넌트 계약.md>) |
| Photo Slot | 피부 상태 사진 한 칸. 빈 칸(사진 추가)은 줄 맨 뒤에 하나 | [Photo Slot 컴포넌트 계약](<Photo Slot 컴포넌트 계약.md>) |
| Page Title | Header 아래 화면 제목 영역. 탭 최상위 화면은 뒤로 가기 없음, 하위 화면은 있음 | [Page Title 컴포넌트 계약](<Page Title 컴포넌트 계약.md>) |
| Section Title | 카드 안 묶음 제목. 오른쪽 표시는 Tag 또는 Status Label | [Section Title 컴포넌트 계약](<Section Title 컴포넌트 계약.md>) |
| Status Label | 상태 점 + 상태 낱말. 판정·센서 상태를 색과 글자로 함께 보여줄 때 | [Status Label 컴포넌트 계약](<Status Label 컴포넌트 계약.md>) |
| Tag | 짧은 꼬리표(할 일·끝난 상태·센서/추정 근거·예시). 상태 판정에는 쓰지 않음 | [Tag 컴포넌트 계약](<Tag 컴포넌트 계약.md>) |
| Notice Box | 남색 안내 상자. 점검 방법, 잠금 알림, 설정 묶음 띠 | [Notice Box 컴포넌트 계약](<Notice Box 컴포넌트 계약.md>) |
| Sensor Status Row | 센서 하나의 작동 상태(정상 작동·오류·측정 불가)와 사유 | [Sensor Status Row 컴포넌트 계약](<Sensor Status Row 컴포넌트 계약.md>) |
| Key Value Row | 이름 · 값 한 줄. 단위는 따로, 값 대신 상태 1~2개 가능 | [Key Value Row 컴포넌트 계약](<Key Value Row 컴포넌트 계약.md>) |
| Sensor Chart | 센서 통합 그래프(센서 4 × 기간 5). 칸마다 남색 선 하나, 상태 색은 글자 붙은 기준선에만 | [Sensor Chart 컴포넌트 계약](<Sensor Chart 컴포넌트 계약.md>) |
| Record Chart | 기록 화면 그래프 3종(Count 막대 · Exposure 꺾은선 · Detail 온도·압력). 남색 하나, 추정 값은 점선 | [Record Chart 컴포넌트 계약](<Record Chart 컴포넌트 계약.md>) |
| Date Row | 기록 목록 날짜 이동 줄(이전 날 · 날짜 · 다음 날) | [Date Row 컴포넌트 계약](<Date Row 컴포넌트 계약.md>) |
| Bottom Sheet | 위험 감지를 멈추거나(Confirm) 정보를 내보내기(Consent) 전 확인 시트. 안전한 쪽이 Brand 버튼 | [Bottom Sheet 컴포넌트 계약](<Bottom Sheet 컴포넌트 계약.md>) |
| Legend Item | 그림·그래프 범례 한 칸. 견본은 실제 모양과 같아야 함 | [Legend Item 컴포넌트 계약](<Legend Item 컴포넌트 계약.md>) |
| Repeat Badge | 신체 지도 반복 위험 횟수 원. 숫자만 | [Repeat Badge 컴포넌트 계약](<Repeat Badge 컴포넌트 계약.md>) |
| Avatar | 사람 프로필 원. Large(내 프로필) · Default(목록 안 사람) | [Avatar 컴포넌트 계약](<Avatar 컴포넌트 계약.md>) |

## Do's and Don'ts

**Do**
- Semantic 토큰과 텍스트 스타일, 효과 스타일만 연결합니다.
- 상태(Safe·Warning·Danger)는 측정값 판정으로 고르고, 주변 온도 −5°C는 Danger로 둡니다.
- 입력 오류는 Danger로 표시하고, 오류 난 입력칸 테두리는 `Foreground/Danger/Primary`로 칠합니다.
- 센서 오류는 Danger 점과 "오류", 측정 불가는 회색 점과 "측정 불가"로 표시합니다.
- 상태를 글자로도 전합니다. 상태 카드의 Caption, 연결 상태의 상태 낱말, 링크 이름이 그 역할을 합니다.
- 글이 넘치면 문구를 줄입니다.
- 한 화면(묶음)에 Brand 버튼은 하나, 한 칩 묶음에 Selected는 하나만 둡니다.
- Header Theme는 뒤 배경에 맞추고, Navigation `Active`는 화면이 속한 탭에 맞춥니다.
- 카드와 팝업은 화면 여백(`Margin/Screen`) 안쪽 콘텐츠 너비에 맞춰 둡니다.
- 입력칸은 Input 인스턴스로 쓰고, 너비 324와 모서리 `Control/Default`를 그대로 둡니다.

**Don't**
- Atomic `Color/…`를 화면이나 코드에 직접 쓰지 않습니다.
- 인스턴스를 Detach하거나, 색·여백·크기·글자 스타일을 덮어쓰지 않습니다.
- 말줄임(…), 글자 크기 축소, 너비 늘리기로 긴 글을 처리하지 않습니다.
- 상태를 색만으로 알리지 않습니다.
- 값 칸에 단위를 함께 넣지 않습니다.
- 페이지 제목이나 뒤로 가기를 Header 안에 넣지 않습니다.
- 상태 표시줄(시간·배터리)을 앱 코드로 그리지 않습니다.
- Popup에 초점을 옮기거나 화면을 막는 모달로 쓰지 않습니다.
- 입력칸을 일반 프레임으로 직접 그리거나, 입력칸 너비를 콘텐츠 너비(354)로 늘리지 않습니다.
- 단계 카드(Card)에 그림자를 넣지 않습니다.
