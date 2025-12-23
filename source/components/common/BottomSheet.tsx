import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React from 'react';
import type {PropsWithChildren} from 'react';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  runOnJS,
  withSpring,
  withTiming,
  useSharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import {useKeyboard, useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
// const OVERDRAG = 20;
type BottomSheetProps = PropsWithChildren<{
  testID?: string;
  open: boolean;
  title: string;
  height?: number;
  keyboardAware?: boolean;
  onClose?: () => void;
}>;
const BottomSheet: React.FC<BottomSheetProps> = props => {
  const [OVERDRAG, SETOVERDRAG] = React.useState(20);
  const HEIGHT = props.height ? props.height : 280;
  const {Colors, Fonts, Layout} = useTheme();
  const {keyboardOpen, keyboardHeight} = useKeyboard();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, HEIGHT, OVERDRAG),
    [Colors, Fonts, Layout, HEIGHT, OVERDRAG],
  );
  React.useEffect(() => {
    if (Platform.OS === 'ios' && props.keyboardAware && keyboardOpen) {
      SETOVERDRAG(-keyboardHeight + 40);
    } else {
      SETOVERDRAG(20);
    }
  }, [keyboardOpen, props.keyboardAware]);
  const offset = useSharedValue(0);
  const toggleSheet = () => {
    if (!keyboardOpen) {
      props.onClose && props.onClose();
      offset.value = 0;
    } else {
      Keyboard.dismiss();
    }
  };
  const pan = Gesture.Pan()
    .onChange(event => {
      const offsetDelta = event.changeY + offset.value;
      const clamp = Math.max(-OVERDRAG, offsetDelta);
      offset.value = offsetDelta > 0 ? offsetDelta : withSpring(clamp);
    })
    .onFinalize(() => {
      if (offset.value < HEIGHT / 3) {
        offset.value = withSpring(0);
      } else {
        offset.value = withTiming(HEIGHT, {}, () => {
          runOnJS(toggleSheet)();
        });
      }
    });
  const translateY = useAnimatedStyle(() => ({
    transform: [{translateY: offset.value}],
  }));
  return (
    <>
      {props.open && (
        <>
          <AnimatedPressable
            testID="closable-backdrop"
            style={styles.backdrop}
            entering={FadeIn}
            exiting={FadeOut}
            onPress={toggleSheet}
          />
          <Animated.View
            style={[styles.sheet, translateY]}
            entering={SlideInDown.springify().damping(15)}
            exiting={SlideOutDown}>
            <GestureDetector gesture={pan}>
              <View style={styles.headerContainer}>
                <View style={styles.topBar} />
                <Text testID="sheet-title" style={styles.title}>
                  {props.title}
                </Text>
              </View>
            </GestureDetector>
            <View style={styles.contentContainer}>
              {props.children}
            </View>
          </Animated.View>
        </>
      )}
    </>
  );
};
const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  HEIGHT: number,
  OVERDRAG: number,
) =>
  StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: Colors.backgroundColorLight,
      zIndex: 200,
      elevation: 200, // Android: ensure backdrop stays above banner
    },
    sheet: {
      backgroundColor: Colors.black,
      paddingHorizontal: 20,
      paddingVertical: 10,
      height: HEIGHT,
      width: '100%',
      position: 'absolute',
      bottom: -OVERDRAG * 1.1,
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      zIndex: 1001,
      elevation: 1001, // Android: ensure sheet stays above banner and backdrop
    },
    headerContainer: {
      width: '100%',
      ...Layout.alignItemsCenter,
    },
    contentContainer: {
      flex: 1,
      width: '100%',
    },
    topBar: {
      backgroundColor: Colors.lightGrey,
      height: 5,
      width: 40,
      borderRadius: 20,
      marginBottom: 20,
    },
    title: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginBottom: 10,
    },
  });
export default BottomSheet;
