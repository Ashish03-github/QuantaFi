import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// iPhone 14 Pro ~ 390x844 points (not pixels)
const guidelineBaseWidth = 390;
const guidelineBaseHeight = 844;

const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;

const fullScale = (size: number) => {
  const scaleWidth = width / guidelineBaseWidth;
  const scaleHeight = height / guidelineBaseHeight;
  const averageScale = (scaleWidth + scaleHeight) / 2;
  return size * averageScale;
};

const moderateScale = (size: number, factor = 0.5) => {
  return size + (fullScale(size) - size) * factor;
};

const fontScale = (size: number) => {
  const scaleFactor = PixelRatio.getFontScale();
  return size * scaleFactor;
};

// You may also want a combined scale function that handles fonts smartly
const normalize = (size: number, based: 'width' | 'height' = 'width') => {
  const newSize = based === 'height' ? verticalScale(size) : scale(size);
  return Platform.OS === 'ios'
    ? Math.round(PixelRatio.roundToNearestPixel(newSize))
    : Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
};

export {
  scale,
  verticalScale,
  fullScale,
  moderateScale,
  fontScale,
  normalize,
};
