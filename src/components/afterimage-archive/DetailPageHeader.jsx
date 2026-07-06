import { Link as RouterLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

import { colors, durations, easing, metaTextSx } from './archiveTokens';

const navLinkSx = {
  ...metaTextSx,
  color: colors.muted,
  letterSpacing: '0.12em',
  transition: `color ${durations.hover}ms ${easing.soft}`,
  '&:hover': { color: colors.paper },
  '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '4px' },
};

/**
 * DetailPageHeader 컴포넌트
 *
 * 모든 컬렉션 상세/체험 페이지가 공유하는 상단 헤더.
 * "AFTERIMAGE PRESS"(홈) · "INDEX" · "[X]"(닫기) 세 요소로 구성되며,
 * AfterimagePressPage(북 스프레드)의 헤더와 동일한 구조/톤을 따른다.
 * 이 컴포넌트를 쓰는 모든 페이지는 헤더와 닫기 버튼이 항상 동일하게 보인다.
 *
 * Props:
 * @param {string} indexTo - INDEX 링크 목적지 [Optional, 기본값: '/']
 * @param {string} closeTo - 닫기 버튼(X) 목적지 [Optional, 기본값: '/']
 * @param {string} position - 헤더 포지셔닝 'static' | 'fixed' [Optional, 기본값: 'static']
 *
 * Example usage:
 * <DetailPageHeader />
 * <DetailPageHeader position="fixed" />
 */
function DetailPageHeader({ indexTo = '/', closeTo = '/', position = 'static' }) {
  const isFixed = position === 'fixed';

  return (
    <Box
      component="header"
      sx={{
        position,
        zIndex: 20,
        top: 0,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
        px: { xs: 2.5, md: 4 },
        py: { xs: 2, md: 2.5 },
        borderBottom: isFixed ? 'none' : `1px solid ${colors.line}`,
        bgcolor: isFixed ? 'transparent' : colors.bg,
        pointerEvents: isFixed ? 'none' : 'auto',
        '& > *': isFixed ? { pointerEvents: 'auto' } : undefined,
      }}
    >
      <Link component={RouterLink} to="/" underline="none" sx={navLinkSx}>
        AFTERIMAGE PRESS
      </Link>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 3 } }}>
        <Link component={RouterLink} to={indexTo} underline="none" sx={navLinkSx}>
          INDEX
        </Link>
        <Link
          component={RouterLink}
          to={closeTo}
          underline="none"
          aria-label="닫고 아카이브로 나가기"
          sx={{
            ...navLinkSx,
            display: 'grid',
            placeItems: 'center',
            width: 28,
            height: 28,
            border: `1px solid ${colors.line}`,
            lineHeight: 1,
            transition: `color ${durations.hover}ms ${easing.soft}, border-color ${durations.hover}ms ${easing.soft}, background-color ${durations.hover}ms ${easing.soft}`,
            '&:hover': { color: colors.paper, borderColor: colors.paper, bgcolor: 'rgba(232,223,207,0.08)' },
          }}
        >
          X
        </Link>
      </Box>
    </Box>
  );
}

export default DetailPageHeader;
