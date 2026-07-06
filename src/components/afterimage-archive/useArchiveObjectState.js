import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

import { durations } from './archiveTokens';

/**
 * useArchiveObjectState — Archive Pattern 공용 상태 머신 훅
 *
 * DOCUMENTATION/02_ARCHIVE_PATTERN.md 의 상태 흐름을 그대로 구현한다.
 * idle → hover → pressed → opening → opened → record_view → opened → closing → idle
 *
 * Props:
 * @param {number} openingDuration - opening 애니메이션 길이(ms) [Optional, 기본값: durations.openMedium]
 * @param {number} closingDuration - closing 애니메이션 길이(ms) [Optional, 기본값: 520]
 * @param {string} initialState - 시작 상태 'idle' | 'opened' [Optional, 기본값: 'idle']
 * @param {boolean} isReducedMotion - 모션 최소화 시 타이머 단축 여부 [Optional, 기본값: false]
 *
 * Example usage:
 * const archive = useArchiveObjectState({ openingDuration: 900 });
 */
function useArchiveObjectState({
  openingDuration = durations.openMedium,
  closingDuration = 520,
  initialState = 'idle',
  isReducedMotion = false,
} = {}) {
  const [state, setState] = useState(initialState === 'opened' ? 'opened' : 'idle');
  const [selectedRecordId, setSelectedRecordId] = useState(null);
  const timersRef = useRef([]);
  const stateRef = useRef(state);

  useLayoutEffect(() => {
    stateRef.current = state;
  });

  const schedule = useCallback((callback, delay) => {
    const timerId = setTimeout(callback, delay);

    timersRef.current.push(timerId);
  }, []);

  useEffect(() => {
    const timers = timersRef.current;

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const effectiveOpening = isReducedMotion ? Math.min(200, openingDuration) : openingDuration;
  const effectiveClosing = isReducedMotion ? Math.min(160, closingDuration) : closingDuration;

  const hoverStart = useCallback(() => {
    if (stateRef.current === 'idle') {
      setState('hover');
    }
  }, []);

  const hoverEnd = useCallback(() => {
    if (stateRef.current === 'hover') {
      setState('idle');
    }
  }, []);

  const openObject = useCallback(() => {
    if (stateRef.current !== 'idle' && stateRef.current !== 'hover') {
      return;
    }

    setState('pressed');
    schedule(() => {
      setState('opening');
      schedule(() => {
        setState('opened');
      }, effectiveOpening);
    }, durations.press);
  }, [effectiveOpening, schedule]);

  const selectRecord = useCallback((recordId) => {
    if (stateRef.current !== 'opened' && stateRef.current !== 'record_view') {
      return;
    }

    setSelectedRecordId(recordId);
    setState('record_view');
  }, []);

  const closeRecord = useCallback(() => {
    if (stateRef.current === 'record_view') {
      setState('opened');
    }
  }, []);

  const closeObject = useCallback(() => {
    if (stateRef.current === 'record_view') {
      setState('opened');

      return;
    }

    if (stateRef.current !== 'opened') {
      return;
    }

    setState('closing');
    setSelectedRecordId(null);
    schedule(() => {
      setState('idle');
    }, effectiveClosing);
  }, [effectiveClosing, schedule]);

  return {
    state,
    selectedRecordId,
    /** 오브젝트가 시각적으로 열려 있는 구간 */
    isOpenVisual: state === 'opening' || state === 'opened' || state === 'record_view',
    /** opening 완료 전 기록물 클릭 잠금 (02_ARCHIVE_PATTERN.md Interaction Rule) */
    isInteractive: state === 'opened' || state === 'record_view',
    hoverStart,
    hoverEnd,
    openObject,
    selectRecord,
    closeRecord,
    closeObject,
  };
}

export default useArchiveObjectState;
