/**
 * AFTERIMAGE PRESS 컬렉션 데이터 레지스트리
 *
 * FABLE_BUILD_PACK/02_ROUTE_MAP.json 의 순서를 따른다.
 * 데이터 파일(collections/*.json)만 수정하면 컴포넌트 변경 없이 콘텐츠가 바뀐다.
 */
import departure from './collections/departure.json';
import echoes from './collections/echoes.json';
import emptyRooms from './collections/empty-rooms.json';
import lastSummer from './collections/last-summer.json';
import signalLost from './collections/signal-lost.json';
import unknownCoast from './collections/unknown-coast.json';

export const collectionOrder = [
  lastSummer,
  signalLost,
  emptyRooms,
  departure,
  unknownCoast,
  echoes,
];

export const collectionsBySlug = Object.fromEntries(
  collectionOrder.map((collection) => [collection.slug, collection]),
);

export { default as motionTokens } from './motionTokens.json';
export { default as designTokens } from './designTokens.json';
