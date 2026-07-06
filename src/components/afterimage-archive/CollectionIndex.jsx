import { Link as RouterLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import { collectionOrder } from '../../data/afterimage';
import CollectionObjectCard from './CollectionObjectCard';
import { colors, fonts, layout, metaTextSx } from './archiveTokens';

/**
 * CollectionIndex 컴포넌트 — /collections
 *
 * Hero 이후 여섯 개 오브젝트 진입 그리드 (02_ROUTE_MAP.json).
 * 각 카드는 컬렉션 상세 페이지로 연결된다.
 *
 * Props: 없음 (데이터는 src/data/afterimage 레지스트리에서 로드)
 *
 * Example usage:
 * <Route path="/collections" element={<CollectionIndex />} />
 */
function CollectionIndex() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: colors.bg, color: colors.paper }}>
      <Box sx={{ maxWidth: layout.maxWidth, mx: 'auto', px: { xs: 2.5, md: 4 }, py: { xs: 3, md: 5 } }}>
        {/* 상단 메타 내비게이션 */}
        <Box
          component="header"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 2,
            pb: 2,
            borderBottom: `1px solid ${colors.line}`,
          }}
        >
          <Link
            component={RouterLink}
            to="/"
            underline="none"
            sx={{ ...metaTextSx, color: colors.muted, '&:hover': { color: colors.paper } }}
          >
            ← AFTERIMAGE PRESS
          </Link>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>
            Collection Index · {collectionOrder.length} objects
          </Typography>
        </Box>

        {/* 타이틀 */}
        <Box sx={{ py: { xs: 4, md: 6 } }}>
          <Typography
            component="h1"
            sx={{
              fontFamily: fonts.display,
              fontSize: 'clamp(2.4rem, 5.4vw, 4.6rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.03em',
              maxWidth: '14ch',
            }}
          >
            Six objects, waiting to be opened.
          </Typography>
          <Typography sx={{ mt: 2.5, maxWidth: '46ch', fontSize: '0.88rem', lineHeight: 1.7, color: colors.muted }}>
            물건을 열어 기록을 발견한다. 각 오브젝트는 고유한 방식으로 열리고,
            안에 담긴 기록물은 모달 리더로 읽는다.
          </Typography>
        </Box>

        {/* 오브젝트 그리드 */}
        <Grid container spacing={2}>
          {collectionOrder.map((collection, index) => (
            <Grid key={collection.slug} size={{ xs: 12, sm: 6, md: 4 }}>
              <CollectionObjectCard collection={collection} index={index} />
            </Grid>
          ))}
        </Grid>

        <Typography sx={{ ...metaTextSx, color: colors.muted, mt: 5, textAlign: 'center' }}>
          Every record remains incomplete · AFTERIMAGE PRESS
        </Typography>
      </Box>
    </Box>
  );
}

export default CollectionIndex;
