import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import BlueprintHotspotBrowser from './BlueprintHotspotBrowser';
import ObjectHitLayer from './ObjectHitLayer';
import { colors, durations, easing, metaTextSx, shadows } from './archiveTokens';

/** 도면 그리드/접힘 자국 배경 */
const blueprintSurfaceSx = {
  backgroundImage: [
    'linear-gradient(rgba(232,223,207,0.12) 1px, transparent 1px)',
    'linear-gradient(90deg, rgba(232,223,207,0.12) 1px, transparent 1px)',
    'linear-gradient(rgba(232,223,207,0.05) 1px, transparent 1px)',
    'linear-gradient(90deg, rgba(232,223,207,0.05) 1px, transparent 1px)',
    'linear-gradient(90deg, transparent 49.8%, rgba(232,223,207,0.16) 50%, transparent 50.3%)',
    'linear-gradient(transparent 49.8%, rgba(232,223,207,0.1) 50%, transparent 50.3%)',
  ].join(', '),
  backgroundSize: '72px 72px, 72px 72px, 18px 18px, 18px 18px, 100% 100%, 100% 100%',
};

/**
 * BlueprintCaseObject 컴포넌트 — Empty Rooms
 *
 * objects/blueprint-case.yaml: 케이스가 열리고(caseTranslateY -18px)
 * 접힌 도면이 펼쳐지며(mapScale 0.82 → 1, foldOpacity 0 → 1)
 * 도면이 정착한 뒤 hotspot 이 나타난다.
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
 * <BlueprintCaseObject collection={collection} phase={state} ... />
 */
function BlueprintCaseObject({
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
  const openTransition = `transform ${durations.openMedium}ms ${easing.physical}, opacity ${durations.openMedium}ms ${easing.physical}`;

  return (
    <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
      {/* 펼쳐지는 도면 지도 */}
      <Box
        sx={{
          position: 'absolute',
          inset: { xs: '10% 5%', md: '8% 7%' },
          bgcolor: '#151a1d',
          border: `1px solid ${colors.line}`,
          boxShadow: shadows.paper,
          transform: isOpenVisual ? 'scale(1)' : 'scale(0.82)',
          opacity: isOpenVisual ? 1 : 0,
          transition: openTransition,
          ...blueprintSurfaceSx,
        }}
      >
        <Typography sx={{ ...metaTextSx, position: 'absolute', top: 12, left: 14, color: colors.muted }}>
          {collection.title} — Floor Record
        </Typography>
        <Typography sx={{ ...metaTextSx, position: 'absolute', bottom: 12, right: 14, color: colors.muted }}>
          Scale 1:{isMobile ? 200 : 100} · AIP-ER
        </Typography>
        {!isMobile && (
          <BlueprintHotspotBrowser
            records={collection.records}
            onSelectRecord={onSelectRecord}
            isInteractive={isInteractive}
          />
        )}
      </Box>

      {/* 도면 케이스 */}
      <Box
        sx={{
          position: 'relative',
          width: { xs: 'min(78%, 340px)', md: 430 },
          height: { xs: 96, md: 118 },
          zIndex: 2,
          transform: isOpenVisual
            ? 'translateY(-18px) scale(0.8)'
            : isPressed
              ? 'translateY(2px) scale(0.99)'
              : isHover
                ? 'translateY(-6px)'
                : 'none',
          opacity: isOpenVisual ? 0 : 1,
          transition: isOpenVisual
            ? openTransition
            : `transform ${durations.hover}ms ${easing.soft}, opacity ${durations.hover}ms ${easing.soft}`,
          pointerEvents: isOpenVisual ? 'none' : 'auto',
          filter: `drop-shadow(${isHover ? '0 30px 54px rgba(0,0,0,0.52)' : '0 20px 40px rgba(0,0,0,0.42)'})`,
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            borderRadius: '10px',
            bgcolor: '#241f18',
            border: `1px solid ${colors.line}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2.5,
            backgroundImage:
              'linear-gradient(180deg, rgba(232,223,207,0.1), transparent 38%), repeating-linear-gradient(90deg, transparent 0 46px, rgba(14,13,11,0.35) 46px 48px)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: -9,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 84,
              height: 16,
              borderRadius: '8px 8px 0 0',
              border: `1px solid ${colors.line}`,
              borderBottom: 'none',
              bgcolor: '#241f18',
            },
          }}
        >
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>Blueprint Case</Typography>
          <Typography sx={{ ...metaTextSx, fontSize: '0.74rem', color: colors.paper }}>
            {collection.title}
          </Typography>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>
            {collection.records.length} sites
          </Typography>
        </Box>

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

export default BlueprintCaseObject;
