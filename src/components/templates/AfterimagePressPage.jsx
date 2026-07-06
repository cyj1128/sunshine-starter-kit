import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

import heroImage from '../../assets/afterimage/hero-road.jpg';
import issueCover from '../../assets/afterimage/issue-last-summer.jpg';
import {
  catalogueRecords,
  collectionSequence,
  editorialMethods,
  institutionalRecords,
  proofs,
  worldviewSubjects,
} from './afterimageContent';
import turnJs4Source from '../../vendor/turnjs/turn.min.js?raw';

const chapterIds = ['top', 'issue', 'archive', 'proofs', 'journal', 'closing-record'];
const chapterPageIndexes = [2, 4, 6, 8, 10, 12];
const turnDuration = 1200;
const bookDesignSize = {
  single: { width: 700, height: 924 },
  double: { width: 1793, height: 1040 },
};

function isChrome() {
  return typeof navigator !== 'undefined' && navigator.userAgent.includes('Chrome');
}

function installTurnJs4($) {
  if (typeof window === 'undefined' || $.fn.turn?.__afterimageTurn4) {
    return;
  }

  window.jQuery = $;
  window.$ = $;

  const script = document.createElement('script');
  script.textContent = turnJs4Source;
  document.head.appendChild(script);
  script.remove();

  if (typeof $.fn.turn === 'function') {
    $.fn.turn.__afterimageTurn4 = true;
  }
}

const koTitles = {
  'AFTERIMAGE PRESS': '애프터이미지 프레스',
  'Est. 2024 · Collection 01': '2024년부터 수집된 첫 번째 묶음',
  'Independent Publishing Institution': '독립 출판 기관',
  'Archive Status : Active': '아카이브 상태 : 활성',
  'Black-and-white publishing house': '흑백 지면으로 남기는 출판사',
  'Printed spread': '펼쳐 읽는 지면',
  'A Publishing House for Things That No Longer Exist.': '사라진 것들이 다시 지면에 머무는 곳.',
  'Imprint Position': '출판사의 자리',
  'For records that resist binding.': '제본되지 않는 기록들을 위하여.',
  'The press begins where a book can no longer hold its subject. Each issue keeps the trace close to its uncertainty.':
    '책 한 권으로 붙잡을 수 없는 것들에서 이 출판사는 출발한다. 각 호는 흔적을 또렷하게 정리하기보다 불확실성 곁에 둔다.',
  'Open the index ↓': '색인 열기 ↓',
  'Issue Spread': '이슈 지면',
  'Cover Image 01': '표지 도판 01',
  'Field Archive, 2019': '현장 아카이브, 2019',
  'Issue 001': '1호',
  'Summer / 2024': '2024년 여름호',
  'Last Summer': '지난 여름',
  'Publication note': '편집 후기',
  'A seasonal issue assembled from memory, place, and an unfinished conversation about when it ended.':
    '끝난 시점을 끝내 확정하지 못한 기억, 장소, 대화를 한 권의 계절호로 엮었다.',
  'Index of Records': '기록 목록',
  'A register of titles the press cannot bind.': '한 권으로 묶이지 않는 제목들의 목록.',
  'Six subjects, filed without conclusion.': '여섯 갈래의 항목은 결론 대신 분류만 남긴다.',
  'Filed by trace: memory, conversation, place, feeling, dream, and photograph.':
    '기억, 대화, 장소, 감정, 꿈, 사진. 이 출판사는 흔적의 종류에 따라 항목을 나눈다.',
  'Proof Plates': '교정 도판',
  'Proof plates before binding.': '제본 전에 남겨둔 흑백 교정지.',
  'Unbound images, captions, and stray sentences from the press room, kept before they can pretend to be complete.':
    '완성본인 척하기 전, 인쇄실에 남겨둔 이미지와 캡션, 길을 잃은 문장들.',
  'I remember the light. I no longer remember the room.': '빛은 기억나지만, 그 방은 더 이상 떠오르지 않는다.',
  'Oral Record CV-011': '구술 채록 CV-011',
  'Marginal Notes': '난외 메모',
  'How We Read the Remains': '남겨진 것을 읽는 방식',
  'Notes from the editorial desk are kept with their doubts intact. Sources are checked, questions are left open, and captions are set before press.':
    '편집자의 메모는 의심까지 함께 보존된다. 출처를 대조하고, 질문은 닫지 않은 채, 인쇄 직전의 캡션으로 남긴다.',
  'Source Record': '출처 대조',
  'Interpretive Question': '해석의 질문',
  'Editorial Decision': '편집 결정',
  'Closing Record': '마감 기록',
  'Colophon': '판권지',
  'Filed after the issue goes to press.': '인쇄가 시작된 뒤에야 남겨지는 기록.',
  'Issue 001 closes with unresolved sources still intact: a road without origin, a season without a fixed end, and records prepared for release without repair.':
    '1호는 풀리지 않은 출처를 그대로 품은 채 닫힌다. 기원을 알 수 없는 길, 끝이 정해지지 않은 계절, 복원하지 않고 출간을 기다리는 기록들.',
  'The house leaves each source in its provisional state. Nothing is restored for the reader; the issue is only gathered, numbered, and released.':
    '이 출판사는 출처를 임시 상태 그대로 둔다. 독자를 위해 복원하지 않고, 다만 모으고 번호를 붙여 발행한다.',
  'Closing Record / AIP-001': '마감 기록 / AIP-001호',
  'The trace is not the thing. It is what survived.': '흔적은 원본이 아니라, 살아남은 부분이다.',
  'AFTERIMAGE PRESS © 2026': '애프터이미지 프레스 © 2026',
  'Catalogue remains open': '목록은 아직 닫히지 않았다',
  'Every publication remains incomplete.': '모든 출판물은 미완의 상태로 남는다.',
  'Some records cannot be recovered.': '일부 기록은 복원될 수 없다.',
  'Preservation continues.': '보존은 계속된다.',
  '37°34′N 126°58′E': '북위 37도 34분, 동경 126도 58분',
};

function koTitle(text) {
  const translation = koTitles[text];

  return translation ? { 'data-ko': translation } : {};
}

const metaSx = {
  fontFamily: 'var(--font-mono, "IBM Plex Mono", monospace)',
  fontSize: '0.66rem',
  fontWeight: 500,
  lineHeight: 1.35,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  fontVariantNumeric: 'tabular-nums',
};

const pageSx = {
  position: 'relative',
  width: '100%',
  height: '100%',
  minHeight: 0,
  p: { xs: 2.5, sm: 4, md: 5.5, lg: 6 },
  bgcolor: '#f7f6f1',
  color: '#050505',
  overflow: 'hidden',
  backgroundImage:
    'radial-gradient(circle at 20% 18%, rgba(5,5,5,0.045) 0 0.8px, transparent 1px), radial-gradient(circle at 78% 84%, rgba(5,5,5,0.035) 0 0.8px, transparent 1px), linear-gradient(90deg, rgba(5,5,5,0.025), transparent 18%, transparent 82%, rgba(5,5,5,0.035))',
  backgroundSize: '29px 31px, 37px 41px, 100% 100%',
  boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08)',
};

const spreadSx = {
  position: 'relative',
  display: 'grid',
  gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
  gap: { xs: 1.25, md: 0 },
  alignItems: 'stretch',
  flex: '0 0 100%',
  width: '100%',
  maxWidth: 'none',
  mx: 0,
  overflow: 'hidden',
  contain: 'paint',
};

const bookFrameSx = {
  position: 'relative',
  width: '100%',
  p: { xs: 0.5, sm: 0.75, md: 1 },
  bgcolor: '#050505',
  overflow: 'hidden',
  boxShadow: '0 2.25rem 4.5rem rgba(0,0,0,0.58), 0 0 0 1px rgba(255,255,255,0.06)',
  '&::before': {
    content: '""',
    display: { xs: 'none', md: 'block' },
    position: 'absolute',
    zIndex: 4,
    top: { md: 18 },
    bottom: { md: 18 },
    left: '50%',
    width: 76,
    pointerEvents: 'none',
    transform: 'translateX(-50%)',
    background:
      'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.035) 20%, rgba(0,0,0,0.12) 42%, rgba(255,255,255,0.3) 49%, rgba(0,0,0,0.13) 55%, rgba(0,0,0,0.035) 78%, transparent 100%)',
    filter: 'blur(4px)',
    opacity: 0.72,
    mixBlendMode: 'multiply',
    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 9%, #000 91%, transparent 100%)',
    maskImage: 'linear-gradient(to bottom, transparent 0%, #000 9%, #000 91%, transparent 100%)',
  },
  '&::after': {
    content: '""',
    display: { xs: 'none', md: 'block' },
    position: 'absolute',
    zIndex: 1,
    left: '50%',
    bottom: 12,
    width: '54%',
    height: 18,
    transform: 'translateX(-50%)',
    borderRadius: '50%',
    background: 'rgba(0,0,0,0.45)',
    filter: 'blur(14px)',
    pointerEvents: 'none',
  },
  '&[data-book-motion="fold_corner"]::before, &[data-book-motion="user_fold"]::before, &[data-book-motion="flipping"]::before': {
    opacity: 0.92,
    filter: 'blur(3px)',
  },
  '&[data-book-motion="flipping"]::after': {
    opacity: 0.86,
    transform: 'translateX(-50%) scaleX(1.08)',
    transition: 'opacity 260ms ease, transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
  },
  '& [data-book-spread] > .MuiBox-root': {
    minWidth: 0,
  },
  '& [data-book-spread] > .MuiBox-root:first-of-type': {
    borderRadius: { xs: '1px', md: '5px 0 0 5px' },
    boxShadow:
      'inset -30px 0 42px rgba(0,0,0,0.075), inset 0 0 0 1px rgba(0,0,0,0.08), -14px 18px 30px rgba(0,0,0,0.38)',
  },
  '& [data-book-spread] > .MuiBox-root:last-of-type': {
    borderRadius: { xs: '1px', md: '0 5px 5px 0' },
    boxShadow:
      'inset 30px 0 42px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(0,0,0,0.08), 14px 18px 30px rgba(0,0,0,0.38)',
  },
};

const fallbackImage =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"%3E%3Crect width="1200" height="900" fill="%23efede5"/%3E%3Cpath d="M0 450h1200M600 0v900" stroke="%23111111" stroke-opacity=".25" stroke-width="1"/%3E%3C/svg%3E';

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function getChapterIndexFromTurnPage(page) {
  const safePage = Number(page) || 1;
  const chapterIndex = chapterPageIndexes.findLastIndex((pageIndex) => safePage >= pageIndex);

  return clamp(chapterIndex, 0, chapterIds.length - 1);
}

function getTooltipWidth(text, maxWidth) {
  const textUnits = [...text].reduce((sum, character) => {
    if (/[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(character)) {
      return sum + 1.08;
    }

    if (character === ' ') {
      return sum + 0.42;
    }

    return sum + 0.62;
  }, 0);

  return Math.min(maxWidth, Math.max(96, Math.ceil(textUnits * 14 + 28)));
}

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
        filter: 'grayscale(100%) contrast(1.08) brightness(0.95)',
        mixBlendMode: 'multiply',
        backgroundColor: '#e5e2d8',
        ...sx,
      }}
    />
  );
}

function SectionLabel({ number, children }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2.5 }}>
      <Typography sx={{ ...metaSx, color: '#6b6a64' }}>{number}</Typography>
      <Box sx={{ width: 42, height: '1px', bgcolor: '#6b6a64' }} />
      <Typography sx={{ ...metaSx, color: '#6b6a64' }} {...koTitle(children)}>
        {children}
      </Typography>
    </Box>
  );
}

function PageNumber({ children, sx }) {
  return (
    <Typography
      sx={{
        ...metaSx,
        position: { xs: 'static', md: 'absolute' },
        bottom: { md: 22 },
        mt: { xs: 4, md: 0 },
        color: '#050505',
        ...sx,
      }}
    >
      {children}
    </Typography>
  );
}

function MetadataGrid({ items, columns = 2, sx }) {
  return (
    <Box
      data-archive-metadata="true"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: `repeat(${columns}, minmax(0, 1fr))` },
        gap: '1px',
        border: '1px solid rgba(5,5,5,0.22)',
        bgcolor: 'rgba(5,5,5,0.18)',
        ...sx,
      }}
    >
      {items.map(([label, value]) => (
        <Box key={`${label}-${value}`} sx={{ minWidth: 0, bgcolor: 'rgba(247,246,241,0.86)', p: 1.1 }}>
          <Typography sx={{ ...metaSx, color: '#77756e', fontSize: '0.56rem' }}>{label}</Typography>
          <Typography sx={{ mt: 0.55, fontFamily: 'var(--font-mono, monospace)', fontSize: '0.66rem', lineHeight: 1.35, color: '#171713' }}>
            {value}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

function getHashChapterIndex() {
  if (typeof window === 'undefined') {
    return 0;
  }

  const hashIndex = chapterIds.indexOf(window.location.hash.replace('#', ''));

  return hashIndex >= 0 ? hashIndex : 0;
}

function AfterimagePressPage() {
  const [tooltip, setTooltip] = useState(null);
  const [bookMotionState, setBookMotionState] = useState('read');
  /* 해시로 특정 챕터에 진입한 경우 커버 오버레이를 건너뛴다 */
  const [isAtCover, setIsAtCover] = useState(() => getHashChapterIndex() === 0);
  const [activeChapterIndex, setActiveChapterIndex] = useState(getHashChapterIndex);
  const turnBookRef = useRef(null);
  const turnApiRef = useRef(null);
  const isTurnAnimatingRef = useRef(false);
  /* turned 이벤트가 유실돼도 락이 풀리도록 하는 안전장치 */
  const turnWatchdogRef = useRef(null);

  useEffect(() => {
    const bookElement = turnBookRef.current;

    if (!bookElement || typeof window === 'undefined') {
      return undefined;
    }

    let cancelled = false;
    let resizeHandler = null;
    const originalHtml = bookElement.innerHTML;

    const initializeTurnBook = async () => {
      const jqueryModule = await import('jquery');
      const $ = jqueryModule.default ?? jqueryModule;
      installTurnJs4($);

      if (cancelled || !bookElement.isConnected) {
        return;
      }

      const pageNodes = Array.from(bookElement.querySelectorAll('[data-flip-page]'));
      const blankCoverPage = document.createElement('div');

      blankCoverPage.setAttribute('aria-hidden', 'true');
      blankCoverPage.setAttribute('data-turn-page', '1');
      blankCoverPage.className = 'afterimage-turn-page afterimage-turn-cover';

      const mono = `font-family:var(--font-mono,"IBM Plex Mono",monospace);letter-spacing:0.08em;text-transform:uppercase;font-style:normal;`;
      blankCoverPage.innerHTML = `
        <div style="display:flex;flex-direction:column;height:100%;box-sizing:border-box;background:#f7f6f1;overflow:hidden;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;padding:32px 36px 14px;flex-shrink:0;">
            <span style="${mono}font-size:0.6rem;font-weight:500;color:#050505;">AFTERIMAGE PRESS</span>
            <span style="${mono}font-size:0.6rem;font-weight:400;color:#77756e;">SEOUL · 2024</span>
          </div>
          <div style="height:1px;background:rgba(5,5,5,0.18);margin:0 36px 22px;flex-shrink:0;"></div>
          <div style="flex:1;overflow:hidden;margin:0 36px 22px;min-height:0;position:relative;">
            <img src="${issueCover}" alt="Issue 001: The Last Summer"
                 style="width:100%;height:100%;object-fit:cover;object-position:center 22%;display:block;filter:grayscale(100%) contrast(1.05);" />
          </div>
          <div style="padding:0 36px 30px;flex-shrink:0;">
            <div style="height:1px;background:rgba(5,5,5,0.18);margin-bottom:14px;"></div>
            <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:8px;">
              <div>
                <div style="${mono}font-size:0.78rem;font-weight:600;color:#050505;letter-spacing:0.05em;margin-bottom:4px;">THE LAST SUMMER</div>
                <div style="${mono}font-size:0.56rem;font-weight:400;color:#77756e;">Issue 001 · Collection 01</div>
              </div>
              <div style="${mono}font-size:0.58rem;font-weight:400;color:#77756e;">AIP — 001</div>
            </div>
            <div style="${mono}font-size:0.52rem;font-weight:400;color:#9e9c95;letter-spacing:0.05em;">기억 / 대화 / 장소 / 감정 / 꿈 / 사진</div>
          </div>
        </div>
      `;

      bookElement.innerHTML = '';
      bookElement.appendChild(blankCoverPage);
      pageNodes.forEach((pageNode, index) => {
        const contentShell = document.createElement('div');

        contentShell.className = 'afterimage-page-content';
        contentShell.style.boxSizing = 'border-box';
        while (pageNode.firstChild) {
          contentShell.appendChild(pageNode.firstChild);
        }
        pageNode.appendChild(contentShell);
        pageNode.setAttribute('data-turn-page', String(index + 2));
        pageNode.classList.add('afterimage-turn-page');
        pageNode.style.padding = '0';
        bookElement.appendChild(pageNode);
      });

      const resizeBook = () => {
        const pagesElement = bookElement.parentElement;
        const frameElement = pagesElement?.parentElement;
        const rootElement = bookElement.closest('[data-layout="printed-spread"]');
        const mainElement = bookElement.closest('main');
        const frameRect = pagesElement?.getBoundingClientRect();
        const headerHeight = rootElement?.querySelector('header')?.getBoundingClientRect().height ?? 0;
        const mainStyles = mainElement ? window.getComputedStyle(mainElement) : null;
        const frameStyles = frameElement ? window.getComputedStyle(frameElement) : null;
        const mainVerticalPadding =
          Number.parseFloat(mainStyles?.paddingTop || 0) + Number.parseFloat(mainStyles?.paddingBottom || 0);
        const frameVerticalPadding =
          Number.parseFloat(frameStyles?.paddingTop || 0) + Number.parseFloat(frameStyles?.paddingBottom || 0);
        const viewportBookHeight = Math.max(
          360,
          Math.floor(window.innerHeight - headerHeight - mainVerticalPadding - frameVerticalPadding - 18),
        );
        const widthLimit = Math.max(300, Math.floor(frameRect?.width || bookElement.clientWidth || 1100));
        const isSinglePage = widthLimit < 760;
        const display = isSinglePage ? 'single' : 'double';
        const designSize = bookDesignSize[display];
        const scale = Math.min(1, viewportBookHeight / designSize.height, widthLimit / designSize.width);
        const width = Math.round(designSize.width * scale);
        const height = Math.round(designSize.height * scale);

        if (pagesElement) {
          pagesElement.style.height = `${height}px`;
          pagesElement.style.display = 'flex';
          pagesElement.style.justifyContent = 'center';
          pagesElement.style.alignItems = 'flex-start';
          pagesElement.style.setProperty('--afterimage-book-width', `${width}px`);
          pagesElement.style.setProperty('--afterimage-book-height', `${height}px`);
          pagesElement.style.setProperty('--afterimage-top-title-size', `${Math.round(clamp(height * 0.072, 42, 86))}px`);
          pagesElement.style.setProperty('--afterimage-top-header-gap', `${Math.round(clamp(height * 0.055, 28, 82))}px`);
          pagesElement.style.setProperty('--afterimage-top-support-gap', `${Math.round(clamp(height * 0.036, 20, 48))}px`);
          pagesElement.style.setProperty('--afterimage-plate-height', `${Math.round(clamp(height * 0.42, 250, 500))}px`);
          pagesElement.style.setProperty('--afterimage-section-gap', `${Math.round(clamp(height * 0.026, 18, 34))}px`);
          pagesElement.style.setProperty('--afterimage-issue-title-size', `${Math.round(clamp(height * 0.082, 46, 82))}px`);
          pagesElement.style.setProperty('--afterimage-issue-note-size', `${Math.round(clamp(height * 0.052, 30, 54))}px`);
          pagesElement.style.setProperty('--afterimage-index-title-size', `${Math.round(clamp(height * 0.073, 42, 76))}px`);
          pagesElement.style.setProperty('--afterimage-proof-title-size', `${Math.round(clamp(height * 0.078, 42, 78))}px`);
          pagesElement.style.setProperty('--afterimage-collage-height', `${Math.round(clamp(height * 0.43, 300, 430))}px`);
          pagesElement.style.setProperty('--afterimage-corner-size', `${Math.round(clamp(Math.min(width, height) * 0.13, 76, 128))}px`);
        }

        bookElement.style.overflow = 'hidden';
        bookElement.style.pointerEvents = 'auto';

        bookElement.querySelectorAll('.afterimage-page-content').forEach((contentShell) => {
          const pageInset = Math.round(clamp(height * 0.043, 24, 44));

          contentShell.style.width = '100%';
          contentShell.style.height = '100%';
          contentShell.style.boxSizing = 'border-box';
          contentShell.style.padding = `${pageInset}px`;
          contentShell.style.transform = 'none';
          contentShell.style.transformOrigin = 'top left';
        });

        if ($(bookElement).data('turn')) {
          $(bookElement).turn('display', display);
          $(bookElement).turn('size', width, height);
          $(bookElement).turn('center');
        } else {
          const releaseTurnLock = () => {
            isTurnAnimatingRef.current = false;
            if (turnWatchdogRef.current) {
              clearTimeout(turnWatchdogRef.current);
              turnWatchdogRef.current = null;
            }
          };

          $(bookElement).turn({
            elevation: 50,
            acceleration: !isChrome(),
            autoCenter: true,
            duration: turnDuration,
            pages: bookElement.children.length,
            width,
            height,
            display,
            page: chapterPageIndexes[getHashChapterIndex()],
            gradients: true,
            when: {
              start: () => {
                setTooltip(null);
                setBookMotionState('user_fold');
              },
              turning: (_event, page) => {
                const chapterIndex = getChapterIndexFromTurnPage(page);
                const chapterId = chapterIds[chapterIndex];

                isTurnAnimatingRef.current = true;
                /* turned 유실 시에도 duration+여유 후 락 자동 해제 (넘김 먹통 방지) */
                if (turnWatchdogRef.current) {
                  clearTimeout(turnWatchdogRef.current);
                }
                turnWatchdogRef.current = setTimeout(() => {
                  isTurnAnimatingRef.current = false;
                  setBookMotionState('read');
                }, turnDuration + 600);
                setActiveChapterIndex(chapterIndex);
                setBookMotionState('flipping');
                window.history.replaceState(null, '', chapterId === 'top' ? window.location.pathname : `#${chapterId}`);
              },
              turned: (_event, page) => {
                const chapterIndex = getChapterIndexFromTurnPage(page);
                const chapterId = chapterIds[chapterIndex];

                setActiveChapterIndex(chapterIndex);
                setBookMotionState('read');
                if (chapterIndex > 0) setIsAtCover(false);
                releaseTurnLock();
                window.history.replaceState(null, '', chapterId === 'top' ? window.location.pathname : `#${chapterId}`);

                /* 이벤트 콜백 안 동기 API 호출이 turn.js 내부 상태를 깨지 않도록 지연 + 보호 */
                setTimeout(() => {
                  try {
                    if (page === 2 || page === 3) {
                      $(bookElement).turn('peel', 'br');
                    }
                    $(bookElement).turn('center');
                  } catch {
                    /* HMR 등으로 turn 인스턴스가 사라진 경우 무시 */
                  }
                }, 0);
              },
              end: () => {
                releaseTurnLock();
                setBookMotionState('read');
              },
            },
          });
        }
      };

      resizeHandler = resizeBook;
      resizeBook();
      window.addEventListener('resize', resizeHandler);

      // Remove turn.js gradient overlay on cover (CSS :has() fallback for older iOS Safari)
      const coverPageWrapper = blankCoverPage.closest('.page-wrapper');
      if (coverPageWrapper) {
        Array.from(coverPageWrapper.children).forEach((child) => {
          if (!child.contains(blankCoverPage)) {
            child.style.display = 'none';
          }
        });
      }

      // Make cover interactive: pointer-events + click → next page
      blankCoverPage.style.pointerEvents = 'auto';
      blankCoverPage.style.cursor = 'e-resize';
      blankCoverPage.addEventListener('click', () => {
        setIsAtCover(false);
      });

      turnApiRef.current = { $, bookElement };
    };

    initializeTurnBook().catch((err) => {
      if (!cancelled) {
        console.warn('[AfterimagePressPage] TurnBook 초기화 실패:', err);
      }
    });

    return () => {
      cancelled = true;
      if (turnWatchdogRef.current) {
        clearTimeout(turnWatchdogRef.current);
        turnWatchdogRef.current = null;
      }
      if (resizeHandler) {
        window.removeEventListener('resize', resizeHandler);
      }
      if (turnApiRef.current) {
        const { $, bookElement: initializedBookElement } = turnApiRef.current;

        try {
          $(initializedBookElement).turn('destroy');
        } catch {
          // turn.js can already be half-destroyed during hot reload.
        }
      }
      turnApiRef.current = null;
      bookElement.innerHTML = originalHtml;
    };
  }, []);

  const navigateToChapter = (targetId) => {
    const targetIndex = chapterIds.indexOf(targetId);

    if (targetIndex < 0) {
      return false;
    }

    if (targetIndex === 0) {
      setIsAtCover(true);
      setActiveChapterIndex(0);
      if (turnApiRef.current && !isTurnAnimatingRef.current) {
        const { $, bookElement } = turnApiRef.current;
        $(bookElement).turn('page', chapterPageIndexes[0]);
      }
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return true;
    }

    const targetPageIndex = chapterPageIndexes[targetIndex];

    if (turnApiRef.current && !isTurnAnimatingRef.current) {
      const { $, bookElement } = turnApiRef.current;
      setIsAtCover(false);
      $(bookElement).turn('page', targetPageIndex);
    } else if (!turnApiRef.current) {
      setIsAtCover(false);
      setActiveChapterIndex(targetIndex);
    }

    window.history.replaceState(null, '', `#${targetId}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return true;
  };

  /** turn.js 가 실제로 페이지를 접는 중인지 (peel 은 제외) */
  const isBookTurning = ($book) => {
    try {
      return isTurnAnimatingRef.current && $book.turn('animating') === true;
    } catch {
      return isTurnAnimatingRef.current;
    }
  };

  const showPageCorner = (corner) => {
    if (!turnApiRef.current) {
      return;
    }

    const { $, bookElement } = turnApiRef.current;
    const $book = $(bookElement);

    if (isBookTurning($book)) {
      return;
    }

    try {
      $book.turn('peel', corner);
      setBookMotionState('fold_corner');
    } catch {
      setBookMotionState('read');
    }
  };

  const hidePageCorner = () => {
    if (!turnApiRef.current) {
      return;
    }

    const { $, bookElement } = turnApiRef.current;
    const $book = $(bookElement);

    if (isBookTurning($book)) {
      return;
    }

    try {
      $book.turn('peel', false);
    } catch {
      // Ignore stale turn.js state during hot reload.
    }

    setBookMotionState('read');
  };

  const turnPageFromCorner = (direction) => {
    if (!turnApiRef.current) {
      return;
    }

    /* 커버 오버레이 위에서의 넘김: 오버레이를 걷어내는 것이 첫 장 넘김이다 */
    if (isAtCover) {
      if (direction === 'next') {
        setIsAtCover(false);
      }

      return;
    }

    const { $, bookElement } = turnApiRef.current;
    const $book = $(bookElement);

    if (isBookTurning($book)) {
      return;
    }

    try {
      const currentPage = $book.turn('page');
      const totalPages = $book.turn('pages');

      if ((direction === 'previous' && currentPage <= 2) || (direction === 'next' && currentPage >= totalPages - 1)) {
        hidePageCorner();
        return;
      }

      setTooltip(null);
      /* 락은 turning 이벤트에서만 세운다. 선점하면 peel 진행 중 무시된 명령이 락을 고착시킨다. */
      $book.turn(direction);

      /* peel 애니메이션과 겹쳐 명령이 무시된 경우: 목표 페이지로 강제 이동 */
      window.setTimeout(() => {
        try {
          if (!$book.turn('animating') && $book.turn('page') === currentPage) {
            const targetPage =
              direction === 'next'
                ? Math.min(currentPage + 2, totalPages - 1)
                : Math.max(currentPage - 2, 2);

            $book.turn('page', targetPage);
          }
        } catch {
          // HMR 등으로 turn 인스턴스가 사라진 경우 무시
        }
      }, 80);
    } catch {
      isTurnAnimatingRef.current = false;
      setBookMotionState('read');
    }
  };

  const handleChapterClick = (event) => {
    const link = event.target.closest?.('a[href^="#"]');
    const targetId = link?.getAttribute('href')?.replace('#', '');

    if (!targetId || !chapterIds.includes(targetId)) {
      return;
    }

    event.preventDefault();
    navigateToChapter(targetId);
  };

  const showKoTooltip = (target) => {
    const trigger = target.closest?.('[data-ko]');
    const text = trigger?.getAttribute('data-ko');

    if (!text || trigger.closest?.('[data-turnjs-book="true"]')) {
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const maxWidth = Math.min(340, viewportWidth - 24);
    const width = getTooltipWidth(text, maxWidth);
    const estimatedLines = Math.max(1, Math.ceil((text.length * 13) / Math.max(width - 30, 1)));
    const estimatedHeight = estimatedLines * 22 + 22;

    let left = rect.right + 12;
    let top = clamp(rect.top + rect.height / 2 - estimatedHeight / 2, 12, viewportHeight - estimatedHeight - 12);

    if (left + width > viewportWidth - 12) {
      left = rect.left - width - 12;
    }

    if (left < 12) {
      left = clamp(rect.left + rect.width / 2 - width / 2, 12, viewportWidth - width - 12);
      top = rect.top - estimatedHeight - 12;
    }

    if (top < 12) {
      top = rect.bottom + 12;
    }

    top = clamp(top, 12, viewportHeight - estimatedHeight - 12);

    setTooltip({
      text,
      left,
      top,
      width,
      maxWidth,
    });
  };

  const hideKoTooltip = (event) => {
    const currentTrigger = event.target.closest?.('[data-ko]');
    const nextTarget = event.relatedTarget;

    if (currentTrigger && nextTarget instanceof Node && currentTrigger.contains(nextTarget)) {
      return;
    }

    setTooltip(null);
  };

  const getSpreadLayerSx = (index) => {
    const isActive = index === activeChapterIndex;

    return {
      ...spreadSx,
      gridArea: '1 / 1',
      zIndex: isActive ? 2 : 0,
      opacity: isActive ? 1 : 0,
      visibility: isActive ? 'visible' : 'hidden',
      pointerEvents: isActive && bookMotionState === 'read' ? 'auto' : 'none',
      transition: 'opacity 220ms ease',
    };
  };

  return (
    <Box
      data-layout="printed-spread"
      onDragStart={(event) => event.preventDefault()}
      onSelect={(event) => {
        if (event.target.closest?.('main')) {
          event.preventDefault();
          window.getSelection?.().removeAllRanges();
        }
      }}
      onPointerOver={(event) => showKoTooltip(event.target)}
      onPointerOut={hideKoTooltip}
      onClick={handleChapterClick}
      onFocusCapture={(event) => showKoTooltip(event.target)}
      onBlurCapture={hideKoTooltip}
      sx={{ bgcolor: '#050505', color: '#f2f0e8', minHeight: '100vh', overflow: 'clip' }}
    >
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          minHeight: { xs: 92, md: 120 },
          px: { xs: 2.5, sm: 4, lg: 5 },
          pt: { xs: 2.25, md: 2.5 },
          pb: { xs: 2, md: 0 },
          bgcolor: '#050505',
        }}
      >
        <Link
          href="#top"
          color="inherit"
          underline="none"
          sx={{ width: 'fit-content' }}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setIsAtCover(true);
            setActiveChapterIndex(0);
            if (turnApiRef.current && !isTurnAnimatingRef.current) {
              const { $, bookElement } = turnApiRef.current;
              $(bookElement).turn('page', chapterPageIndexes[0]);
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          {...koTitle('AFTERIMAGE PRESS')}
        >
          <Typography sx={{ ...metaSx, color: 'rgba(242,240,232,0.62)', letterSpacing: '0.12em' }} {...koTitle('AFTERIMAGE PRESS')}>
            AFTERIMAGE PRESS
          </Typography>
        </Link>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 2, md: 3 },
          }}
        >
          <Link
            href="#archive"
            color="inherit"
            underline="none"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              navigateToChapter('archive');
            }}
            sx={{
              ...metaSx,
              color: 'rgba(242,240,232,0.62)',
              letterSpacing: '0.12em',
              transition: 'color 180ms ease',
              '&:hover': { color: '#f2f0e8' },
              '&:focus-visible': { outline: '1px solid rgba(242,240,232,0.5)', outlineOffset: '4px' },
            }}
            data-ko="색인"
          >
            INDEX
          </Link>
          <Link
            component={RouterLink}
            to="/"
            color="inherit"
            underline="none"
            aria-label="메인 아카이브로 나가기"
            onClick={(event) => event.stopPropagation()}
            sx={{
              ...metaSx,
              display: 'grid',
              placeItems: 'center',
              width: 28,
              height: 28,
              color: 'rgba(242,240,232,0.62)',
              border: '1px solid rgba(242,240,232,0.24)',
              lineHeight: 1,
              transition: 'color 180ms ease, border-color 180ms ease, background-color 180ms ease',
              '&:hover': {
                color: '#f2f0e8',
                borderColor: 'rgba(242,240,232,0.52)',
                bgcolor: 'rgba(242,240,232,0.08)',
              },
              '&:focus-visible': { outline: '1px solid rgba(242,240,232,0.5)', outlineOffset: '4px' },
            }}
            data-ko="나가기"
          >
            X
          </Link>
        </Box>
      </Box>

      <Box
      component="main"
        sx={{
          px: { xs: 0.75, sm: 1.25, lg: 2 },
          py: { xs: 0.75, md: 1 },
          maxWidth: 'none',
          mx: 'auto',
          overflow: 'hidden',
          touchAction: 'pan-y',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          MozUserSelect: 'none',
          msUserSelect: 'none',
          '& *': {
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none',
          },
          '& img': {
            pointerEvents: 'none',
          },
          '& ::selection': {
            bgcolor: 'transparent',
            color: 'inherit',
          },
        }}
      >
        <Box data-book-frame="true" data-book-viewer="turnjs" data-book-motion={bookMotionState} sx={bookFrameSx}>
          <Box
            data-book-pages="true"
            sx={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              overflow: 'visible',
              cursor: bookMotionState === 'read' ? 'pointer' : 'default',
              minHeight: 0,
              borderRadius: { xs: '1px', md: '5px' },
              bgcolor: '#050505',
              '& [data-turnjs-book="true"]': {
                overflow: 'hidden !important',
                pointerEvents: 'auto',
                WebkitClipPath: 'inset(0 round 5px)',
                clipPath: 'inset(0 round 5px)',
              },
              '& [data-flip-page]': {
                position: 'relative',
                minWidth: 0,
                overflow: 'hidden',
                borderRadius: { xs: '1px', md: '3px' },
                boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08), inset 0 -22px 32px rgba(5,5,5,0.028)',
                transform: 'translateZ(0)',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  zIndex: 12,
                  inset: 0,
                  pointerEvents: 'none',
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,0.24), transparent 10%, transparent 90%, rgba(0,0,0,0.075)), radial-gradient(circle at 24% 18%, rgba(255,255,255,0.16) 0 1px, transparent 1.8px)',
                  backgroundSize: '100% 100%, 34px 32px',
                  mixBlendMode: 'multiply',
                  opacity: 0.68,
                },
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  zIndex: 13,
                  top: 0,
                  bottom: 0,
                  width: { xs: 20, md: 32 },
                  pointerEvents: 'none',
                  opacity: 0.76,
                  mixBlendMode: 'multiply',
                },
              },
              '& [data-flip-page].--left': {
                boxShadow: 'inset -34px 0 48px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(0,0,0,0.08)',
                '&::after': {
                  right: 0,
                  background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.13))',
                },
              },
              '& [data-flip-page].--right': {
                boxShadow: 'inset 34px 0 48px rgba(0,0,0,0.085), inset 0 0 0 1px rgba(0,0,0,0.08)',
                '&::after': {
                  left: 0,
                  background: 'linear-gradient(90deg, rgba(0,0,0,0.14), transparent)',
                },
              },
            }}
          >
          <Box
            ref={turnBookRef}
            data-turnjs-book="true"
            data-chapter-track="true"
            sx={{
              position: 'relative',
              display: 'grid',
              zIndex: 2,
              overflow: 'hidden',
              pointerEvents: 'auto',
            }}
          >
        <Box id="top" data-book-spread="true" data-active={activeChapterIndex === 0 ? 'true' : undefined} component="section" aria-labelledby="hero-title" sx={getSpreadLayerSx(0)}>
          <Box data-flip-page="true" data-turn-page="1" sx={pageSx}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: { xs: 6, md: 'var(--afterimage-top-header-gap, 72px)' } }}>
              <Typography sx={{ ...metaSx, color: '#6b6a64' }} {...koTitle('Black-and-white publishing house')}>
                Black-and-white publishing house
              </Typography>
              <Typography sx={{ ...metaSx, color: '#6b6a64' }} {...koTitle('Printed spread')}>
                Printed spread
              </Typography>
            </Box>

            <Typography
              id="hero-title"
              component="h1"
              className="afterimage-reveal"
              {...koTitle('A Publishing House for Things That No Longer Exist.')}
              sx={{
              maxWidth: '10.6ch',
              fontFamily: 'var(--font-display)',
                fontSize: { xs: 'clamp(2.4rem, 12vw, 4.2rem)', md: 'var(--afterimage-top-title-size, 5.2rem)' },
              fontWeight: 400,
                lineHeight: 0.9,
              letterSpacing: '-0.045em',
              textWrap: 'balance',
            }}
            >
              A Publishing House for Things That No Longer Exist.
            </Typography>

            <Box
              data-hero-support="true"
              sx={{
                mt: { xs: 4, md: 'var(--afterimage-top-support-gap, 40px)' },
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '1fr 1.7fr' },
                gap: 3,
                borderTop: '1px solid rgba(5,5,5,0.32)',
                pt: 2,
              }}
            >
              <Box>
                <Typography sx={{ ...metaSx, color: '#6b6a64', mb: 1 }} {...koTitle('Imprint Position')}>
                  Imprint Position
                </Typography>
                <Typography sx={{ fontFamily: 'var(--font-mono, monospace)', fontSize: '0.82rem', lineHeight: 1.6 }} {...koTitle('For records that resist binding.')}>
                  For records that resist binding.
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ color: '#2b2b28', fontSize: '0.86rem', lineHeight: 1.7 }} {...koTitle('The press begins where a book can no longer hold its subject. Each issue keeps the trace close to its uncertainty.')}>
                  The press begins where a book can no longer hold its subject. Each issue keeps the trace close to its uncertainty.
                </Typography>
                <Typography sx={{ mt: 1.5, color: '#55534d', fontFamily: 'var(--font-mono, monospace)', fontSize: '0.68rem', lineHeight: 1.5 }}>
                  {worldviewSubjects.join(' / ')}
                </Typography>
                <Link
                  href="#archive"
                  color="inherit"
                  underline="none"
                  sx={{ ...metaSx, display: 'inline-block', mt: 2, borderBottom: '1px solid', pb: 0.35 }}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    navigateToChapter('archive');
                  }}
                  {...koTitle('Open the index ↓')}
                >
                  Open the index ↓
                </Link>
              </Box>
            </Box>
            <MetadataGrid
              columns={3}
              items={[
                ['Archive Number', 'AIP-001'],
                ['Collection', 'The Last Summer'],
                ['Archive Status', 'Active'],
                ['Record Type', 'Publishing Institution'],
                ['Source', 'Unknown Collection'],
                ['Condition', 'Catalog Open'],
              ]}
              sx={{ mt: 2 }}
            />
            <PageNumber sx={{ left: 40 }}>004</PageNumber>
          </Box>

          <Box data-flip-page="true" data-turn-page="2" sx={{ ...pageSx }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4 }}>
              <Typography sx={{ ...metaSx, color: '#6b6a64' }}>AIP — 001</Typography>
              <Typography sx={{ ...metaSx, color: '#6b6a64' }}>SEOUL / 37.5665 N</Typography>
            </Box>
            <Box component="figure" className="afterimage-image-reveal">
              <Box
                sx={{
                  height: { xs: 280, sm: 'var(--afterimage-plate-height, 460px)' },
                  maxHeight: { xs: 280, sm: 'var(--afterimage-plate-height, 460px)' },
                  overflow: 'hidden',
                }}
              >
                <ArchiveImage src={heroImage} alt="A solitary road disappearing into a fog-covered mountain pass" sx={{ objectPosition: '48% center' }} />
              </Box>
              <Box component="figcaption" sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, pt: 1.25 }}>
                <Typography sx={metaSx}>Plate IM-001</Typography>
                <Typography sx={{ ...metaSx, color: '#6b6a64', textAlign: 'right' }}>Road, source unknown</Typography>
              </Box>
              <MetadataGrid
                columns={2}
                items={[
                  ['Archive ID', 'AIP-001-005'],
                  ['Recovery Date', 'Unknown'],
                  ['Classification', 'Landscape Record'],
                  ['Condition', 'Partially Preserved'],
                  ['Source', 'Unknown Collection'],
                  ['Status', 'Digitized'],
                ]}
                sx={{ mt: 2, display: { xs: 'none', sm: 'grid' } }}
              />
            </Box>
            <PageNumber sx={{ right: 40 }}>005</PageNumber>
          </Box>
        </Box>

        <Box id="issue" data-book-spread="true" data-active={activeChapterIndex === 1 ? 'true' : undefined} component="section" aria-labelledby="issue-title" sx={getSpreadLayerSx(1)}>
          <Box data-flip-page="true" data-turn-page="3" sx={{ ...pageSx }}>
            <SectionLabel number="01">Issue Spread</SectionLabel>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr', gap: 3, mt: 'var(--afterimage-section-gap, 32px)' }}>
              <Box>
                <Typography
                  id="issue-title"
                  component="h2"
                  className="afterimage-reveal"
                  {...koTitle('Last Summer')}
                  sx={{ fontFamily: 'var(--font-display)', fontSize: 'var(--afterimage-issue-title-size, 5.4rem)', fontWeight: 400, lineHeight: 0.84, letterSpacing: '-0.04em' }}
                >
                  Last Summer
                </Typography>
                <Typography sx={{ ...metaSx, mt: 3, color: '#6b6a64' }} {...koTitle('Summer / 2024')}>
                  Summer / 2024
                </Typography>
                <MetadataGrid
                  columns={2}
                  items={[
                    ['Edition', '001'],
                    ['Volume', 'Collection 01'],
                    ['Archive ID', 'AIP-C01-ISSUE'],
                    ['Preservation', 'Reading Copy'],
                    ['Classification', 'Seasonal Record'],
                    ['Status', 'Digitized'],
                  ]}
                  sx={{ mt: 'var(--afterimage-section-gap, 32px)', maxWidth: 430 }}
                />
              </Box>
            </Box>
            <Box sx={{ position: 'absolute', right: { xs: 24, md: 42 }, top: { xs: 245, md: 280 }, width: '28%', maxWidth: 180, minWidth: 120 }}>
              <Box sx={{ aspectRatio: '4 / 5', overflow: 'hidden', border: '1px solid rgba(5,5,5,0.2)' }}>
                <ArchiveImage src={issueCover} alt="An empty road crossing a pale desert beneath distant hills" />
              </Box>
              <Typography sx={{ ...metaSx, mt: 1 }} {...koTitle('Cover Image 01')}>Cover Image 01</Typography>
            </Box>
            <PageNumber sx={{ left: 40 }}>010</PageNumber>
          </Box>

          <Box data-flip-page="true" data-turn-page="4" sx={{ ...pageSx }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '100%' }}>
              <Box>
                <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: 'var(--afterimage-issue-note-size, 3.4rem)', lineHeight: 0.96, letterSpacing: '-0.03em' }} {...koTitle('A seasonal issue assembled from memory, place, and an unfinished conversation about when it ended.')}>
                  A seasonal issue assembled from memory, place, and an unfinished conversation about when it ended.
                </Typography>
                <Typography sx={{ mt: 'var(--afterimage-section-gap, 32px)', maxWidth: '34ch', fontSize: '0.82rem', lineHeight: 1.7, color: '#3a3934' }}>
                  The issue is set as a slow spread: one plate, one index, one unresolved witness, and a line that refuses to become a conventional book. Reading Room copy A remains incomplete.
                </Typography>
              </Box>
              <Box>
                <MetadataGrid
                  columns={2}
                  items={[
                    ['Editorial Office', 'Seoul / Desk 01'],
                    ['Preservation Department', 'AIP-PD'],
                    ['Record Missing', 'Pages 014-019'],
                    ['Restricted Archive', 'Witness file closed'],
                  ]}
                  sx={{ mt: 'var(--afterimage-section-gap, 28px)' }}
                />
              </Box>
            </Box>
            <PageNumber sx={{ right: 40 }}>011</PageNumber>
          </Box>
        </Box>

        <Box id="archive" data-book-spread="true" data-active={activeChapterIndex === 2 ? 'true' : undefined} component="section" aria-labelledby="archive-title" sx={getSpreadLayerSx(2)}>
          <Box data-flip-page="true" data-turn-page="5" sx={{ ...pageSx }}>
            <SectionLabel number="02">Index of Records</SectionLabel>
            <Typography
              id="archive-title"
              component="h2"
              className="afterimage-reveal"
              {...koTitle('A register of titles the press cannot bind.')}
              sx={{ maxWidth: '11ch', fontFamily: 'var(--font-display)', fontSize: 'var(--afterimage-index-title-size, 5rem)', lineHeight: 0.9, letterSpacing: '-0.04em' }}
            >
              A register of titles the press cannot bind.
            </Typography>
            <Typography sx={{ mt: 3, maxWidth: '35ch', color: '#4d4b46', fontSize: '0.86rem', lineHeight: 1.7 }} {...koTitle('Filed by trace: memory, conversation, place, feeling, dream, and photograph.')}>
              Filed by trace: memory, conversation, place, feeling, dream, and photograph.
            </Typography>
            <MetadataGrid
              columns={2}
              items={[
                ['Catalog', 'AIP-C01 / Open'],
                ['Classification', 'Six subjects'],
                ['Archive Status', 'Active'],
                ['Condition', 'Some records cannot be recovered'],
              ]}
              sx={{ mt: 'var(--afterimage-section-gap, 34px)', maxWidth: 460 }}
            />
            <Typography sx={{ position: 'absolute', right: 42, bottom: 78, maxWidth: 220, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(1.45rem, 2vw, 1.8rem)', lineHeight: 1 }} {...koTitle('Six subjects, filed without conclusion.')}>
              Six subjects, filed without conclusion.
            </Typography>
            <PageNumber sx={{ left: 40 }}>022</PageNumber>
          </Box>

          <Box data-flip-page="true" data-turn-page="6" sx={{ ...pageSx }}>
            <Box sx={{ borderTop: '1px solid rgba(5,5,5,0.42)' }}>
              {catalogueRecords.map((record, index) => (
                <Box
                  key={record.id}
                  component="article"
                  tabIndex={0}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '3.5rem 1fr', sm: '4rem 1.1fr 2.1fr 4.5rem' },
                    gap: { xs: 1, sm: 1.6 },
                    py: { xs: 1, md: 1.2 },
                    borderBottom: '1px solid rgba(5,5,5,0.2)',
                    '&:hover, &:focus-visible': { bgcolor: 'rgba(5,5,5,0.035)', outline: 'none' },
                  }}
                >
                  <Typography sx={metaSx}>{String(index + 1).padStart(2, '0')}.</Typography>
                  <Typography sx={{ ...metaSx, color: '#5d5b55' }} data-ko={record.type}>{record.type}</Typography>
                  <Typography component="h3" sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1rem, 1.45vw, 1.22rem)', lineHeight: 1.05 }} data-ko={record.koTitle}>
                    {record.title}
                  </Typography>
                  <Typography sx={{ ...metaSx, justifySelf: { sm: 'end' } }}>{record.year}</Typography>
                  <Box sx={{ gridColumn: { xs: '2 / -1', sm: '2 / -1' }, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(4, minmax(0, 1fr))' }, gap: 1 }}>
                    {[
                      ['Archive ID', record.archiveId],
                      ['Condition', record.condition],
                      ['Source', record.source],
                      ['Status', record.status],
                    ].map(([label, value]) => (
                      <Box key={`${record.id}-${label}`}>
                        <Typography sx={{ ...metaSx, color: '#7a7871', fontSize: '0.48rem' }}>{label}</Typography>
                        <Typography sx={{ mt: 0.3, fontFamily: 'var(--font-mono, monospace)', fontSize: '0.55rem', lineHeight: 1.25 }}>
                          {value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
            <PageNumber sx={{ right: 40 }}>023</PageNumber>
          </Box>
        </Box>

        <Box id="proofs" data-book-spread="true" data-active={activeChapterIndex === 3 ? 'true' : undefined} component="section" aria-labelledby="proofs-title" sx={getSpreadLayerSx(3)}>
          <Box data-flip-page="true" data-turn-page="7" sx={{ ...pageSx }}>
            <SectionLabel number="03">Proof Plates</SectionLabel>
            <Typography
              id="proofs-title"
              component="h2"
              className="afterimage-reveal"
              {...koTitle('Proof plates before binding.')}
              sx={{ maxWidth: '9ch', fontFamily: 'var(--font-display)', fontSize: 'var(--afterimage-proof-title-size, 5.2rem)', lineHeight: 0.86, letterSpacing: '-0.045em' }}
            >
              Proof plates before binding.
            </Typography>
            <Box sx={{ mt: 'var(--afterimage-section-gap, 34px)', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.25 }}>
              {proofs.map((fragment) => (
                <Box key={fragment.id} component="figure">
                  <Box sx={{ aspectRatio: '1 / 1.2', overflow: 'hidden', border: '1px solid rgba(5,5,5,0.16)' }}>
                    <ArchiveImage src={fragment.image} alt={fragment.alt} />
                  </Box>
                  <Box sx={{ mt: 1 }}>
                    <Typography sx={metaSx}>{fragment.id}</Typography>
                    <Typography sx={{ mt: 0.5, fontFamily: 'var(--font-display)', fontSize: '1.15rem', lineHeight: 1.1 }} data-ko={fragment.koTitle}>
                      {fragment.title}
                    </Typography>
                    <Typography sx={{ ...metaSx, mt: 0.75, color: '#77756e', fontSize: '0.54rem' }}>
                      {fragment.archiveId} / {fragment.condition}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
            <MetadataGrid
              columns={3}
              items={[
                ['Plate', 'Proof Set 03'],
                ['Preservation', 'Scanned Film'],
                ['Source', 'Press Room Drawer'],
                ['Condition', 'Dust Present'],
                ['Recovery Date', 'Unknown'],
                ['Status', 'Digitized'],
              ]}
              sx={{ mt: 4 }}
            />
            <PageNumber sx={{ left: 40 }}>120</PageNumber>
          </Box>

          <Box data-flip-page="true" data-turn-page="8" sx={{ ...pageSx }}>
            <Typography sx={{ maxWidth: '31ch', color: '#3f3d38', fontSize: '0.86rem', lineHeight: 1.75 }} {...koTitle('Unbound images, captions, and stray sentences from the press room, kept before they can pretend to be complete.')}>
              Unbound images, captions, and stray sentences from the press room, kept before they can pretend to be complete.
            </Typography>
            <Box sx={{ position: 'relative', minHeight: 'var(--afterimage-collage-height, 410px)', mt: 'var(--afterimage-section-gap, 34px)' }}>
              {proofs.map((fragment, index) => (
                <Box
                  key={fragment.id}
                  sx={{
                    position: 'absolute',
                    left: { xs: `${4 + index * 22}%`, sm: ['8%', '34%', '58%'][index] },
                    top: { xs: `${index * 28}%`, sm: ['2%', '35%', '58%'][index] },
                    width: { xs: '45%', sm: '34%' },
                    zIndex: [3, 2, 1][index],
                    transform: `rotate(${[-4, 3, -1][index]}deg)`,
                  }}
                >
                  <Box sx={{ aspectRatio: index === 1 ? '4 / 5' : '5 / 4', overflow: 'hidden' }}>
                    <ArchiveImage src={fragment.image} alt={fragment.alt} />
                  </Box>
                  <Typography
                    sx={{
                      position: 'relative',
                      zIndex: 2,
                      display: 'inline-block',
                      mt: 0.85,
                      px: 0.5,
                      py: 0.25,
                      maxWidth: '100%',
                      bgcolor: 'rgba(240,238,230,0.92)',
                      fontFamily: 'var(--font-mono, monospace)',
                      fontSize: '0.67rem',
                      lineHeight: 1.35,
                    }}
                    data-ko={fragment.koCaption}
                  >
                    {fragment.caption}
                  </Typography>
                  <Typography sx={{ ...metaSx, mt: 0.5, color: '#6f6d66', fontSize: '0.52rem' }}>
                    {fragment.classification} / {fragment.recoveryDate}
                  </Typography>
                </Box>
              ))}
            </Box>
            <Box component="blockquote" sx={{ mt: 6, textAlign: 'right' }}>
              <Typography sx={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(1.5rem, 2.7vw, 2.8rem)', lineHeight: 1.05 }} {...koTitle('I remember the light. I no longer remember the room.')}>
                “I remember the light. I no longer remember the room.”
              </Typography>
              <Typography component="cite" sx={{ ...metaSx, display: 'block', mt: 2, fontStyle: 'normal' }} {...koTitle('Oral Record CV-011')}>
                Oral Record CV-011
              </Typography>
            </Box>
            <PageNumber sx={{ right: 40 }}>121</PageNumber>
          </Box>
        </Box>

        <Box id="journal" data-book-spread="true" data-active={activeChapterIndex === 4 ? 'true' : undefined} component="section" aria-labelledby="journal-title" sx={getSpreadLayerSx(4)}>
          <Box data-flip-page="true" data-turn-page="9" sx={{ ...pageSx }}>
            <SectionLabel number="04">Marginal Notes</SectionLabel>
            <Typography
              id="journal-title"
              component="h2"
              aria-label="How We Read the Remains"
              {...koTitle('How We Read the Remains')}
              sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5.2vw, 5.8rem)', lineHeight: 0.9, letterSpacing: '-0.045em' }}
            >
              How We Read
              <Box component="span" sx={{ display: 'block', ml: { xs: 4, md: 8 }, fontStyle: 'italic' }}>the Remains</Box>
            </Typography>
            <Typography sx={{ mt: 5, maxWidth: '34ch', color: '#3c3a35', fontSize: '0.86rem', lineHeight: 1.75 }} {...koTitle('Notes from the editorial desk are kept with their doubts intact. Sources are checked, questions are left open, and captions are set before press.')}>
              Notes from the editorial desk are kept with their doubts intact. Sources are checked, questions are left open, and captions are set before press.
            </Typography>
            <MetadataGrid
              columns={2}
              items={institutionalRecords.slice(0, 4)}
              sx={{ mt: 5, maxWidth: 520 }}
            />
            <Box sx={{ mt: 8, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, maxWidth: 360 }}>
              {['Source Record', 'Interpretive Question', 'Editorial Decision'].map((label) => (
                <Typography key={label} sx={{ ...metaSx, borderTop: '1px solid rgba(5,5,5,0.35)', pt: 1 }} {...koTitle(label)}>
                  {label}
                </Typography>
              ))}
            </Box>
            <PageNumber sx={{ left: 40 }}>184</PageNumber>
          </Box>

          <Box data-flip-page="true" data-turn-page="10" sx={{ ...pageSx }}>
            <Box sx={{ display: 'grid', gap: 0, borderTop: '1px solid rgba(5,5,5,0.36)' }}>
              {editorialMethods.map((entry) => (
                <Box
                  key={entry.number}
                  component="article"
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '4rem 1.4fr 1.2fr' },
                    gap: 1.35,
                    py: { xs: 1.2, md: 1.45 },
                    borderBottom: '1px solid rgba(5,5,5,0.18)',
                  }}
                >
                  <Typography sx={{ ...metaSx, color: '#5e5c56' }}>{entry.number}</Typography>
                  <Box>
                    <Typography component="h3" sx={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.05rem, 1.7vw, 1.38rem)', lineHeight: 1.02 }} data-ko={entry.koMethod}>
                      {entry.method}
                    </Typography>
                    <Typography sx={{ ...metaSx, mt: 0.75, color: '#6b6a64' }} data-ko={entry.koSource}>{entry.source}</Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: '0.68rem', lineHeight: 1.5 }} data-ko={entry.koQuestion}>
                      {entry.question}
                    </Typography>
                    <Typography sx={{ ...metaSx, mt: 1.1 }} data-ko={entry.koDecision}>{entry.decision}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
            <Box sx={{ mt: 'var(--afterimage-section-gap, 28px)', borderTop: '1px solid rgba(5,5,5,0.34)' }}>
              {collectionSequence.map((collection) => (
                <Box
                  key={collection.archiveId}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '8.5rem 1fr 8rem 6rem' },
                    gap: 1,
                    py: 0.8,
                    borderBottom: '1px solid rgba(5,5,5,0.16)',
                  }}
                >
                  <Typography sx={{ ...metaSx, color: '#66645e' }}>{collection.number}</Typography>
                  <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', lineHeight: 1.04 }}>
                    {collection.title}
                  </Typography>
                  <Typography sx={{ ...metaSx, color: '#66645e' }}>{collection.status}</Typography>
                  <Typography sx={{ ...metaSx, justifySelf: { sm: 'end' } }}>{collection.archiveId}</Typography>
                </Box>
              ))}
            </Box>
            <PageNumber sx={{ right: 40 }}>185</PageNumber>
          </Box>
        </Box>

        <Box id="closing-record" data-book-spread="true" data-active={activeChapterIndex === 5 ? 'true' : undefined} component="section" aria-labelledby="closing-record-title" sx={getSpreadLayerSx(5)}>
          <Box data-flip-page="true" data-turn-page="11" sx={{ ...pageSx }}>
            <SectionLabel number="05">Colophon</SectionLabel>
            <Typography
              id="closing-record-title"
              component="h2"
              className="afterimage-reveal"
              {...koTitle('Filed after the issue goes to press.')}
              sx={{ maxWidth: '11ch', fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 5vw, 5.6rem)', lineHeight: 0.9, letterSpacing: '-0.045em' }}
            >
              Filed after the issue goes to press.
            </Typography>
            <MetadataGrid
              columns={2}
              items={[
                ['Archive Status', 'Active'],
                ['Catalog', 'Open'],
                ['Pages Removed', '014-019'],
                ['Unknown Location', '37°34′N 126°58′E'],
                ['Recovery Date', 'Unknown'],
                ['Record Type', 'Closing Record'],
              ]}
              sx={{ mt: 6, maxWidth: 560 }}
            />
            <PageNumber sx={{ left: 40 }}>206</PageNumber>
          </Box>

          <Box data-flip-page="true" data-turn-page="12" sx={{ ...pageSx, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Box>
              <Typography sx={{ fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '38ch' }} {...koTitle('Issue 001 closes with unresolved sources still intact: a road without origin, a season without a fixed end, and records prepared for release without repair.')}>
                Issue 001 closes with unresolved sources still intact: a road without origin, a season without a fixed end, and records prepared for release without repair.
              </Typography>
              <Typography sx={{ mt: 3, color: '#4a4842', fontSize: '0.82rem', lineHeight: 1.75, maxWidth: '40ch' }} {...koTitle('The house leaves each source in its provisional state. Nothing is restored for the reader; the issue is only gathered, numbered, and released.')}>
                The house leaves each source in its provisional state. Nothing is restored for the reader; the issue is only gathered, numbered, and released.
              </Typography>
              <MetadataGrid
                columns={2}
                items={[
                  ['Record Missing', 'Confirmed'],
                  ['Image Damaged', 'Unrepaired'],
                  ['Source Unknown', 'Accepted'],
                  ['Preservation', 'Continues'],
                ]}
                sx={{ mt: 5 }}
              />
            </Box>
            <Box sx={{ borderTop: '1px solid rgba(5,5,5,0.34)', pt: 2, display: 'flex', justifyContent: 'space-between', gap: 3 }}>
              <Typography sx={metaSx} {...koTitle('Closing Record / AIP-001')}>Closing Record / AIP-001</Typography>
              <Typography sx={{ ...metaSx, textAlign: 'right' }} {...koTitle('The trace is not the thing. It is what survived.')}>The trace is not the thing. It is what survived.</Typography>
            </Box>
            <PageNumber sx={{ right: 40 }}>207</PageNumber>
            </Box>
          </Box>
          </Box>
          {isAtCover && (
            <Box
              onClick={() => setIsAtCover(false)}
              sx={{
                position: 'absolute',
                zIndex: 25,
                left: 'calc(50% - var(--afterimage-book-width, 100%) / 2)',
                top: 0,
                width: 'var(--afterimage-book-width, 100%)',
                height: 'var(--afterimage-book-height, 100%)',
                cursor: 'e-resize',
                bgcolor: '#f7f6f1',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                borderRadius: { xs: '1px', md: '5px' },
                boxShadow: '0 14px 32px rgba(0,0,0,0.22), 0 40px 64px rgba(0,0,0,0.28)',
                userSelect: 'none',
                backgroundImage: 'radial-gradient(circle at 20% 18%, rgba(5,5,5,0.045) 0 0.8px, transparent 1px), radial-gradient(circle at 78% 84%, rgba(5,5,5,0.035) 0 0.8px, transparent 1px)',
                backgroundSize: '29px 31px, 37px 41px',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', px: '9%', pt: '7%', pb: '3%', flexShrink: 0 }}>
                <Typography sx={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 'clamp(0.48rem, 0.9vw, 0.62rem)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#050505' }}>
                  AFTERIMAGE PRESS
                </Typography>
                <Typography sx={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 'clamp(0.48rem, 0.9vw, 0.62rem)', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#77756e' }}>
                  서울 · 2024
                </Typography>
              </Box>
              <Box sx={{ height: '1px', bgcolor: 'rgba(5,5,5,0.18)', mx: '9%', mb: '5%', flexShrink: 0 }} />
              <Box sx={{ flex: 1, overflow: 'hidden', mx: '9%', mb: '5%', minHeight: 0 }}>
                <Box component="img" src={heroImage} alt="Road, Source Unknown" sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%', display: 'block', filter: 'grayscale(100%) contrast(1.05)' }} />
              </Box>
              <Box sx={{ px: '9%', pb: '7%', flexShrink: 0 }}>
                <Box sx={{ height: '1px', bgcolor: 'rgba(5,5,5,0.18)', mb: '3%' }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: '2%' }}>
                  <Box>
                    <Typography sx={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 'clamp(0.58rem, 1.1vw, 0.8rem)', fontWeight: 600, letterSpacing: '0.05em', color: '#050505', mb: '4px' }}>
                      THE LAST SUMMER
                    </Typography>
                    <Typography sx={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 'clamp(0.46rem, 0.8vw, 0.58rem)', color: '#77756e' }}>
                      1호 · 컬렉션 01
                    </Typography>
                  </Box>
                  <Typography sx={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 'clamp(0.46rem, 0.8vw, 0.58rem)', color: '#77756e' }}>
                    AIP — 001
                  </Typography>
                </Box>
                <Typography sx={{ fontFamily: 'var(--font-mono, monospace)', fontSize: 'clamp(0.42rem, 0.72vw, 0.52rem)', color: '#9e9c95', letterSpacing: '0.05em' }}>
                  기억 / 대화 / 장소 / 감정 / 꿈 / 사진
                </Typography>
              </Box>
            </Box>
          )}
          <Box
            data-book-corner-controls="true"
            aria-hidden="true"
            sx={{
              position: 'absolute',
              zIndex: 30,
              top: 0,
              left: '50%',
              width: 'var(--afterimage-book-width, 100%)',
              height: 'var(--afterimage-book-height, 100%)',
              transform: 'translateX(-50%)',
              pointerEvents: 'none',
              '& [data-turn-edge]': {
                position: 'absolute',
                top: 0,
                bottom: 0,
                width: 'max(var(--afterimage-corner-size, 112px), 18%)',
                zIndex: 1,
                pointerEvents: 'auto',
                cursor: 'pointer',
                touchAction: 'manipulation',
              },
              '& [data-turn-corner]': {
                position: 'absolute',
                width: 'var(--afterimage-corner-size, 112px)',
                height: 'var(--afterimage-corner-size, 112px)',
                zIndex: 2,
                pointerEvents: 'auto',
                cursor: 'pointer',
                touchAction: 'manipulation',
              },
            }}
          >
            {[
              ['previous', { left: 0 }],
              ['next', { right: 0 }],
            ].map(([direction, positionSx]) => (
              <Box
                key={direction}
                data-turn-edge={direction}
                onPointerEnter={() => showPageCorner(direction === 'next' ? 'br' : 'bl')}
                onPointerLeave={hidePageCorner}
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                }}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  turnPageFromCorner(direction);
                }}
                sx={positionSx}
              />
            ))}
            {[
              ['tl', 'previous', { top: 0, left: 0 }],
              ['bl', 'previous', { bottom: 0, left: 0 }],
              ['tr', 'next', { top: 0, right: 0 }],
              ['br', 'next', { bottom: 0, right: 0 }],
            ].map(([corner, direction, positionSx]) => (
              <Box
                key={corner}
                data-turn-corner={corner}
                onPointerEnter={() => showPageCorner(corner)}
                onPointerLeave={hidePageCorner}
                onPointerDown={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                }}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  turnPageFromCorner(direction);
                }}
                sx={positionSx}
              />
            ))}
          </Box>
      </Box>
      </Box>
      </Box>
      <Box
        data-ko-tooltip="true"
        sx={{
          position: 'fixed',
          zIndex: 9999,
          left: tooltip?.left ?? 0,
          top: tooltip?.top ?? 0,
          display: 'inline-block',
          width: tooltip ? tooltip.width : 0,
          minWidth: 0,
          maxWidth: tooltip ? tooltip.maxWidth : 0,
          px: 1.25,
          py: 0.9,
          border: '1px solid rgba(5,5,5,0.24)',
          bgcolor: 'rgba(242,240,232,0.98)',
          color: '#050505',
          boxShadow: '0 0.75rem 1.8rem rgba(5,5,5,0.2)',
          fontFamily: 'var(--font-body, "IBM Plex Sans", sans-serif)',
          fontSize: '0.9rem',
          fontWeight: 500,
          lineHeight: 1.45,
          letterSpacing: 0,
          textTransform: 'none',
          overflowWrap: 'break-word',
          pointerEvents: 'none',
          opacity: tooltip ? 1 : 0,
          transform: tooltip ? 'translateY(0)' : 'translateY(0.25rem)',
          transition: 'opacity 120ms ease, transform 120ms ease',
        }}
      >
        {tooltip?.text}
      </Box>
    </Box>
  );
}

export default AfterimagePressPage;
