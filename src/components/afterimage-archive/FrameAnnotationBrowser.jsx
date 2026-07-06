import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, durations, easing, metaTextSx } from './archiveTokens';

/**
 * FrameAnnotationBrowser 컴포넌트
 *
 * 확대된 액자 속 이미지 위 주석(annotation) 지점 레이어.
 * objects/frame.yaml: annotation points appear — 줌 완료 후 주석 지점이 나타난다.
 *
 * Props:
 * @param {Array} records - 주석 기록물 배열 (position.x/y 는 % 좌표) [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 (recordId) [Required]
 * @param {boolean} isInteractive - opening 완료 후에만 true [Required]
 *
 * Example usage:
 * <FrameAnnotationBrowser records={collection.records} onSelectRecord={selectRecord} isInteractive />
 */
function FrameAnnotationBrowser({ records, onSelectRecord, isInteractive }) {
  return (
    <Box sx={{ position: 'absolute', inset: 0 }}>
      {records.map((record, index) => (
        <ButtonBase
          key={record.id}
          onClick={() => onSelectRecord(record.id)}
          disabled={!isInteractive}
          aria-label={`${record.title} 주석 열기`}
          sx={{
            position: 'absolute',
            left: `${record.position?.x ?? 50}%`,
            top: `${record.position?.y ?? 50}%`,
            transform: 'translate(-50%, -50%)',
            gap: 0.75,
            p: 0.75,
            opacity: isInteractive ? 1 : 0,
            transition: `opacity ${durations.modalIn}ms ${easing.soft} ${200 + index * 100}ms`,
            pointerEvents: isInteractive ? 'auto' : 'none',
            '&:hover [data-annotation-dot]': { transform: 'scale(1.3)' },
            '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '2px' },
          }}
        >
          <Box
            data-annotation-dot
            sx={{
              width: 22,
              height: 22,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              border: `1px solid ${colors.paper}`,
              bgcolor: 'rgba(14,13,11,0.55)',
              transition: `transform ${durations.hover}ms ${easing.soft}`,
            }}
          >
            <Typography sx={{ ...metaTextSx, fontSize: '0.56rem', color: colors.paper }}>
              {index + 1}
            </Typography>
          </Box>
        </ButtonBase>
      ))}
    </Box>
  );
}

export default FrameAnnotationBrowser;
