import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';

import {useTheme} from '../../../hooks';
import {ThemeColors} from '../../../theme/theme.type';
import {scale} from '../../../theme/scale';

interface DebtProgressBarProps {
  percentage: number;
  height?: number;
  trackColor?: string;
  fillColor?: string;
}

const DebtProgressBar: React.FC<DebtProgressBarProps> = ({
  percentage,
  height = scale(10),
  trackColor,
  fillColor,
}) => {
  const {Colors} = useTheme();
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progressAnim.setValue(0);
    Animated.timing(progressAnim, {
      toValue: Math.min(Math.max(percentage, 0), 100),
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [percentage, progressAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  const styles = React.useMemo(
    () => stylesFn(Colors, height, trackColor, fillColor),
    [Colors, height, trackColor, fillColor],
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

const stylesFn = (
  Colors: ThemeColors,
  height: number,
  trackColor?: string,
  fillColor?: string,
) =>
  StyleSheet.create({
    container: {
      width: '100%',
    },
    track: {
      width: '100%',
      height,
      backgroundColor: trackColor || Colors.backgroundColorLight,
      borderRadius: height / 2,
      overflow: 'hidden',
    },
    fill: {
      height: '100%',
      backgroundColor: fillColor || Colors.primaryColor,
      borderRadius: height / 2,
    },
  });

export default DebtProgressBar;
