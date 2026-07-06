import filmStripImage from '../../../img/2/2.png';

export const filmRecordHotspots = [
  { left: 28.4, top: 50.4, width: 19.8, height: 26.2 },
  { left: 49.2, top: 50.4, width: 18.2, height: 26.2 },
  { left: 68.2, top: 50.4, width: 16.6, height: 26.2 },
  { left: 85.5, top: 50.4, width: 14.1, height: 26.2 },
];

const toFramePosition = (origin, span) => `${(origin / (100 - span)) * 100}%`;

export function getFilmFrameCrop(index) {
  return filmRecordHotspots[index] ?? filmRecordHotspots[0];
}

export function getFilmFrameBackgroundSx(index) {
  const hotspot = getFilmFrameCrop(index);

  return {
    backgroundImage: `url(${filmStripImage})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${10000 / hotspot.width}% ${10000 / hotspot.height}%`,
    backgroundPosition: `${toFramePosition(hotspot.left, hotspot.width)} ${toFramePosition(hotspot.top, hotspot.height)}`,
  };
}

export function decorateFilmRecords(records) {
  return records.map((record, index) => ({
    ...record,
    image: filmStripImage,
    frameCrop: getFilmFrameCrop(index),
    frameIndex: index,
    imagePresentation: 'film-frame-crop',
  }));
}

