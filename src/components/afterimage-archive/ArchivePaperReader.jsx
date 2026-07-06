import { useEffect } from 'react';

import { motion } from 'framer-motion';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import { colors, fonts, metaTextSx, shadows } from './archiveTokens';

const inkMuted = 'rgba(39,35,27,0.6)';
const inkLine = 'rgba(39,35,27,0.24)';

/**
 * ArchivePaperReader 컴포넌트 — 공유 종이 기록물 리더
 *
 * 오브젝트(가방/봉투)에서 꺼낸 문서를 전면 종이 문서 조판으로 읽는 오버레이.
 * 좌측 정렬 아카이브 레이아웃: 헤더 메타 → 표제 → 회수 정보 → 본문 문단/인용 → 아키비스트 노트 → 푸터.
 * 닫기: ESC, 배경 클릭, 우상단 CLOSE 버튼.
 *
 * Props:
 * @param {object} document - 기록물 데이터 { id, label, title, record } [Required]
 *   record: { reference, recovered, dated, body: (string | { type: 'quote', text: string })[], closing }
 * @param {string} collectionLabel - 소속 컬렉션 라벨 (헤더/푸터 표기) [Required]
 * @param {function} onClose - 리더 닫기 핸들러 [Required]
 *
 * Example usage:
 * <ArchivePaperReader document={doc} collectionLabel="Empty Rooms" onClose={closeReader} />
 */
function ArchivePaperReader({ document: readerDocument, collectionLabel, onClose }) {
  const record = readerDocument.record ?? {};
  const body = record.body ?? [];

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
      component={motion.div}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      sx={{
        position: 'fixed',
        zIndex: 20,
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        p: { xs: 1.5, md: 5 },
        bgcolor: 'rgba(5,5,5,0.82)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <Box
        component={motion.div}
        role="dialog"
        aria-modal="true"
        aria-label={`${readerDocument.title} 기록물 리더`}
        onClick={(event) => event.stopPropagation()}
        initial={{ opacity: 0, y: 26, rotateZ: -1.6, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, rotateZ: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        sx={{
          position: 'relative',
          width: 'min(92vw, 720px)',
          height: 'min(90dvh, 940px)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          textAlign: 'left',
          border: '1px solid rgba(39,35,27,0.2)',
          bgcolor: colors.paper,
          color: colors.ink,
          boxShadow: shadows.paper,
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(120deg, rgba(255,255,255,0.38), transparent 36%, rgba(0,0,0,0.08))',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'relative',
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            px: { xs: 2.75, md: 5 },
            pt: { xs: 2.5, md: 3.5 },
            pb: { xs: 2.5, md: 3 },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 2 }}>
            <Typography sx={{ ...metaTextSx, color: inkMuted }}>
              {readerDocument.label} · {collectionLabel}
            </Typography>
            <Typography sx={{ ...metaTextSx, color: inkMuted, flex: 1 }}>{record.reference}</Typography>
            <ButtonBase
              onClick={onClose}
              aria-label={`${readerDocument.title} 상세 닫기`}
              sx={{
                ...metaTextSx,
                px: 1,
                py: 0.5,
                color: colors.ink,
                border: `1px solid ${inkLine}`,
                '&:hover': { bgcolor: 'rgba(39,35,27,0.07)' },
                '&:focus-visible': { outline: `1px solid ${colors.ink}`, outlineOffset: '2px' },
              }}
            >
              Close ✕
            </ButtonBase>
          </Box>

          <Typography
            component="h2"
            sx={{
              mt: { xs: 2, md: 3 },
              fontFamily: fonts.display,
              fontSize: 'clamp(2rem, 5.4vw, 3.6rem)',
              fontWeight: 400,
              lineHeight: 0.96,
              letterSpacing: '-0.03em',
            }}
          >
            {readerDocument.title}
          </Typography>

          <Box
            sx={{
              mt: { xs: 2, md: 2.5 },
              pt: 1.25,
              borderTop: `1px solid ${inkLine}`,
              display: 'flex',
              flexWrap: 'wrap',
              columnGap: 3,
              rowGap: 0.5,
            }}
          >
            {record.recovered && (
              <Typography sx={{ ...metaTextSx, color: inkMuted }}>Recovered : {record.recovered}</Typography>
            )}
            {record.dated && (
              <Typography sx={{ ...metaTextSx, color: inkMuted }}>Dated : {record.dated}</Typography>
            )}
          </Box>

          <Box sx={{ mt: { xs: 2.25, md: 3 }, display: 'grid', gap: { xs: 1.75, md: 2.25 } }}>
            {body.map((paragraph, index) => {
              const isQuote = typeof paragraph === 'object' && paragraph.type === 'quote';
              const text = isQuote ? paragraph.text : paragraph;
              return isQuote ? (
                <Typography
                  key={index}
                  sx={{
                    pl: { xs: 1.75, md: 2.5 },
                    borderLeft: `1px solid ${inkLine}`,
                    fontFamily: fonts.display,
                    fontStyle: 'italic',
                    fontSize: { xs: '1.08rem', md: '1.22rem' },
                    lineHeight: 1.65,
                    maxWidth: '56ch',
                  }}
                >
                  {text}
                </Typography>
              ) : (
                <Typography
                  key={index}
                  sx={{ fontSize: { xs: '0.92rem', md: '0.98rem' }, lineHeight: 1.8, maxWidth: '62ch' }}
                >
                  {text}
                </Typography>
              );
            })}
          </Box>

          {record.closing && (
            <Typography
              sx={{
                mt: { xs: 2.5, md: 3.25 },
                pt: 1.5,
                borderTop: `1px solid ${inkLine}`,
                fontFamily: fonts.mono,
                fontStyle: 'italic',
                fontSize: '0.76rem',
                lineHeight: 1.65,
                color: inkMuted,
                maxWidth: '68ch',
              }}
            >
              {record.closing}
            </Typography>
          )}

          <Box
            sx={{
              mt: 'auto',
              pt: { xs: 2.5, md: 3 },
              display: 'flex',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Typography sx={{ ...metaTextSx, color: inkMuted }}>Afterimage Press · Archive copy</Typography>
            <Typography sx={{ ...metaTextSx, color: inkMuted }}>Every record remains incomplete</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default ArchivePaperReader;
