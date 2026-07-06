import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import BookPageBrowser from './BookPageBrowser';
import ObjectHitLayer from './ObjectHitLayer';
import { colors, durations, easing, fonts, metaTextSx, shadows } from './archiveTokens';

/**
 * BookObject 컴포넌트 — Last Summer
 *
 * objects/book.yaml: 표지가 Y축으로 회전해 조용히 펼쳐지고(coverRotateY 0 → -158deg),
 * 페이지 스택이 살짝 들리며(pageLift -8px), 열린 뒤 목차가 나타난다.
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
 * <BookObject collection={collection} phase={state} ... />
 */
function BookObject({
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
  const openTransition = `transform ${durations.openMedium}ms ${easing.paper}, opacity ${durations.openMedium}ms ${easing.paper}`;
  const coverTransform = isMobile
    ? isOpenVisual ? 'translateX(-14%) scaleX(0.06)' : 'none'
    : isOpenVisual ? 'rotateY(-158deg)' : 'rotateY(0deg)';

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        perspective: isMobile ? 'none' : '1800px',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: 'min(86%, 340px)', md: 400 },
          aspectRatio: '3 / 4',
          maxHeight: '86%',
          transformStyle: isMobile ? 'flat' : 'preserve-3d',
          transform: isPressed
            ? 'translateY(2px) scale(0.995)'
            : isHover
              ? 'translateY(-7px)'
              : 'none',
          transition: `transform ${durations.hover}ms ${easing.soft}`,
          filter: `drop-shadow(${isHover ? '0 34px 60px rgba(0,0,0,0.5)' : '0 22px 44px rgba(0,0,0,0.42)'})`,
        }}
      >
        {/* 페이지 스택 (열릴 때 미세하게 들림) */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            bgcolor: colors.paper,
            borderRadius: '2px 6px 6px 2px',
            boxShadow: shadows.paper,
            transform: isOpenVisual ? 'translateY(-8px)' : 'translateY(0)',
            transition: openTransition,
            backgroundImage:
              'linear-gradient(90deg, rgba(39,35,27,0.16), transparent 5%), repeating-linear-gradient(0deg, transparent 0 3px, rgba(39,35,27,0.045) 3px 4px)',
          }}
        />

        {/* 첫 페이지 — 목차 브라우저 */}
        <Box
          sx={{
            position: 'absolute',
            inset: '3% 2.5% 3% 4%',
            bgcolor: '#efe7d6',
            borderRadius: '1px',
            boxShadow: 'inset 14px 0 26px rgba(39,35,27,0.08)',
            transform: isOpenVisual ? 'translateY(-8px)' : 'translateY(0)',
            transition: openTransition,
          }}
        >
          <BookPageBrowser
            records={isMobile ? [] : collection.records}
            onSelectRecord={onSelectRecord}
            isInteractive={isInteractive && !isMobile}
          />
        </Box>

        {/* 표지 */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            p: 3,
            bgcolor: colors.ink,
            color: colors.paper,
            borderRadius: '2px 6px 6px 2px',
            border: `1px solid ${colors.line}`,
            transformOrigin: 'left center',
            backfaceVisibility: 'hidden',
            transform: coverTransform,
            transition: openTransition,
            opacity: isMobile && isOpenVisual ? 0 : 1,
            backgroundImage:
              'linear-gradient(90deg, rgba(232,223,207,0.12), transparent 4%), radial-gradient(circle at 30% 20%, rgba(232,223,207,0.05), transparent 55%)',
          }}
        >
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>AFTERIMAGE PRESS</Typography>
          <Box>
            <Typography sx={{ fontFamily: fonts.display, fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', lineHeight: 1.02 }}>
              {collection.title}
            </Typography>
            <Typography sx={{ ...metaTextSx, mt: 1.5, color: colors.muted }}>
              Collection · {collection.objectLabel}
            </Typography>
          </Box>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>
            {collection.records.length} records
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

export default BookObject;
