import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, durations, easing, fonts, metaTextSx } from './archiveTokens';

/**
 * BookPageBrowser 컴포넌트
 *
 * 펼쳐진 책 안의 목차(Table of Contents) 브라우저.
 * 각 항목은 페이지 기록물이며 클릭 시 RecordModal 로 열린다.
 *
 * Props:
 * @param {Array} records - 페이지 기록물 배열 [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 (recordId) [Required]
 * @param {boolean} isInteractive - opening 완료 후에만 true [Required]
 *
 * Example usage:
 * <BookPageBrowser records={collection.records} onSelectRecord={selectRecord} isInteractive />
 */
function BookPageBrowser({ records, onSelectRecord, isInteractive }) {
  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: { xs: 2, md: 3 },
        opacity: isInteractive ? 1 : 0,
        transition: `opacity ${durations.modalIn}ms ${easing.paper} 120ms`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      <Typography sx={{ ...metaTextSx, color: '#6d6455', mb: 1.5 }}>Table of Contents</Typography>
      <Box
        component="ol"
        sx={{
          m: 0,
          p: 0,
          listStyle: 'none',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          borderTop: '1px solid rgba(39,35,27,0.3)',
          overflowY: 'auto',
        }}
      >
        {records.map((record, index) => (
          <Box component="li" key={record.id}>
            <ButtonBase
              onClick={() => onSelectRecord(record.id)}
              disabled={!isInteractive}
              aria-label={`${record.title} 페이지 읽기`}
              sx={{
                width: '100%',
                display: 'grid',
                gridTemplateColumns: '2.4rem 1fr auto',
                alignItems: 'baseline',
                gap: 1.5,
                py: 1.4,
                px: 0.5,
                textAlign: 'left',
                borderBottom: '1px dotted rgba(39,35,27,0.35)',
                transition: `background-color ${durations.hover}ms ${easing.soft}`,
                '&:hover': { bgcolor: 'rgba(39,35,27,0.06)' },
                '&:focus-visible': { outline: `1px solid ${colors.ink}`, outlineOffset: '-1px' },
              }}
            >
              <Typography sx={{ ...metaTextSx, color: '#6d6455' }}>
                {String(index + 1).padStart(2, '0')}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.display,
                  fontSize: 'clamp(1rem, 1.8vw, 1.3rem)',
                  lineHeight: 1.2,
                  color: colors.ink,
                }}
              >
                {record.title}
              </Typography>
              <Typography sx={{ ...metaTextSx, color: '#6d6455' }}>
                p.{String((index + 1) * 4).padStart(3, '0')}
              </Typography>
            </ButtonBase>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default BookPageBrowser;
