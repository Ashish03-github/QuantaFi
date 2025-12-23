import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Text, Animated } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { scale } from '../../theme/scale';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
import { useTheme } from '../../hooks';

type CircularProgressProps = {
  testID?:string;
  size: number;
  strokeWidth: number;
  progress: number;
  color?: string;
  bgColor?: string;
  duration?: number;
};

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const CircularProgress: React.FC<CircularProgressProps> = ({
  testID,
  size,
  strokeWidth,
  progress,
  color = '#3b82f6',
  bgColor = '#e5e7eb',
  duration = 500,
}) => {

  let { Colors, Fonts, Layout } = useTheme();
  const styles = React.useMemo(
    () => styleFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout]
  );
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const animatedProgress = useRef(new Animated.Value(progress)).current;

  useEffect(() => {
    Animated.timing(animatedProgress, {
      toValue: progress,
      duration,
      useNativeDriver: true,
    }).start();
  }, [progress, duration]);

  const strokeDashoffset = animatedProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [circumference, 0],
  });

  return (
    <View testID={testID} style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          stroke={bgColor}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <AnimatedCircle
          stroke={color}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>
      <View style={styles.centerContent}>
        <Text style={styles.progressText}>{Math.round(progress * 100)}%</Text>
      </View>
    </View>
  );
};

const styleFn = (
  Colors:ThemeColors,
  Fonts:ThemeFonts,
  Layout:ThemeLayout
) => StyleSheet.create({
  centerContent: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    ...Layout.justifyContentCenter,
    ...Layout.alignItemsCenter,
  },
  progressText: {
    ...Fonts.extraSmallFontSize,
    ...Fonts.font600,
    color:Colors.white,
  },
});

export default CircularProgress;
