import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

import { colors, fonts, metaTextSx, shadows } from './archiveTokens';

function PaperFace({ document, isLarge = false }) {
  return (
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        border: `1px solid ${isLarge ? 'rgba(39,35,27,0.2)' : 'rgba(232,223,207,0.36)'}`,
        bgcolor: isLarge ? colors.paper : 'rgba(222,218,207,0.82)',
        color: isLarge ? colors.ink : 'rgba(39,35,27,0.88)',
        boxShadow: isLarge ? shadows.paper : '0 10px 22px rgba(0,0,0,0.24)',
      }}
    >
      <Box sx={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(120deg, rgba(255,255,255,0.38), transparent 36%, rgba(0,0,0,0.08))' }} />
      <Box sx={{ position: 'relative', height: '100%', p: isLarge ? { xs: 2.5, md: 4 } : 1.1 }}>
        <Typography sx={{ ...metaTextSx, color: isLarge ? 'rgba(39,35,27,0.62)' : 'rgba(39,35,27,0.58)' }}>
          {document.label}
        </Typography>
        {isLarge && (
          <>
            <Typography sx={{ mt: 2, maxWidth: '14ch', fontFamily: fonts.display, fontSize: 'clamp(2.2rem, 7vw, 5.6rem)', lineHeight: 0.92, letterSpacing: '-0.04em' }}>
              {document.title}
            </Typography>
            <Typography sx={{ mt: 2.5, maxWidth: '48ch', fontSize: '1rem', lineHeight: 1.7 }}>
              {document.extract}
            </Typography>
          </>
        )}
        <Box sx={{ position: 'absolute', left: isLarge ? 32 : 10, right: isLarge ? 32 : 10, bottom: isLarge ? 32 : 8, display: 'grid', gap: isLarge ? 1.1 : 0.45 }}>
          {[0, 1, 2].map((line) => (
            <Box key={line} sx={{ height: 1, bgcolor: isLarge ? 'rgba(39,35,27,0.28)' : 'rgba(39,35,27,0.22)' }} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

function DocumentReader({ document, onClose }) {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      sx={{ position: 'fixed', zIndex: 20, inset: 0, display: 'grid', placeItems: 'center', p: { xs: 2, md: 5 }, bgcolor: 'rgba(5,5,5,0.82)', backdropFilter: 'blur(8px)' }}
    >
      <Box
        component={motion.button}
        type="button"
        layoutId={`briefcase-document-${document.id}`}
        onClick={onClose}
        aria-label={`${document.title} 상세 닫기`}
        initial={{ rotateZ: -2 }}
        animate={{ rotateZ: [document.stack.rotate, -4, 0], scale: [1, 0.96, 1] }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
        sx={{
          position: 'relative',
          width: 'min(86vw, 720px)',
          aspectRatio: '0.72',
          p: 0,
          border: 0,
          cursor: 'zoom-out',
          background: 'transparent',
          transformStyle: 'preserve-3d',
          '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '8px' },
        }}
      >
        <PaperFace document={document} isLarge />
      </Box>
    </Box>
  );
}

function BriefcaseDocumentStage({ readerDocument, onCloseReader }) {
  return (
    <LayoutGroup>
      <AnimatePresence>{readerDocument && <DocumentReader document={readerDocument} onClose={onCloseReader} />}</AnimatePresence>
    </LayoutGroup>
  );
}

export default BriefcaseDocumentStage;
