import { useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

import mapPosterImage from '../../../img/5/5_0.png';
import mapSheetImage from '../../../img/5/5_1.png';
import recordImage01 from '../../../img/5/s/record-01.png';
import recordImage02 from '../../../img/5/s/record-02.png';
import recordImage03 from '../../../img/5/s/record-03.png';
import recordImage04 from '../../../img/5/s/record-04.png';
import unknownCoastVideo from '../../../v/5.mp4';
import { colors, fonts, layout, metaTextSx, shadows } from './archiveTokens';
import BriefcasePageShell from './BriefcasePageShell';

const unknownCoastRecords = [
  {
    id: 'record-01',
    label: '01 RECORD 01',
    title: 'Pressure latitude',
    detail: 'The first mark keeps a coast the paper remembers after the witness forgets it.',
    image: recordImage01,
    imageAlt: 'A stone breakwater vanishing into dense fog, no coastline visible beyond it',
    imageCaption: 'Recovered exposure, mark 01 — breakwater lost to fog; no coastline resolved.',
    record: {
      reference: 'AIP-C04 / chart 5, mark 01',
      recovered: 'Barometer log, survey launch (name effaced)',
      dated: 'First anchorage, season unrecorded',
      body: [
        'The survey never saw the coast it charted here. Fog held for the length of the anchorage, and the only instrument that kept working was the barometer. The surveyor plotted the shoreline from pressure alone — every fall in the glass read as land rising somewhere ahead, unseen.',
        { type: 'quote', text: '“No sight since the fourth day. Charting by the weight of air. If the coast is where the needle says, we will strike it before we ever see it.”' },
        'The latitude was inked; the longitude was left in pencil. Pencil is what the archive loses first, so the coordinate survives on one axis only. The coast is remembered as a pressure, not a place.',
      ],
      closing: 'Archivist’s note — the pressure log outlasted the launch’s own name, which appears nowhere in the recovered pages.',
    },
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
    image: recordImage02,
    imageAlt: 'An open ledger book with a rectangle on the page left deliberately blank, a quill pen beside it',
    imageCaption: 'Recovered exposure, mark 02 — the index rectangle, left blank on the ledger page.',
    record: {
      reference: 'AIP-C04 / chart 5, mark 02',
      recovered: 'Index margin, chart 5',
      dated: 'Second anchorage',
      body: [
        'Where a second landmark should be indexed, the surveyor drew a rectangle and left it empty. The margin note says only that the water here refused a scale: soundings came back different at every cast, as though the bottom were moving faster than the line could fall.',
        { type: 'quote', text: '“Sounded the same drift nine times. Nine depths. I will not average them into a single lie. Let the index stay blank.”' },
        'The blank was preserved exactly — blank — when the chart was filed. It is catalogued not as missing data but as the one honest mark on the sheet.',
      ],
      closing: 'Archivist’s note — the press has declined every later request to “complete” the index.',
    },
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
    image: recordImage03,
    imageAlt: 'A foggy stone harbor at dusk with a bell on a post and one distant lit window',
    imageCaption: 'Recovered exposure, mark 03 — the harbor from the deposition; bell and lit window, unconfirmed.',
    record: {
      reference: 'AIP-C04 / chart 5, mark 03',
      recovered: 'Witness deposition, folded inside the tube',
      dated: 'Filed after the survey returned short-handed',
      body: [
        'The third mark follows a coastline drawn from a single deposition. A crewman described a harbor he swore he had rowed into — a stone mole, a bell, a lit window — and the cartographer inked it as fast as he spoke. The line stops mid-curve, exactly where the witness stopped talking.',
        { type: 'quote', text: '“There was a bell. There was a window with a light still in it. I was going to say whose — ”  [deposition ends]' },
        'No harbor answering the description has been found on any later chart. The line is kept as evidence of a place that refused to finish being named.',
      ],
      closing: 'Archivist’s note — the crewman appears in the manifest at departure and not at return.',
    },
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
    image: recordImage04,
    imageAlt: 'A rolled, torn nautical chart left at the edge of dark moving water',
    imageCaption: 'Recovered exposure, mark 04 — final. The chart, trimmed, at the water it stopped charting.',
    record: {
      reference: 'AIP-C04 / chart 5, mark 04 — final',
      recovered: 'Lower margin, where the sheet was trimmed to the tube',
      dated: 'Last entry before the tube was sealed',
      body: [
        'The fourth mark sits on the lower contour, where the surveyor stopped drawing land and began drawing water leaving. The final strokes are not a coastline but a current — arrows running off the trimmed edge of the sheet, past where the paper was cut to fit the tube.',
        { type: 'quote', text: '“Land ends here, or the paper does. Following the set of the current instead. It goes somewhere the page cannot.”' },
        'The archive accepts the last coordinate as a current, not a border. What lay beyond the trimmed edge was never charted, and the tube was sealed the same day.',
      ],
      closing: 'Archivist’s note — this is the last mark on chart 5. The coast was never resurveyed.',
    },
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

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(240px, 0.72fr) 1fr' }, gap: { xs: 2, md: 3 }, p: { xs: 2, md: 3 } }}>
          <Box sx={{ alignSelf: 'start' }}>
            <Box
              sx={{
                position: 'relative',
                aspectRatio: '1 / 1',
                bgcolor: colors.surface,
                border: `1px solid ${colors.line}`,
                overflow: 'hidden',
              }}
            >
              <Box
                component="img"
                src={record.image}
                alt={record.imageAlt ?? record.title}
                sx={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.05)' }}
              />
            </Box>
            {record.imageCaption ? (
              <Typography sx={{ ...metaTextSx, mt: 1.2, color: colors.muted, fontSize: '0.58rem', lineHeight: 1.5, textTransform: 'none', letterSpacing: '0.02em' }}>
                {record.imageCaption}
              </Typography>
            ) : null}
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ ...metaTextSx, color: colors.muted }}>{record.label}</Typography>
            <Typography sx={{ mt: 1.1, fontFamily: fonts.display, fontSize: 'clamp(1.9rem, 4vw, 3.4rem)', fontWeight: 400, lineHeight: 0.98 }}>
              {record.title}
            </Typography>

            <Box sx={{ mt: 2, pt: 1.4, borderTop: `1px solid ${colors.line}`, display: 'flex', flexWrap: 'wrap', columnGap: 3, rowGap: 0.5 }}>
              {record.record?.reference ? (
                <Typography sx={{ ...metaTextSx, color: colors.muted }}>Reference : {record.record.reference}</Typography>
              ) : null}
              {record.record?.recovered ? (
                <Typography sx={{ ...metaTextSx, color: colors.muted }}>Recovered : {record.record.recovered}</Typography>
              ) : null}
              {record.record?.dated ? (
                <Typography sx={{ ...metaTextSx, color: colors.muted }}>Dated : {record.record.dated}</Typography>
              ) : null}
            </Box>

            <Box sx={{ mt: 2, display: 'grid', gap: 1.5 }}>
              {(record.record?.body ?? []).map((paragraph, index) => {
                const isQuote = typeof paragraph === 'object' && paragraph.type === 'quote';
                const text = isQuote ? paragraph.text : paragraph;

                return isQuote ? (
                  <Typography
                    key={index}
                    sx={{
                      pl: 2,
                      borderLeft: `1px solid ${colors.line}`,
                      fontFamily: fonts.display,
                      fontStyle: 'italic',
                      fontSize: { xs: '1.05rem', md: '1.18rem' },
                      lineHeight: 1.6,
                      color: colors.paper,
                      maxWidth: '54ch',
                    }}
                  >
                    {text}
                  </Typography>
                ) : (
                  <Typography key={index} sx={{ color: colors.paper, fontSize: { xs: '0.9rem', md: '0.95rem' }, lineHeight: 1.72, maxWidth: '60ch' }}>
                    {text}
                  </Typography>
                );
              })}
            </Box>

            {record.record?.closing ? (
              <Typography sx={{ mt: 2.25, pt: 1.4, borderTop: `1px solid ${colors.line}`, fontFamily: fonts.mono, fontStyle: 'italic', fontSize: '0.74rem', lineHeight: 1.6, color: colors.muted, maxWidth: '64ch' }}>
                {record.record.closing}
              </Typography>
            ) : null}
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
        <Box sx={{ display: 'grid', gap: { xs: 2, md: 2.5 }, minWidth: 0 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, alignItems: 'end', minWidth: 0 }}>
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

          <Box sx={{ display: 'grid', gap: 1.5, minWidth: 0 }}>
            <Box sx={{ p: 2, border: `1px solid ${colors.line}`, bgcolor: 'rgba(232,223,207,0.045)', minWidth: 0 }}>
              <Typography sx={{ ...metaTextSx, color: colors.paper }}>{activeRecord.label}</Typography>
              <Typography sx={{ mt: 0.9, fontFamily: fonts.display, fontSize: '1.65rem', lineHeight: 1 }}>{activeRecord.title}</Typography>
              <Typography sx={{ mt: 1.1, color: colors.muted, fontSize: '0.9rem', lineHeight: 1.65, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{activeRecord.detail}</Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, alignContent: 'start', gap: 1 }}>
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
                      justifyContent: 'center',
                      alignItems: 'center',
                      textAlign: 'center',
                      minWidth: 0,
                      minHeight: 46,
                      px: 1.2,
                      py: 1.1,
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
