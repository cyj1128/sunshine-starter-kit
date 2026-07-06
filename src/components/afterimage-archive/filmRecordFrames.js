import filmStripOpenImage from '../../../img/2/2_1.png';
import fragmentCoastImage from '../../assets/afterimage/fragment-coast.jpg';
import fragmentCorridorImage from '../../assets/afterimage/fragment-corridor.jpg';
import fragmentHouseImage from '../../assets/afterimage/fragment-house.jpg';
import heroRoadImage from '../../assets/afterimage/hero-road.jpg';

export const filmRecordHotspots = [
  { left: 28.4, top: 50.4, width: 19.8, height: 26.2 },
  { left: 49.2, top: 50.4, width: 18.2, height: 26.2 },
  { left: 68.2, top: 50.4, width: 16.6, height: 26.2 },
  { left: 85.5, top: 50.4, width: 14.1, height: 26.2 },
];

export const filmStripTrack = {
  top: 50.4,
  height: 26.2,
  left: 28.4,
  width: 71.2,
};

export const filmFrameTrackSegments = [
  { width: 19.8, gapAfter: 1.0 },
  { width: 18.2, gapAfter: 0.8 },
  { width: 16.6, gapAfter: 0.7 },
  { width: 14.1, gapAfter: 0 },
];

export const filmFrameAssets = [
  { src: fragmentCoastImage, position: 'center center' },
  { src: fragmentCorridorImage, position: 'center center' },
  { src: fragmentHouseImage, position: 'center center' },
  { src: heroRoadImage, position: 'center center' },
];

export function getFilmFrameCrop(index) {
  return filmRecordHotspots[index] ?? filmRecordHotspots[0];
}

export function getFilmFrameBackgroundSx(index) {
  const frame = filmFrameAssets[index] ?? filmFrameAssets[0];

  return {
    backgroundImage: `url(${frame.src})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: frame.position,
  };
}

export function decorateFilmRecords(records) {
  return records.map((record, index) => ({
    ...record,
    image: (filmFrameAssets[index] ?? filmFrameAssets[0]).src,
    frameCrop: getFilmFrameCrop(index),
    frameIndex: index,
    imagePresentation: 'film-frame-image',
  }));
}

export { filmStripOpenImage };
