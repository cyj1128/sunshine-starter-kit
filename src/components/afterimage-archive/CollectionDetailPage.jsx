import { useEffect } from 'react';
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

import { collectionOrder, collectionsBySlug } from '../../data/afterimage';
import ArchiveObjectShell from './ArchiveObjectShell';
import { colors, fonts, layout, metaTextSx } from './archiveTokens';
import DetailPageHeader from './DetailPageHeader';

const collectionExperienceCopy = {
  'signal-lost': {
    eyebrow: 'CANISTER READY · REVEAL RECORDS',
    cardLabel: 'CANISTER 02',
    cardTitle: 'Light returns frame by frame.',
    cardDetail: 'Click the film canister to pull the strip forward and inspect each recovered record.',
  },
  'empty-rooms': {
    eyebrow: 'CASE READY · REVEAL PLANS',
    cardLabel: 'CASE 03',
    cardTitle: 'Plans surface where the rooms gave out.',
    cardDetail: 'Open the blueprint case to reveal the floor record and follow each marked fragment.',
  },
  'unknown-coast': {
    eyebrow: 'MAP TUBE READY · READ MARKERS',
    cardLabel: 'CHART 05',
    cardTitle: 'The shoreline opens by marker.',
    cardDetail: 'Uncap the map tube, unroll the sheet, and read each location through its remaining notes.',
  },
  'echoes': {
    eyebrow: 'FRAME READY · OPEN ANNOTATIONS',
    cardLabel: 'FRAME 06',
    cardTitle: 'The image sharpens under attention.',
    cardDetail: 'Approach the framed afterimage to reveal annotation points and open each surviving note.',
  },
};

/**
 * CollectionDetailPage 컴포넌트 — /collections/:slug
 *
 * 컬렉션 상세 페이지 (02_ROUTE_MAP.json CollectionDetailPage).
 * slug 로 컬렉션 데이터를 찾아 ArchiveObjectShell 에 연결하고,
 * 이전/다음 컬렉션 내비게이션을 제공한다.
 *
 * Props: 없음 (라우트 파라미터 :slug 사용)
 *
 * Example usage:
 * <Route path="/collections/:slug" element={<CollectionDetailPage />} />
 */
function CollectionDetailPage({ collectionSlug, initialArchiveState = 'idle' }) {
  const { slug: routeSlug } = useParams();
  const slug = collectionSlug ?? routeSlug;
  const collection = collectionsBySlug[slug];
  const isMobile = useMediaQuery('(max-width: 899px)');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!collection) {
    return <Navigate to="/" replace />;
  }

  const orderIndex = collectionOrder.findIndex((item) => item.slug === slug);
  const prevCollection = orderIndex > 0 ? collectionOrder[orderIndex - 1] : null;
  const nextCollection = orderIndex < collectionOrder.length - 1 ? collectionOrder[orderIndex + 1] : null;
  const experienceCopy = collectionExperienceCopy[slug] ?? {
    eyebrow: 'ARCHIVE OBJECT · REVEAL RECORDS',
    cardLabel: `OBJECT ${String(orderIndex + 1).padStart(2, '0')}`,
    cardTitle: `${collection.title} opens into its record set.`,
    cardDetail: collection.description,
  };

  const stage = (
    <ArchiveObjectShell
      collection={collection}
      objectType={collection.objectType}
      initialState={initialArchiveState}
    />
  );

  const introPanel = (
    <>
      <Typography sx={{ ...metaTextSx, color: colors.muted }}>{experienceCopy.eyebrow}</Typography>
      <Typography
        component="h1"
        sx={{
          fontFamily: fonts.display,
          fontSize: 'clamp(2.2rem, 4.6vw, 4rem)',
          lineHeight: 0.94,
          letterSpacing: '-0.03em',
        }}
      >
        {collection.title}
      </Typography>
      <Typography sx={{ color: colors.muted, fontSize: '0.94rem', lineHeight: 1.7, maxWidth: '36ch' }}>
        {collection.description}
      </Typography>
      <Box sx={{ mt: 1, p: 2, border: `1px solid ${colors.line}`, bgcolor: 'rgba(232,223,207,0.045)' }}>
        <Typography sx={{ ...metaTextSx, color: colors.paper }}>{experienceCopy.cardLabel}</Typography>
        <Typography sx={{ mt: 1, fontFamily: fonts.display, fontSize: '1.6rem', lineHeight: 1 }}>
          {experienceCopy.cardTitle}
        </Typography>
        <Typography sx={{ mt: 1.25, color: colors.muted, fontSize: '0.9rem', lineHeight: 1.7 }}>
          {experienceCopy.cardDetail}
        </Typography>
      </Box>
    </>
  );

  return (
    <Box sx={{ minHeight: '100dvh', bgcolor: colors.bg, color: colors.paper }}>
      <DetailPageHeader />

      <Box
        component="main"
        sx={{
          maxWidth: layout.maxWidth,
          mx: 'auto',
          px: { xs: 2, md: 4 },
          pt: { xs: 10, md: 12 },
          pb: { xs: 3, md: 5 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 320px' },
          gap: { xs: 2.5, lg: 3 },
          alignItems: 'center',
        }}
      >
        {isMobile ? (
          <>
            <Box sx={{ display: 'grid', gap: 2 }}>{introPanel}</Box>
            {stage}
          </>
        ) : (
          <>
            {stage}
            <Box sx={{ display: 'grid', alignContent: 'center', gap: 2, minHeight: { lg: 420 } }}>{introPanel}</Box>
          </>
        )}
      </Box>

      <Box sx={{ maxWidth: layout.maxWidth, mx: 'auto', px: { xs: 2, md: 4 }, pb: { xs: 3, md: 5 } }}>
        <Box
          component="footer"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
            pt: 2,
            borderTop: `1px solid ${colors.line}`,
          }}
        >
          {prevCollection ? (
            <Link
              component={RouterLink}
              to={`/collections/${prevCollection.slug}`}
              underline="none"
              sx={{ ...metaTextSx, color: colors.muted, '&:hover': { color: colors.paper } }}
            >
              ← {prevCollection.title}
            </Link>
          ) : (
            <Box />
          )}
          {nextCollection ? (
            <Link
              component={RouterLink}
              to={`/collections/${nextCollection.slug}`}
              underline="none"
              sx={{ ...metaTextSx, color: colors.muted, '&:hover': { color: colors.paper } }}
            >
              {nextCollection.title} →
            </Link>
          ) : (
            <Box />
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default CollectionDetailPage;
