import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import {useTheme} from '../../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../theme/theme.type';
import {scale, verticalScale} from '../../../theme/scale';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Button} from '../../../components/common';

interface CelebrationModalProps {
  visible: boolean;
  milestoneName: string;
  onClose: () => void;
}

const {width: SCREEN_WIDTH, height: SCREEN_HEIGHT} = Dimensions.get('window');

const CelebrationModal: React.FC<CelebrationModalProps> = ({
  visible,
  milestoneName,
  onClose,
}) => {
  const {Colors, Fonts, Layout} = useTheme();
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const confettiAnimations = useRef(
    Array.from({length: 20}, () => ({
      translateY: new Animated.Value(0),
      translateX: new Animated.Value(0),
      rotate: new Animated.Value(0),
      opacity: new Animated.Value(1),
    })),
  ).current;

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  useEffect(() => {
    if (visible) {
      scaleAnim.setValue(0);
      fadeAnim.setValue(0);
      confettiAnimations.forEach(anim => {
        anim.translateY.setValue(0);
        anim.translateX.setValue(0);
        anim.rotate.setValue(0);
        anim.opacity.setValue(1);
      });

      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 10,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      confettiAnimations.forEach((anim, index) => {
        const delay = index * 50;
        const randomX = (Math.random() - 0.5) * SCREEN_WIDTH * 0.8;
        const randomY =
          SCREEN_HEIGHT * 0.5 + Math.random() * SCREEN_HEIGHT * 0.3;

        Animated.parallel([
          Animated.timing(anim.translateY, {
            toValue: randomY,
            duration: 2000 + Math.random() * 1000,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(anim.translateX, {
            toValue: randomX,
            duration: 2000 + Math.random() * 1000,
            delay,
            useNativeDriver: true,
          }),
          Animated.timing(anim.rotate, {
            toValue: Math.random() * 360,
            duration: 2000 + Math.random() * 1000,
            delay,
            useNativeDriver: true,
          }),
          Animated.sequence([
            Animated.delay(1500 + delay),
            Animated.timing(anim.opacity, {
              toValue: 0,
              duration: 500,
              useNativeDriver: true,
            }),
          ]),
        ]).start();
      });
    }
  }, [visible, scaleAnim, fadeAnim]);

  if (!visible) return null;
  const confettiColors = ['#88E1FA', '#FF6B9D', '#FFD93D', '#6BCF7F'];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.container,
            {
              opacity: fadeAnim,
            },
          ]}>
          {confettiAnimations.map((anim, index) => {
            const color = confettiColors[index % confettiColors.length];
            const size = 8 + Math.random() * 6;
            const startX = SCREEN_WIDTH / 2 + (Math.random() - 0.5) * 100;
            const startY = SCREEN_HEIGHT * 0.3;

            return (
              <Animated.View
                key={index}
                style={[
                  styles.confetti,
                  {
                    width: size,
                    height: size,
                    backgroundColor: color,
                    left: startX,
                    top: startY,
                    transform: [
                      {
                        translateY: anim.translateY,
                      },
                      {
                        translateX: anim.translateX,
                      },
                      {
                        rotate: anim.rotate.interpolate({
                          inputRange: [0, 360],
                          outputRange: ['0deg', '360deg'],
                        }),
                      },
                    ],
                    opacity: anim.opacity,
                  },
                ]}
              />
            );
          })}

          <Animated.View
            style={[
              styles.trophyContainer,
              {
                transform: [{scale: scaleAnim}],
              },
            ]}>
            <Icon name="trophy" size={scale(80)} color="#FFD700" />
          </Animated.View>

          <Text style={styles.congratulationsText}>Congratulations!</Text>
          <Text style={styles.messageText}>You've reached your milestone</Text>
          <Text style={styles.milestoneNameText}>{milestoneName}</Text>

          <Button
            label="Continue"
            onPress={onClose}
            withGradient={false}
            style={styles.button}
            textStyle={styles.buttonText}
          />
        </Animated.View>
      </View>
    </Modal>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      ...Layout.colCenter,
      ...Layout.justifyContentCenter,
    },
    container: {
      width: SCREEN_WIDTH * 0.85,
      backgroundColor: Colors.backgroundColor2,
      borderRadius: scale(30),
      padding: scale(30),
      ...Layout.colCenter,
      ...Layout.alignItemsCenter,
    },
    trophyContainer: {
      marginBottom: verticalScale(20),
    },
    confetti: {
      position: 'absolute',
      borderRadius: scale(2),
    },
    congratulationsText: {
      ...Fonts.sz24,
      ...Fonts.font700,
      color: Colors.white,
      marginBottom: verticalScale(8),
      textAlign: 'center',
    },
    messageText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font400,
      color: Colors.white,
      marginBottom: verticalScale(4),
      textAlign: 'center',
    },
    milestoneNameText: {
      ...Fonts.sz18,
      ...Fonts.font600,
      color: Colors.primaryColor,
      marginBottom: verticalScale(24),
      textAlign: 'center',
    },
    button: {
      backgroundColor: Colors.backgroundColor,
      // paddingHorizontal: scale(40),
      paddingVertical: verticalScale(12),
      borderRadius: scale(25),
      minWidth: '100%',
      // minWidth: scale(150),
    },
    buttonText: {
      ...Fonts.defaultFontSize,
      ...Fonts.font600,
      color: Colors.white,
    },
  });

export default CelebrationModal;
