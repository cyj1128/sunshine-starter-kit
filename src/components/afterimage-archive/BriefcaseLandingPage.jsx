import { Link as RouterLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import archiveShelfImage from '../../../img/archive-shelf.jpg';
import { colors, durations, easing, metaTextSx } from './archiveTokens';

const shelfHotspots = [
  { label: '01 · The Last Summer', to: '/collections/last-summer', left: '4.8%', top: '0%', width: '13%', height: '100%' },
  { label: '02 · Signal Lost', to: '/collections/signal-lost', left: '22.8%', top: '0%', width: '5%', height: '100%' },
  { label: '03 · Empty Rooms', to: '/briefcase', left: '30.4%', top: '58%', width: '22.1%', height: '32%' },
  { label: '04 · Departure', to: '/collections/departure', left: '55.4%', top: '0%', width: '14%', height: '100%' },
  { label: '05 · Unknown Coast', to: '/collections/unknown-coast', left: '72%', top: '0%', width: '6%', height: '100%' },
  { label: '06 · Echoes', to: '/collections/echoes', left: '80.3%', top: '0%', width: '12%', height: '100%' },
];

const metadataItems = [
  ['ARCHIVE STATUS', 'Active'],
  ['INSTITUTION TYPE', 'Independent Publishing Institution'],
  ['READING ROOM', 'Open by appointment'],
  ['PRESERVATION DEPARTMENT', 'AIP-PD / Seoul'],
  ['CATALOG', 'Collection never ends'],
];

function BriefcaseLandingPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#050505', color: '#f2f0e8' }}>
      <Box
        component="header"
        sx={{
          px: { xs: 2.5, md: 4 },
          pt: { xs: 3, md: 4 },
          pb: { xs: 2.75, md: 4 },
          borderBottom: '1px solid rgba(242,240,232,0.18)',
        }}
      >
        <Typography sx={{ ...metaTextSx, color: '#beb8ad', letterSpacing: '0.16em' }}>
          AFTERIMAGE PRESS
        </Typography>
        <Typography
          component="h1"
          sx={{
            mt: 2,
            whiteSpace: { xs: 'normal', sm: 'nowrap' },
            fontFamily: 'var(--font-display, "Cormorant Garamond", Georgia, serif)',
            fontSize: 'clamp(1.5rem, 4vw, 4.4rem)',
            fontWeight: 400,
            lineHeight: 0.94,
            letterSpacing: '-0.03em',
          }}
        >
          A Digital Archive Experience
        </Typography>
        <Typography sx={{ mt: 2.1, color: 'rgba(242,240,232,0.54)', fontSize: '0.86rem', lineHeight: 1.6, whiteSpace: { xs: 'normal', sm: 'nowrap' } }}>
          Afterimage Press collects, preserves, and publishes the traces of things that no longer exist. Choose a collection below to enter its reading room.
        </Typography>
      </Box>

      <Box component="main">
        <Box sx={{ position: 'relative', overflow: 'hidden', borderBottom: `1px solid ${colors.line}` }}>
          <Box
            component="img"
            src={archiveShelfImage}
            alt="Six archival record objects arranged in a row on a dark table beneath a single hanging lamp"
            sx={{
              width: '100%',
              height: 'auto',
              display: 'block',
              filter: 'grayscale(100%) contrast(1.05)',
            }}
          />
          {shelfHotspots.map((hotspot) => (
            <ButtonBase
              key={hotspot.label}
              component={RouterLink}
              to={hotspot.to}
              aria-label={hotspot.to === '/briefcase' ? '가운데 가방을 열고 전환 영상 보기' : `${hotspot.label} 컬렉션 열기`}
              sx={{
                position: 'absolute',
                left: hotspot.left,
                top: hotspot.top,
                width: hotspot.width,
                height: hotspot.height,
                alignItems: 'center',
                justifyContent: 'center',
                border: 0,
                transition: `background-color ${durations.hover}ms ${easing.soft}`,
                '&:hover': { bgcolor: 'transparent' },
                '&:focus-visible': { outline: 'none' },
                '&:hover .index-shelf-caption, &:focus-visible .index-shelf-caption': { opacity: 1, transform: 'translateY(0)' },
              }}
            >
              <Typography
                className="index-shelf-caption"
                sx={{
                  ...metaTextSx,
                  px: 1,
                  py: 0.7,
                  color: colors.paper,
                  bgcolor: colors.overlay,
                  border: `1px solid ${colors.line}`,
                  opacity: 0,
                  transform: 'translateY(8px)',
                  transition: `opacity ${durations.hover}ms ${easing.soft}, transform ${durations.hover}ms ${easing.soft}`,
                }}
              >
                {hotspot.label}
              </Typography>
            </ButtonBase>
          ))}
        </Box>

        <Box sx={{ px: { xs: 2.5, md: 4 }, pt: { xs: 3.25, md: 4 }, pb: { xs: 3.75, md: 4.5 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(5, 1fr)' },
              width: '100%',
              maxWidth: 720,
              mx: 'auto',
              border: `1px solid ${colors.line}`,
            }}
          >
            {metadataItems.map(([label, value]) => (
              <Box
                key={label}
                sx={{
                  px: { xs: 0.95, sm: 1 },
                  pt: { xs: 0.9, sm: 1 },
                  pb: { xs: 0.95, sm: 1 },
                  minHeight: { xs: 62, sm: 76 },
                  borderRight: { sm: `1px solid ${colors.line}` },
                  borderBottom: { xs: `1px solid ${colors.line}`, sm: 0 },
                  '&:last-child': { borderRight: 0, borderBottom: 0 },
                }}
              >
                <Typography sx={{ ...metaTextSx, color: colors.muted, fontSize: '0.56rem' }}>{label}</Typography>
                <Typography sx={{ ...metaTextSx, mt: 0.4, color: colors.paper, letterSpacing: '0.08em', textTransform: 'none', lineHeight: 1.3 }}>
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
          <Typography sx={{ mt: { xs: 3.25, md: 4.5 }, maxWidth: 720, mx: 'auto', color: 'rgba(242,240,232,0.46)', fontSize: '0.8rem', lineHeight: 1.6 }}>
            Selecting a collection brings its record medium onto the screen, where it opens and unfolds in its own way.
          </Typography>
        </Box>
      </Box>

      <Box
        component="footer"
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 2,
          px: { xs: 2.5, md: 4 },
          py: 2.5,
          borderTop: '1px solid rgba(242,240,232,0.18)',
        }}
      >
        <Typography sx={{ ...metaTextSx, color: colors.muted }}>AFTERIMAGE PRESS © 2026</Typography>
        <Typography sx={{ ...metaTextSx, color: colors.muted, textAlign: 'right' }}>AN ARCHIVE OF WHAT REMAINS.</Typography>
      </Box>
    </Box>
  );
}

export default BriefcaseLandingPage;
