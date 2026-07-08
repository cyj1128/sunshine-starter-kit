import { useEffect, useLayoutEffect, useRef } from 'react';

import { AnimatePresence } from 'framer-motion';

import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';

import ArchivePaperReader from './ArchivePaperReader';
import BlueprintCaseObject from './BlueprintCaseObject';
import BookObject from './BookObject';
import EnvelopeObject from './EnvelopeObject';
import FilmCanisterObject from './FilmCanisterObject';
import FrameObject from './FrameObject';
import MapTubeObject from './MapTubeObject';
import RecordListFallback from './RecordListFallback';
import RecordModal from './RecordModal';
import { decorateFilmRecords } from './filmRecordFrames';
import useArchiveObjectState from './useArchiveObjectState';
import { colors, durations, easing, layout, metaTextSx, openingDurations, shadows } from './archiveTokens';

/** film 은 다른 컬렉션(Empty Rooms/Departure)과 통일된 전면 종이 리더를 사용한다 */
const paperReaderTypes = new Set(['film']);

/** objectType → 오브젝트 컴포넌트 (08_IMPLEMENTATION_NOTES.md objectMap) */
const objectMap = {
  'book': BookObject,
  'film': FilmCanisterObject,
  'blueprint-case': BlueprintCaseObject,
  'envelope': EnvelopeObject,
  'map-tube': MapTubeObject,
  'frame': FrameObject,
};

/** objectType → 모달 본문 우선순위 (08_IMPLEMENTATION_NOTES.md Modal Reader) */
const modalLayoutMap = {
  'book': 'mixed',
  'blueprint-case': 'image-first',
  'envelope': 'text-first',
  'map-tube': 'image-first',
  'frame': 'image-first',
};

/** envelope 는 종이 질감 paper 모달 (04_OBJECT_DETAIL_SPECS.md) */
const modalVariantMap = {
  'envelope': 'paper',
};

const stateLabels = {
  idle: 'Object sealed',
  hover: 'Object sealed — ready',
  pressed: 'Unsealing…',
  opening: 'Opening…',
  opened: 'Archive opened',
  record_view: 'Reading record',
  closing: 'Closing…',
};

const filmStateLabels = {
  ...stateLabels,
  idle: 'Canister ready',
  hover: 'Canister ready',
  pressed: 'Drawing film…',
  opening: 'Drawing film…',
  opened: 'Film strip opened',
};

/**
 * ArchiveObjectShell 컴포넌트 — Archive Pattern 공유 래퍼
 *
 * Object idle → hover → click → opening → archive browser →
 * record select → modal reader → close → opened 복귀 흐름을 담당한다.
 * (00_MASTER_PROMPT.md Mandatory UX Pattern)
 *
 * Props:
 * @param {object} collection - 컬렉션 데이터 (04_DATA_SCHEMA.json 스키마) [Required]
 * @param {string} objectType - 'book' | 'film' | 'blueprint-case' | 'envelope' | 'map-tube' | 'frame' [Optional, 기본값: collection.objectType]
 * @param {string} initialState - 시작 상태 'idle' | 'opened' [Optional, 기본값: 'idle']
 *
 * Example usage:
 * <ArchiveObjectShell collection={collection} />
 */
function ArchiveObjectShell({
  collection,
  objectType,
  initialState = 'idle',
  showStatusBar = true,
  stageHeightDesktop,
}) {
  const resolvedType = objectType ?? collection.objectType;
  const isMobile = useMediaQuery('(max-width: 899px)');
  const isReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const archive = useArchiveObjectState({
    openingDuration: openingDurations[resolvedType] ?? durations.openMedium,
    initialState,
    isReducedMotion,
  });
  const stateRef = useRef(archive.state);
  const closeObjectRef = useRef(archive.closeObject);

  useLayoutEffect(() => {
    stateRef.current = archive.state;
    closeObjectRef.current = archive.closeObject;
  });

  /* ESC: 모달이 없을 때(opened)만 오브젝트를 닫는다. 모달 ESC 는 Dialog 가 처리. */
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && stateRef.current === 'opened') {
        closeObjectRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const ObjectComponent = objectMap[resolvedType];

  if (!ObjectComponent) {
    return null;
  }

  const records = resolvedType === 'film'
    ? decorateFilmRecords(collection.records ?? [])
    : (collection.records ?? []);
  const selectedIndex = records.findIndex((record) => record.id === archive.selectedRecordId);
  const selectedRecord = selectedIndex >= 0 ? records[selectedIndex] : null;
  const resolvedStateLabels = resolvedType === 'film' ? filmStateLabels : stateLabels;
  const openHint =
    resolvedType === 'film'
      ? 'Click the film canister to reveal records'
      : `Click the ${collection.objectLabel ?? 'object'} to open`;

  return (
    <Box data-archive-shell={resolvedType} data-archive-state={archive.state} sx={{ width: '100%', minWidth: 0 }}>
      {showStatusBar ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.25, minHeight: 34 }}>
          <Typography sx={{ ...metaTextSx, color: colors.muted }} aria-live="polite">
            State : {resolvedStateLabels[archive.state]}
          </Typography>
          <Box sx={{ flex: 1 }} />
          <Typography
            sx={{
              ...metaTextSx,
              color: colors.muted,
              opacity: archive.state === 'idle' || archive.state === 'hover' ? 1 : 0,
              transition: `opacity ${durations.hover}ms ${easing.soft}`,
            }}
          >
            {openHint}
          </Typography>
          <ButtonBase
            onClick={archive.closeObject}
            aria-label="Close archive object"
            sx={{
              ...metaTextSx,
              px: 1.5,
              py: 0.8,
              color: colors.paper,
              border: `1px solid ${colors.line}`,
              borderRadius: '2px',
              opacity: archive.state === 'opened' ? 1 : 0,
              pointerEvents: archive.state === 'opened' ? 'auto' : 'none',
              transition: `opacity ${durations.hover}ms ${easing.soft}`,
              '&:hover': { bgcolor: 'rgba(232,223,207,0.1)' },
              '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '2px' },
            }}
          >
            Close object ✕
          </ButtonBase>
        </Box>
      ) : null}

      {/* 오브젝트 스테이지 */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: { xs: 'min(430px, 62vh)', md: stageHeightDesktop ?? layout.stageHeightDesktop },
          bgcolor: colors.surface,
          borderRadius: '2px',
          border: `1px solid ${colors.line}`,
          boxShadow: shadows.object,
          overflow: 'hidden',
          backgroundImage:
            'radial-gradient(circle at 50% 20%, rgba(232,223,207,0.05), transparent 60%), radial-gradient(circle at 24% 84%, rgba(232,223,207,0.03) 0 1px, transparent 1.6px)',
          backgroundSize: '100% 100%, 34px 30px',
        }}
      >
        <ObjectComponent
          collection={collection}
          phase={archive.state}
          isOpenVisual={archive.isOpenVisual}
          isInteractive={archive.isInteractive}
          isMobile={isMobile}
          onOpen={archive.openObject}
          onHoverStart={archive.hoverStart}
          onHoverEnd={archive.hoverEnd}
          onSelectRecord={archive.selectRecord}
        />
      </Box>

      {/* 모바일: 세로 기록물 리스트 폴백 */}
      {isMobile && (
        <Box sx={{ mt: 1 }}>
          <RecordListFallback
            records={records}
            onSelectRecord={archive.selectRecord}
            isInteractive={archive.state === 'opened' || archive.state === 'record_view'}
          />
        </Box>
      )}

      {/* 공유 리더 — 닫으면 opened 상태로 복귀 */}
      {paperReaderTypes.has(resolvedType) ? (
        <AnimatePresence>
          {archive.state === 'record_view' && selectedRecord && (
            <ArchivePaperReader
              document={selectedRecord}
              collectionLabel={collection.title}
              onClose={archive.closeRecord}
            />
          )}
        </AnimatePresence>
      ) : (
        <RecordModal
          record={selectedRecord}
          collection={collection}
          isOpen={archive.state === 'record_view' && Boolean(selectedRecord)}
          onClose={archive.closeRecord}
          onPrev={selectedIndex > 0 ? () => archive.selectRecord(records[selectedIndex - 1].id) : undefined}
          onNext={
            selectedIndex >= 0 && selectedIndex < records.length - 1
              ? () => archive.selectRecord(records[selectedIndex + 1].id)
              : undefined
          }
          variant={modalVariantMap[resolvedType] ?? 'dark'}
          contentLayout={modalLayoutMap[resolvedType] ?? 'mixed'}
        />
      )}
    </Box>
  );
}

export default ArchiveObjectShell;
