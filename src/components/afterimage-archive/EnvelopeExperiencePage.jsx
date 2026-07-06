import { useMemo, useState } from 'react';

import { motion } from 'framer-motion';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

import envelopeVideo from '../../../v/4.mp4';
import envelopeDefaultImage from '../../../img/4/4_1.png';
import envelopePreviewOne from '../../../img/4/s/1.png';
import envelopePreviewTwo from '../../../img/4/s/2.png';
import envelopePreviewThree from '../../../img/4/s/3.png';
import { colors, fonts, layout, metaTextSx, shadows } from './archiveTokens';
import BriefcasePageShell from './BriefcasePageShell';

const envelopeRecords = [
  {
    id: 'seal',
    label: 'Trace 01',
    title: 'The seal, broken twice',
    detail: 'The wax was lifted once at the border crossing and once in this archive. Both openings left their crease; only one was ever confessed to.',
    image: envelopePreviewOne,
  },
  {
    id: 'letter',
    label: 'Trace 02',
    title: 'The folded page',
    detail: 'Folded four times, small enough for a coat pocket. It promises a return by spring, without saying which spring, or whose coat carried it away.',
    image: envelopePreviewTwo,
  },
  {
    id: 'margin',
    label: 'Trace 03',
    title: 'The margin note',
    detail: 'A second hand added three words along the edge: “do not follow.” The ink is newer than the letter, and no one has claimed it.',
    image: envelopePreviewThree,
  },
];

const imageTransition = { duration: 0.28, ease: [0.16, 1, 0.3, 1] };

function EnvelopeVideoGate({ onComplete }) {
  return (
    <Box component="main" sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', bgcolor: colors.bg, overflow: 'hidden' }}>
      <Box sx={{ position: 'relative', width: '100%', height: '100dvh' }}>
        <Box
          component="video"
          src={envelopeVideo}
          autoPlay
          muted
          playsInline
          onEnded={onComplete}
          onError={onComplete}
          aria-label="Envelope opening transition video"
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(100%) contrast(1.08)' }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(180deg, rgba(5,5,5,0.24), transparent 42%, rgba(5,5,5,0.52))',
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
          SKIP TO LETTERS
        </ButtonBase>
      </Box>
    </Box>
  );
}

function EnvelopeTab({ record, isActive, onPreview }) {
  return (
    <ButtonBase
      onMouseEnter={() => onPreview(record.id)}
      onFocus={() => onPreview(record.id)}
      aria-pressed={isActive}
      sx={{
        ...metaTextSx,
        justifyContent: 'flex-start',
        px: 1.25,
        py: 1,
        color: isActive ? colors.paper : colors.muted,
        border: `1px solid ${isActive ? colors.paper : colors.line}`,
        bgcolor: isActive ? 'rgba(232,223,207,0.09)' : 'transparent',
        '&:hover': { color: colors.paper, borderColor: colors.paper },
        '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '3px' },
      }}
    >
      {record.label}
    </ButtonBase>
  );
}

function EnvelopeArchivePage() {
  const [activeRecordId, setActiveRecordId] = useState(null);
  const isMobile = useMediaQuery('(max-width: 899px)');
  const activeRecord = useMemo(
    () => envelopeRecords.find((record) => record.id === activeRecordId) ?? null,
    [activeRecordId],
  );
  const activeImage = activeRecord?.image ?? envelopeDefaultImage;

  const traceTabs = (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)', lg: '1fr' }, gap: 1 }}>
      {envelopeRecords.map((record) => (
        <EnvelopeTab
          key={record.id}
          record={record}
          isActive={record.id === activeRecord?.id}
          onPreview={setActiveRecordId}
        />
      ))}
    </Box>
  );

  const infoPanel = (
    <>
      <Typography sx={{ ...metaTextSx, color: colors.muted }}>COLLECTION 04 · DEPARTURE · HOVER TRACES</Typography>
      <Typography component="h1" sx={{ fontFamily: fonts.display, fontSize: 'clamp(2.2rem, 4.2vw, 4rem)', fontWeight: 400, lineHeight: 0.94, letterSpacing: '-0.035em' }}>
        A letter that outlived its sender.
      </Typography>
      <Box sx={{ mt: 1, p: 2, border: `1px solid ${colors.line}`, bgcolor: 'rgba(232,223,207,0.045)' }}>
        <Typography sx={{ ...metaTextSx, color: colors.paper }}>{activeRecord?.label ?? 'Record 04-A'}</Typography>
        <Typography sx={{ mt: 1, fontFamily: fonts.display, fontSize: '1.6rem', lineHeight: 1 }}>{activeRecord?.title ?? 'The departure envelope'}</Typography>
        <Typography sx={{ mt: 1.25, color: colors.muted, fontSize: '0.9rem', lineHeight: 1.7 }}>
          {activeRecord?.detail ?? 'Sealed on the morning of a departure and returned to no one. It rests under the archive lamp, waiting for its traces to be read.'}
        </Typography>
      </Box>
    </>
  );

  const stage = (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        aspectRatio: '1376 / 768',
        minHeight: 0,
        borderRadius: '2px',
        border: `1px solid ${colors.line}`,
        boxShadow: shadows.object,
        bgcolor: colors.surface,
      }}
    >
      <Box
        key={activeImage}
        component={motion.img}
        src={activeImage}
        alt={activeRecord ? `${activeRecord.title} envelope view` : 'Opened envelope under archive lighting'}
        initial={{ opacity: 0.72, scale: 1.01 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={imageTransition}
        sx={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.08)' }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 50% 44%, transparent 0 34%, rgba(5,5,5,0.22) 78%)',
          pointerEvents: 'none',
        }}
      />
    </Box>
  );

  return (
    <BriefcasePageShell>
      <Box
        component="main"
        sx={{
          minHeight: '100dvh',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) 320px' },
          gap: { xs: 2.5, lg: 3 },
          alignItems: 'center',
          maxWidth: layout.maxWidth,
          mx: 'auto',
          px: { xs: 2, md: 4 },
          pt: { xs: 10, md: 12 },
          pb: { xs: 3, md: 5 },
        }}
      >
        {isMobile ? (
          <>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {infoPanel}
            </Box>
            {stage}
            <Box sx={{ borderTop: `1px solid ${colors.line}`, pt: 2.5 }}>
              {traceTabs}
            </Box>
          </>
        ) : (
          <>
            {stage}
            <Box sx={{ display: 'grid', alignContent: 'center', gap: 2, minHeight: { lg: 420 } }}>
              {infoPanel}
              {traceTabs}
            </Box>
          </>
        )}
      </Box>
    </BriefcasePageShell>
  );
}

function EnvelopeExperiencePage() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [phase, setPhase] = useState(prefersReducedMotion ? 'archive' : 'video');
  const shouldShowArchive = prefersReducedMotion || phase === 'archive';

  return shouldShowArchive ? <EnvelopeArchivePage /> : <EnvelopeVideoGate onComplete={() => setPhase('archive')} />;
}

export default EnvelopeExperiencePage;
