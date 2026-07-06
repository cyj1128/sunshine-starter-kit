import { AnimatePresence } from 'framer-motion';

import ArchivePaperReader from './ArchivePaperReader';

/**
 * BriefcaseDocumentStage 컴포넌트 — 가방 문서 리더 스테이지
 *
 * 가방에서 꺼낸 문서를 ArchivePaperReader 종이 리더로 표시한다.
 *
 * Props:
 * @param {object} readerDocument - 열람 중인 문서 데이터 (null이면 닫힘) [Optional]
 * @param {function} onCloseReader - 리더 닫기 핸들러 [Required]
 *
 * Example usage:
 * <BriefcaseDocumentStage readerDocument={doc} onCloseReader={closeReader} />
 */
function BriefcaseDocumentStage({ readerDocument, onCloseReader }) {
  return (
    <AnimatePresence>
      {readerDocument && (
        <ArchivePaperReader
          document={readerDocument}
          collectionLabel="Empty Rooms"
          onClose={onCloseReader}
        />
      )}
    </AnimatePresence>
  );
}

export default BriefcaseDocumentStage;
