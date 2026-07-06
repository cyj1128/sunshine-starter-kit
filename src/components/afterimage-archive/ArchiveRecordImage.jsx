import Box from '@mui/material/Box';

/**
 * 에셋이 없을 때 레이아웃을 유지하는 중립 placeholder (점 그리드 SVG data URI)
 * 07_ASSET_MANIFEST.json rule: 최종 경로는 유지하고 placeholder 를 우선 사용한다.
 */
const placeholderImage =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"%3E%3Crect width="800" height="600" fill="%23e8dfcf"/%3E%3Cpath d="M0 300h800M400 0v600" stroke="%2327231b" stroke-opacity=".2"/%3E%3Ccircle cx="400" cy="300" r="86" fill="none" stroke="%2327231b" stroke-opacity=".35"/%3E%3Ctext x="400" y="306" text-anchor="middle" font-family="monospace" font-size="15" letter-spacing="3" fill="%2327231b" fill-opacity=".6"%3ERECORD IMAGE%3C/text%3E%3C/svg%3E';

/**
 * ArchiveRecordImage 컴포넌트
 *
 * 기록물 이미지. 원본 에셋 경로를 그대로 사용하되, 로드 실패 시
 * 레이아웃이 깨지지 않도록 중립 placeholder 로 대체한다.
 *
 * Props:
 * @param {string} src - 이미지 경로 [Required]
 * @param {string} alt - 대체 텍스트 [Required]
 * @param {object} sx - 추가 MUI sx 스타일 [Optional]
 *
 * Example usage:
 * <ArchiveRecordImage src={record.image} alt={record.title} />
 */
function ArchiveRecordImage({ src, alt, sx }) {
  return (
    <Box
      component="img"
      src={src || placeholderImage}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = placeholderImage;
      }}
      sx={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'grayscale(100%) contrast(1.06)',
        ...sx,
      }}
    />
  );
}

export default ArchiveRecordImage;
