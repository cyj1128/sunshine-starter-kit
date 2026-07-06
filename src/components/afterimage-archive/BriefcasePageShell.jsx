import Box from '@mui/material/Box';

import { colors } from './archiveTokens';
import DetailPageHeader from './DetailPageHeader';

/**
 * BriefcasePageShell 컴포넌트
 *
 * Briefcase/Envelope 체험 페이지 공용 셸.
 * 헤더는 DetailPageHeader 를 그대로 사용해 다른 상세 페이지와 동일하게 유지한다.
 *
 * Props:
 * @param {ReactNode} children - 셸 안에 렌더링할 페이지 콘텐츠 [Required]
 *
 * Example usage:
 * <BriefcasePageShell><BriefcaseArchivePage /></BriefcasePageShell>
 */
function BriefcasePageShell({ children }) {
  return (
    <Box sx={{ minHeight: '100dvh', bgcolor: colors.bg, color: colors.paper }}>
      <DetailPageHeader position="fixed" />
      {children}
    </Box>
  );
}

export default BriefcasePageShell;
