// import {Pressable, StyleSheet, Text, View} from 'react-native';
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
// import {Gesture, GestureDetector} from 'react-native-gesture-handler';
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
//               <View style={styles.topBar}></View>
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
//==============================================================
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

//=====================================================
// import React, {useMemo, useRef, useCallback} from 'react';
// import {Text, View, Pressable, StyleSheet} from 'react-native';
// import BottomSheet, {BottomSheetScrollView} from '@gorhom/bottom-sheet';
// import {useTheme} from '../../hooks';
// import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
// import { scale } from '../../theme/scale';

// type Props = {
//   open: boolean;
//   onClose?: () => void;
//   title: string;
//   children: React.ReactNode;
// };

// const CustomBottomSheet: React.FC<Props> = ({open, onClose, title, children}) => {
//   const sheetRef = useRef<BottomSheet>(null);
//   const {Colors, Fonts, Layout} = useTheme();

//   const snapPoints = useMemo(() => ['50%', '90%'], []);
//   const styles = useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout]);

//   React.useEffect(() => {
//     if (open) {
//       sheetRef.current?.expand();
//     } else {
//       sheetRef.current?.close();
//     }
//   }, [open]);

//   const handleClose = useCallback(() => {
//     onClose?.();
//   }, [onClose]);

//   return (
//     <BottomSheet
//       ref={sheetRef}
//       snapPoints={snapPoints}
//       enablePanDownToClose
//       onClose={handleClose}
//       detached={false}
//       backgroundStyle={{backgroundColor:'black',height:scale(600)}}
//     >
//       <View style={styles.header}>
//         {/* <View style={styles.topBar} /> */}
//         <Text style={styles.title}>{title}</Text>
//       </View>
//       <BottomSheetScrollView contentContainerStyle={styles.content}>
//         {children}
//       </BottomSheetScrollView>
//     </BottomSheet>
//   );
// };

// const stylesFn = (Colors:ThemeColors, Fonts:ThemeFonts, Layout:ThemeLayout) =>
//   StyleSheet.create({
//     header: {
//       alignItems: 'center',
//       paddingVertical: 10,
//     },
//     topBar: {
//       backgroundColor: Colors.lightGrey,
//       height: 5,
//       width: 40,
//       borderRadius: 20,
//       marginBottom: 10,
//     },
//     title: {
//       ...Fonts.font600,
//       ...Fonts.defaultFontSize,
//       color: Colors.white,
//       marginBottom: 10,
//     },
//     content: {
//       paddingHorizontal: 20,
//       paddingBottom: 30,
//       //backgroundColor:Colors.black
//     },
//   });

// export default CustomBottomSheet;

import React, {useMemo, useRef, useEffect, useCallback} from 'react';
import {
  Text,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import BottomSheet, {BottomSheetScrollView} from '@gorhom/bottom-sheet';
import {useTheme} from '../../hooks';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';

type Props = {
  open: boolean;
  onClose?: () => void;
  title: string;
  children: React.ReactNode;
  height?: number; // You pass 400 or 500, it converts to percentage internally
};

const {height: SCREEN_HEIGHT} = Dimensions.get('window');

const CustomBottomSheet: React.FC<Props> = ({
  open,
  onClose,
  title,
  children,
  height,
}) => {
  const sheetRef = useRef<BottomSheet>(null);
  const {Colors, Fonts, Layout} = useTheme();

  const snapPoints = useMemo(() => {
    if (height && typeof height === 'number') {
      const percentage = (height / SCREEN_HEIGHT) * 100;
      return [`${percentage.toFixed(1)}%`];
    }
    return ['40%', '90%'];
  }, [height]);

  const styles = useMemo(() => stylesFn(Colors, Fonts, Layout), [Colors, Fonts, Layout]);

  useEffect(() => {
    if (open) {
      sheetRef.current?.expand();
    } else {
      sheetRef.current?.close();
    }
  }, [open]);

  const handleClose = useCallback(() => {
    onClose?.();
  }, [onClose]);

  return (
    <BottomSheet
      ref={sheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      onClose={handleClose}
      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
      backgroundStyle={{backgroundColor:"black"}}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{flex: 1,backgroundColor:"black",paddingHorizontal:16}}
      >
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
        </View>
        <BottomSheetScrollView contentContainerStyle={styles.content}>
          {children}
        </BottomSheetScrollView>
      </KeyboardAvoidingView>
    </BottomSheet>
  );
};

const stylesFn = (Colors: ThemeColors, Fonts: ThemeFonts, Layout: ThemeLayout) =>
  StyleSheet.create({
    header: {
      alignItems: 'center',
      paddingVertical: 10,
    },
    title: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      marginBottom: 10,
    },
    content: {
      paddingHorizontal: 20,
      paddingBottom: 30,
      backgroundColor: Colors.black,
    },
  });

export default CustomBottomSheet;

