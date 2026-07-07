import { useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

import mapPosterImage from '../../../img/5/5_0.png';
import mapSheetImage from '../../../img/5/5_1.png';
import unknownCoastVideo from '../../../v/5.mp4';
import { colors, fonts, layout, metaTextSx, shadows } from './archiveTokens';
import BriefcasePageShell from './BriefcasePageShell';

const unknownCoastRecords = [
  {
    id: 'record-01',
    label: '01 RECORD 01',
    title: 'Pressure latitude',
    detail: 'The first mark keeps a coast the paper remembers after the witness forgets it.',
    body: 'A blind coordinate is preserved because pressure outlasted sight.',
    left: 29.15,
    top: 29.25,
    width: 8.9,
    height: 3.15,
  },
  {
    id: 'record-02',
    label: '02 RECORD 02',
    title: 'Blank water index',
    detail: 'The second mark names the drift where the map admits its scale has failed.',
    body: 'The archive keeps this blank because absence is the only remaining shoreline.',
    left: 46.9,
    top: 44.9,
    width: 9.3,
    height: 3.15,
  },
  {
    id: 'record-03',
    label: '03 RECORD 03',
    title: 'Broken witness line',
    detail: 'The third mark preserves a testimony that stops before it can become a harbor.',
    body: 'Its line is filed as evidence of a place that refused to finish being named.',
    left: 59.6,
    top: 33.2,
    width: 9.4,
    height: 3.15,
  },
  {
    id: 'record-04',
    label: '04 RECORD 04',
    title: 'Current after page',
    detail: 'The fourth mark follows the lower contour where land turns into editorial absence.',
    body: 'The last coordinate is accepted as a current, not a border.',
    left: 69.05,
    top: 50.95,
    width: 9.35,
    height: 3.1,
  },
];

function UnknownCoastRecordPanel({ record, recordNumber, onClose, onPrevious, onNext }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <Box
      role="presentation"
      onClick={onClose}
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 30,
        display: 'grid',
        placeItems: 'center',
        px: { xs: 1.5, md: 4 },
        py: { xs: 2, md: 4 },
        bgcolor: 'rgba(8,7,6,0.82)',
      }}
    >
      <Box
        role="dialog"
        aria-modal="true"
        aria-labelledby="unknown-coast-record-title"
        onClick={(event) => event.stopPropagation()}
        sx={{
          width: 'min(100%, 1040px)',
          maxHeight: 'calc(100dvh - 48px)',
          overflow: 'auto',
          color: colors.paper,
          bgcolor: colors.bg,
          border: `1px solid ${colors.line}`,
          borderRadius: 0,
          boxShadow: shadows.modal,
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'center', p: { xs: 2, md: 3 }, borderBottom: `1px solid ${colors.line}` }}>
          <Typography id="unknown-coast-record-title" component="h2" sx={{ fontFamily: fonts.display, fontSize: 'clamp(2rem, 4vw, 3.8rem)', fontWeight: 400, lineHeight: 1 }}>
            Record {String(recordNumber).padStart(2, '0')}
          </Typography>
          <Typography sx={{ ...metaTextSx, color: colors.muted, textAlign: 'right' }}>
            {String(recordNumber).padStart(2, '0')} / 04&nbsp;&nbsp; UNKNOWN COAST
          </Typography>
        </Box>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(260px, 0.8fr) 1fr' }, gap: { xs: 2, md: 3 }, p: { xs: 2, md: 3 } }}>
          <Box
            sx={{
              position: 'relative',
              aspectRatio: '1 / 1',
              bgcolor: 'rgba(232,223,207,0.9)',
              border: `1px solid ${colors.line}`,
              overflow: 'hidden',
              color: 'rgba(39,35,27,0.55)',
              '&::before, &::after': {
                content: '""',
                position: 'absolute',
                bgcolor: 'rgba(39,35,27,0.18)',
              },
              '&::before': { left: '50%', top: 0, width: '1px', height: '100%' },
              '&::after': { left: 0, top: '50%', width: '100%', height: '1px' },
            }}
          >
            <Box sx={{ position: 'absolute', inset: '23%', border: '1px solid rgba(39,35,27,0.35)', borderRadius: '50%' }} />
            <Typography sx={{ ...metaTextSx, position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', color: 'rgba(39,35,27,0.62)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
              RECORD IMAGE
            </Typography>
          </Box>

          <Box sx={{ alignSelf: 'center', minWidth: 0 }}>
            <Typography sx={{ ...metaTextSx, color: colors.muted }}>{record.label}</Typography>
            <Typography sx={{ mt: 1.4, fontFamily: fonts.display, fontSize: 'clamp(2.1rem, 5vw, 4.4rem)', fontWeight: 400, lineHeight: 0.95 }}>
              {record.title}
            </Typography>
            <Typography sx={{ mt: 2, color: colors.paper, fontSize: { xs: '0.95rem', md: '1.05rem' }, lineHeight: 1.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {record.body}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ px: { xs: 2, md: 3 }, py: 2, borderTop: `1px solid ${colors.line}` }}>
          <Typography sx={{ ...metaTextSx, color: colors.muted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            COLLECTION : UNKNOWN COAST&nbsp;&nbsp;&nbsp; INDEX : {recordNumber}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1.5, p: { xs: 2, md: 3 }, borderTop: `1px solid ${colors.line}` }}>
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <ButtonBase onClick={onPrevious} sx={{ ...metaTextSx, px: 2, py: 1.2, color: colors.muted, border: `1px solid ${colors.line}`, '&:hover': { color: colors.paper, borderColor: colors.paper } }}>
              ← PREVIOUS
            </ButtonBase>
            <ButtonBase onClick={onNext} sx={{ ...metaTextSx, px: 2, py: 1.2, color: colors.paper, border: `1px solid ${colors.line}`, '&:hover': { borderColor: colors.paper } }}>
              NEXT →
            </ButtonBase>
          </Box>
          <ButtonBase onClick={onClose} sx={{ ...metaTextSx, px: 2, py: 1.2, color: colors.paper, border: `1px solid ${colors.line}`, '&:hover': { borderColor: colors.paper } }}>
            CLOSE ×
          </ButtonBase>
        </Box>
      </Box>
    </Box>
  );
}

function UnknownCoastVideoGate({ onComplete }) {
  return (
    <Box component="main" sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', bgcolor: colors.bg, overflow: 'hidden' }}>
      <Box sx={{ position: 'relative', width: '100%', height: '100dvh' }}>
        <Box
          component="video"
          src={unknownCoastVideo}
          poster={mapPosterImage}
          autoPlay
          muted
          playsInline
          onEnded={onComplete}
          onError={onComplete}
          aria-label="Unknown Coast map tube transition video"
          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'grayscale(100%) contrast(1.08)' }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(180deg, rgba(5,5,5,0.12), transparent 45%, rgba(5,5,5,0.5))',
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
          SKIP TO MAP
        </ButtonBase>
      </Box>
    </Box>
  );
}

function UnknownCoastArchivePage() {
  const [activeRecordId, setActiveRecordId] = useState(null);
  const [selectedRecordId, setSelectedRecordId] = useState(null);
  const activeRecord = useMemo(
    () => unknownCoastRecords.find((record) => record.id === activeRecordId) ?? unknownCoastRecords[0],
    [activeRecordId],
  );
  const selectedRecordIndex = selectedRecordId ? unknownCoastRecords.findIndex((record) => record.id === selectedRecordId) : -1;
  const selectedRecord = selectedRecordIndex >= 0 ? unknownCoastRecords[selectedRecordIndex] : null;
  const openRecord = (recordId) => {
    setActiveRecordId(recordId);
    setSelectedRecordId(recordId);
  };
  const showAdjacentRecord = (direction) => {
    const currentIndex = selectedRecordIndex >= 0 ? selectedRecordIndex : 0;
    const nextIndex = (currentIndex + direction + unknownCoastRecords.length) % unknownCoastRecords.length;
    const nextRecord = unknownCoastRecords[nextIndex];
    setActiveRecordId(nextRecord.id);
    setSelectedRecordId(nextRecord.id);
  };

  return (
    <BriefcasePageShell>
      <Box
        component="main"
        sx={{
          minHeight: '100dvh',
          display: 'grid',
          alignItems: 'center',
          maxWidth: layout.maxWidth,
          mx: 'auto',
          px: { xs: 2, md: 4 },
          pt: { xs: 10, md: 12 },
          pb: { xs: 3, md: 5 },
        }}
      >
        <Box sx={{ display: 'grid', gap: { xs: 2, md: 2.5 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'end' }}>
            <Box>
              <Typography sx={{ ...metaTextSx, color: colors.muted }}>COLLECTION 05</Typography>
              <Typography component="h1" sx={{ mt: 0.75, fontFamily: fonts.display, fontSize: 'clamp(2.1rem, 4.2vw, 4rem)', fontWeight: 400, lineHeight: 0.94, letterSpacing: '-0.035em' }}>
                Unknown Coast
              </Typography>
            </Box>
            <Typography sx={{ ...metaTextSx, display: { xs: 'none', md: 'block' }, color: colors.muted, textAlign: 'right' }}>
              Sheet 1/1 · 4 records
            </Typography>
          </Box>

          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              aspectRatio: '1376 / 768',
              border: `1px solid ${colors.line}`,
              bgcolor: colors.surface,
              boxShadow: shadows.object,
            }}
          >
            <Box
              component="img"
              src={mapSheetImage}
              alt="Unknown Coast map sheet with four record markers"
              sx={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', filter: 'contrast(1.03)' }}
            />
            {unknownCoastRecords.map((record) => {
              const isActive = record.id === activeRecordId;

              return (
                <ButtonBase
                  key={record.id}
                  disableRipple
                  onMouseEnter={() => setActiveRecordId(record.id)}
                  onFocus={() => setActiveRecordId(record.id)}
                  onClick={() => openRecord(record.id)}
                  aria-pressed={isActive}
                  aria-label={`${record.label} 활성화`}
                  sx={{
                    position: 'absolute',
                    left: `${record.left}%`,
                    top: `${record.top}%`,
                    width: `${record.width}%`,
                    height: `${record.height}%`,
                    cursor: 'pointer',
                    border: '1px solid transparent',
                    bgcolor: 'transparent',
                    boxShadow: 'none',
                    '&:hover': {
                      borderColor: 'transparent',
                      bgcolor: 'transparent',
                    },
                    '&:focus-visible': {
                      borderColor: colors.ink,
                      bgcolor: 'rgba(232,223,207,0.075)',
                      outline: 'none',
                    },
                  }}
                />
              );
            })}
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.1fr 1fr' }, gap: { xs: 1.5, lg: 2 } }}>
            <Box sx={{ p: 2, border: `1px solid ${colors.line}`, bgcolor: 'rgba(232,223,207,0.045)' }}>
              <Typography sx={{ ...metaTextSx, color: colors.paper }}>{activeRecord.label}</Typography>
              <Typography sx={{ mt: 0.9, fontFamily: fonts.display, fontSize: '1.65rem', lineHeight: 1 }}>{activeRecord.title}</Typography>
              <Typography sx={{ mt: 1.1, color: colors.muted, fontSize: '0.9rem', lineHeight: 1.65, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{activeRecord.detail}</Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, gap: 1 }}>
              {unknownCoastRecords.map((record) => {
                const isActive = record.id === activeRecord.id;

                return (
                  <ButtonBase
                    key={record.id}
                    onMouseEnter={() => setActiveRecordId(record.id)}
                    onFocus={() => setActiveRecordId(record.id)}
                    onClick={() => openRecord(record.id)}
                    aria-pressed={isActive}
                    sx={{
                      ...metaTextSx,
                      justifyContent: 'flex-start',
                      alignItems: 'center',
                      aspectRatio: '1 / 1',
                      px: 1.2,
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
              })}
            </Box>
          </Box>
        </Box>
      </Box>
      {selectedRecord ? (
        <UnknownCoastRecordPanel
          record={selectedRecord}
          recordNumber={selectedRecordIndex + 1}
          onClose={() => setSelectedRecordId(null)}
          onPrevious={() => showAdjacentRecord(-1)}
          onNext={() => showAdjacentRecord(1)}
        />
      ) : null}
    </BriefcasePageShell>
  );
}

function UnknownCoastExperiencePage() {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [phase, setPhase] = useState(prefersReducedMotion ? 'archive' : 'video');
  const shouldShowArchive = prefersReducedMotion || phase === 'archive';

  return shouldShowArchive ? <UnknownCoastArchivePage /> : <UnknownCoastVideoGate onComplete={() => setPhase('archive')} />;
}

export default UnknownCoastExperiencePage;
