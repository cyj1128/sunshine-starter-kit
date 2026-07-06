import Box from '@mui/material/Box';

import { colors } from './archiveTokens';

const baseSx = {
  border: `1px solid ${colors.line}`,
  bgcolor: 'rgba(232,223,207,0.06)',
};

/** objectType 별 닫힌 오브젝트 미니어처 (CSS 셰이프) */
const glyphSx = {
  'book': {
    ...baseSx,
    width: 52,
    height: 68,
    borderRadius: '1px 5px 5px 1px',
    backgroundImage: 'linear-gradient(90deg, rgba(232,223,207,0.3), transparent 12%)',
  },
  'film': {
    ...baseSx,
    width: 62,
    height: 62,
    borderRadius: '50%',
    backgroundImage: 'radial-gradient(circle at 50% 50%, transparent 42%, rgba(232,223,207,0.22) 44%, transparent 47%)',
  },
  'blueprint-case': {
    ...baseSx,
    width: 78,
    height: 34,
    borderRadius: '6px',
    position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      top: -7,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 26,
      height: 7,
      borderRadius: '4px 4px 0 0',
      border: `1px solid ${colors.line}`,
      borderBottom: 'none',
    },
  },
  'envelope': {
    ...baseSx,
    width: 74,
    height: 48,
    borderRadius: '2px',
    backgroundImage:
      'linear-gradient(115deg, rgba(232,223,207,0.16) 0 49.6%, transparent 50%), linear-gradient(245deg, rgba(232,223,207,0.16) 0 49.6%, transparent 50%)',
    backgroundSize: '50% 62%, 50% 62%',
    backgroundPosition: 'left top, right top',
    backgroundRepeat: 'no-repeat',
  },
  'map-tube': {
    ...baseSx,
    width: 84,
    height: 22,
    borderRadius: '999px',
    backgroundImage: 'linear-gradient(90deg, transparent 82%, rgba(232,223,207,0.28) 84%)',
  },
  'frame': {
    width: 60,
    height: 48,
    border: `4px solid rgba(232,223,207,0.4)`,
    outline: `1px solid ${colors.line}`,
    bgcolor: 'rgba(232,223,207,0.1)',
  },
};

/**
 * ObjectGlyph 컴포넌트
 *
 * CollectionIndex 카드에서 쓰는 닫힌 오브젝트 미니어처.
 * 에셋 없이 CSS 셰이프로 오브젝트 종류를 암시한다.
 *
 * Props:
 * @param {string} objectType - 'book' | 'film' | 'blueprint-case' | 'envelope' | 'map-tube' | 'frame' [Required]
 *
 * Example usage:
 * <ObjectGlyph objectType="envelope" />
 */
function ObjectGlyph({ objectType }) {
  return <Box aria-hidden sx={glyphSx[objectType] ?? glyphSx.book} />;
}

export default ObjectGlyph;
