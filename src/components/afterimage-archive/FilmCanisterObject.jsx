import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import filmCanisterImage from '../../../img/2/2-canister.png';
import { filmFrameTrackSegments, filmStripOpenImage, filmStripTrack, getFilmFrameBackgroundSx } from './filmRecordFrames';
import ObjectHitLayer from './ObjectHitLayer';
import { colors, durations, easing, metaTextSx, shadows } from './archiveTokens';

const toPercent = (value) => `${value}%`;
const trackUnitTotal = filmFrameTrackSegments.reduce((sum, segment) => sum + segment.width + segment.gapAfter, 0);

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
  isMobile,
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
          src={filmStripOpenImage}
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
            left: { xs: '27.8%', md: toPercent(filmStripTrack.left) },
            top: toPercent(filmStripTrack.top),
            width: { xs: '55%', sm: '61%', md: toPercent(filmStripTrack.width) },
            height: toPercent(filmStripTrack.height),
            opacity: isOpenVisual ? 1 : 0,
            transition: openTransition,
            pointerEvents: isInteractive ? 'auto' : 'none',
            overflowX: 'auto',
            overflowY: 'hidden',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            cursor: isInteractive && isMobile ? 'grab' : 'default',
            '&::-webkit-scrollbar': { display: 'none' },
            '&::after': {
              content: isMobile ? '"SWIPE →"' : '""',
              position: 'sticky',
              right: 10,
              bottom: 8,
              float: 'right',
              zIndex: 4,
              px: 0.9,
              py: 0.35,
              bgcolor: 'rgba(8,7,6,0.72)',
              border: `1px solid ${colors.line}`,
              color: colors.paper,
              fontFamily: metaTextSx.fontFamily,
              fontSize: '0.55rem',
              letterSpacing: metaTextSx.letterSpacing,
              lineHeight: 1.2,
              opacity: isMobile ? 0.8 : 0,
              pointerEvents: 'none',
            },
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'stretch',
              width: { xs: '136%', sm: '126%', md: '100%' },
              height: '100%',
              gap: 0,
            }}
          >
            {collection.records.map((record, index) => {
              const segment = filmFrameTrackSegments[index] ?? filmFrameTrackSegments[0];
              const flexBasis = `${((segment.width + segment.gapAfter) / trackUnitTotal) * 100}%`;
              const frameWidth = `${(segment.width / (segment.width + segment.gapAfter || segment.width)) * 100}%`;

              return (
                <Box
                  key={record.id}
                  sx={{
                    flex: `0 0 ${flexBasis}`,
                    height: '100%',
                    pr: index < collection.records.length - 1 ? `${(segment.gapAfter / (segment.width + segment.gapAfter || segment.width)) * 100}%` : 0,
                    boxSizing: 'border-box',
                  }}
                >
                  <ButtonBase
                    onClick={() => onSelectRecord(record.id)}
                    disabled={!isInteractive}
                    aria-label={`${record.title} 프레임 열기`}
                    data-film-record={record.id}
                    sx={{
                      position: 'relative',
                      width: frameWidth,
                      height: '100%',
                      overflow: 'hidden',
                      bgcolor: 'transparent',
                      transition: `transform ${durations.hover}ms ${easing.metal}, filter ${durations.hover}ms ${easing.metal}`,
                      filter: 'brightness(1)',
                      transformOrigin: 'center',
                      border: '1px solid transparent',
                      isolation: 'isolate',
                      touchAction: 'pan-x',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        ...getFilmFrameBackgroundSx(index),
                        filter: 'grayscale(100%) contrast(1.06) brightness(1.04)',
                        opacity: 1,
                        transform: 'scale(1)',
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
                        transform: 'scale(1.008)',
                        filter: 'brightness(1.03)',
                        outline: 'none',
                        zIndex: 2,
                        borderColor: 'rgba(232,223,207,0.26)',
                      },
                      '&:hover::before, &:focus-visible::before, &:active::before': {
                        opacity: 1,
                      },
                      '&:hover::after, &:focus-visible::after, &:active::after': {
                        transform: 'scale(1.11)',
                        filter: 'grayscale(100%) contrast(1.16) brightness(1.13)',
                        boxShadow: 'inset 0 0 0 1px rgba(232,223,207,0.18)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        display: 'grid',
                        placeItems: 'center',
                        zIndex: 2,
                        pointerEvents: 'none',
                        textAlign: 'center',
                        px: 1,
                      }}
                    >
                      <Box>
                        <Typography sx={{ ...metaTextSx, color: colors.paper, fontSize: '0.74rem', mb: 0.4 }}>
                          {String(index + 1).padStart(2, '0')}
                        </Typography>
                        <Typography sx={{ ...metaTextSx, color: colors.paper, fontSize: '0.72rem' }}>
                          {record.title}
                        </Typography>
                      </Box>
                    </Box>
                    <Typography
                      sx={{
                        ...metaTextSx,
                        position: 'absolute',
                        right: 8,
                        bottom: 6,
                        zIndex: 2,
                        color: colors.paper,
                        opacity: 0.88,
                        pointerEvents: 'none',
                        fontSize: '0.54rem',
                      }}
                    >
                      SL-{String(index + 1).padStart(3, '0')}
                    </Typography>
                  </ButtonBase>
                </Box>
              );
            })}
          </Box>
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
