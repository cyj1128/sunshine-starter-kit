import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import heroImage from '../../assets/afterimage/hero-road.jpg';
import issueCover from '../../assets/afterimage/issue-last-summer.jpg';
import { archiveRecords, fragments, journalEntries } from './afterimageContent';

const navItems = [
  { label: 'Issue', href: '#issue' },
  { label: 'Archive', href: '#archive' },
  { label: 'Journal', href: '#journal' },
  { label: 'About', href: '#about' },
];

const metaSx = {
  fontSize: '0.6875rem',
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '0.13em',
  textTransform: 'uppercase',
  fontVariantNumeric: 'tabular-nums',
};

const sectionSx = {
  px: { xs: 2, sm: 3.5, lg: 6 },
  py: { xs: 10, md: 16, lg: 20 },
};

const fallbackImage =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"%3E%3Crect width="1200" height="900" fill="%23d9d9d9"/%3E%3Cpath d="M0 450h1200M600 0v900" stroke="%23b6b2aa" stroke-width="1"/%3E%3C/svg%3E';

function ArchiveImage({ src, alt, sx }) {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading="lazy"
      onError={(event) => {
        event.currentTarget.onerror = null;
        event.currentTarget.src = fallbackImage;
      }}
      sx={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        filter: 'grayscale(100%) contrast(0.92)',
        backgroundColor: 'grey.200',
        ...sx,
      }}
    />
  );
}

function SectionIndex({ number, children, color = 'text.secondary' }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: { xs: 5, md: 8 } }}>
      <Typography sx={{ ...metaSx, color }}>{number}</Typography>
      <Box sx={{ width: 28, height: '1px', bgcolor: color }} />
      <Typography sx={{ ...metaSx, color }}>{children}</Typography>
    </Box>
  );
}

function AfterimagePressPage() {
  return (
    <Box sx={{ bgcolor: 'background.default', color: 'text.primary', overflow: 'clip' }}>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr auto 1fr' },
          alignItems: 'center',
          gap: { xs: 1.5, sm: 3 },
          minHeight: { xs: 92, sm: 72 },
          px: { xs: 2, sm: 3.5, lg: 6 },
          py: { xs: 1.75, sm: 0 },
          bgcolor: 'rgba(244, 244, 241, 0.97)',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Link href="#top" color="inherit" underline="none" sx={{ width: 'fit-content' }}>
          <Typography sx={{ ...metaSx, fontSize: '0.75rem', letterSpacing: '0.08em' }}>
            AFTERIMAGE PRESS
          </Typography>
        </Link>

        <Box component="nav" aria-label="Primary navigation" sx={{ gridRow: { xs: 2, sm: 1 }, gridColumn: { xs: '1', sm: '2' } }}>
          <Box component="ul" sx={{ display: 'flex', gap: { xs: 2.5, md: 4 }, listStyle: 'none' }}>
            {navItems.map((item) => (
              <Box component="li" key={item.href}>
                <Link href={item.href} color="inherit" underline="none" sx={{ ...metaSx, '&:hover': { color: 'text.secondary' } }}>
                  {item.label}
                </Link>
              </Box>
            ))}
          </Box>
        </Box>

        <Typography sx={{ ...metaSx, display: { xs: 'none', sm: 'block' }, justifySelf: 'end', color: 'text.secondary' }}>
          Est. 2024 · Collection 01
        </Typography>
      </Box>

      <Box component="main">
        <Box
          id="top"
          component="section"
          aria-labelledby="hero-title"
          sx={{
            ...sectionSx,
            pt: { xs: 7, sm: 9, md: 11 },
            minHeight: { md: 'calc(100svh - 72px)' },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' },
            gridTemplateRows: { md: 'auto 1fr auto' },
            columnGap: { md: 3 },
          }}
        >
          <Box sx={{ gridColumn: { md: '1 / span 5' }, display: 'flex', justifyContent: 'space-between', mb: { xs: 8, md: 0 } }}>
            <Typography sx={{ ...metaSx, color: 'text.secondary' }}>AIP — 001</Typography>
            <Typography sx={{ ...metaSx, color: 'text.secondary' }}>Seoul / 37.5665 N</Typography>
          </Box>

          <Typography
            id="hero-title"
            component="h1"
            className="afterimage-reveal"
            sx={{
              gridColumn: { md: '1 / span 8' },
              gridRow: { md: '2' },
              alignSelf: 'center',
              position: 'relative',
              zIndex: 1,
              maxWidth: '12ch',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.6rem, 9.4vw, 9.5rem)',
              fontWeight: 400,
              lineHeight: 0.86,
              letterSpacing: '-0.055em',
              textWrap: 'balance',
            }}
          >
            A Publishing House for Things That No Longer Exist.
          </Typography>

          <Box
            component="figure"
            className="afterimage-image-reveal"
            sx={{
              gridColumn: { md: '9 / -1' },
              gridRow: { md: '1 / span 3' },
              mt: { xs: 8, md: 0 },
              alignSelf: 'stretch',
              minHeight: { xs: 420, md: 620 },
              display: 'grid',
              gridTemplateRows: '1fr auto',
            }}
          >
            <ArchiveImage
              src={heroImage}
              alt="A solitary road disappearing into a fog-covered mountain pass"
              sx={{ objectPosition: '48% center' }}
            />
            <Box component="figcaption" sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, pt: 1.5 }}>
              <Typography sx={metaSx}>Evidence No. IM-001</Typography>
              <Typography sx={{ ...metaSx, color: 'text.secondary', textAlign: 'right' }}>Road, source unknown</Typography>
            </Box>
          </Box>

          <Box sx={{ gridColumn: { md: '1 / span 4' }, gridRow: { md: '3' }, mt: { xs: 9, md: 0 }, alignSelf: 'end' }}>
            <Typography sx={{ maxWidth: '34ch', color: 'text.secondary', fontSize: '0.875rem', lineHeight: 1.6 }}>
              An independent archive of memories, places, conversations, and signals that have slipped beyond reach.
            </Typography>
            <Link href="#issue" color="inherit" underline="none" sx={{ ...metaSx, display: 'inline-block', mt: 3, borderBottom: '1px solid', pb: 0.5 }}>
              Enter the archive ↓
            </Link>
          </Box>
        </Box>

        <Box
          id="issue"
          component="section"
          aria-labelledby="issue-title"
          sx={{ ...sectionSx, bgcolor: 'primary.main', color: 'primary.contrastText' }}
        >
          <SectionIndex number="01" color="rgba(244,244,241,0.58)">Featured Issue</SectionIndex>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' }, gap: { xs: 7, md: 3 } }}>
            <Box component="figure" className="afterimage-image-reveal" sx={{ gridColumn: { md: '1 / span 6' } }}>
              <Box sx={{ aspectRatio: { xs: '4 / 5', md: '5 / 6' }, overflow: 'hidden' }}>
                <ArchiveImage
                  src={issueCover}
                  alt="An empty road crossing a pale desert beneath distant hills"
                />
              </Box>
              <Box component="figcaption" sx={{ display: 'flex', justifyContent: 'space-between', pt: 1.5 }}>
                <Typography sx={{ ...metaSx, color: 'inherit' }}>Cover Image 01</Typography>
                <Typography sx={{ ...metaSx, color: 'rgba(244,244,241,0.58)' }}>Field Archive, 2019</Typography>
              </Box>
            </Box>

            <Box sx={{ gridColumn: { md: '8 / -1' }, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: { xs: 7, md: 12 } }}>
                  <Typography sx={metaSx}>Issue 001</Typography>
                  <Typography sx={{ ...metaSx, color: 'rgba(244,244,241,0.58)' }}>Summer / 2024</Typography>
                </Box>
                <Typography
                  id="issue-title"
                  component="h2"
                  className="afterimage-reveal"
                  sx={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(4rem, 8vw, 8.5rem)',
                    fontWeight: 400,
                    lineHeight: 0.86,
                    letterSpacing: '-0.055em',
                  }}
                >
                  Last<br /><Box component="span" sx={{ fontStyle: 'italic', ml: { xs: 4, md: 8 } }}>Summer</Box>
                </Typography>
              </Box>
              <Box sx={{ mt: { xs: 10, md: 14 }, display: 'grid', gridTemplateColumns: { sm: '1fr 2fr' }, gap: 3, borderTop: '1px solid rgba(244,244,241,0.24)', pt: 3 }}>
                <Typography sx={{ ...metaSx, color: 'rgba(244,244,241,0.58)' }}>Publication note</Typography>
                <Typography sx={{ maxWidth: '36ch', fontFamily: 'var(--font-display)', fontSize: '1.35rem', lineHeight: 1.35 }}>
                  A record of one season remembered by people who disagree about when it ended.
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Box id="archive" component="section" aria-labelledby="archive-title" sx={sectionSx}>
          <SectionIndex number="02">Latest Archive</SectionIndex>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' }, gap: 3, mb: { xs: 8, md: 12 } }}>
            <Typography
              id="archive-title"
              component="h2"
              className="afterimage-reveal"
              sx={{ gridColumn: { md: '1 / span 7' }, fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 6vw, 6.5rem)', lineHeight: 0.95, letterSpacing: '-0.045em' }}
            >
              Records of absence,
              <Box component="span" sx={{ display: 'block', ml: { sm: '16%' }, fontStyle: 'italic', color: 'text.secondary' }}>filed without conclusion.</Box>
            </Typography>
            <Typography sx={{ gridColumn: { md: '10 / -1' }, alignSelf: 'end', maxWidth: '30ch', color: 'text.secondary', fontSize: '0.875rem', lineHeight: 1.7 }}>
              Collection 01 contains 42 records recovered between 2007 and 2024. Provenance remains incomplete.
            </Typography>
          </Box>

          <Box sx={{ borderTop: '1px solid', borderColor: 'text.primary' }}>
            {archiveRecords.map((record) => (
              <Box
                key={record.id}
                component="article"
                tabIndex={0}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '4.5rem 1fr auto', md: '1fr 2fr 6fr 2fr 1fr' },
                  gap: { xs: 1.5, md: 3 },
                  alignItems: 'baseline',
                  py: { xs: 2.5, md: 3.25 },
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  transition: 'padding 300ms ease, color 300ms ease',
                  '&:hover, &:focus-visible': { px: { md: 1.5 }, color: 'text.secondary', outline: 'none' },
                }}
              >
                <Typography sx={metaSx}>{record.id}</Typography>
                <Typography sx={{ ...metaSx, color: 'text.secondary', display: { xs: 'none', md: 'block' } }}>{record.type}</Typography>
                <Typography component="h3" sx={{ gridColumn: { xs: '2', md: 'auto' }, fontFamily: 'var(--font-display)', fontSize: { xs: '1.2rem', md: '1.5rem' }, lineHeight: 1.2 }}>
                  {record.title}
                </Typography>
                <Typography sx={{ ...metaSx, color: 'text.secondary', display: { xs: 'none', md: 'block' } }}>{record.location}</Typography>
                <Typography sx={{ ...metaSx, justifySelf: 'end' }}>{record.year}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section" aria-labelledby="fragments-title" sx={{ ...sectionSx, pt: { xs: 2, md: 5 } }}>
          <SectionIndex number="03">Selected Fragments</SectionIndex>
          <Typography
            id="fragments-title"
            component="h2"
            className="afterimage-reveal"
            sx={{ maxWidth: '8ch', mb: { xs: 9, md: 16 }, fontFamily: 'var(--font-display)', fontSize: 'clamp(4rem, 9vw, 9rem)', fontWeight: 400, lineHeight: 0.86, letterSpacing: '-0.055em' }}
          >
            What remains is rarely complete.
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' }, rowGap: { xs: 10, md: 16 }, columnGap: 3 }}>
            {fragments.map((fragment, index) => (
              <Box
                key={fragment.id}
                component="figure"
                className="afterimage-image-reveal"
                sx={{
                  gridColumn: { md: index === 0 ? '1 / span 5' : index === 1 ? '8 / -1' : '3 / span 7' },
                  mt: { md: index === 1 ? 24 : 0 },
                }}
              >
                <Box sx={{ aspectRatio: index === 2 ? '16 / 9' : index === 1 ? '4 / 5' : '5 / 6', overflow: 'hidden' }}>
                  <ArchiveImage src={fragment.image} alt={fragment.alt} />
                </Box>
                <Box component="figcaption" sx={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 3, pt: 1.75 }}>
                  <Typography sx={metaSx}>{fragment.id}</Typography>
                  <Box>
                    <Typography sx={{ ...metaSx, mb: 0.75 }}>{fragment.title}</Typography>
                    <Typography sx={{ color: 'text.secondary', fontSize: '0.78rem', lineHeight: 1.5 }}>{fragment.caption}</Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          <Box component="blockquote" className="afterimage-reveal" sx={{ maxWidth: '36ch', mx: 'auto', my: { xs: 14, md: 24 }, textAlign: 'center' }}>
            <Typography sx={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2rem, 4vw, 4.2rem)', lineHeight: 1.05 }}>
              “I remember the light. I no longer remember the room.”
            </Typography>
            <Typography component="cite" sx={{ ...metaSx, display: 'block', mt: 4, color: 'text.secondary', fontStyle: 'normal' }}>Oral Record CV-011</Typography>
          </Box>
        </Box>

        <Box id="journal" component="section" aria-labelledby="journal-title" sx={{ ...sectionSx, bgcolor: 'secondary.main', color: 'secondary.contrastText' }}>
          <SectionIndex number="04" color="rgba(244,244,241,0.58)">Journal</SectionIndex>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' }, gap: 3 }}>
            <Typography id="journal-title" component="h2" sx={{ gridColumn: { md: '1 / span 4' }, fontFamily: 'var(--font-display)', fontSize: 'clamp(3.5rem, 6vw, 6.5rem)', lineHeight: 0.9, letterSpacing: '-0.05em' }}>
              Field<br /><Box component="span" sx={{ ml: { xs: 4, md: 8 }, fontStyle: 'italic' }}>Notes</Box>
            </Typography>
            <Box sx={{ gridColumn: { md: '6 / -1' }, mt: { xs: 8, md: 0 }, borderTop: '1px solid rgba(244,244,241,0.35)' }}>
              {journalEntries.map((entry) => (
                <Box key={entry.number} component="article" sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr auto', sm: '1fr 6fr 2fr' }, gap: 2, py: 3.5, borderBottom: '1px solid rgba(244,244,241,0.2)' }}>
                  <Typography sx={{ ...metaSx, color: 'rgba(244,244,241,0.58)' }}>{entry.number}</Typography>
                  <Typography component="h3" sx={{ gridColumn: { xs: '1 / -1', sm: 'auto' }, gridRow: { xs: 2, sm: 1 }, fontFamily: 'var(--font-display)', fontSize: { xs: '1.35rem', md: '1.65rem' }, lineHeight: 1.2 }}>{entry.title}</Typography>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography sx={metaSx}>{entry.date}</Typography>
                    <Typography sx={{ ...metaSx, mt: 0.75, color: 'rgba(244,244,241,0.58)' }}>{entry.type}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box id="about" component="section" aria-labelledby="about-title" sx={{ ...sectionSx, minHeight: { md: '90svh' }, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <SectionIndex number="05">About the Institution</SectionIndex>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' }, gap: 3 }}>
            <Typography id="about-title" component="h2" className="afterimage-reveal" sx={{ gridColumn: { md: '1 / span 9' }, fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 7vw, 7.5rem)', fontWeight: 400, lineHeight: 0.92, letterSpacing: '-0.052em' }}>
              We publish the distance between what happened and what remains.
            </Typography>
            <Box sx={{ gridColumn: { md: '9 / -1' }, mt: { xs: 9, md: 18 } }}>
              <Typography sx={{ fontSize: '1rem', lineHeight: 1.75, textWrap: 'pretty' }}>
                AFTERIMAGE PRESS is an independent publishing house and research archive dedicated to disappeared places, unfinished conversations, unstable memories, and signals without origin.
              </Typography>
              <Typography sx={{ mt: 3, color: 'text.secondary', fontSize: '0.875rem', lineHeight: 1.7 }}>
                We do not restore what has been lost. We preserve the shape of its absence.
              </Typography>
            </Box>
          </Box>
          <Box sx={{ mt: { xs: 16, md: 24 }, pt: 2.5, borderTop: '1px solid', display: 'flex', justifyContent: 'space-between', gap: 3 }}>
            <Typography sx={metaSx}>Closing Record / CR-001</Typography>
            <Typography sx={{ ...metaSx, color: 'text.secondary', textAlign: 'right' }}>The trace is not the thing. It is what survived.</Typography>
          </Box>
        </Box>
      </Box>

      <Box component="footer" sx={{ px: { xs: 2, sm: 3.5, lg: 6 }, py: 4, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr auto 1fr' }, gap: 2 }}>
        <Typography sx={metaSx}>AFTERIMAGE PRESS © 2024</Typography>
        <Typography sx={{ ...metaSx, color: 'rgba(244,244,241,0.58)' }}>Archive remains open</Typography>
        <Typography sx={{ ...metaSx, justifySelf: { sm: 'end' } }}>37°34′N 126°58′E</Typography>
      </Box>
    </Box>
  );
}

export default AfterimagePressPage;
