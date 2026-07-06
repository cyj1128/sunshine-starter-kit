import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import MapMarkerBrowser from './MapMarkerBrowser';
import ObjectHitLayer from './ObjectHitLayer';
import { colors, durations, easing, metaTextSx, shadows } from './archiveTokens';

/** 해안선 느낌의 등고선 배경 (인라인 SVG) */
const coastlineBackground = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 420'%3E%3Cg fill='none' stroke='%2327231b' stroke-opacity='.34'%3E%3Cpath d='M-20 300 C 120 240, 200 330, 330 280 S 560 210, 690 260 S 790 300, 830 280'/%3E%3Cpath d='M-20 330 C 130 275, 210 355, 340 310 S 570 245, 700 292 S 800 330, 840 312' stroke-opacity='.22'/%3E%3Cpath d='M60 80 C 140 60, 210 110, 260 90 S 380 40, 450 70' stroke-opacity='.28'/%3E%3Cpath d='M480 120 C 560 96, 640 150, 720 120' stroke-opacity='.2'/%3E%3C/g%3E%3Cg fill='%2327231b' fill-opacity='.5' font-family='monospace' font-size='11' letter-spacing='2'%3E%3Ctext x='40' y='368'%3EUNKNOWN COAST — SHEET 1/1%3C/text%3E%3Ctext x='620' y='40'%3EN 00°00'%3C/text%3E%3C/g%3E%3C/svg%3E")`;

/**
 * MapTubeObject 컴포넌트 — Unknown Coast
 *
 * objects/map-tube.yaml: 뚜껑이 옆으로 빠지고(capTranslateX 0 → 42px)
 * 말린 지도가 수평으로 풀린다(mapUnrollScaleX 0.18 → 1).
 * 마커는 지연 후 나타난다.
 *
 * Props:
 * @param {object} collection - 컬렉션 데이터 [Required]
 * @param {string} phase - 상태 머신 현재 상태 [Required]
 * @param {boolean} isOpenVisual - 열림 구간 여부 [Required]
 * @param {boolean} isInteractive - 기록물 클릭 가능 여부 [Required]
 * @param {boolean} isMobile - 모바일 2D 폴백 여부 [Required]
 * @param {function} onOpen - opening 시작 핸들러 [Required]
 * @param {function} onHoverStart - hover 진입 핸들러 [Required]
 * @param {function} onHoverEnd - hover 이탈 핸들러 [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 [Required]
 *
 * Example usage:
 * <MapTubeObject collection={collection} phase={state} ... />
 */
function MapTubeObject({
  collection,
  phase,
  isOpenVisual,
  isInteractive,
  isMobile,
  onOpen,
  onHoverStart,
  onHoverEnd,
  onSelectRecord,
}) {
  const isHover = phase === 'hover';
  const isPressed = phase === 'pressed';
  const openTransition = `transform ${durations.openSlow}ms ${easing.metal}, opacity ${durations.openSlow}ms ${easing.metal}`;

  return (
    <Box sx={{ position: 'absolute', inset: 0 }}>
      {/* 풀리는 지도 */}
      <Box
        sx={{
          position: 'absolute',
          left: '7%',
          right: '7%',
          top: { xs: '12%', md: '10%' },
          bottom: { xs: '34%', md: '30%' },
          bgcolor: colors.paper,
          border: '1px solid rgba(39,35,27,0.35)',
          boxShadow: shadows.paper,
          transformOrigin: 'left center',
          transform: isOpenVisual ? 'scaleX(1)' : 'scaleX(0.18)',
          opacity: isOpenVisual ? 1 : 0,
          transition: openTransition,
          backgroundImage: `${coastlineBackground}, linear-gradient(90deg, rgba(39,35,27,0.12), transparent 3%, transparent 97%, rgba(39,35,27,0.12))`,
          backgroundSize: 'cover, 100% 100%',
        }}
      >
        {/* 지도 내용은 스케일 왜곡을 피하려 풀림 완료 후 표시 */}
        {!isMobile && (
          <MapMarkerBrowser
            records={collection.records}
            onSelectRecord={onSelectRecord}
            isInteractive={isInteractive}
          />
        )}
      </Box>

      {/* 지도통 */}
      <Box
        sx={{
          position: 'absolute',
          left: '50%',
          bottom: { xs: '8%', md: '9%' },
          transform: `translateX(-50%) ${isPressed ? 'scale(0.985)' : isHover ? 'translateY(-6px)' : ''}`,
          transition: `transform ${durations.hover}ms ${easing.soft}, filter ${durations.hover}ms ${easing.soft}`,
          filter: `drop-shadow(${isHover ? '0 26px 48px rgba(0,0,0,0.5)' : '0 16px 34px rgba(0,0,0,0.42)'})`,
          width: { xs: 'min(84%, 360px)', md: 440 },
          height: { xs: 74, md: 88 },
        }}
      >
        {/* 몸통 */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            borderRadius: '999px',
            bgcolor: '#33291d',
            border: `1px solid ${colors.line}`,
            display: 'grid',
            placeItems: 'center',
            backgroundImage:
              'linear-gradient(180deg, rgba(232,223,207,0.18), transparent 42%, rgba(14,13,11,0.4)), repeating-linear-gradient(90deg, transparent 0 64px, rgba(232,223,207,0.06) 64px 66px)',
          }}
        >
          <Typography sx={{ ...metaTextSx, fontSize: '0.72rem', color: colors.paper }}>
            {collection.title} · {collection.records.length} markers
          </Typography>
        </Box>

        {/* 뚜껑(캡) — 오른쪽으로 슬라이드 */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            right: -8,
            top: '-6%',
            width: { xs: 40, md: 48 },
            height: '112%',
            borderRadius: '10px',
            bgcolor: '#4a3e2d',
            border: `1px solid ${colors.line}`,
            transform: isOpenVisual ? 'translateX(42px) rotate(8deg)' : 'none',
            opacity: isOpenVisual ? 0.55 : 1,
            transition: openTransition,
            backgroundImage: 'linear-gradient(180deg, rgba(232,223,207,0.22), transparent 50%)',
          }}
        />

        <ObjectHitLayer
          label={`${collection.objectLabel} 열기 — ${collection.title}`}
          isOpenVisual={isOpenVisual}
          onOpen={onOpen}
          onHoverStart={onHoverStart}
          onHoverEnd={onHoverEnd}
        />
      </Box>
    </Box>
  );
}

export default MapTubeObject;
