# Components

Vibe Dictionary 텍소노미 v0.4 기반 분류. 번호는 텍소노미 카테고리 번호.

## 참조 문서

- 전체 텍소노미: `.claude/skills/component-work/resources/taxonomy-v0.4.md`
- 빠른 인덱스: `.claude/skills/component-work/resources/taxonomy-index.md`

새 컴포넌트 생성 시 위 문서에서 해당 카테고리 번호와 컴포넌트 원형을 확인한 후 구현할 것.

---

## 1. Typography — 텍스트 표현과 장식

- FitText: 컨테이너에 맞춤 텍스트 (`components/typography/FitText.jsx`)
- HighlightedTypography: 하이라이트 타이포그래피 (`components/typography/HighlightedTypography.jsx`)
- InlineTypography: 인라인 타이포그래피 (`components/typography/InlineTypography.jsx`)
- StretchedHeadline: 스트레치 헤드라인 (`components/typography/StretchedHeadline.jsx`)
- StyledParagraph: 스타일드 문단 (`components/typography/StyledParagraph.jsx`)
- Title: 타이틀 컴포넌트 (`components/typography/Title.jsx`)
- QuotedContainer: 인용 컨테이너 (`components/typography/QuotedContainer.jsx`)

## 2. Container — 시각적 경계와 그룹핑

- SectionContainer: 페이지 섹션 컨테이너. MUI Container 기반 (`components/container/SectionContainer.jsx`)
- CarouselContainer: 캐로셀 컨테이너 (`components/container/CarouselContainer.jsx`)
- RatioContainer: 비율 기반 컨테이너 (`components/container/RatioContainer.jsx`)

## 3. Card — 독립적 정보 단위

- CardContainer: 카드 기본 컨테이너. variant, padding, elevation (`components/card/CardContainer.jsx`)
- CustomCard: 미디어+콘텐츠 카드. vertical/horizontal/overlay 레이아웃 (`components/card/CustomCard.jsx`)
- ImageCard: 이미지 카드 (`components/card/ImageCard.jsx`)
- MoodboardCard: 무드보드 컬렉션 카드. 2x2 썸네일 그리드 (`components/card/MoodboardCard.jsx`)
- Card: MUI Card 컴포넌트 [MUI]

## 4. Media — 이미지, 비디오 표시

- AspectMedia: 비율 기반 미디어 컨테이너 (`components/media/AspectMedia.jsx`)
- ImageCarousel: 이미지 캐로셀 (`components/media/ImageCarousel.jsx`)
- ImageTransition: 이미지 트랜지션 효과 (`components/media/ImageTransition.jsx`)
- CarouselIndicator: 캐로셀 인디케이터 (`components/media/CarouselIndicator.jsx`)

## 5. Data Display — 구조화된 데이터 시각화

- Table: MUI Table 컴포넌트 [MUI]

## 6. In-page Navigation — 페이지 내 탐색

- CategoryTab: 카테고리 탭 (`components/in-page-navigation/CategoryTab.jsx`)
- Tabs: MUI Tabs 컴포넌트 [MUI]

## 7. Input & Control — 사용자 입력

- FileDropzone: 파일 드래그&드롭 영역 (`components/input/FileDropzone.jsx`)
- SearchBar: 검색 입력 바 (`components/input/SearchBar.jsx`)
- TagInput: 태그 입력 필드 (`components/input/TagInput.jsx`)
- Button: MUI Button 컴포넌트 [MUI]
- Checkbox: MUI Checkbox 컴포넌트 [MUI]
- Select: MUI Select 컴포넌트 [MUI]
- Switch: MUI Switch 컴포넌트 [MUI]
- TextField: MUI TextField 컴포넌트 [MUI]

## 8. Layout — 공간 배치와 구조

- PhiSplit: 황금비 분할 레이아웃 (`components/layout/PhiSplit.jsx`)
- SplitScreen: 좌우 분할 레이아웃. ratio, stackAt, stackOrder 지원 (`components/layout/SplitScreen.jsx`)
- BentoGrid: 벤토 그리드 레이아웃 (`components/layout/BentoGrid.jsx`)
- LineGrid: 그리드 아이템 사이 1px 라인 자동 삽입 (`components/layout/LineGrid.jsx`)
- FullPageContainer: 전체 페이지 컨테이너 (`components/layout/FullPageContainer.jsx`)
- PageContainer: 반응형 페이지 컨테이너. PC maxWidth 고정, 모바일 100% (`components/layout/PageContainer.jsx`)
- AppShell: 반응형 앱 셸. GNB + 메인 콘텐츠 영역 (`components/layout/AppShell.jsx`)
- StickyAsideCenterLayout: 대칭 3열 그리드. sticky aside + 페이지 정중앙 콘텐츠 + 빈 대칭 칼럼 (`components/layout/StickyAsideCenterLayout.jsx`)
- Grid: MUI Grid 컴포넌트 [MUI]
- Masonry: MUI Masonry 컴포넌트 [MUI]

## 9. Overlay & Feedback — 맥락적 정보 표시

- Dialog: MUI Dialog 컴포넌트 [MUI]

## 10. Navigation (Global) — 페이지 간 이동

- GNB: 반응형 글로벌 네비게이션 바. 데스크탑 메뉴 / 모바일 Drawer (`components/navigation/GNB.jsx`)
- NavMenu: 네비게이션 메뉴 (`components/navigation/NavMenu.jsx`)
- SlidingHighlightMenu: 슬라이딩 하이라이트 메뉴. hover 시 layoutId 기반 인디케이터 이동, background/underline, horizontal/vertical (`components/navigation/SlidingHighlightMenu.jsx`)

## 11. KineticTypography (Interactive) — 텍스트 애니메이션 효과

- RandomRevealText: 랜덤 순서 blur 리빌 타이포그래피. Fisher-Yates 셔플 기반 (`components/kinetic-typography/RandomRevealText.jsx`)
- ScrambleText: 텍스트 스크램블 전환 효과. requestAnimationFrame 기반 (`components/kinetic-typography/ScrambleText.jsx`)
- ScrollRevealText: 스크롤 진행에 따른 텍스트 순차 리빌 (`components/kinetic-typography/ScrollRevealText.jsx`)

## 13. ContentTransition (Interactive) — 섹션 간 전환

- HorizontalScrollContainer: 세로 스크롤→가로 이동 변환 컨테이너. 픽셀 기반 DOM 측정, Framer Motion (`components/content-transition/HorizontalScrollContainer.jsx`)

## 12. Scroll (Interactive) — 스크롤 기반 효과

- VideoScrubbing: 스크롤 기반 비디오 스크러빙 (`components/scroll/VideoScrubbing.jsx`)
- ScrollScaleContainer: 뷰포트 노출 비율 연동 스케일 컨테이너. Framer Motion useScroll + useTransform (`components/scroll/ScrollScaleContainer.jsx`)

## 14. Motion (Interactive) — 스토리텔링 모션

- FadeTransition: 기본 opacity 전환 애니메이션. 등장/퇴장 페이드 + 방향 슬라이드, IntersectionObserver 자동 트리거 (`components/motion/FadeTransition.jsx`)
- PerspectiveTransition: 3D 원근 회전 전환. 뒤로 누워있다가 세워지는 효과, CSS perspective + rotateX, IntersectionObserver 자동 트리거 (`components/motion/PerspectiveTransition.jsx`)
- MarqueeContainer: 무한 루프 수평 흐름 컨테이너. CSS keyframes 기반 (`components/motion/MarqueeContainer.jsx`)

## 15. DynamicColor (Interactive) — 동적 색상 변화

- GradientOverlay: Three.js WebGL 스크롤 반응형 그라데이션 배경. Simplex Noise + 필름 그레인 (`components/dynamic-color/GradientOverlay.jsx`)
- GradientOverlayDynamic: Next.js 동적 import 래퍼 (ssr: false). 페이지에서 사용 시 이것을 import (`components/dynamic-color/GradientOverlayDynamic.jsx`)

---

## Templates — AFTERIMAGE PRESS

> 실제 구현된 브랜드 페이지 템플릿. 범용 컴포넌트 라이브러리가 아니라 AFTERIMAGE PRESS 경험에 한정한다.

- AfterimagePressPage: 기관 소개, Issue, Archive, Fragments, Journal, About을 한 판면으로 구성한 반응형 에디토리얼 페이지 (`components/templates/AfterimagePressPage.jsx`)
- afterimageContent: 아카이브 레코드, 이미지 프래그먼트, 저널 항목의 로컬 구조화 데이터 (`components/templates/afterimageContent.js`)
- Reveal behavior: `index.css`의 CSS view timeline 기반 opacity/mask 리빌. `prefers-reduced-motion`에서 비활성화

## Afterimage Archive — 컬렉션 상세 페이지 시스템

> AFTERIMAGE PRESS Fable Build Pack v1.1 명세 구현. 6개 오브젝트가 동일한 Archive Pattern
> (idle → hover → pressed → opening → opened → record_view → closing)을 공유한다.
> 데이터는 `src/data/afterimage/` (컬렉션 JSON 6개 + motionTokens + designTokens).

### 페이지 / 라우트

- CollectionIndex: `/collections` 6개 오브젝트 진입 그리드 (`components/afterimage-archive/CollectionIndex.jsx`)
- CollectionDetailPage: `/collections/:slug` 상세 페이지, slug → 컬렉션 데이터 연결 (`components/afterimage-archive/CollectionDetailPage.jsx`)
- CollectionObjectCard: 인덱스 진입 카드, hover lift (`components/afterimage-archive/CollectionObjectCard.jsx`)
- EchoesExperiencePage: `/collections/echoes` 전용 체험 페이지. Unknown Coast/Departure와 동일 급의 커스텀 페이지 — 액자(프레임+매트) 안에 4개 주석 지점(마커)을 배치하고 클릭 시 레퍼런스/회수처/날짜/본문/인용/아키비스트 노트 리더 모달을 연다. 실사진 미준비 상태라 사진 영역은 CSS gradient placeholder(`placeholderArtwork()`)로 대체 — 실제 사진 준비 시 해당 호출부를 `<Box component="img" />`로 교체 (`components/afterimage-archive/EchoesExperiencePage.jsx`)

### 공유 인프라

- DetailPageHeader: 모든 컬렉션 상세/체험 페이지 공유 헤더. "AFTERIMAGE PRESS" 홈 링크 + "INDEX" + 닫기(X) 버튼, static/fixed 포지셔닝 지원 (`components/afterimage-archive/DetailPageHeader.jsx`)
- ArchiveObjectShell: Archive Pattern 공유 래퍼. objectType → 오브젝트/리더 매핑(film 은 ArchivePaperReader, 나머지는 RecordModal), ESC 처리, 모바일 폴백 (`components/afterimage-archive/ArchiveObjectShell.jsx`)
- useArchiveObjectState: 7-state 상태 머신 훅, opening 완료 전 클릭 잠금 (`components/afterimage-archive/useArchiveObjectState.js`)
- RecordModal: 공유 모달 리더. dark/paper variant, mixed/text-first/image-first 레이아웃, ESC+backdrop+close 3종 닫기. film 을 제외한 objectType 이 사용 (`components/afterimage-archive/RecordModal.jsx`)
- ArchivePaperReader: 공유 종이 기록물 리더. 좌측 정렬 아카이브 조판(메타 헤더→표제→회수 정보→본문 문단/인용→아키비스트 노트→푸터), 내부 스크롤, ESC+backdrop+close 3종 닫기. 가방(/briefcase)·봉투(departure) 체험 페이지 + ArchiveObjectShell 의 film objectType(signal-lost)이 사용 (`components/afterimage-archive/ArchivePaperReader.jsx`)
- archiveTokens: 디자인/모션 토큰 모듈 (JSON 원천) (`components/afterimage-archive/archiveTokens.js`)
- ObjectHitLayer / ArchiveRecordImage / RecordListFallback / ObjectGlyph: 클릭 레이어, placeholder 이미지, 모바일 세로 리스트, 카드 미니어처

### 오브젝트 + 브라우저 (objectType 별)

- BookObject + BookPageBrowser: 책 표지 회전 → 목차 (last-summer)
- FilmCanisterObject + FilmStripBrowser: 뚜껑 회전 → 수평 필름 슬라이더, 프레임 hotspot hover 는 은은한 밝기/테두리 피드백만 (signal-lost)
- BlueprintCaseObject + BlueprintHotspotBrowser: 도면 펼침 → 핫스팟 (empty-rooms)
- EnvelopeObject + LetterStackBrowser: 플랩 회전 → 편지 스택, paper 모달 (departure)
- MapTubeObject + MapMarkerBrowser: 지도 풀림 → 위치 마커 (unknown-coast)
- FrameObject + FrameAnnotationBrowser: 카메라 줌 → 주석 지점 (echoes)

## Common (유틸리티)

- Indicator: 범용 인디케이터 (`common/ui/Indicator.jsx`) — 미구현 (문서만 존재)
- Placeholder: 스토리 예제용 FPO 플레이스홀더 시스템 (`common/ui/Placeholder.jsx`) — 미구현 (문서만 존재)
- FilterBar: 필터 바 (`components/templates/FilterBar.jsx`) — 미구현 (문서만 존재)
