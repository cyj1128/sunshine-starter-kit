import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, durations, easing, fonts, metaTextSx, radii } from './archiveTokens';

/**
 * RecordListFallback 컴포넌트
 *
 * 모바일 공용 기록물 브라우저. objects/*.yaml responsive.mobile 규칙에 따라
 * 복잡한 3D 브라우저 대신 세로 리스트로 기록물을 선택한다.
 *
 * Props:
 * @param {Array} records - 기록물 배열 [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 (recordId) [Required]
 * @param {boolean} isInteractive - opening 완료 후에만 true (클릭 잠금) [Required]
 *
 * Example usage:
 * <RecordListFallback records={collection.records} onSelectRecord={selectRecord} isInteractive />
 */
function RecordListFallback({ records, onSelectRecord, isInteractive }) {
  return (
    <Box
      component="ul"
      sx={{
        m: 0,
        p: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 1,
        opacity: isInteractive ? 1 : 0,
        transform: isInteractive ? 'translateY(0)' : 'translateY(10px)',
        transition: `opacity ${durations.modalIn}ms ${easing.soft}, transform ${durations.modalIn}ms ${easing.soft}`,
        pointerEvents: isInteractive ? 'auto' : 'none',
      }}
    >
      {records.map((record, index) => (
        <Box component="li" key={record.id}>
          <ButtonBase
            onClick={() => onSelectRecord(record.id)}
            disabled={!isInteractive}
            aria-label={`${record.title} 기록 열기`}
            sx={{
              width: '100%',
              justifyContent: 'flex-start',
              gap: 2,
              px: 2,
              py: 1.5,
              textAlign: 'left',
              bgcolor: colors.surface,
              border: `1px solid ${colors.line}`,
              borderRadius: radii.record,
              transition: `transform ${durations.hover}ms ${easing.soft}`,
              '&:hover': { transform: 'translateY(-2px)' },
              '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '2px' },
            }}
          >
            <Typography sx={{ ...metaTextSx, color: colors.muted }}>
              {String(index + 1).padStart(2, '0')}
            </Typography>
            <Typography
              sx={{
                flex: 1,
                fontFamily: fonts.display,
                fontSize: '1.05rem',
                color: colors.paper,
              }}
            >
              {record.title}
            </Typography>
            <Typography sx={{ ...metaTextSx, color: colors.muted }}>{record.type}</Typography>
          </ButtonBase>
        </Box>
      ))}
    </Box>
  );
}

export default RecordListFallback;
