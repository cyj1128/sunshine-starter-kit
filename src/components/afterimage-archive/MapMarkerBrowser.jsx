import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, durations, easing, metaTextSx } from './archiveTokens';

/**
 * MapMarkerBrowser 컴포넌트
 *
 * 펼쳐진 지도 위 위치 마커 레이어. objects/map-tube.yaml:
 * markers appear with delay — 지도가 다 풀린 뒤 순차적으로 나타난다.
 *
 * Props:
 * @param {Array} records - 위치 기록물 배열 (position.x/y 는 % 좌표) [Required]
 * @param {function} onSelectRecord - 기록물 선택 핸들러 (recordId) [Required]
 * @param {boolean} isInteractive - opening 완료 후에만 true [Required]
 *
 * Example usage:
 * <MapMarkerBrowser records={collection.records} onSelectRecord={selectRecord} isInteractive />
 */
function MapMarkerBrowser({ records, onSelectRecord, isInteractive }) {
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
            transform: 'translate(-50%, -100%)',
            flexDirection: 'column',
            gap: 0.25,
            p: 0.75,
            opacity: isInteractive ? 1 : 0,
            transition: `opacity ${durations.modalIn}ms ${easing.metal} ${240 + index * 110}ms`,
            pointerEvents: isInteractive ? 'auto' : 'none',
            '&:hover [data-map-pin]': { transform: 'translateY(-3px)' },
            '&:focus-visible': { outline: `1px solid ${colors.ink}`, outlineOffset: '2px' },
          }}
        >
          <Box
            data-map-pin
            sx={{
              width: 15,
              height: 15,
              bgcolor: colors.ink,
              clipPath: 'polygon(50% 100%, 0 32%, 14% 10%, 50% 0, 86% 10%, 100% 32%)',
              transition: `transform ${durations.hover}ms ${easing.soft}`,
            }}
          />
          <Typography
            sx={{
              ...metaTextSx,
              color: colors.ink,
              bgcolor: 'rgba(232,223,207,0.82)',
              px: 0.6,
              lineHeight: 1.6,
            }}
          >
            {String(index + 1).padStart(2, '0')} {record.title}
          </Typography>
        </ButtonBase>
      ))}
    </Box>
  );
}

export default MapMarkerBrowser;
