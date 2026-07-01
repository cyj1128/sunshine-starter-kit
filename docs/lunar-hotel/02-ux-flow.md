# LUNAR HOTEL — UX Flow

## 유저 시나리오

### 시나리오 1: 첫 방문 → 브랜드 탐색

- **사용자**: 포트폴리오 방문자
- **목표**: 브랜드 무드를 빠르게 느끼고 객실/체험 정보를 둘러본다
- **플로우**:
  1. Hero 진입 → 별빛 배경, 슬로건 확인
  2. 스크롤하며 About → Rooms → Experiences 순서로 탐색
  3. Rooms 섹션에서 카드에 마우스를 올려 3D tilt 인터랙션 확인
  4. 마음에 드는 객실/체험을 확인 후 Booking 또는 상단 "Book a Stay"로 이동
- **성공 조건**: 5개 섹션을 끝까지 스크롤하며 이탈 없이 Booking 진입
- **예외 상황**: 모바일에서는 3D tilt·패럴랙스 비중을 낮추고 콘텐츠 가독성 우선

### 시나리오 2: Booking 플로우 완료

- **사용자**: 예약 의사가 있는 방문자
- **목표**: 날짜 → 객실 → 인원 → 체험 → 확인까지 5단계를 막힘 없이 완료
- **플로우**:
  1. Hero 또는 GNB의 "Book a Stay" 클릭 → Booking 진입
  2. Step 1: 체크인/체크아웃 날짜 선택
  3. Step 2: 객실 선택 (Rooms 섹션과 동일한 4종 데이터 재사용)
  4. Step 3: 인원 선택
  5. Step 4: 체험 프로그램 선택 (다중 선택 가능, 0개도 허용)
  6. Step 5: 선택 내용 요약 확인 → 예약 확정(데모이므로 실제 결제 없음)
- **성공 조건**: 각 Step에서 이전 단계로 돌아가 수정 가능, 마지막에 전체 요약 노출
- **예외 상황**: 날짜 미선택/객실 미선택 시 다음 Step 진행 차단 + 인라인 에러 메시지

### 시나리오 3: 인터랙션 디테일 체감

- **사용자**: 디자인/인터랙션 평가자 (채용 담당자 등)
- **목표**: 단순 정적 페이지가 아닌 정교한 모션 디테일을 확인
- **플로우**:
  1. 스크롤 시 Hero 배경 별빛이 천천히 흐르는 것을 확인
  2. 마우스 이동 시 별자리 라인이 그려지는 것을 확인
  3. Hero → About 전환 구간에서 달 표면/호텔/지구 레이어가 다른 속도로 움직이는 패럴랙스 확인
- **성공 조건**: 인터랙션이 콘텐츠 가독성을 해치지 않고 "고요한 우주" 무드를 강화
- **예외 상황**: `prefers-reduced-motion` 설정 시 모든 모션 효과 비활성화(접근성)

## UX 플로우

```mermaid
flowchart TD
    A[Hero] -->|스크롤| B[About]
    B -->|스크롤| C[Rooms]
    C -->|스크롤| D[Experiences]
    D -->|스크롤| E[Booking 진입점]
    A -->|Book a Stay 클릭| F[Booking: Step1 날짜]
    E --> F
    F --> G[Step2 객실 선택]
    G --> H[Step3 인원 선택]
    H --> I[Step4 체험 선택]
    I --> J[Step5 예약 확인]
    J -->|확정| K[완료 화면]
    F -->|미선택| F
    G -->|미선택| G
```

## 정보 구조 (IA)

```
LUNAR HOTEL
├── 메인 페이지 (단일 스크롤)
│   ├── Hero
│   ├── About
│   ├── Rooms (4개 객실)
│   ├── Experiences (4개 체험)
│   └── Booking 진입 CTA
└── Booking (단계형 플로우, 같은 페이지 내 모달/섹션 전환)
    ├── Step 1: 날짜 선택
    ├── Step 2: 객실 선택
    ├── Step 3: 인원 선택
    ├── Step 4: 체험 선택
    └── Step 5: 예약 확인
```

## 데이터 모델

| 엔티티 | 주요 필드 | 관계 |
|--------|----------|------|
| Room | id, name, description, image(선택) | Booking.roomId가 참조 |
| Experience | id, name, description | Booking.experienceIds가 다중 참조 |
| Booking | checkIn, checkOut, roomId, guestCount, experienceIds[], step | Room/Experience 참조, 단일 클라이언트 상태(서버 저장 없음) |

## 컴포넌트 리스트

| 컴포넌트 | 용도 | 구분 | 기존 경로 / 비고 |
|----------|------|------|-----------------|
| LunarHero | Hero 섹션 | 재활용 | `components/templates/LunarHero.jsx` (이미 구현됨) |
| LunarAbout | About 섹션 | 재활용 | `components/templates/LunarAbout.jsx` (이미 구현됨) |
| LunarRooms | Rooms 섹션 컨테이너 | 수정 | `components/templates/LunarRooms.jsx` — 카드 단위 분리 + 3D tilt 적용 위해 RoomCard 추출 필요 |
| RoomCard | 개별 객실 카드 (3D tilt) | 신규 | 카테고리: card — `CardContainer`/`CustomCard` 패턴 참고하여 마우스 추적 tilt 추가 |
| LunarExperiences | Experiences 섹션 | 재활용 | `components/templates/LunarExperiences.jsx` (이미 구현됨, 변경 불필요) |
| StarfieldScroll | 스크롤 반응 별빛 흐름 배경 | 신규 | 카테고리: dynamic-color — Hero 내부 별빛 레이어를 스크롤 진행률에 따라 이동시키는 경량 효과로 확장 |
| ConstellationCursor | 마우스 이동 시 별자리 라인 | 신규 | 카테고리: motion — pointer 위치 기반 SVG 라인 렌더링 |
| ParallaxLayer | 달 표면/호텔/지구 레이어 분리 이동 | 신규 또는 활용 | `components/scroll/ScrollScaleContainer.jsx` (Framer Motion useScroll) 패턴 확장하여 다중 레이어 속도 차등 적용 검토 |
| LunarBooking | Booking 플로우 컨테이너 (5 Step) | 신규 | 카테고리: templates — Step 전환 상태 관리 |
| BookingDateStep | Step 1: 날짜 선택 | 신규 | TextField(date) 또는 MUI DatePicker 기반 |
| BookingRoomStep | Step 2: 객실 선택 | 재활용 | Room 데이터는 LunarRooms와 공유, 선택 UI는 RoomCard 재사용 |
| BookingGuestStep | Step 3: 인원 선택 | 재활용 | MUI `Select`/`TextField` [MUI] |
| BookingExperienceStep | Step 4: 체험 선택 | 재활용 | MUI `Checkbox` [MUI] + Experience 데이터 공유 |
| BookingSummaryStep | Step 5: 예약 확인 | 신규 | 카테고리: data-display — 선택 요약 표시 |
| CategoryTab 또는 Tabs | Booking Step 인디케이터 | 재활용 | `components/in-page-navigation/CategoryTab.jsx` 또는 MUI `Tabs` [MUI] |

---

## 다음 단계 (Phase 3 전 검토 필요)

- RoomCard의 3D tilt와 StarfieldScroll/ConstellationCursor/ParallaxLayer 인터랙션은 "선택" 우선순위 기능 — visual-direction 합의 후 구현 순서를 별도 확정
- `prefers-reduced-motion` 대응은 모든 신규 인터랙션 컴포넌트 구현 시 공통 가드로 적용
