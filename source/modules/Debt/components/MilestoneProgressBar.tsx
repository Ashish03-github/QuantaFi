import React, {useEffect, useRef} from 'react';
import {View, StyleSheet, Animated} from 'react-native';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale} from '../../../theme/scale';

interface MilestoneProgressBarProps {
  progress: number; // 0-100
  height?: number;
}

const MilestoneProgressBar: React.FC<MilestoneProgressBarProps> = ({
  progress,
  height = scale(8),
}) => {
  const {Colors} = useTheme();
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: Math.min(Math.max(progress, 0), 100),
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [progress, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const styles = React.useMemo(
    () => stylesFn(Colors, height),
    [Colors, height],
  );

  return (
    <View style={styles.container}>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: progressWidth,
            },
          ]}
        />
      </View>
    </View>
  );
};

const stylesFn = (Colors: ThemeColors, height: number) =>
  StyleSheet.create({
    container: {
      width: '100%',
    },
    track: {
      width: '100%',
      height: height,
      backgroundColor: Colors.backgroundColorLight,
      borderRadius: height / 2,
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
      backgroundColor: Colors.primaryColor, // Light blue matching UI design
      borderRadius: height / 2,
    },
  });

export default MilestoneProgressBar;
