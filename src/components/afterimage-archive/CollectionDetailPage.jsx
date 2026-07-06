import { useEffect } from 'react';
import { Link as RouterLink, Navigate, useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import { collectionOrder, collectionsBySlug } from '../../data/afterimage';
import ArchiveObjectShell from './ArchiveObjectShell';
import { colors, fonts, layout, metaTextSx } from './archiveTokens';
import DetailPageHeader from './DetailPageHeader';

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

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!collection) {
    return <Navigate to="/" replace />;
  }

  const orderIndex = collectionOrder.findIndex((item) => item.slug === slug);
  const prevCollection = orderIndex > 0 ? collectionOrder[orderIndex - 1] : null;
  const nextCollection = orderIndex < collectionOrder.length - 1 ? collectionOrder[orderIndex + 1] : null;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: colors.bg, color: colors.paper }}>
      {/* 모든 상세 페이지 공용 헤더 — AFTERIMAGE PRESS / INDEX / 닫기(X) */}
      <DetailPageHeader />

      <Box sx={{ maxWidth: layout.maxWidth, mx: 'auto', px: { xs: 2.5, md: 4 }, py: { xs: 2.5, md: 4 } }}>
        {/* 컬렉션 순번 / 패턴 표기 */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', pb: 2, borderBottom: `1px solid ${colors.line}` }}>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>
            {String(orderIndex + 1).padStart(2, '0')} / {String(collectionOrder.length).padStart(2, '0')} ·{' '}
            {collection.pattern}
          </Typography>
        </Box>

        {/* 컬렉션 타이틀 */}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 2,
            py: { xs: 2.5, md: 3.5 },
          }}
        >
          <Box>
            <Typography
              component="h1"
              sx={{
                fontFamily: fonts.display,
                fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.03em',
              }}
            >
              {collection.title}
            </Typography>
            <Typography sx={{ mt: 1.25, maxWidth: '52ch', fontSize: '0.84rem', lineHeight: 1.7, color: colors.muted }}>
              {collection.description}
            </Typography>
          </Box>
          <Typography sx={{ ...metaTextSx, color: colors.muted }}>
            Object : {collection.objectLabel} · {collection.records.length} records
          </Typography>
        </Box>

        {/* Archive Pattern 스테이지 */}
        <ArchiveObjectShell
          collection={collection}
          objectType={collection.objectType}
          initialState={initialArchiveState}
        />

        {/* 이전/다음 컬렉션 */}
        <Box
          component="footer"
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: 2,
            mt: 3,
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
