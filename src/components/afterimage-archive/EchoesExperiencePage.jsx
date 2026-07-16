import { useEffect, useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import BriefcasePageShell from './BriefcasePageShell';
import { colors, fonts, layout, metaTextSx, shadows } from './archiveTokens';

/**
 * 실사진 미배치 상태의 임시 아트워크 (CSS gradient placeholder).
 * 사용자가 실제 사진을 준비하면 각 record 의 image 필드에
 * import 한 실제 이미지 경로를 넣고 이 헬퍼는 지워도 된다.
 */
const placeholderArtwork = (hueRotate) => ({
  backgroundImage: [
    'radial-gradient(ellipse 60% 42% at 34% 38%, rgba(232,223,207,0.5), transparent 70%)',
    'radial-gradient(ellipse 40% 60% at 72% 62%, rgba(232,223,207,0.22), transparent 66%)',
    'linear-gradient(168deg, transparent 42%, rgba(232,223,207,0.12) 52%, transparent 60%)',
    'radial-gradient(circle at 50% 88%, rgba(14,13,11,0.7), transparent 55%)',
    'linear-gradient(180deg, #35302a, #191612)',
  ].join(', '),
  filter: `grayscale(100%) contrast(1.05) hue-rotate(${hueRotate}deg)`,
});

const echoesRecords = [
  {
    id: 'mark-01',
    label: '01 RECORD 01',
    title: 'The burn in the upper field',
    detail: 'A pale bloom in the sky field where light found the paper before the printer did.',
    left: 22,
    top: 34,
    record: {
      reference: 'AIP-C06 / frame 6, mark 01',
      recovered: 'Silver print, upper register',
      dated: 'Exposure undated; print stamped twice',
      body: [
        'The bloom sits where sky should be even tone. Under the loupe it resolves into a soft ring, wider at the top than the bottom — the signature of light meeting the paper before the safelight was checked. Whoever caused it never signed a correction slip.',
        { type: 'quote', text: '“Ran it again under the same enlarger. The mark came back in the same place. It is not the paper. It is the light in the room.”' },
        'Two prints from the same negative carry the identical burn, in the identical field, at a five-year distance. The archive now catalogues it as part of the image rather than a flaw in it.',
      ],
      closing: 'Archivist’s note — no third print has ever been made to test whether the mark returns a third time.',
    },
  },
  {
    id: 'mark-02',
    label: '02 RECORD 02',
    title: 'The figure that did not move',
    detail: 'Everything around the long exposure blurred into motion. One figure held still long enough to stay sharp.',
    left: 47,
    top: 58,
    record: {
      reference: 'AIP-C06 / frame 6, mark 02',
      recovered: 'Long-exposure plate, center field',
      dated: 'Shutter left open beyond the marked interval',
      body: [
        'Everything that moved during the exposure left a soft trail — coat hems, a passing wheel, the edge of a curtain. One figure, near the center, holds a hard edge the whole way through. To stay that sharp on a plate this slow, a person has to stand still longer than seems natural to ask of anyone.',
        'No name is recorded for the figure. The photographer’s log lists only the count of the crowd, not its members.',
        { type: 'quote', text: '“Told them to hold for the plate. Only one held.”' },
      ],
      closing: 'Archivist’s note — the log entry above is the last line the photographer wrote before the notebook ends.',
    },
  },
  {
    id: 'mark-03',
    label: '03 RECORD 03',
    title: 'The torn register mark',
    detail: 'A corner registration cross is torn away — the print can no longer be aligned to anything but itself.',
    left: 68,
    top: 42,
    record: {
      reference: 'AIP-C06 / frame 6, mark 03',
      recovered: 'Registration corner, lower right of the negative sleeve',
      dated: 'Damage predates the archive’s acquisition',
      body: [
        'A small printed cross once sat in this corner, used to align the negative to its paper mask. Half of it is torn away, taking with it the only fixed point the print had. Every later reproduction has had to be squared by eye instead of by mark.',
        'The tear is old enough that its edge has yellowed at the same rate as the rest of the sleeve — it did not happen in this archive’s custody, whatever else did.',
        { type: 'quote', text: '“Without the cross we are aligning a ghost to a guess. Close enough has had to be good enough for forty years.”' },
      ],
      closing: 'Archivist’s note — a replacement register mark was proposed twice and rejected twice, on the grounds that a guess should not be allowed to look exact.',
    },
  },
  {
    id: 'mark-04',
    label: '04 RECORD 04',
    title: 'The second exposure',
    detail: 'Beneath the visible image, a fainter second picture surfaces — the same roll, wound back by one frame.',
    left: 81,
    top: 72,
    record: {
      reference: 'AIP-C06 / frame 6, mark 04 — final',
      recovered: 'Double exposure, lower-right density',
      dated: 'Two sittings, one frame apart',
      body: [
        'Held to raking light, the print gives up a second, fainter picture underneath the first — the same frame of film wound back and shot again, weeks or years apart. The two images do not agree with each other; one has a window open, the other has it shuttered.',
        'The archive has never printed the under-image on its own. Separating it from the frame that hides it would mean deciding which sitting the print belongs to, and there is no longer a way to ask.',
        { type: 'quote', text: '“Two rooms in one exposure. I only remember sitting for one of them.”' },
      ],
      closing: 'Archivist’s note — this is the last mark on frame 6. The roll was never developed a second time.',
    },
  },
];

function EchoesRecordPanel({ record, recordNumber, onClose, onPrevious, onNext }) {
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
        aria-labelledby="echoes-record-title"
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
          <Typography id="echoes-record-title" component="h2" sx={{ fontFamily: fonts.display, fontSize: 'clamp(2rem, 4vw, 3.8rem)', fontWeight: 400, lineHeight: 1 }}>
            Record {String(recordNumber).padStart(2, '0')}
          </Typography>
          <Typography sx={{ ...metaTextSx, color: colors.muted, textAlign: 'right' }}>
            {String(recordNumber).padStart(2, '0')} / 04&nbsp;&nbsp; ECHOES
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
                ...placeholderArtwork(recordNumber * 18),
              }}
            />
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
            COLLECTION : ECHOES&nbsp;&nbsp;&nbsp; INDEX : {recordNumber}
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

function EchoesArchivePage() {
  const [activeRecordId, setActiveRecordId] = useState(null);
  const [selectedRecordId, setSelectedRecordId] = useState(null);
  const activeRecord = useMemo(
    () => echoesRecords.find((record) => record.id === activeRecordId) ?? echoesRecords[0],
    [activeRecordId],
  );
  const selectedRecordIndex = selectedRecordId ? echoesRecords.findIndex((record) => record.id === selectedRecordId) : -1;
  const selectedRecord = selectedRecordIndex >= 0 ? echoesRecords[selectedRecordIndex] : null;
  const openRecord = (recordId) => {
    setActiveRecordId(recordId);
    setSelectedRecordId(recordId);
  };
  const showAdjacentRecord = (direction) => {
    const currentIndex = selectedRecordIndex >= 0 ? selectedRecordIndex : 0;
    const nextIndex = (currentIndex + direction + echoesRecords.length) % echoesRecords.length;
    const nextRecord = echoesRecords[nextIndex];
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
              <Typography sx={{ ...metaTextSx, color: colors.muted }}>COLLECTION 06</Typography>
              <Typography component="h1" sx={{ mt: 0.75, fontFamily: fonts.display, fontSize: 'clamp(2.1rem, 4.2vw, 4rem)', fontWeight: 400, lineHeight: 0.94, letterSpacing: '-0.035em' }}>
                Echoes
              </Typography>
            </Box>
            <Typography sx={{ ...metaTextSx, display: { xs: 'none', md: 'block' }, color: colors.muted, textAlign: 'right' }}>
              Frame 1/1 · 4 annotations
            </Typography>
          </Box>

          {/* 액자 구성 — 프레임(외곽) + 매트(안쪽 여백) + 사진 영역 */}
          <Box
            sx={{
              position: 'relative',
              width: '100%',
              aspectRatio: '1376 / 768',
              bgcolor: '#1c1914',
              border: '10px solid #0b0a08',
              outline: `1px solid ${colors.line}`,
              boxShadow: shadows.object,
              p: { xs: 1.5, md: 2.5 },
            }}
          >
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
                bgcolor: colors.paper,
                p: { xs: 1.5, md: 2.5 },
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  overflow: 'hidden',
                  ...placeholderArtwork(0),
                }}
              >
                {echoesRecords.map((record) => {
                  const isActive = record.id === activeRecord.id;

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
                        width: 14,
                        height: 14,
                        transform: 'translate(-50%, -50%)',
                        borderRadius: '50%',
                        border: `1px solid ${isActive ? colors.paper : 'rgba(232,223,207,0.55)'}`,
                        bgcolor: isActive ? colors.paper : 'rgba(20,18,15,0.55)',
                        boxShadow: isActive ? '0 0 0 4px rgba(232,223,207,0.18)' : 'none',
                        transition: 'background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease',
                        '&:hover': { borderColor: colors.paper },
                        '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '3px' },
                      }}
                    />
                  );
                })}
              </Box>
              <Typography
                sx={{
                  ...metaTextSx,
                  position: 'absolute',
                  bottom: { xs: 2, md: 6 },
                  left: '50%',
                  transform: 'translateX(-50%)',
                  color: '#6d6455',
                  fontSize: '0.5rem',
                  whiteSpace: 'nowrap',
                }}
              >
                ECHOES · UNTITLED AFTERIMAGE · {echoesRecords.length} ANNOTATIONS
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'grid', gap: 1.5, minWidth: 0 }}>
            <Box sx={{ p: 2, border: `1px solid ${colors.line}`, bgcolor: 'rgba(232,223,207,0.045)', minWidth: 0 }}>
              <Typography sx={{ ...metaTextSx, color: colors.paper }}>{activeRecord.label}</Typography>
              <Typography sx={{ mt: 0.9, fontFamily: fonts.display, fontSize: '1.65rem', lineHeight: 1 }}>{activeRecord.title}</Typography>
              <Typography sx={{ mt: 1.1, color: colors.muted, fontSize: '0.9rem', lineHeight: 1.65 }}>{activeRecord.detail}</Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, alignContent: 'start', gap: 1 }}>
              {echoesRecords.map((record) => {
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
        <EchoesRecordPanel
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

/**
 * EchoesExperiencePage 컴포넌트 — /collections/echoes
 *
 * Unknown Coast(05)/Departure(04)와 동일한 급의 커스텀 체험 페이지.
 * 액자(프레임+매트+사진) 구성 위에 4개 주석 지점을 배치하고,
 * 클릭 시 레퍼런스/회수처/날짜/본문/인용/아키비스트 노트를 갖춘
 * 전용 리더 모달을 연다.
 *
 * 실사진 미준비 상태이므로 사진 영역은 placeholderArtwork() 로 대체했다.
 * 실제 사진이 준비되면 이 파일의 placeholderArtwork() 호출부를
 * <Box component="img" src={...} /> 로 교체하면 된다.
 *
 * Example usage:
 * <Route path="/collections/echoes" element={<EchoesExperiencePage />} />
 */
function EchoesExperiencePage() {
  return <EchoesArchivePage />;
}

export default EchoesExperiencePage;
