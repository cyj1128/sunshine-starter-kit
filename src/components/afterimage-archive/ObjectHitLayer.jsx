import ButtonBase from '@mui/material/ButtonBase';

import { colors } from './archiveTokens';

/**
 * ObjectHitLayer 컴포넌트
 *
 * 닫힌 오브젝트 전체를 덮는 투명 클릭 레이어.
 * hover / pressed 피드백 트리거와 Enter 키 열기(접근성)를 담당하고,
 * 오브젝트가 열리면 pointer-events 를 제거해 기록물 클릭을 방해하지 않는다.
 *
 * Props:
 * @param {string} label - aria-label (예: "책 열기 — Last Summer") [Required]
 * @param {boolean} isOpenVisual - 오브젝트가 열려 있는 구간 여부 [Required]
 * @param {function} onOpen - 클릭/Enter 시 opening 시작 핸들러 [Required]
 * @param {function} onHoverStart - hover 진입 핸들러 [Required]
 * @param {function} onHoverEnd - hover 이탈 핸들러 [Required]
 * @param {object} hitAreaSx - 클릭 영역 보정 스타일 [Optional]
 *
 * Example usage:
 * <ObjectHitLayer label="봉투 열기" isOpenVisual={isOpenVisual} onOpen={openObject} ... />
 */
function ObjectHitLayer({ label, isOpenVisual, onOpen, onHoverStart, onHoverEnd, hitAreaSx }) {
  return (
    <ButtonBase
      disableRipple
      onClick={onOpen}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      disabled={isOpenVisual}
      aria-label={label}
      sx={{
        position: 'absolute',
        inset: 0,
        zIndex: 10,
        borderRadius: 'inherit',
        cursor: 'pointer',
        pointerEvents: isOpenVisual ? 'none' : 'auto',
        opacity: isOpenVisual ? 0 : 1,
        '&:focus-visible': { outline: `1px solid ${colors.paper}`, outlineOffset: '4px' },
        ...hitAreaSx,
      }}
    />
  );
}

export default ObjectHitLayer;
