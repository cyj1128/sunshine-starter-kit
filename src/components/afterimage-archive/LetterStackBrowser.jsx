import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, durations, easing, fonts, metaTextSx, shadows } from './archiveTokens';

const letterTilts = [-2.4, 1.6, -0.8, 2.2, -1.4, 0.9];

/**
 * LetterStackBrowser 컴포넌트
 *
 * 열린 봉투 안 텍스트 기록물 스택. 08_IMPLEMENTATION_NOTES.md:
 * 편지지/메모/영수증 같은 얇은 종이 레이어로 보이고,
 * 클릭하면 텍스트 우선 paper 모달 리더로 열린다.
 *
 * Props:
 * @param {Array} records - 편지 기록물 배열 [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 (recordId) [Required]
 * @param {boolean} isInteractive - opening 완료 후에만 true [Required]
 *
 * Example usage:
 * <LetterStackBrowser records={collection.records} onSelectRecord={selectRecord} isInteractive />
 */
function LetterStackBrowser({ records, onSelectRecord, isInteractive }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'flex-end',
        gap: 1.5,
        opacity: isInteractive ? 1 : 0,
        transition: `opacity ${durations.modalIn}ms ${easing.paper} 140ms`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      {records.map((record, index) => (
        <ButtonBase
          key={record.id}
          onClick={() => onSelectRecord(record.id)}
          disabled={!isInteractive}
          aria-label={`${record.title} 편지 읽기`}
          sx={{
            width: { xs: 132, md: 158 },
            aspectRatio: '3 / 4',
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            gap: 1,
            p: 1.5,
            textAlign: 'left',
            bgcolor: colors.paper,
            color: colors.ink,
            borderRadius: '2px',
            boxShadow: shadows.paper,
            transform: `rotate(${letterTilts[index % letterTilts.length]}deg) translateY(${(index % 3) * 4}px)`,
            transition: `transform ${durations.hover}ms ${easing.paper}, box-shadow ${durations.hover}ms ${easing.paper}`,
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent 0 21px, rgba(39,35,27,0.14) 21px 22px), linear-gradient(180deg, rgba(39,35,27,0.05), transparent 20%)',
            backgroundPosition: '0 44px, 0 0',
            '&:hover': {
              transform: 'rotate(0deg) translateY(-10px)',
              boxShadow: '0 26px 60px rgba(0,0,0,0.4)',
            },
            '&:focus-visible': { outline: `1px solid ${colors.ink}`, outlineOffset: '3px' },
          }}
        >
          <Typography sx={{ ...metaTextSx, color: '#6d6455' }}>
            {String(index + 1).padStart(2, '0')} / {record.type}
          </Typography>
          <Typography sx={{ fontFamily: fonts.display, fontSize: '1.02rem', lineHeight: 1.1 }}>
            {record.title}
          </Typography>
          <Typography
            sx={{
              fontFamily: fonts.display,
              fontStyle: 'italic',
              fontSize: '0.7rem',
              lineHeight: 1.55,
              color: '#55503f',
              display: '-webkit-box',
              WebkitLineClamp: 4,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {record.body}
          </Typography>
        </ButtonBase>
      ))}
    </Box>
  );
}

export default LetterStackBrowser;
