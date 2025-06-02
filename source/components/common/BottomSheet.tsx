import {Pressable, StyleSheet, Text, View} from 'react-native';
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
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const OVERDRAG = 20;

type BottomSheetProps = PropsWithChildren<{
  open: boolean;
  title: string;
  height?: number;
  onClose?: () => void;
}>;

const BottomSheet: React.FC<BottomSheetProps> = props => {
  const HEIGHT = props.height ? props.height : 280;
  const {Colors, Fonts, Layout} = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, HEIGHT),
    [Colors, Fonts, Layout, HEIGHT],
  );
  const offset = useSharedValue(0);
  const toggleSheet = () => {
    props.onClose && props.onClose();
    offset.value = 0;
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
              <View style={styles.topBar}></View>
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
  HEIGHT: number,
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
      height: HEIGHT,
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

// import {KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, View} from 'react-native';
// import React from 'react';
// import type {PropsWithChildren} from 'react';
// import Animated, {
//   FadeIn,
//   FadeOut,
//   SlideInDown,
//   SlideOutDown,
//   runOnJS,
//   withSpring,
//   withTiming,
//   useSharedValue,
//   useAnimatedStyle,
// } from 'react-native-reanimated';
// import {Gesture, GestureDetector, ScrollView} from 'react-native-gesture-handler';
// import {useTheme} from '../../hooks';
// import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

// const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

// const OVERDRAG = 20;

// type BottomSheetProps = PropsWithChildren<{
//   open: boolean;
//   title: string;
//   height?: number;
//   onClose?: () => void;
// }>;

// const BottomSheet: React.FC<BottomSheetProps> = props => {
//   const HEIGHT = props.height ? props.height : 280;
//   const {Colors, Fonts, Layout} = useTheme();
//   const styles = React.useMemo(
//     () => stylesFn(Colors, Fonts, Layout, HEIGHT),
//     [Colors, Fonts, Layout, HEIGHT],
//   );
//   const offset = useSharedValue(0);
//   const toggleSheet = () => {
//     props.onClose && props.onClose();
//     offset.value = 0;
//   };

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

//   const translateY = useAnimatedStyle(() => ({
//     transform: [{translateY: offset.value}],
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
//               style={[styles.sheet, translateY]}
//               entering={SlideInDown.springify().damping(15)}
//               exiting={SlideOutDown}>
//               <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{flex: 1}}>
//                 <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
//                   <View style={styles.topBar}></View>
//                   <Text style={styles.title}>{props.title}</Text>
//                   {props.children}
//                 </ScrollView>
//               </KeyboardAvoidingView>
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
//   HEIGHT: number,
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
//       height: HEIGHT,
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
