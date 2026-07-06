import { useEffect, useMemo, useRef, useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

import openedBriefcaseImage from '../../../img/3/3_1.png';
import stackPreviewImage from '../../../img/3/s/1.png';
import folderPreviewImage from '../../../img/3/s/2.png';
import slipPreviewImage from '../../../img/3/s/3.png';
import sheetPreviewImage from '../../../img/3/s/4.png';
import { colors, durations, fonts, layout, metaTextSx, shadows } from './archiveTokens';
import BriefcaseDocumentStage from './BriefcaseDocumentStage';
import BriefcasePageShell from './BriefcasePageShell';
import { documentHotspots } from './briefcaseExperienceData';

const documentPreviewImages = {
  'upper-stack': stackPreviewImage,
  'center-ledger': folderPreviewImage,
  'left-slip': slipPreviewImage,
  'front-sheet': sheetPreviewImage,
};

function DocumentSelector({ document, isActive, onPreview, onPull }) {
  return (
    <ButtonBase
      onMouseEnter={() => onPreview(document.id)}
      onFocus={() => onPreview(document.id)}
      onClick={() => onPull(document.id)}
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
      {document.label}
    </ButtonBase>
  );
}

function BriefcaseArchivePage() {
  const isMobile = useMediaQuery('(max-width: 899px)');
  const [activeDocumentId, setActiveDocumentId] = useState(documentHotspots[0].id);
  const [readerDocumentId, setReaderDocumentId] = useState(null);
  const openReaderTimerRef = useRef(null);
  const activeDocument = useMemo(
    () => documentHotspots.find((document) => document.id === activeDocumentId) ?? documentHotspots[0],
    [activeDocumentId],
  );
  const activeBriefcaseImage = documentPreviewImages[activeDocument.id] ?? openedBriefcaseImage;
  const readerDocument = useMemo(
    () => documentHotspots.find((document) => document.id === readerDocumentId) ?? null,
    [readerDocumentId],
  );
  const mobileReaderDelay = 1000;
  const previewTransitionSeconds = isMobile ? 0.34 : durations.hover / 1000;

  useEffect(() => () => {
    if (openReaderTimerRef.current) {
      clearTimeout(openReaderTimerRef.current);
    }
  }, []);

  const openReader = (documentId) => {
    setActiveDocumentId(documentId);

    if (openReaderTimerRef.current) {
      clearTimeout(openReaderTimerRef.current);
      openReaderTimerRef.current = null;
    }

    if (!isMobile) {
      setReaderDocumentId(documentId);
      return;
    }

    openReaderTimerRef.current = setTimeout(() => {
      setReaderDocumentId(documentId);
      openReaderTimerRef.current = null;
    }, mobileReaderDelay);
  };

  const closeReader = () => {
    if (openReaderTimerRef.current) {
      clearTimeout(openReaderTimerRef.current);
      openReaderTimerRef.current = null;
    }
    setReaderDocumentId(null);
  };

  const documentSelectors = (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(4, 1fr)', lg: '1fr' }, gap: 1 }}>
      {documentHotspots.map((document) => (
        <DocumentSelector
          key={document.id}
          document={document}
          isActive={document.id === activeDocument.id}
          onPreview={setActiveDocumentId}
          onPull={openReader}
        />
      ))}
    </Box>
  );

  const infoPanel = (
    <>
      <Typography sx={{ ...metaTextSx, color: colors.muted }}>COLLECTION 03 · EMPTY ROOMS · CLICK A DOCUMENT TO READ</Typography>
      <Typography component="h1" sx={{ fontFamily: fonts.display, fontSize: 'clamp(2.2rem, 4.2vw, 4rem)', fontWeight: 400, lineHeight: 0.94, letterSpacing: '-0.035em' }}>
        Papers from rooms that no longer exist.
      </Typography>
      <Box sx={{ mt: 1, p: 2, border: `1px solid ${colors.line}`, bgcolor: 'rgba(232,223,207,0.045)' }}>
        <Typography sx={{ ...metaTextSx, color: colors.paper }}>{activeDocument.label}</Typography>
        <Typography sx={{ mt: 1, fontFamily: fonts.display, fontSize: '1.6rem', lineHeight: 1 }}>{activeDocument.title}</Typography>
        <Typography sx={{ mt: 1.25, color: colors.muted, fontSize: '0.9rem', lineHeight: 1.7 }}>{activeDocument.detail}</Typography>
      </Box>
    </>
  );

  const stage = (
    <Box
      sx={{
        position: 'relative',
        overflow: 'visible',
        aspectRatio: '2688 / 1520',
        minHeight: 0,
        borderRadius: '2px',
        border: `1px solid ${colors.line}`,
        boxShadow: shadows.object,
        bgcolor: colors.surface,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
        }}
      >
        <AnimatePresence initial={false}>
          <Box
            key={activeDocument.id}
            component={motion.img}
            src={activeBriefcaseImage}
            alt="An opened black leather briefcase filled with paper documents"
            initial={{ opacity: 0.56, scale: 1.012, filter: 'grayscale(100%) contrast(1.14)' }}
            animate={{ opacity: 1, scale: 1, filter: 'grayscale(100%) contrast(1.08)' }}
            exit={{ opacity: 0.26, scale: 0.994, filter: 'grayscale(100%) contrast(1.02)' }}
            transition={{ duration: previewTransitionSeconds, ease: [0.16, 1, 0.3, 1] }}
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              display: 'block',
              objectFit: 'cover',
            }}
          />
        </AnimatePresence>
      </Box>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(circle at 49% 48%, transparent 0 30%, rgba(5,5,5,0.2) 75%)',
          pointerEvents: 'none',
        }}
      />
      <BriefcaseDocumentStage
        readerDocument={readerDocument}
        onCloseReader={closeReader}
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
              {documentSelectors}
            </Box>
          </>
        ) : (
          <>
            {stage}
            <Box sx={{ display: 'grid', alignContent: 'center', gap: 2, minHeight: { lg: 420 } }}>
              {infoPanel}
              {documentSelectors}
            </Box>
          </>
        )}
      </Box>
    </BriefcasePageShell>
  );
}

export default BriefcaseArchivePage;
