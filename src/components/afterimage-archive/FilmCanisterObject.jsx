import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import filmCanisterImage from '../../../img/2/2-canister.png';
import filmStripImage from '../../../img/2/2.png';
import { filmRecordHotspots, getFilmFrameBackgroundSx } from './filmRecordFrames';
import ObjectHitLayer from './ObjectHitLayer';
import { colors, durations, easing, metaTextSx, shadows } from './archiveTokens';

const toPercent = (value) => `${value}%`;

/**
 * FilmCanisterObject 컴포넌트 — Signal Lost
 *
 * objects/film.yaml: 뚜껑이 회전하며 열리고(lidRotate 0 → 42deg),
 * 필름 스트립이 옆으로 뻗어 나온다(stripTranslateX -12% → 0%).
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
 * <FilmCanisterObject collection={collection} phase={state} ... />
 */
function FilmCanisterObject({
  collection,
  phase,
  isOpenVisual,
  isInteractive,
  onOpen,
  onHoverStart,
  onHoverEnd,
  onSelectRecord,
}) {
  const isHover = phase === 'hover';
  const isPressed = phase === 'pressed';
  const openTransition = `transform ${durations.openFast}ms ${easing.metal}, opacity ${durations.openFast}ms ${easing.metal}`;

  return (
    <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', p: 0 }}>
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1679 / 937',
          height: '100%',
          overflow: 'hidden',
          boxShadow: shadows.object,
          transform: isPressed
            ? 'translateY(2px) scale(0.996)'
            : isHover
              ? 'translateY(-6px) scale(1.004)'
              : 'none',
          transition: `transform ${durations.hover}ms ${easing.soft}, filter ${durations.hover}ms ${easing.soft}`,
          filter: `drop-shadow(${isHover ? '0 34px 62px rgba(0,0,0,0.54)' : '0 22px 48px rgba(0,0,0,0.46)'})`,
        }}
      >
        <Box
          component="img"
          src={filmCanisterImage}
          alt=""
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '18% center',
            display: 'block',
            filter: 'grayscale(100%) contrast(1.05)',
            transform: 'scale(1.04)',
            transformOrigin: 'center',
            opacity: isOpenVisual ? 0 : 1,
            transition: openTransition,
          }}
        />
        <Box
          component="img"
          src={filmStripImage}
          alt="Opened Signal Lost film canister with four record frames on a film strip"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: 'grayscale(100%) contrast(1.05)',
            opacity: isOpenVisual ? 1 : 0,
            transform: isOpenVisual ? 'translateX(0)' : 'translateX(-3%)',
            transition: openTransition,
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            left: '2.2%',
            bottom: '5.6%',
            px: 1.1,
            py: 0.8,
            bgcolor: colors.overlay,
            border: `1px solid ${colors.line}`,
            opacity: isOpenVisual ? 0 : 1,
            transition: openTransition,
          }}
        >
          <Typography sx={{ ...metaTextSx, color: colors.paper }}>135 / B&W</Typography>
          <Typography sx={{ ...metaTextSx, color: colors.muted, mt: 0.4 }}>{collection.title}</Typography>
        </Box>

        <Box
          aria-hidden={!isOpenVisual}
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: isOpenVisual ? 1 : 0,
            transition: openTransition,
            pointerEvents: isInteractive ? 'auto' : 'none',
          }}
        >
          {collection.records.map((record, index) => {
            const hotspot = filmRecordHotspots[index] ?? filmRecordHotspots[0];

            return (
              <ButtonBase
                key={record.id}
                onClick={() => onSelectRecord(record.id)}
                disabled={!isInteractive}
                aria-label={`${record.title} 프레임 열기`}
                data-film-record={record.id}
                sx={{
                  position: 'absolute',
                  left: toPercent(hotspot.left),
                  top: toPercent(hotspot.top),
                  width: toPercent(hotspot.width),
                  height: toPercent(hotspot.height),
                  overflow: 'hidden',
                  bgcolor: 'transparent',
                  transition: `transform ${durations.hover}ms ${easing.metal}, filter ${durations.hover}ms ${easing.metal}`,
                  filter: 'brightness(1)',
                  transformOrigin: 'center',
                  border: '1px solid transparent',
                  isolation: 'isolate',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    ...getFilmFrameBackgroundSx(index),
                    filter: 'grayscale(100%) contrast(1.06) brightness(1.04)',
                    opacity: 0,
                    transform: 'scale(1.01)',
                    transformOrigin: 'center',
                    transition: `opacity ${durations.hover}ms ${easing.metal}, transform ${durations.hover}ms ${easing.metal}, filter ${durations.hover}ms ${easing.metal}, box-shadow ${durations.hover}ms ${easing.metal}`,
                    boxShadow: 'inset 0 0 0 0 rgba(232,223,207,0)',
                    pointerEvents: 'none',
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(232,223,207,0.05), transparent 28%, transparent 74%, rgba(8,7,6,0.2))',
                    opacity: 0,
                    transition: `opacity ${durations.hover}ms ${easing.metal}`,
                    pointerEvents: 'none',
                    zIndex: 1,
                  },
                  '&:hover, &:focus-visible': {
                    transform: 'scale(1.01)',
                    filter: 'brightness(1.03)',
                    outline: 'none',
                    zIndex: 2,
                    borderColor: 'rgba(232,223,207,0.26)',
                  },
                  '&:hover::before, &:focus-visible::before, &:active::before': {
                    opacity: 1,
                  },
                  '&:hover::after, &:focus-visible::after, &:active::after': {
                    opacity: 1,
                    transform: 'scale(1.12)',
                    filter: 'grayscale(100%) contrast(1.16) brightness(1.13)',
                    boxShadow: 'inset 0 0 0 1px rgba(232,223,207,0.18)',
                  },
                }}
              />
            );
          })}
        </Box>
        <ObjectHitLayer
          label={`${collection.objectLabel} 열기 — ${collection.title}`}
          isOpenVisual={isOpenVisual}
          onOpen={onOpen}
          onHoverStart={onHoverStart}
          onHoverEnd={onHoverEnd}
          hitAreaSx={{
            left: { xs: '4%', md: '6%' },
            top: { xs: '10%', md: '12%' },
            right: 'auto',
            bottom: 'auto',
            width: { xs: '38%', md: '30%' },
            height: { xs: '78%', md: '74%' },
          }}
        />
      </Box>
    </Box>
  );
}

export default FilmCanisterObject;
