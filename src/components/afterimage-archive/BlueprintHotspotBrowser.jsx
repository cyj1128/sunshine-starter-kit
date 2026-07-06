import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, durations, easing, metaTextSx } from './archiveTokens';

/**
 * BlueprintHotspotBrowser 컴포넌트
 *
 * 펼쳐진 도면 위 hotspot 레이어. 08_IMPLEMENTATION_NOTES.md:
 * hotspot 은 도면 opening 모션이 끝나기 전에는 나타나지 않으며,
 * 클릭 시 해당 위치 기록이 모달로 열린다.
 *
 * Props:
 * @param {Array} records - hotspot 기록물 배열 (position.x/y 는 % 좌표) [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 (recordId) [Required]
 * @param {boolean} isInteractive - opening 완료 후에만 true [Required]
 *
 * Example usage:
 * <BlueprintHotspotBrowser records={collection.records} onSelectRecord={selectRecord} isInteractive />
 */
function BlueprintHotspotBrowser({ records, onSelectRecord, isInteractive }) {
  return (
    <Box sx={{ position: 'absolute', inset: 0 }}>
      {records.map((record, index) => (
        <ButtonBase
          key={record.id}
          onClick={() => onSelectRecord(record.id)}
          disabled={!isInteractive}
          aria-label={`${record.title} 위치 기록 열기`}
          sx={{
            position: 'absolute',
            left: `${record.position?.x ?? 50}%`,
            top: `${record.position?.y ?? 50}%`,
            transform: 'translate(-50%, -50%)',
            flexDirection: 'column',
            gap: 0.5,
            p: 1,
            /* hotspot 은 map settle 이후 순차 등장 */
            opacity: isInteractive ? 1 : 0,
            transition: `opacity ${durations.modalIn}ms ${easing.physical} ${180 + index * 90}ms`,
            pointerEvents: isInteractive ? 'auto' : 'none',
            '&:hover [data-hotspot-dot]': { transform: 'scale(1.45)' },
            '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '2px' },
          }}
        >
          <Box
            data-hotspot-dot
            sx={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              border: `1px solid ${colors.paper}`,
              bgcolor: 'rgba(232,223,207,0.18)',
              boxShadow: '0 0 0 5px rgba(232,223,207,0.09)',
              transition: `transform ${durations.hover}ms ${easing.soft}`,
            }}
          />
          <Typography sx={{ ...metaTextSx, color: colors.paper, textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>
            {String(index + 1).padStart(2, '0')} · {record.title}
          </Typography>
        </ButtonBase>
      ))}
    </Box>
  );
}

export default BlueprintHotspotBrowser;
