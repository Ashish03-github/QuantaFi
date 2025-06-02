import { Dimensions, PixelRatio } from 'react-native';

const { width, height } = Dimensions.get('window');

// Base screen dimensions for scaling (iPhone 14 Pro ~ 390x844)
const guidelineBaseWidth = 390;
const guidelineBaseHeight = 844;

const scale = (size: number) => (width / guidelineBaseWidth) * size;
const verticalScale = (size: number) => (height / guidelineBaseHeight) * size;

// Use diagonal or geometric average for more balanced scaling
const fullScale = (size: number) => {
  const scaleWidth = width / guidelineBaseWidth;
  const scaleHeight = height / guidelineBaseHeight;
  const averageScale = (scaleWidth + scaleHeight) / 2;
  return size * averageScale;
};

const moderateScale = (size: number, factor = 0.5) =>
  size + (fullScale(size) - size) * factor;

const fontScale = (size: number) =>
  size * PixelRatio.getFontScale(); // Optional: for accessibility support

export { scale, verticalScale, moderateScale, fullScale, fontScale };
