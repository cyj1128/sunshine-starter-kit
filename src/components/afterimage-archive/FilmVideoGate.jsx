import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';

import signalPoster from '../../../v/2_0/2_0-Cover.jpg';
import signalVideo from '../../../v/2_0/2_0.mov';
import { colors, metaTextSx } from './archiveTokens';

function FilmVideoGate({ onComplete }) {
  return (
    <Box component="main" sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', bgcolor: colors.bg, overflow: 'hidden' }}>
      <Box sx={{ position: 'relative', width: '100%', height: '100dvh' }}>
        <Box
          component="video"
          src={signalVideo}
          poster={signalPoster}
          autoPlay
          muted
          playsInline
          onEnded={onComplete}
          onError={onComplete}
          aria-label="Signal Lost film transition video"
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(100%) contrast(1.08)' }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(180deg, rgba(5,5,5,0.18), transparent 44%, rgba(5,5,5,0.52))',
            pointerEvents: 'none',
          }}
        />
        <ButtonBase
          onClick={onComplete}
          sx={{
            ...metaTextSx,
            position: 'absolute',
            right: { xs: 18, md: 32 },
            bottom: { xs: 18, md: 32 },
            px: 1.75,
            py: 1,
            color: colors.paper,
            border: `1px solid ${colors.line}`,
            bgcolor: colors.overlay,
            '&:hover': { bgcolor: 'rgba(232,223,207,0.12)' },
            '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '4px' },
          }}
        >
          SKIP TO CANISTER
        </ButtonBase>
      </Box>
    </Box>
  );
}

export default FilmVideoGate;
