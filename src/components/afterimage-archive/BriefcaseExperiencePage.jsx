import { useState } from 'react';

import useMediaQuery from '@mui/material/useMediaQuery';

import BriefcaseArchivePage from './BriefcaseArchivePage';
import BriefcaseVideoGate from './BriefcaseVideoGate';

function BriefcaseExperiencePage() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [phase, setPhase] = useState(prefersReducedMotion ? 'archive' : 'video');
  const shouldShowArchive = prefersReducedMotion || phase === 'archive';

  return shouldShowArchive ? <BriefcaseArchivePage /> : <BriefcaseVideoGate onComplete={() => setPhase('archive')} />;
}

export default BriefcaseExperiencePage;
