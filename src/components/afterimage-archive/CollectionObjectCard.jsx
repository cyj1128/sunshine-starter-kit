import { Link as RouterLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import ObjectGlyph from './ObjectGlyph';
import { colors, durations, easing, fonts, metaTextSx, radii, shadows } from './archiveTokens';

/**
 * CollectionObjectCard 컴포넌트
 *
 * CollectionIndex 의 오브젝트 진입 카드.
 * hover 시 미세한 lift 피드백(objects/*.yaml hover 규칙) 후
 * 클릭하면 해당 컬렉션 상세 페이지로 이동한다.
 *
 * Props:
 * @param {object} collection - 컬렉션 데이터 (slug, title, objectType, objectLabel, description, records) [Required]
 * @param {number} index - 목록 순번 (01~06 표기용) [Required]
 *
 * Example usage:
 * <CollectionObjectCard collection={collection} index={0} />
 */
function CollectionObjectCard({ collection, index }) {
  return (
    <ButtonBase
      component={RouterLink}
      to={`/collections/${collection.slug}`}
      aria-label={`${collection.title} 컬렉션 열기 — ${collection.objectLabel}`}
      sx={{
        width: '100%',
        height: '100%',
        flexDirection: 'column',
        alignItems: 'stretch',
        textAlign: 'left',
        bgcolor: colors.surface,
        border: `1px solid ${colors.line}`,
        borderRadius: radii.object,
        overflow: 'hidden',
        transition: `transform ${durations.hover}ms ${easing.soft}, box-shadow ${durations.hover}ms ${easing.soft}`,
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: shadows.object,
        },
        '&:hover [data-card-glyph]': { transform: 'translateY(-4px)' },
        '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '3px' },
      }}
    >
      {/* 오브젝트 미니어처 스테이지 */}
      <Box
        sx={{
          display: 'grid',
          placeItems: 'center',
          aspectRatio: '16 / 9',
          borderBottom: `1px solid ${colors.line}`,
          backgroundImage: 'radial-gradient(circle at 50% 28%, rgba(232,223,207,0.06), transparent 62%)',
        }}
      >
        <Box
          data-card-glyph
          sx={{
            transition: `transform ${durations.hover}ms ${easing.soft}`,
            filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.4))',
          }}
        >
          <ObjectGlyph objectType={collection.objectType} />
        </Box>
      </Box>

      <Box sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1, flex: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>
            {String(index + 1).padStart(2, '0')} / {collection.objectLabel}
          </Typography>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>
            {collection.records.length} records
          </Typography>
        </Box>
        <Typography
          sx={{
            fontFamily: fonts.display,
            fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
            lineHeight: 1.05,
            color: colors.paper,
          }}
        >
          {collection.title}
        </Typography>
        <Typography sx={{ fontSize: '0.8rem', lineHeight: 1.65, color: colors.muted, flex: 1 }}>
          {collection.description}
        </Typography>
        <Typography sx={{ ...metaTextSx, color: colors.paper, mt: 0.5 }}>Open the object →</Typography>
      </Box>
    </ButtonBase>
  );
}

export default CollectionObjectCard;
