import { useState } from 'react';

import useMediaQuery from '@mui/material/useMediaQuery';

import CollectionDetailPage from './CollectionDetailPage';
import FilmVideoGate from './FilmVideoGate';

function SignalLostExperiencePage() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [phase, setPhase] = useState(prefersReducedMotion ? 'archive' : 'video');
  const shouldShowArchive = prefersReducedMotion || phase === 'archive';

  return shouldShowArchive ? (
    <CollectionDetailPage
      collectionSlug="signal-lost"
      initialArchiveState="idle"
      showObjectStatusBar={false}
      showIntroDescription={false}
      objectStageHeightDesktop="min(500px, 58vh)"
      introPanelSx={{ transform: { lg: 'translateY(-72px)' } }}
    />
  ) : (
    <FilmVideoGate onComplete={() => setPhase('archive')} />
  );
}

export default SignalLostExperiencePage;
