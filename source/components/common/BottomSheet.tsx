// import {
//   Keyboard,
//   KeyboardEvent,
//   Platform,
//   Pressable,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import React from 'react';
// import type {PropsWithChildren} from 'react';
// import Animated, {
//   FadeIn,
//   FadeOut,
//   SlideInDown,
//   SlideOutDown,
//   runOnJS,
//   useSharedValue,
//   withSpring,
//   withTiming,
//   useAnimatedStyle,
// } from 'react-native-reanimated';
// import {Gesture, GestureDetector} from 'react-native-gesture-handler';
// import {useTheme} from '../../hooks';
// import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

// const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// const OVERDRAG = 20;

// type BottomSheetProps = PropsWithChildren<{
//   open: boolean;
//   title: string;
//   height?: number;
//   keyboardAware?: boolean;
//   onClose?: () => void;
// }>;

// const BottomSheet: React.FC<BottomSheetProps> = props => {
//   const HEIGHT = props.height ?? 280;
//   const {Colors, Fonts, Layout} = useTheme();
//   const styles = React.useMemo(
//     () => stylesFn(Colors, Fonts, Layout),
//     [Colors, Fonts, Layout],
//   );

//   const offset = useSharedValue(0);
//   const animatedHeight = useSharedValue(HEIGHT);
//   const keyboardHeight = React.useRef(0);

//   const toggleSheet = () => {
//     props.onClose?.();
//     offset.value = 0;
//   };

//   // Handle keyboard only when `keyboardAware` is true
//   React.useEffect(() => {
//     if (!props.keyboardAware || Platform.OS !== 'ios') return;

//     const onKeyboardShow = (e: KeyboardEvent) => {
//       keyboardHeight.current = e.endCoordinates.height;
//       animatedHeight.value = withTiming(HEIGHT + keyboardHeight.current);
//     };

//     const onKeyboardHide = () => {
//       animatedHeight.value = withTiming(HEIGHT);
//     };

//     const showSub = Keyboard.addListener('keyboardWillShow', onKeyboardShow);
//     const hideSub = Keyboard.addListener('keyboardWillHide', onKeyboardHide);

//     return () => {
//       showSub.remove();
//       hideSub.remove();
//     };
//   }, [HEIGHT, props.keyboardAware]);

//   const pan = Gesture.Pan()
//     .onChange(event => {
//       const offsetDelta = event.changeY + offset.value;
//       const clamp = Math.max(-OVERDRAG, offsetDelta);
//       offset.value = offsetDelta > 0 ? offsetDelta : withSpring(clamp);
//     })
//     .onFinalize(() => {
//       if (offset.value < HEIGHT / 3) {
//         offset.value = withSpring(0);
//       } else {
//         offset.value = withTiming(HEIGHT, {}, () => {
//           runOnJS(toggleSheet)();
//         });
//       }
//     });

//   const animatedStyle = useAnimatedStyle(() => ({
//     transform: [{translateY: offset.value}],
//     height: animatedHeight.value,
//   }));

//   return (
//     <>
//       {props.open && (
//         <>
//           <AnimatedPressable
//             style={styles.backdrop}
//             entering={FadeIn}
//             exiting={FadeOut}
//             onPress={toggleSheet}
//           />
//           <GestureDetector gesture={pan}>
//             <Animated.View
//               style={[styles.sheet, animatedStyle]}
//               entering={SlideInDown.springify().damping(15)}
//               exiting={SlideOutDown}>
//               <View style={styles.topBar} />
//               <Text style={styles.title}>{props.title}</Text>
//               {props.children}
//             </Animated.View>
//           </GestureDetector>
//         </>
//       )}
//     </>
//   );
// };

// const stylesFn = (
//   Colors: ThemeColors,
//   Fonts: ThemeFonts,
//   Layout: ThemeLayout,
// ) =>
//   StyleSheet.create({
//     backdrop: {
//       ...StyleSheet.absoluteFillObject,
//       backgroundColor: Colors.backgroundColorLight,
//       zIndex: 200,
//     },
//     sheet: {
//       backgroundColor: Colors.black,
//       paddingHorizontal: 20,
//       paddingVertical: 10,
//       width: '100%',
//       position: 'absolute',
//       bottom: -OVERDRAG * 1.1,
//       borderTopRightRadius: 20,
//       borderTopLeftRadius: 20,
//       zIndex: 1001,
//       ...Layout.alignItemsCenter,
//     },
//     topBar: {
//       backgroundColor: Colors.lightGrey,
//       height: 5,
//       width: 40,
//       borderRadius: 20,
//       marginBottom: 20,
//     },
//     title: {
//       ...Fonts.font600,
//       ...Fonts.defaultFontSize,
//       color: Colors.white,
//       marginBottom: 10,
//     },
//   });

// export default BottomSheet;


// ====================================
// Bottomsheet 2 
import {
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, { useMemo } from 'react';
import type { PropsWithChildren } from 'react';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  SlideOutDown,
  runOnJS,
  useSharedValue,
  withSpring,
  withTiming,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { useTheme } from '../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
import useKeyboard from '../../hooks/useKeyboard';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const OVERDRAG = 20;

type BottomSheetProps = PropsWithChildren<{
  open: boolean;
  title: string;
  height?: number;
  keyboardAware?: boolean;
  onClose?: () => void;
}>;

const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  title,
  height = 280,
  keyboardAware = false,
  onClose,
  children,
}) => {
  const { Colors, Fonts, Layout } = useTheme();
  const styles = useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout]);

  const offset = useSharedValue(0);
  const animatedHeight = useSharedValue(height);
  const keyboardOffset = useSharedValue(0);
  const { keyboardOpen, keyboardHeight } = useKeyboard();

  // Animate height when keyboard opens/closes
  React.useEffect(() => {
    if (!keyboardAware) return;

    if (keyboardOpen) {
      animatedHeight.value = withTiming(height + keyboardHeight, { duration: 250 });
    } else {
      animatedHeight.value = withTiming(height, { duration: 250 });
    }
  }, [keyboardOpen, keyboardHeight, height, keyboardAware]);

  const toggleSheet = () => {
    onClose?.();
    offset.value = 0;
  };

  const pan = Gesture.Pan()
    .onChange(event => {
      const offsetDelta = event.changeY + offset.value;
      const clamp = Math.max(-OVERDRAG, offsetDelta);
      offset.value = offsetDelta > 0 ? offsetDelta : withSpring(clamp);
    })
    .onFinalize(() => {
      if (offset.value < height / 3) {
        offset.value = withSpring(0);
      } else {
        offset.value = withTiming(height, {}, () => runOnJS(toggleSheet)());
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: offset.value + keyboardOffset.value },
    ],
    height,
  }));

  if (!open) return null;

  return (
    <>
      <AnimatedPressable
        style={styles.backdrop}
        entering={FadeIn}
        exiting={FadeOut}
        onPress={toggleSheet}
      />
      <GestureDetector gesture={pan}>
        <Animated.View
          style={[styles.sheet, animatedStyle]}
          entering={SlideInDown.springify().damping(15)}
          exiting={SlideOutDown}>
          <View style={styles.topBar} />
          <Text style={styles.title}>{title}</Text>
          {children}
        </Animated.View>
      </GestureDetector>
    </>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout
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
      width: '100%',
      position: 'absolute',
      bottom: -OVERDRAG * 1.1,
      borderTopRightRadius: 20,
      borderTopLeftRadius: 20,
      zIndex: 1001,
      ...Layout.alignItemsCenter,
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
