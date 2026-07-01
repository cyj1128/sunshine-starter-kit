import { useEffect, useMemo, useRef, useState } from 'react';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import issueCover from '../../assets/afterimage/issue-last-summer.jpg';
import { catalogueRecords, editorialMethods, institutionalRecords, proofs } from './afterimageContent';

const navItems = [
  ['Issue', '#issue'],
  ['Index', '#archive'],
  ['Plates', '#issue'],
  ['Marginalia', '#journal'],
  ['Colophon', '#about'],
];

const mediaCollections = [
  ['collection-book', 'Collection 001', 'The Last Summer', 'Book Spread', 'READ', 'Digitized', issueCover, catalogueRecords[0], 'This collection opens like a quiet publication. It is the only record that still accepts the shape of a book.'],
  ['collection-film', 'Collection 002', 'Signal Lost', 'Film Strip', 'INSPECT', 'Restricted Archive', proofs[1].image, catalogueRecords[5], 'The signal is not read as a page. It advances frame by frame, with missing intervals left visible.'],
  ['collection-blueprint', 'Collection 003', 'Empty Rooms', 'Blueprint', 'VIEW', 'Record Missing', proofs[0].image, catalogueRecords[2], 'Rooms are filed as plans. The archive preserves measurements, contradictions, and the shape of having been occupied.'],
  ['collection-drawer', 'Collection 004', 'Unknown Coast', 'Archive Drawer', 'ARCHIVE', 'Recovered Fragment', proofs[1].image, catalogueRecords[5], 'This collection is not opened. It is pulled out. The drawer is the interface and the record is the object.'],
  ['collection-letter', 'Collection 005', 'Departure', 'Folded Letter', 'OPEN', 'Pages Removed', proofs[2].image, catalogueRecords[3], 'A departure is reconstructed from paper, fold marks, and the sentence that never reached an address.'],
  ['collection-plate', 'Collection 006', 'Echoes', 'Framed Plate', 'INSPECT', 'Source Unknown', proofs[2].image, catalogueRecords[4], 'The final collection is viewed under glass. It does not conclude the archive; it leaves an afterimage.'],
].map(([id, number, title, format, cursor, status, image, record, note]) => ({
  id,
  number,
  title,
  format,
  cursor,
  status,
  image,
  record,
  note,
}));

const metaSx = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--type-micro)',
  lineHeight: 1.35,
  letterSpacing: '0.11em',
  textTransform: 'uppercase',
  fontVariantNumeric: 'tabular-nums',
};

const sectionSx = {
  width: '100%',
  maxWidth: 'var(--layout-max)',
  mx: 'auto',
  px: { xs: 'var(--page-x-mobile)', md: 'var(--page-x)' },
};

function ArchiveImage({ src, alt, sx }) {
  return <Box component="img" className="afterimage-image-develop" src={src} alt={alt} loading="lazy" sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(100%) contrast(1.08) brightness(0.9)', ...sx }} />;
}

function OpeningIssueCover() {
  return (
    <Box
      className="afterimage-opening-cover afterimage-reveal"
      aria-label="AFTERIMAGE PRESS Issue 001 cover"
      sx={{
        width: { xs: 'min(90vw, 520px)', md: 'clamp(500px, 39vw, 812px)' },
        aspectRatio: '812 / 940',
        left: { md: 'clamp(0px, 10vw, 208px)' },
        p: { xs: '22px', md: 'clamp(36px, 2.15vw, 44px)' },
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: { xs: '18px', md: '30px' },
        bgcolor: 'var(--aip-paper)',
        color: 'var(--aip-ink)',
        borderRadius: '5px',
        boxShadow: '0 34px 96px rgba(0, 0, 0, 0.42)',
        backgroundImage:
          'radial-gradient(circle at 20% 18%, rgba(11, 10, 8, 0.035) 0 0.8px, transparent 1px), radial-gradient(circle at 78% 84%, rgba(11, 10, 8, 0.03) 0 0.8px, transparent 1px), linear-gradient(90deg, rgba(11, 10, 8, 0.02), transparent 18%, transparent 82%, rgba(11, 10, 8, 0.03))',
        backgroundSize: '29px 31px, 37px 41px, 100% 100%',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 3 }}>
        <Typography sx={{ ...metaSx, letterSpacing: '0.08em', color: 'rgba(11, 10, 8, 0.2)' }}>AFTERIMAGE PRESS</Typography>
        <Typography sx={{ ...metaSx, letterSpacing: '0.08em', color: 'rgba(11, 10, 8, 0.2)' }}>SEOUL · 2024</Typography>
      </Box>
      <Box sx={{ height: '1px', bgcolor: 'rgba(11, 10, 8, 0.18)', flexShrink: 0 }} />
      <Box sx={{ width: '100%', aspectRatio: '709 / 593', overflow: 'hidden', flexShrink: 0 }}>
        <Box
          component="img"
          className="afterimage-image-develop"
          src={issueCover}
          alt="Black-and-white open road disappearing toward low hills under a cloudy sky"
          fetchPriority="high"
          sx={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 24%',
            filter: 'grayscale(100%) contrast(1.05) brightness(0.96)',
          }}
        />
      </Box>
      <Box sx={{ mt: { xs: 0, md: 0.5 } }}>
        <Box sx={{ height: '1px', bgcolor: 'rgba(11, 10, 8, 0.18)', mb: { xs: 2, md: 3 } }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 3, mb: 1.4 }}>
          <Box>
            <Typography sx={{ ...metaSx, fontSize: { xs: '0.66rem', md: '0.8rem' }, fontWeight: 600, letterSpacing: '0.05em', color: 'rgba(11, 10, 8, 0.18)', mb: 0.75 }}>THE LAST SUMMER</Typography>
            <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: { xs: '0.58rem', md: '0.7rem' }, lineHeight: 1.45, color: 'rgba(11, 10, 8, 0.18)' }}>Issue 001 · Collection 01</Typography>
          </Box>
          <Typography sx={{ ...metaSx, color: 'rgba(11, 10, 8, 0.18)' }}>AIP — 001</Typography>
        </Box>
        <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: { xs: '0.54rem', md: '0.66rem' }, lineHeight: 1.45, letterSpacing: '0.05em', color: 'rgba(11, 10, 8, 0.14)' }}>기억 / 대화 / 장소 / 감정 / 꿈 / 사진</Typography>
      </Box>
    </Box>
  );
}

function RuleLabel({ left, right, sx }) {
  return (
    <Box className="afterimage-reveal" sx={{ display: 'grid', gridTemplateColumns: 'auto minmax(40px, 1fr) auto', alignItems: 'center', gap: 2, color: 'var(--aip-dust)', ...sx }}>
      <Typography sx={metaSx}>{left}</Typography>
      <Box sx={{ height: '1px', bgcolor: 'var(--aip-rule-faint)' }} />
      <Typography sx={metaSx}>{right}</Typography>
    </Box>
  );
}

function MetadataStack({ items, sx }) {
  return (
    <Box sx={{ display: 'grid', borderTop: '1px solid var(--aip-rule-faint)', borderLeft: '1px solid var(--aip-rule-faint)', ...sx }}>
      {items.map(([label, value], index) => (
        <Box key={`${label}-${value}`} className="afterimage-footnote" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '0.85fr 1.15fr' }, gap: 2, p: 2, borderRight: '1px solid var(--aip-rule-faint)', borderBottom: '1px solid var(--aip-rule-faint)', animationDelay: `${index * 90}ms` }}>
          <Typography sx={{ ...metaSx, color: 'var(--aip-dust)' }}>{label}</Typography>
          <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', lineHeight: 1.45 }}>{value}</Typography>
        </Box>
      ))}
    </Box>
  );
}

function CollectionButton({ collection, active, onSelect }) {
  return (
    <ButtonBase data-cursor={collection.cursor} onClick={() => onSelect(collection.id)} aria-pressed={active} sx={{ display: 'grid', width: '100%', minHeight: { xs: 168, md: 208 }, p: { xs: 2, md: 2.5 }, textAlign: 'left', alignContent: 'space-between', borderTop: '1px solid var(--aip-rule-faint)', color: 'var(--aip-ink)', bgcolor: active ? 'rgba(216, 208, 194, 0.52)' : 'transparent', transition: 'background-color 160ms ease', '&:hover, &:focus-visible': { bgcolor: active ? 'rgba(216, 208, 194, 0.62)' : 'rgba(216, 208, 194, 0.26)' }, '&:focus-visible': { outline: '1px solid var(--aip-ink)', outlineOffset: '-5px' } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
        <Typography sx={metaSx}>{collection.number}</Typography>
        <Typography sx={{ ...metaSx, color: 'var(--aip-ash)' }}>{collection.format}</Typography>
      </Box>
      <Box>
        <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 4.8rem)', lineHeight: 0.9 }}>{collection.title}</Typography>
        <Typography sx={{ mt: 2, fontSize: '0.82rem', lineHeight: 1.55, color: 'var(--aip-ash)' }}>{collection.note}</Typography>
      </Box>
    </ButtonBase>
  );
}

function BookSpread({ collection }) {
  return (
    <Box className="afterimage-reader afterimage-reader-book">
      <Box className="afterimage-book-page">
        <RuleLabel left={collection.number} right="Cover" />
        <Typography component="h3" sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 7.2rem)', lineHeight: 0.86, mt: 8 }}>{collection.title}</Typography>
        <Typography sx={{ mt: 4, maxWidth: 460, fontSize: 'var(--type-body-lg)', lineHeight: 1.75, color: 'var(--aip-ash)' }}>A Publishing House for Things That No Longer Exist.</Typography>
      </Box>
      <Box className="afterimage-book-page">
        <ArchiveImage src={collection.image} alt={`${collection.title} cover material`} />
      </Box>
    </Box>
  );
}

function FilmStrip({ collection }) {
  const frames = [proofs[0], proofs[1], proofs[2], proofs[0], proofs[1]];
  return (
    <Box className="afterimage-reader">
      <RuleLabel left={collection.number} right="Film Strip / Missing Intervals" sx={{ mb: 3 }} />
      <Box className="afterimage-film-strip">
        {frames.map((frame, index) => (
          <Box key={`${frame.id}-${index}`} className="afterimage-film-frame" data-cursor="INSPECT">
            <ArchiveImage src={frame.image} alt={frame.alt} />
            <Typography sx={{ ...metaSx, mt: 1 }}>{frame.id} / Frame {String(index + 1).padStart(2, '0')}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function BlueprintSheet({ collection }) {
  return (
    <Box className="afterimage-reader afterimage-blueprint" data-cursor="VIEW">
      <RuleLabel left={collection.number} right="Measured Room / Plan" sx={{ mb: 5 }} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.15fr 0.85fr' }, gap: 4 }}>
        <Box className="afterimage-plan"><span /><span /><span /><span /><Typography sx={{ ...metaSx, position: 'absolute', left: 24, bottom: 24 }}>Window position disputed</Typography></Box>
        <MetadataStack items={[['Archive ID', collection.record.archiveId], ['Classification', collection.record.classification], ['Location', collection.record.location], ['Condition', collection.record.condition], ['Field Note', 'Three witnesses agreed only on the curtains.']]} />
      </Box>
    </Box>
  );
}

function DrawerReader({ onOpenRecord }) {
  return (
    <Box className="afterimage-reader">
      <RuleLabel left="Collection 004" right="Archive Cabinet / Pull Record" sx={{ mb: 4 }} />
      <Box className="afterimage-cabinet">
        {catalogueRecords.map((record, index) => (
          <ButtonBase key={record.id} data-cursor="ARCHIVE" onClick={() => onOpenRecord(record)} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.7fr 1fr 2fr 1fr' }, gap: 2, width: '100%', p: { xs: 2, md: 2.5 }, minHeight: 84, textAlign: 'left', color: 'inherit', borderTop: '1px solid var(--aip-rule)', transform: `translateX(${index % 2 === 0 ? 0 : 18}px)`, transition: 'transform 180ms ease, background-color 180ms ease', '&:hover, &:focus-visible': { transform: 'translateX(34px)', bgcolor: 'rgba(216, 208, 194, 0.4)' }, '&:focus-visible': { outline: '1px solid var(--aip-ink)', outlineOffset: '-5px' } }}>
            <Typography sx={metaSx}>{record.id}</Typography>
            <Typography sx={{ ...metaSx, color: 'var(--aip-ash)' }}>{record.type}</Typography>
            <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 3rem)', lineHeight: 0.96 }}>{record.title}</Typography>
            <Typography sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', lineHeight: 1.45 }}>{record.condition}</Typography>
          </ButtonBase>
        ))}
      </Box>
    </Box>
  );
}

function FoldedLetter({ collection }) {
  return (
    <Box className="afterimage-reader afterimage-letter" data-cursor="OPEN">
      <RuleLabel left={collection.number} right="Folded Letter / Unsent" sx={{ mb: 4 }} />
      <Box className="afterimage-letter-paper">
        <Typography sx={metaSx}>{collection.record.archiveId}</Typography>
        <Typography sx={{ mt: 8, fontFamily: 'var(--font-display)', fontSize: 'clamp(2.8rem, 6vw, 7rem)', lineHeight: 0.88 }}>{collection.record.title}</Typography>
        <Typography sx={{ mt: 4, maxWidth: 620, fontSize: '1rem', lineHeight: 1.85, color: 'var(--aip-ash)' }}>The address no longer exists. The fold is preserved because it is evidence of hesitation.</Typography>
      </Box>
    </Box>
  );
}

function FramedPlate({ collection }) {
  return (
    <Box className="afterimage-reader afterimage-plate" data-cursor="INSPECT">
      <RuleLabel left={collection.number} right="Framed Plate / Inspect" sx={{ mb: 4 }} />
      <Box className="afterimage-light-table"><ArchiveImage src={collection.image} alt={`${collection.title} plate`} /></Box>
      <MetadataStack sx={{ mt: 4 }} items={[['Archive ID', collection.record.archiveId], ['Source', collection.record.source], ['Condition', collection.record.condition], ['Field Note', 'The source is unknown. The afterimage remains.']]} />
    </Box>
  );
}

function CollectionReader({ collection, onOpenRecord }) {
  let reader = <FramedPlate collection={collection} />;

  if (collection.format === 'Book Spread') reader = <BookSpread collection={collection} />;
  if (collection.format === 'Film Strip') reader = <FilmStrip collection={collection} />;
  if (collection.format === 'Blueprint') reader = <BlueprintSheet collection={collection} />;
  if (collection.format === 'Archive Drawer') reader = <DrawerReader onOpenRecord={onOpenRecord} />;
  if (collection.format === 'Folded Letter') reader = <FoldedLetter collection={collection} />;

  return (
    <Box sx={{ minWidth: 0, width: '100%' }}>
      {reader}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
        <ButtonBase data-cursor="OPEN" onClick={() => onOpenRecord(collection.record)} sx={{ minHeight: 52, px: 2.5, border: '1px solid var(--aip-rule)', color: 'var(--aip-ink)', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', '&:hover, &:focus-visible': { bgcolor: 'var(--aip-ink)', color: 'var(--aip-paper)' }, '&:focus-visible': { outline: '1px solid var(--aip-ink)', outlineOffset: 4 } }}>
          Open Record
        </ButtonBase>
      </Box>
    </Box>
  );
}

function RecordDrawer({ record, onClose }) {
  if (!record) return null;
  return (
    <Box role="dialog" aria-label={`${record.id} archive drawer`} className="afterimage-record-drawer" data-cursor="ARCHIVE" sx={{ position: 'fixed', zIndex: 70, right: { xs: 16, md: 28 }, bottom: { xs: 16, md: 28 }, width: { xs: 'calc(100vw - 32px)', md: 540 }, maxHeight: 'calc(100dvh - 32px)', overflow: 'auto', p: { xs: 2, md: 3 }, bgcolor: '#F4F1EA', color: 'var(--aip-ink)', border: '1px solid var(--aip-rule)', boxShadow: '0 36px 96px rgba(11,10,8,0.34), 0 0 0 9999px rgba(11,10,8,0.08)' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, mb: 5 }}>
        <Box><Typography sx={{ ...metaSx, color: 'var(--aip-dust)' }}>Archive Drawer</Typography><Typography sx={{ ...metaSx, mt: 1 }}>{record.archiveId}</Typography></Box>
        <ButtonBase data-cursor="CLOSE" aria-label="Close archive drawer" onClick={onClose} sx={{ minWidth: 44, minHeight: 44, border: '1px solid var(--aip-rule)', fontFamily: 'var(--font-mono)', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', '&:hover, &:focus-visible': { bgcolor: 'var(--aip-ink)', color: 'var(--aip-paper)' } }}>Shut</ButtonBase>
      </Box>
      <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 5rem)', lineHeight: 0.9, mb: 4 }}>{record.title}</Typography>
      <MetadataStack items={[['Type', record.type], ['Recovered', record.recoveryDate], ['Source', record.source], ['Condition', record.condition], ['Classification', record.classification], ['Location', record.location]]} />
    </Box>
  );
}

function CursorLabel({ label, visible, cursorRef }) {
  return <Box ref={cursorRef} aria-hidden="true" sx={{ position: 'fixed', zIndex: 80, left: 0, top: 0, display: { xs: 'none', md: visible ? 'grid' : 'none' }, placeItems: 'center', width: 58, height: 58, border: '1px solid var(--aip-ink)', borderRadius: '50%', bgcolor: 'rgba(244,241,234,0.72)', color: 'var(--aip-ink)', pointerEvents: 'none', fontFamily: 'var(--font-mono)', fontSize: '0.52rem', letterSpacing: '0.08em', textTransform: 'uppercase', backdropFilter: 'blur(8px)' }}>{label}</Box>;
}

export default function AfterimageMediaArchivePage() {
  const [activeCollectionId, setActiveCollectionId] = useState(mediaCollections[0].id);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [cursor, setCursor] = useState({ label: 'READ', visible: false });
  const cursorRef = useRef(null);
  const activeCollection = useMemo(() => mediaCollections.find((collection) => collection.id === activeCollectionId) ?? mediaCollections[0], [activeCollectionId]);

  useEffect(() => {
    const moveCursor = (event) => {
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${event.clientX - 29}px, ${event.clientY - 29}px, 0)`;
    };
    window.addEventListener('pointermove', moveCursor);
    return () => window.removeEventListener('pointermove', moveCursor);
  }, []);

  useEffect(() => {
    const close = (event) => {
      if (event.key === 'Escape') setSelectedRecord(null);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  const updateCursor = (event) => {
    const target = event.target.closest?.('[data-cursor]');
    setCursor({ label: target?.getAttribute('data-cursor') ?? 'READ', visible: true });
  };

  return (
    <Box className="afterimage-site" onPointerOver={updateCursor} onPointerOut={() => setCursor((value) => ({ ...value, visible: false }))} sx={{ minHeight: '100vh', bgcolor: 'var(--aip-paper)', color: 'var(--aip-ink)', cursor: { md: 'none' }, overflowX: 'clip' }}>
      <CursorLabel {...cursor} cursorRef={cursorRef} />
      <Box component="header" sx={{ position: 'sticky', top: 0, zIndex: 40, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto 1fr' }, alignItems: 'center', gap: { xs: 1, md: 4 }, minHeight: { xs: 92, md: 72 }, px: { xs: 2, md: 3 }, py: { xs: 1.5, md: 0 }, bgcolor: 'rgba(5, 5, 5, 0.94)', color: 'var(--aip-paper)', borderBottom: '1px solid rgba(244, 241, 234, 0.18)', backdropFilter: 'blur(14px)' }}>
        <Link href="#access" color="inherit" underline="none" data-cursor="ARCHIVE"><Typography sx={{ ...metaSx, letterSpacing: '0.18em' }}>AFTERIMAGE PRESS</Typography></Link>
        <Box component="nav" aria-label="Primary navigation" sx={{ gridRow: { xs: 2, md: 1 }, gridColumn: { xs: '1', md: '2' } }}>
          <Box component="ul" sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1.5, md: 3 }, listStyle: 'none' }}>
            {navItems.map(([label, href]) => <Box component="li" key={`${label}-${href}`}><Link href={href} color="inherit" underline="none" data-cursor="VIEW" sx={{ ...metaSx, minHeight: 44, display: 'inline-flex', alignItems: 'center', color: 'rgba(244, 241, 234, 0.52)', '&:hover': { color: 'var(--aip-paper)' } }}>{label}</Link></Box>)}
          </Box>
        </Box>
        <Typography sx={{ ...metaSx, display: { xs: 'none', md: 'block' }, justifySelf: 'end', color: 'rgba(244, 241, 234, 0.52)' }}>EST. 2024 · COLLECTION 01 · ARCHIVE STATUS : ACTIVE</Typography>
      </Box>

      <Box component="main">
        <Box id="access" component="section" sx={{ minHeight: { xs: 'calc(100dvh - 92px)', md: 'calc(100dvh - 72px)' }, bgcolor: 'var(--aip-ink)', color: 'var(--aip-paper)', display: 'grid', justifyItems: 'center', alignItems: 'start', px: { xs: 1.5, md: 3 }, py: { xs: 2, md: 2.5 }, border: '1px solid rgba(244, 241, 234, 0.08)', borderTop: 0 }}>
          <OpeningIssueCover />
        </Box>

        <Box id="issue" component="section" sx={{ ...sectionSx, py: { xs: 9, md: 15 } }}>
          <RuleLabel left="Collection Index" right="Media decides the reading method" sx={{ mb: 6 }} />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '0.8fr 1.2fr' }, gap: { xs: 5, md: 8 }, alignItems: 'start' }}>
            <Box sx={{ borderBottom: '1px solid var(--aip-rule-faint)' }}>{mediaCollections.map((collection) => <CollectionButton key={collection.id} collection={collection} active={collection.id === activeCollection.id} onSelect={setActiveCollectionId} />)}</Box>
            <CollectionReader collection={activeCollection} onOpenRecord={setSelectedRecord} />
          </Box>
        </Box>

        <Box id="archive" component="section" sx={{ ...sectionSx, py: { xs: 9, md: 15 }, borderTop: '1px solid var(--aip-rule)' }}>
          <RuleLabel left="Archive Drawer" right="Recovered Records" sx={{ mb: 5 }} />
          <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: 'var(--type-h2)', lineHeight: 0.95, maxWidth: 980, mb: 6 }}>The drawer is the interface. Click a record to remove it from the cabinet.</Typography>
          <DrawerReader onOpenRecord={setSelectedRecord} />
        </Box>

        <Box id="journal" component="section" sx={{ ...sectionSx, py: { xs: 9, md: 15 }, borderTop: '1px solid var(--aip-rule-faint)' }}>
          <RuleLabel left="Field Notes" right="Editorial Method" sx={{ mb: 6 }} />
          <Box sx={{ display: 'grid', gap: { xs: 5, md: 8 } }}>
            {editorialMethods.map((entry) => (
              <Box key={entry.number} className="afterimage-reveal" data-cursor="READ" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.5fr 1.2fr 1.1fr' }, gap: { xs: 2, md: 5 }, borderTop: '1px solid var(--aip-rule)', pt: 3 }}>
                <Typography sx={metaSx}>{entry.number}</Typography>
                <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 5vw, 5.8rem)', lineHeight: 0.9 }}>{entry.method}</Typography>
                <Box><Typography sx={{ mb: 2, fontSize: 'var(--type-body-lg)', lineHeight: 1.7, color: 'var(--aip-ash)' }}>{entry.question}</Typography><MetadataStack items={[['Source', entry.source], ['Decision', entry.decision]]} /></Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box id="about" component="section" sx={{ ...sectionSx, py: { xs: 9, md: 16 }, borderTop: '1px solid var(--aip-rule)' }}>
          <RuleLabel left="Colophon" right="Institutional Record" sx={{ mb: 6 }} />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' }, gap: { xs: 5, md: 3 } }}>
            <Typography component="h2" sx={{ gridColumn: { xs: '1', md: '1 / span 7' }, fontFamily: 'var(--font-display)', fontSize: 'var(--type-h1)', lineHeight: 0.88 }}>The trace is not the thing. It is what survived.</Typography>
            <Box sx={{ gridColumn: { xs: '1', md: '9 / span 4' } }}><MetadataStack items={institutionalRecords} /></Box>
            <Typography sx={{ gridColumn: { xs: '1', md: '4 / span 5' }, mt: { xs: 3, md: 10 }, fontSize: 'var(--type-body-lg)', lineHeight: 1.85, color: 'var(--aip-ash)' }}>AFTERIMAGE PRESS is remembered as a preservation institution: a place where books, film strips, folded letters, plans, drawers, and photographic plates each demand their own method of reading.</Typography>
            <Box sx={{ gridColumn: '1 / -1', mt: 10, pt: 2, borderTop: '1px solid var(--aip-rule)' }}><Typography sx={{ ...metaSx, color: 'var(--aip-ash)' }}>AFTERIMAGE PRESS © 2026 / Catalogue remains open / Preservation continues</Typography></Box>
          </Box>
        </Box>
      </Box>
      <RecordDrawer record={selectedRecord} onClose={() => setSelectedRecord(null)} />
    </Box>
  );
}
