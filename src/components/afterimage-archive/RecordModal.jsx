import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';

import ArchiveRecordImage from './ArchiveRecordImage';
import { colors, durations, easing, fonts, layout, metaTextSx, radii, shadows } from './archiveTokens';
import { getFilmFrameBackgroundSx } from './filmRecordFrames';

const variantStyles = {
  dark: {
    bgcolor: colors.surface,
    color: colors.paper,
    mutedColor: colors.muted,
    lineColor: colors.line,
  },
  paper: {
    bgcolor: colors.paper,
    color: colors.ink,
    mutedColor: '#6d6455',
    lineColor: 'rgba(39,35,27,0.25)',
  },
};

function FooterButton({ label, onClick, isDisabled, palette }) {
  return (
    <ButtonBase
      onClick={onClick}
      disabled={isDisabled}
      aria-label={label}
      sx={{
        ...metaTextSx,
        px: 1.75,
        py: 1,
        color: palette.color,
        border: `1px solid ${palette.lineColor}`,
        borderRadius: '2px',
        opacity: isDisabled ? 0.35 : 1,
        transition: `opacity ${durations.hover}ms ${easing.soft}`,
        '&:hover': { bgcolor: 'rgba(127,127,127,0.12)' },
        '&:focus-visible': { outline: `1px solid ${palette.color}`, outlineOffset: '2px' },
      }}
    >
      {label}
    </ButtonBase>
  );
}

/**
 * RecordModal 컴포넌트 — 공유 Modal Reader
 *
 * 컬렉션마다 시각 테마(variant)와 본문 우선순위(contentLayout)만 바뀌고
 * backdrop / header / body / footer 구조는 동일하다 (02_ARCHIVE_PATTERN.md).
 * 닫기: ESC, close button, backdrop click 모두 지원.
 *
 * Props:
 * @param {object} record - 표시할 기록물 데이터 (id, title, type, body, image, meta) [Required]
 * @param {object} collection - 소속 컬렉션 데이터 (title, records) [Required]
 * @param {boolean} isOpen - 모달 표시 여부 [Required]
 * @param {function} onClose - 모달 닫기 핸들러 [Required]
 * @param {function} onPrev - 이전 기록물 이동 핸들러 [Optional]
 * @param {function} onNext - 다음 기록물 이동 핸들러 [Optional]
 * @param {string} variant - 시각 테마 'dark' | 'paper' [Optional, 기본값: 'dark']
 * @param {string} contentLayout - 본문 우선순위 'mixed' | 'text-first' | 'image-first' [Optional, 기본값: 'mixed']
 *
 * Example usage:
 * <RecordModal record={record} collection={collection} isOpen onClose={close} />
 */
function RecordModal({
  record,
  collection,
  isOpen,
  onClose,
  onPrev,
  onNext,
  variant = 'dark',
  contentLayout = 'mixed',
}) {
  const palette = variantStyles[variant] ?? variantStyles.dark;
  const records = collection?.records ?? [];
  const recordIndex = records.findIndex((item) => item.id === record?.id);
  const indexLabel =
    recordIndex >= 0
      ? `${String(recordIndex + 1).padStart(2, '0')} / ${String(records.length).padStart(2, '0')}`
      : '— / —';
  const hasPrev = recordIndex > 0;
  const hasNext = recordIndex >= 0 && recordIndex < records.length - 1;
  const isTextFirst = contentLayout === 'text-first';
  const showImage = !isTextFirst || Boolean(record?.image);
  const isFilmFrameCrop = record?.imagePresentation === 'film-frame-crop' && typeof record?.frameIndex === 'number';

  const imageBlock = record && showImage && (
    <Box
      sx={{
        aspectRatio: isTextFirst ? '16 / 7' : '4 / 3',
        maxHeight: isTextFirst ? 180 : 380,
        overflow: 'hidden',
        border: `1px solid ${palette.lineColor}`,
      }}
    >
      {isFilmFrameCrop ? (
        <Box
          role="img"
          aria-label={record.title}
          sx={{
            width: '100%',
            height: '100%',
            ...getFilmFrameBackgroundSx(record.frameIndex),
            backgroundColor: colors.bg,
            filter: 'grayscale(100%) contrast(1.14) brightness(1.08)',
            transform: 'scale(1.035)',
            transformOrigin: 'center',
          }}
        />
      ) : (
        <ArchiveRecordImage src={record.image} alt={record.title} />
      )}
    </Box>
  );

  const textBlock = record && (
    <Box>
      <Typography
        sx={{
          fontFamily: isTextFirst ? fonts.display : fonts.body,
          fontSize: isTextFirst ? '1.2rem' : '0.92rem',
          lineHeight: isTextFirst ? 1.85 : 1.75,
          color: palette.color,
          whiteSpace: 'pre-line',
          maxWidth: '58ch',
        }}
      >
        {record.body}
      </Typography>
      {record.caption && (
        <Typography
          sx={{
            mt: 1.5,
            fontFamily: fonts.mono,
            fontSize: '0.75rem',
            lineHeight: 1.6,
            color: palette.mutedColor,
            fontStyle: 'italic',
            maxWidth: '58ch',
          }}
        >
          {record.caption}
        </Typography>
      )}
      {record.meta && (
        <Box
          sx={{
            mt: 3,
            pt: 1.5,
            borderTop: `1px solid ${palette.lineColor}`,
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 3,
            rowGap: 0.5,
          }}
        >
          {Object.entries(record.meta).map(([key, value]) => (
            <Typography key={key} sx={{ ...metaTextSx, color: palette.mutedColor }}>
              {key} : {String(value)}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      aria-labelledby="archive-record-title"
      transitionDuration={{ enter: durations.modalIn, exit: durations.modalOut }}
      slotProps={{
        backdrop: {
          sx: {
            bgcolor: colors.overlay,
            backdropFilter: 'blur(9px)',
          },
        },
        paper: {
          sx: {
            width: '100%',
            maxWidth: layout.modalMaxWidth,
            bgcolor: palette.bgcolor,
            color: palette.color,
            borderRadius: radii.modal,
            boxShadow: shadows.modal,
            border: `1px solid ${palette.lineColor}`,
            backgroundImage: 'none',
          },
        },
      }}
    >
      <Box
        component="header"
        sx={{
          display: 'flex',
          alignItems: 'baseline',
          gap: 2,
          px: { xs: 2.5, sm: 4 },
          pt: { xs: 2.5, sm: 3 },
          pb: 1.75,
          borderBottom: `1px solid ${palette.lineColor}`,
        }}
      >
        <Typography
          id="archive-record-title"
          component="h2"
          sx={{
            flex: 1,
            fontFamily: fonts.display,
            fontSize: 'clamp(1.3rem, 2.6vw, 1.9rem)',
            lineHeight: 1.1,
            color: palette.color,
          }}
        >
          {record?.title}
        </Typography>
        <Typography sx={{ ...metaTextSx, color: palette.mutedColor }}>{indexLabel}</Typography>
        <Typography sx={{ ...metaTextSx, color: palette.mutedColor }}>{collection?.title}</Typography>
      </Box>

      <Box
        sx={{
          px: { xs: 2.5, sm: 4 },
          py: { xs: 2.5, sm: 3.5 },
          overflowY: 'auto',
          display: contentLayout === 'mixed' ? 'grid' : 'flex',
          flexDirection: 'column',
          gridTemplateColumns: contentLayout === 'mixed' ? { xs: '1fr', sm: '1.1fr 1fr' } : undefined,
          gap: 3,
        }}
      >
        {contentLayout === 'text-first' ? (
          <>
            {textBlock}
            {imageBlock}
          </>
        ) : (
          <>
            {imageBlock}
            {textBlock}
          </>
        )}
      </Box>

      <Box
        component="footer"
        sx={{
          display: 'flex',
          gap: 1.25,
          px: { xs: 2.5, sm: 4 },
          py: 2,
          borderTop: `1px solid ${palette.lineColor}`,
        }}
      >
        <FooterButton label="← Previous" onClick={onPrev} isDisabled={!hasPrev || !onPrev} palette={palette} />
        <FooterButton label="Next →" onClick={onNext} isDisabled={!hasNext || !onNext} palette={palette} />
        <Box sx={{ flex: 1 }} />
        <FooterButton label="Close ✕" onClick={onClose} palette={palette} />
      </Box>
    </Dialog>
  );
}

export default RecordModal;
