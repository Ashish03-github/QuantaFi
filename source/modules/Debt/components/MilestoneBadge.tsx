import React, {useEffect, useRef, useState} from 'react';
import {Animated, StyleSheet, Text, View} from 'react-native';
import Svg, {Path} from 'react-native-svg';

import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale} from '../../../theme/scale';

export type MilestoneType = 'halfway' | 'completed';

interface MilestoneBadgeProps {
  type: MilestoneType;
  visible: boolean;
  position: number;
  percentage: number;
  onHide?: () => void;
  shouldAnimate?: boolean;
}

const MilestoneBadge: React.FC<MilestoneBadgeProps> = ({
  type,
  visible,
  position,
  percentage,
  onHide,
  shouldAnimate = true,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const translateYAnim = useRef(new Animated.Value(10)).current;
  const [shouldRender, setShouldRender] = useState(false);

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, type),
    [Colors, Fonts, Layout, type],
  );

  useEffect(() => {
    if (visible) {
      setShouldRender(true);

      if (shouldAnimate) {
        opacityAnim.setValue(0);
        scaleAnim.setValue(0);
        translateYAnim.setValue(10);

        Animated.parallel([
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 400,
            useNativeDriver: true,
          }),
          Animated.spring(scaleAnim, {
            toValue: 1,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
          Animated.timing(translateYAnim, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }),
        ]).start();
      } else {
        opacityAnim.setValue(1);
        scaleAnim.setValue(1);
        translateYAnim.setValue(0);
      }
    } else {
      Animated.parallel([
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setShouldRender(false);
      });
    }
  }, [visible, shouldAnimate, opacityAnim, scaleAnim, translateYAnim]);

  if (!shouldRender) {
    return null;
  }

  const badgeColor = type === 'halfway' ? '#FACC15' : '#4ADE80';
  const badgeSize = scale(70);
  const centerX = badgeSize / 2;
  const centerY = badgeSize / 2;
  const outerRadius = badgeSize / 2 - scale(4);
  const innerRadius = outerRadius * 0.55;
  const spikes = 10;

  const generateStarburstPath = () => {
    let path = '';
    const spikeVariations = [
      1.0, 0.85, 1.0, 0.9, 1.0, 0.88, 1.0, 0.92, 1.0, 0.87,
    ];

    for (let i = 0; i < spikes * 2; i++) {
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      let r;

      if (i % 2 === 0) {
        const variation = spikeVariations[(i / 2) % spikeVariations.length];
        r = outerRadius * variation;
      } else {
        r = innerRadius;
      }

      const x = centerX + r * Math.cos(angle);
      const y = centerY + r * Math.sin(angle);

      if (i === 0) {
        path += `M ${x} ${y}`;
      } else {
        path += ` L ${x} ${y}`;
      }
    }
    path += ' Z';
    return path;
  };

  return (
    <Animated.View
      style={[
        styles.badgeContainer,
        {
          left: `${position}%`,
          opacity: opacityAnim,
          transform: [
            {translateX: scale(-50)},
            {scale: scaleAnim},
            {translateY: translateYAnim},
          ],
        },
      ]}>
      <View style={styles.badgeWrapper}>
        <Svg width={badgeSize} height={badgeSize} style={styles.badgeSvg}>
          <Path
            d={generateStarburstPath()}
            fill={badgeColor}
            stroke={badgeColor}
            strokeWidth={1}
          />
        </Svg>
        <View style={styles.badgeTextContainer}>
          <View style={styles.badgeTextBackground} />
          <Text style={styles.badgeText}>{percentage}%</Text>
        </View>
      </View>
    </Animated.View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  type: MilestoneType,
) =>
  StyleSheet.create({
    badgeContainer: {
      position: 'absolute',
      ...Layout.alignItemsCenter,
      zIndex: 100,
    },
    badgeWrapper: {
      ...Layout.center,
      position: 'relative',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 3,
      },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 6,
    },
    badgeSvg: {
      position: 'absolute',
    },
    badgeTextContainer: {
      position: 'absolute',
      ...Layout.center,
      width: scale(70),
      height: scale(70),
    },
    badgeTextBackground: {
      position: 'absolute',
      width: scale(40),
      height: scale(40),
      borderRadius: scale(20),
      backgroundColor: 'rgba(0, 0, 0, 0.2)',
      ...Layout.center,
    },
    badgeText: {
      ...Fonts.sz14,
      ...Fonts.font700,
      color: Colors.white,
      ...Fonts.textCenter,
      includeFontPadding: false,
      ...Fonts.textAlignVertical,
      textShadowColor: 'rgba(0, 0, 0, 0.5)',
      textShadowOffset: {width: 0, height: 1},
      textShadowRadius: 2,
    },
    pointer: {
      width: 0,
      height: 0,
      borderLeftWidth: scale(6),
      borderRightWidth: scale(6),
      borderTopWidth: scale(6),
      borderLeftColor: 'transparent',
      borderRightColor: 'transparent',
      marginTop: 0,
    },
  });

export default MilestoneBadge;
