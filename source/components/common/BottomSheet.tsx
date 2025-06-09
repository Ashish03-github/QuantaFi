import {
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
  Dimensions,
} from 'react-native';
import React from 'react';
import type { PropsWithChildren } from 'react';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  runOnJS,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useKeyboard, useTheme } from '../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type BottomSheetProps = PropsWithChildren<{
  open: boolean;
  title: string;
  height?: number;
  keyboardAware?: boolean;
  onClose?: () => void;
}>;

const BottomSheet: React.FC<BottomSheetProps> = props => {
  const INITIAL_HEIGHT = props.height || 280;
  const MAX_DRAG_UP = 100;

  const { Colors, Fonts, Layout } = useTheme();
  const { keyboardOpen } = useKeyboard();

  const MAX_OFFSET = SCREEN_HEIGHT - INITIAL_HEIGHT; // default (collapsed)
  const MIN_OFFSET = MAX_OFFSET - MAX_DRAG_UP;       // max drag-up
  const offset = useSharedValue(MAX_OFFSET);
  const lastTranslateY = useSharedValue(0);

  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  const toggleSheet = () => {
    if (!keyboardOpen) {
      props.onClose?.();
      offset.value = withTiming(SCREEN_HEIGHT);
    } else {
      Keyboard.dismiss();
    }
  };

  const pan = Gesture.Pan()
    .onStart(() => {
      lastTranslateY.value = offset.value;
    })
    .onUpdate(event => {
      const newOffset = lastTranslateY.value + event.translationY;

      if (newOffset >= MIN_OFFSET && newOffset <= SCREEN_HEIGHT) {
        offset.value = newOffset;
      }
    })
    .onEnd(() => {
      if (offset.value > MAX_OFFSET + INITIAL_HEIGHT / 3) {
        // Dragged down far => dismiss
        offset.value = withTiming(SCREEN_HEIGHT, {}, () => {
          runOnJS(toggleSheet)();
        });
      } else if (offset.value <= MIN_OFFSET + 20) {
        // Dragged up => stay at max-drag position
        offset.value = withSpring(MIN_OFFSET);
      } else {
        // Return to default position
        offset.value = withSpring(MAX_OFFSET);
      }
    });

  const translateY = useAnimatedStyle(() => ({
    transform: [{ translateY: offset.value }],
  }));

  return (
    <>
      {props.open && (
        <>
          <AnimatedPressable
            style={styles.backdrop}
            entering={FadeIn}
            exiting={FadeOut}
            onPress={toggleSheet}
          />
          <GestureDetector gesture={pan}>
            <Animated.View
              style={[styles.sheet, translateY]}
              entering={SlideInDown.springify().damping(15)}
              exiting={SlideOutDown}>
              <View style={styles.topBar} />
              <Text style={styles.title}>{props.title}</Text>
              {props.children}
            </Animated.View>
          </GestureDetector>
        </>
      )}
    </>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: Colors.backgroundColorLight,
      zIndex: 200,
    },
    sheet: {
      backgroundColor: Colors.black,
      paddingHorizontal: 20,
      paddingVertical: 10,
      position: 'absolute',
      bottom: 0,
      height: SCREEN_HEIGHT,
      width: '100%',
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      zIndex: 1001,
    },
    topBar: {
      backgroundColor: Colors.lightGrey,
      height: 5,
      width: 40,
      borderRadius: 20,
      marginBottom: 20,
      alignSelf: 'center',
    },
    title: {
      ...Fonts.font600,
      ...Fonts.textCenter,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginBottom: 10,
    },
  });

export default BottomSheet;
