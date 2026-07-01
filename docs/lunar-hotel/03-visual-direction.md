# LUNAR HOTEL — Visual Direction

## 톤앤매너

- **키워드**: 정제됨(refined) / 고요함(silent) / 럭셔리(luxury) / 미래적(futuristic) / 절제됨(restrained)
- **설명**: Apple의 미니멀한 여백과 절제된 타이포, NASA의 차갑고 정밀한 다크 톤, Aman Resort의 느린 호흡과 여백 있는 럭셔리를 결합. 색은 거의 무채색에 가깝고, Point Blue 하나만 신호처럼 사용해 우주의 고요함을 해치지 않는다.

## 컬러 방향

> 현재 `src/styles/themes/lunar.js`에 이미 구현되어 있으며, 브리프의 Color Palette와 1:1로 일치한다. 모두 "유지" 처리한다.

| 용도 | 현재 토큰 | 현재값 | 변경 방향 | 근거 |
|------|----------|--------|----------|------|
| Background (Black) | `background.default`, `grey.900` | #0A0A0A | 유지 | 브리프 Black 팔레트와 일치 |
| Paper / Secondary (Space Navy) | `background.paper`, `secondary.main` | #111827 | 유지 | 브리프 Space Navy와 일치 |
| Moon Gray | `grey.200` | #D6D6D6 | 유지 | 브리프 Moon Gray와 일치, 보조 텍스트/구분선 톤으로 사용 가능 |
| Soft White | `text.primary`, `grey.50` | #F5F5F5 | 유지 | 브리프 Soft White와 일치 |
| Point Blue (Primary) | `primary.main` | #A7C7FF | 유지 | 브리프 Point Blue와 일치, CTA·강조 텍스트에 한정해 사용 중 |
| Divider | `divider` | rgba(245,245,245,0.12) | 유지 | Moon Gray 계열의 저채도 라인, 럭셔리 무드 유지 |

## 타이포그래피 방향

> Outfit(헤딩) + Pretendard Variable(본문) 조합이 이미 구현되어 있으며 브리프의 "얇고 정제된 산세리프 / 넓은 자간 / 큰 타이틀 / 작은 설명문" 요구를 충족한다. "유지" 처리한다.

| 요소 | 현재 설정 | 변경 방향 | 근거 |
|------|----------|----------|------|
| h1 (타이틀) | Outfit, weight 300, `clamp(2.5rem, 6vw, 4.5rem)`, letterSpacing 0.01em | 유지 | "큰 타이틀 + 얇은 산세리프" 요구 충족 |
| overline (eyebrow) | weight 500, letterSpacing 0.16em, uppercase | 유지 | "넓은 자간" 요구를 가장 강하게 표현하는 토큰 |
| body1/body2 (설명문) | Pretendard, lineHeight 1.7, 1rem/0.875rem | 유지 | "작은 설명문" 요구 충족, 가독성 위해 line-height 여유 확보 |
| button | weight 500, letterSpacing 0.04em, textTransform none | 유지 | 절제된 럭셔리 무드(과한 대문자 강조 지양) |

## 간격 및 레이아웃

- spacing 기본 단위: `8px` (MUI 기본값 유지)
- 주요 레이아웃 패턴: 풀블리드 섹션(`py: {xs:10, md:16}`, `px: {xs:3, md:6}`) 반복, Rooms/Experiences는 1px divider 라인으로 구획 분리 (`shape.borderRadius: 0`과 일관된 직선적 럭셔리 톤)
- 반응형 브레이크포인트 전략: MUI 기본값(`xs:0, sm:600, md:900, lg:1200, xl:1536`) 유지, Rooms는 `sm` 기준 2열, Experiences는 `sm` 기준 가로 1행으로 전환

## 레퍼런스

> 사용자가 별도 이미지/사이트 레퍼런스를 아직 제공하지 않았다. 브리프의 Image Mood 키워드만 정리하며, 실제 이미지가 제공되면 본 표를 갱신한다.

| # | 레퍼런스 | 참고 포인트 |
|---|---------|------------|
| 1 | (미제공) — 키워드: futuristic lunar resort | Hero/About 배경 비주얼 무드 참고용, 이미지 제공 시 추가 |
| 2 | (미제공) — 키워드: luxury space hotel | Rooms/Experiences 카드 이미지 무드 참고용 |
| 3 | (미제공) — 키워드: minimal moon architecture | 건축적 라인, 여백 활용 참고용 |
| 4 | (미제공) — 키워드: earth view from moon | Earth View Suite 등 객실별 전망 표현 참고용 |
| 5 | (미제공) — 키워드: dark cinematic space atmosphere | 전반적 조도/명암 대비 참고용 |

## 변경 필요 토큰 요약

현재 테마가 브리프 요구사항을 이미 충족하므로 **변경 필요 토큰 없음**. 아래는 향후 신규 인터랙션 컴포넌트(StarfieldScroll, ConstellationCursor, ParallaxLayer, RoomCard tilt)에서 참조할 기존 토큰 매핑이다.

| 토큰 경로 | 현재값 | 변경값 | 적용 대상 |
|-----------|--------|--------|----------|
| `customShadows.sm~xl` | rgba(167,199,255, 0.08~0.16) | 변경 없음 | RoomCard hover/tilt 시 glow 효과에 재사용 |
| `palette.action.focus` | rgba(167,199,255,0.4) | 변경 없음 | ConstellationCursor 라인 색상에 재사용 검토 |
| `palette.divider` | rgba(245,245,245,0.12) | 변경 없음 | ParallaxLayer 레이어 경계/StarfieldScroll 별빛 투명도 기준 |
