import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import FrameAnnotationBrowser from './FrameAnnotationBrowser';
import ObjectHitLayer from './ObjectHitLayer';
import { colors, durations, easing, metaTextSx, shadows } from './archiveTokens';

/** 잔상 느낌의 흑백 추상 아트워크 (CSS 그라디언트 placeholder) */
const artworkBackground = [
  'radial-gradient(ellipse 60% 42% at 34% 38%, rgba(232,223,207,0.5), transparent 70%)',
  'radial-gradient(ellipse 40% 60% at 72% 62%, rgba(232,223,207,0.22), transparent 66%)',
  'linear-gradient(168deg, transparent 42%, rgba(232,223,207,0.12) 52%, transparent 60%)',
  'radial-gradient(circle at 50% 88%, rgba(14,13,11,0.7), transparent 55%)',
  'linear-gradient(180deg, #35302a, #191612)',
].join(', ');

/**
 * FrameObject 컴포넌트 — Echoes
 *
 * objects/frame.yaml: 카메라가 다가가듯 스테이지가 확대되고
 * (stageScale 1 → 1.18, imageScale 1 → 1.06) 초점이 선명해진 뒤
 * 주석 지점이 나타난다.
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
 * <FrameObject collection={collection} phase={state} ... />
 */
function FrameObject({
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
  const openTransition = `transform ${durations.openMedium}ms ${easing.soft}, filter ${durations.openMedium}ms ${easing.soft}`;
  const stageScale = isMobile ? 1.06 : 1.18;

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        /* 카메라 줌 — 스테이지 전체 확대 */
        transform: isOpenVisual ? `scale(${stageScale})` : 'scale(1)',
        transition: openTransition,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: 'min(84%, 360px)', md: 460 },
          aspectRatio: '4 / 3',
          maxHeight: '80%',
          p: { xs: 1.5, md: 2 },
          bgcolor: '#1c1914',
          border: `10px solid #0b0a08`,
          outline: `1px solid ${colors.line}`,
          boxShadow: shadows.object,
          transform: isPressed
            ? 'translateY(2px) scale(0.995)'
            : isHover
              ? 'translateY(-6px)'
              : 'none',
          transition: `transform ${durations.hover}ms ${easing.soft}`,
        }}
      >
        {/* 매트 + 아트워크 */}
        <Box
          aria-hidden
          sx={{
            position: 'relative',
            width: '100%',
            height: '100%',
            bgcolor: colors.paper,
            p: { xs: 1.25, md: 1.75 },
          }}
        >
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              height: '100%',
              overflow: 'hidden',
              backgroundImage: artworkBackground,
              /* 초점: 열리기 전엔 흐릿, 열리면 선명 + 이미지 확대 */
              filter: isOpenVisual ? 'blur(0px) contrast(1.05)' : 'blur(2.2px) contrast(0.96)',
              transform: isOpenVisual ? 'scale(1.06)' : 'scale(1)',
              transition: openTransition,
            }}
          >
            {!isMobile && (
              <FrameAnnotationBrowser
                records={collection.records}
                onSelectRecord={onSelectRecord}
                isInteractive={isInteractive}
              />
            )}
          </Box>
          <Typography
            sx={{
              ...metaTextSx,
              position: 'absolute',
              bottom: { xs: -2, md: 2 },
              left: '50%',
              transform: 'translateX(-50%)',
              color: '#6d6455',
              fontSize: '0.5rem',
              whiteSpace: 'nowrap',
            }}
          >
            {collection.title} · untitled afterimage · {collection.records.length} annotations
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

export default FrameObject;
