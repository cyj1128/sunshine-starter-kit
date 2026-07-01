# LUNAR HOTEL

> 2089년 달 표면에 지어진 가상의 럭셔리 우주 호텔 브랜드 홈페이지 — "Stay Beyond Earth"

## 배경 및 목적

- 향수/카페/패션 등 흔한 가상 브랜드 대신, 비주얼 임팩트가 강한 우주/럭셔리 호텔 컨셉으로 차별화된 포트폴리오 제작
- 브랜딩 · UI/UX · 인터랙션(스크롤/패럴랙스/3D tilt) · 비주얼 디렉션까지 한 프로젝트에서 보여줄 수 있는 확장 가능한 데모 사이트 제작
- Apple + NASA + Aman Resort 무드를 결합한 "정제된 다크 럭셔리" 톤앤매너를 MUI 디자인 시스템 위에서 구현

## 핵심 기능

| # | 기능 | 설명 | 우선순위 |
|---|------|------|---------|
| 1 | Hero 섹션 | 달 표면 호텔 비주얼 + 슬로건 카피 + Book a Stay / Explore Rooms CTA | 필수 |
| 2 | About 섹션 | "The First Night on the Moon" 타이틀 + 브랜드 소개 카피 | 필수 |
| 3 | Rooms 섹션 | 4개 객실 카드 (Earth View Suite, Dark Side Residence, Crater Penthouse, Zero-G Suite) | 필수 |
| 4 | Experiences 섹션 | 4개 체험 프로그램 카드 (Moonwalk, Observatory, Lunar Dining, Zero Gravity Lounge) | 필수 |
| 5 | Booking 플로우 | 날짜 선택 → 객실 선택 → 인원 선택 → 체험 선택 → 예약 확인 5단계 | 필수 |
| 6 | Lunar 다크 테마 | Black/Space Navy/Moon Gray/Point Blue 팔레트 기반 MUI 테마 | 필수 |
| 7 | 스크롤 인터랙션 | 스크롤 시 별빛이 흐르는 배경 모션 | 선택 |
| 8 | 마우스 인터랙션 | 마우스 이동에 반응하는 별자리 라인 효과 | 선택 |
| 9 | Room 카드 3D tilt | 객실 카드에 마우스 따라 기울어지는 3D 효과 | 선택 |
| 10 | 패럴랙스 | 달 표면/호텔/지구 레이어가 다른 속도로 스크롤 이동 | 선택 |

## 대상 사용자

- 주요 사용자: 포트폴리오/데모 사이트 방문자 (브랜드 디자인·인터랙션 역량을 평가하는 채용 담당자, 클라이언트 등)
- 보조 사용자: 없음 (실제 예약 기능은 제공하지 않는 컨셉 데모)

## 기술적 범위

- 포함: MUI 기반 다크 테마(`lunar` 테마) 적용, Hero/About/Rooms/Experiences 섹션 템플릿 컴포넌트, Booking UI(실제 예약 처리는 없는 프론트엔드 플로우만), 스크롤/마우스/패럴랙스/3D tilt 인터랙션
- 제외: 실제 결제·예약 백엔드 연동, 회원 가입/로그인, CMS 연동, WebGL 풀스케일 3D 씬(우선 CSS/JS 기반 경량 인터랙션으로 구현, 추후 확장 여지로만 남김)
- 제약사항: 기존 컴포넌트 재활용 우선 원칙 준수, MUI v7 Grid(`@mui/material/Grid`) import 규칙 준수, 레퍼런스 이미지는 사용자 제공분만 사용(임의 이미지 URL 생성 금지)

## 성공 기준

- Hero~Booking까지 5개 섹션이 하나의 페이지 흐름으로 자연스럽게 이어질 것
- `lunar` 테마 토큰만으로 색상/타이포가 일관되게 적용될 것 (임의 색상값 직접 지정 없음)
- 스크롤/마우스 인터랙션이 과하지 않고 "고요한 우주" 무드를 해치지 않을 것

---

## 현재 진행 상태 (참고)

기획 문서 작성 이전에 이미 일부 구현이 선행되었음 — 본 기획 문서는 기존 작업을 사후 정리하고 다음 단계(Rooms/Experiences/Booking) 설계 기준을 세우기 위해 작성됨.

- ✅ `src/styles/themes/lunar.js` — Lunar 다크 테마 생성, `themes/index.js`에 등록 완료
- ✅ `src/components/templates/LunarHero.jsx` — Hero 섹션 (별빛 배경, 슬로건, CTA 2종)
- ✅ `src/components/templates/LunarAbout.jsx` — About 섹션 ("The First Night on the Moon")
- ✅ `src/components/templates/LunarRooms.jsx` — Rooms 섹션 (구현 존재, ux-flow에서 컴포넌트 구조 재검토 필요)
- ✅ `src/components/templates/LunarExperiences.jsx` — Experiences 섹션 (구현 존재, ux-flow에서 컴포넌트 구조 재검토 필요)
- ⬜ Booking 플로우 — 미구현
- ⬜ 스크롤/마우스/패럴랙스/3D tilt 인터랙션 — 미구현
