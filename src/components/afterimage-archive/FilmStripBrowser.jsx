import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, durations, easing, metaTextSx } from './archiveTokens';

/** 필름 스프로킷 홀 패턴 (상/하단) */
const sprocketPattern = {
  content: '""',
  position: 'absolute',
  left: 0,
  right: 0,
  height: 14,
  backgroundImage: `repeating-linear-gradient(90deg, transparent 0 10px, ${colors.bg} 10px 18px, transparent 18px 28px)`,
  backgroundSize: '28px 8px',
  backgroundRepeat: 'repeat-x',
  backgroundPosition: 'center',
};

/**
 * FilmStripBrowser 컴포넌트
 *
 * 필름통에서 나온 수평 필름 스트립 슬라이더.
 * 좌우 스크롤/드래그로 프레임을 탐색하고, 프레임 클릭 시 RecordModal 로 열린다.
 *
 * Props:
 * @param {Array} records - 프레임 기록물 배열 [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 (recordId) [Required]
 * @param {boolean} isInteractive - opening 완료 후에만 true [Required]
 *
 * Example usage:
 * <FilmStripBrowser records={collection.records} onSelectRecord={selectRecord} isInteractive />
 */
function FilmStripBrowser({ records, onSelectRecord, isInteractive }) {
  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'stretch',
        gap: 1,
        height: '100%',
        px: 3,
        py: '22px',
        overflowX: 'auto',
        overflowY: 'hidden',
        bgcolor: '#141210',
        '&::before': { ...sprocketPattern, top: 4 },
        '&::after': { ...sprocketPattern, bottom: 4 },
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      {records.map((record, index) => (
        <ButtonBase
          key={record.id}
          onClick={() => onSelectRecord(record.id)}
          disabled={!isInteractive}
          aria-label={`${record.title} 프레임 열기`}
          sx={{
            position: 'relative',
            flex: '0 0 auto',
            aspectRatio: '3 / 2',
            height: '100%',
            bgcolor: '#1f1c17',
            border: `1px solid ${colors.line}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.75,
            transition: `transform ${durations.hover}ms ${easing.metal}, filter ${durations.hover}ms ${easing.metal}`,
            filter: 'brightness(0.92)',
            '&:hover': { transform: 'scale(1.035)', filter: 'brightness(1.08)' },
            '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '2px' },
            backgroundImage:
              'radial-gradient(circle at 50% 42%, rgba(232,223,207,0.14), transparent 62%), linear-gradient(180deg, rgba(232,223,207,0.05), transparent 45%)',
          }}
        >
          <Typography sx={{ ...metaTextSx, fontSize: '0.9rem', color: colors.paper }}>
            {String(index + 1).padStart(2, '0')}
          </Typography>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>{record.title}</Typography>
          <Typography
            sx={{
              ...metaTextSx,
              position: 'absolute',
              bottom: 5,
              right: 8,
              fontSize: '0.52rem',
              color: colors.muted,
              opacity: 0.7,
            }}
          >
            SL-{String(index + 1).padStart(3, '0')}
          </Typography>
        </ButtonBase>
      ))}
    </Box>
  );
}

export default FilmStripBrowser;
