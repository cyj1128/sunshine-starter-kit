import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import LetterStackBrowser from './LetterStackBrowser';
import ObjectHitLayer from './ObjectHitLayer';
import { colors, durations, easing, fonts, metaTextSx } from './archiveTokens';

/**
 * EnvelopeObject 컴포넌트 — Departure
 *
 * objects/envelope.yaml + 04_OBJECT_DETAIL_SPECS.md Updated Final Logic:
 * 봉투 입구(flap)가 위로 회전해 열리고(flapRotateX 0 → -125deg),
 * 안의 편지 스택이 떠오른다(lettersTranslateY 18px → -8px).
 * 편지 클릭 시 텍스트 우선 paper 모달로 열린다.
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
 * <EnvelopeObject collection={collection} phase={state} ... />
 */
function EnvelopeObject({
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
  const envelopePaper = '#ddd2bd';

  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        perspective: isMobile ? 'none' : '1400px',
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: { xs: 'min(88%, 400px)', md: 480 },
          aspectRatio: '8 / 5',
          transform: isPressed
            ? 'translateY(2px) scale(0.99)'
            : isHover
              ? 'translateY(-7px)'
              : 'none',
          transition: `transform ${durations.hover}ms ${easing.soft}, filter ${durations.hover}ms ${easing.soft}`,
          filter: `drop-shadow(${isHover ? '0 30px 56px rgba(0,0,0,0.48)' : '0 20px 42px rgba(0,0,0,0.4)'})`,
          transformStyle: isMobile ? 'flat' : 'preserve-3d',
        }}
      >
        {/* 편지 스택 — 봉투 안에서 떠오름 */}
        <Box
          sx={{
            position: 'absolute',
            left: '-6%',
            right: '-6%',
            bottom: '30%',
            zIndex: 2,
            transform: isOpenVisual ? 'translateY(-8px)' : 'translateY(18px)',
            transition: openTransition,
          }}
        >
          {!isMobile && (
            <LetterStackBrowser
              records={collection.records}
              onSelectRecord={onSelectRecord}
              isInteractive={isInteractive}
            />
          )}
        </Box>

        {/* 봉투 몸통 */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            bgcolor: envelopePaper,
            borderRadius: '3px',
            border: '1px solid rgba(39,35,27,0.3)',
            overflow: 'hidden',
            /* 몸통의 좌우/하단 접힘 삼각형 */
            backgroundImage: [
              'linear-gradient(115deg, rgba(39,35,27,0.09) 0 28%, transparent 28.4%)',
              'linear-gradient(245deg, rgba(39,35,27,0.09) 0 28%, transparent 28.4%)',
              'linear-gradient(0deg, rgba(39,35,27,0.07) 0 34%, transparent 34.5%)',
              'linear-gradient(180deg, rgba(255,255,255,0.35), transparent 30%)',
            ].join(', '),
          }}
        >
          <Box sx={{ position: 'absolute', left: 18, bottom: 14 }}>
            <Typography sx={{ ...metaTextSx, color: '#6d6455' }}>To : Reader</Typography>
            <Typography sx={{ fontFamily: fonts.display, fontSize: '1.3rem', color: colors.ink, lineHeight: 1.15 }}>
              {collection.title}
            </Typography>
          </Box>
          <Typography
            sx={{
              ...metaTextSx,
              position: 'absolute',
              right: 16,
              top: 14,
              color: '#6d6455',
              border: '1px solid rgba(39,35,27,0.35)',
              px: 0.9,
              py: 0.5,
            }}
          >
            AIP · {collection.records.length} letters
          </Typography>
        </Box>

        {/* 봉투 플랩 (입구) */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '54%',
            zIndex: isOpenVisual ? 1 : 4,
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            bgcolor: isOpenVisual ? '#cfc3ab' : '#d5c9b2',
            border: '1px solid rgba(39,35,27,0.3)',
            transformOrigin: 'center top',
            transform: isOpenVisual
              ? isMobile
                ? 'translateY(-96%)'
                : 'rotateX(-125deg)'
              : 'rotateX(0deg)',
            transition: openTransition,
            backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.28), transparent 55%)',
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

export default EnvelopeObject;
