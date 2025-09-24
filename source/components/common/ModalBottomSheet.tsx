// // import React from 'react';
// // import {
// //   Modal,
// //   StyleSheet,
// //   Text,
// //   View,
// //   Dimensions,
// //   KeyboardAvoidingView,
// //   Platform,
// //   ScrollView,
// //   TouchableWithoutFeedback,
// //   Keyboard,
// // } from 'react-native';
// // import {useTheme} from '../../hooks';
// // import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
// // import {moderateScale, scale, verticalScale} from '../../theme/scale';
// // import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../../theme/layout';

// // type ModalBottomSheetProps = {
// //   open: boolean;
// //   title: string;
// //   height?: number;
// //   onClose?: () => void;
// //   children: React.ReactNode;
// // };

// // const ModalBottomSheet: React.FC<ModalBottomSheetProps> = ({
// //   open,
// //   title,
// //   height = Dimensions.get('window').height / 2,
// //   onClose,
// //   children,
// // }) => {
// //   const {Colors, Fonts, Layout} = useTheme();
// //   const styles = React.useMemo(
// //     () => stylesFn(Colors, Fonts, Layout, height),
// //     [Colors, Fonts, Layout, height],
// //   );

// //   return (
// //     <View
// //       // visible={open}
// //       // transparent={true}
// //       // animationType="fade"
// //       // onRequestClose={onClose}
// //       >
// //         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
// //             <View style={styles.sheetContainer}>
// //               <View style={styles.sheet}>
// //                 <Text style={styles.title}>{title}</Text>
// //                 {children}
// //               </View>
// //             </View>
// //         </TouchableWithoutFeedback>
// //     </View>
// //   );
// // };

// // const stylesFn = (
// //   Colors: ThemeColors,
// //   Fonts: ThemeFonts,
// //   Layout: ThemeLayout,
// //   HEIGHT: number,
// // ) =>
// //   StyleSheet.create({
// //     backdrop: {
// //       // flex: 1,
// //        position: 'absolute',
// //   top: 0,
// //   bottom: 0,
// //   left: 0,
// //   right: 0,
// //   backgroundColor: 'rgba(0, 0, 0, 0.5)',
// //     },
// //     sheetContainer: {
// //       width:SCREEN_WIDTH,
// //       height:SCREEN_HEIGHT - scale(72),
// //       justifyContent:"center",
// //       alignItems:"center"
// //     },
// //     sheet: {
// //       backgroundColor: Colors.black,
// //       borderRadius: 20,
// //       paddingVertical: verticalScale(15),
// //       height: HEIGHT,
// //       width: SCREEN_WIDTH - moderateScale(20),
// //     },
// //     title: {
// //       ...Fonts.font600,
// //       ...Fonts.defaultFontSize,
// //       color: Colors.white,
// //       textAlign: 'center',
// //       marginBottom: 10,
// //     },
// //   });

// // export default ModalBottomSheet;



// // import React from 'react';
// // import {
// //   StyleSheet,
// //   Text,
// //   View,
// //   Dimensions,
// //   KeyboardAvoidingView,
// //   Platform,
// //   TouchableWithoutFeedback,
// //   Keyboard,
// // } from 'react-native';
// // import {useTheme} from '../../hooks';
// // import {ThemeColors, ThemeFonts, ThemeLayout} from '../../theme/theme.type';
// // import {moderateScale, scale, verticalScale} from '../../theme/scale';
// // import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../../theme/layout';

// // type ModalBottomSheetProps = {
// //   open: boolean;
// //   title: string;
// //   height?: number;
// //   onClose?: () => void;
// //   children: React.ReactNode;
// // };

// // const ModalBottomSheet: React.FC<ModalBottomSheetProps> = ({
// //   open,
// //   title,
// //   height = Dimensions.get('window').height / 2,
// //   onClose,
// //   children,
// // }) => {
// //   const {Colors, Fonts, Layout} = useTheme();
// //   const styles = React.useMemo(
// //     () => stylesFn(Colors, Fonts, Layout, height),
// //     [Colors, Fonts, Layout, height],
// //   );

// //   if (!open) return null;

// //   return (
// //     <View style={styles.overlay}>
// //       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
// //         <View style={styles.touchableBackground}>
// //           <KeyboardAvoidingView
// //             behavior={Platform.OS === 'ios' ? 'padding' : undefined}
// //             style={styles.keyboardContainer}>
// //             <View style={styles.sheet}>
// //               <Text style={styles.title}>{title}</Text>
// //               {children}
// //             </View>
// //           </KeyboardAvoidingView>
// //         </View>
// //       </TouchableWithoutFeedback>
// //     </View>
// //   );
// // };

// // const stylesFn = (
// //   Colors: ThemeColors,
// //   Fonts: ThemeFonts,
// //   Layout: ThemeLayout,
// //   HEIGHT: number,
// // ) =>
// //   StyleSheet.create({
// //     overlay: {
// //       position: 'absolute',
// //       top: 0,
// //       bottom: 0,
// //       left: 0,
// //       right: 0,
// //       // backgroundColor: 'rgba(0, 0, 0, 0.7)',
// //       justifyContent: 'center',
// //       alignItems: 'center',
// //       zIndex: 9999,
// //     },
// //     touchableBackground: {
// //       flex: 1,
// //       width: '100%',
// //       justifyContent: 'center',
// //       alignItems: 'center',
// //     },
// //     keyboardContainer: {
// //       width: SCREEN_WIDTH,
// //       alignItems: 'center',
// //       justifyContent: 'center',
// //     },
// //     sheet: {
// //       backgroundColor: Colors.black,
// //       borderRadius: 20,
// //       paddingVertical: verticalScale(15),
// //       height: HEIGHT,
// //       width: SCREEN_WIDTH - moderateScale(20),
// //     },
// //     title: {
// //       ...Fonts.font600,
// //       ...Fonts.defaultFontSize,
// //       color: Colors.white,
// //       textAlign: 'center',
// //       marginBottom: 10,
// //     },
// //   });

// // export default ModalBottomSheet;


// import React, { useEffect, useRef } from 'react';
// import {
//   Animated,
//   Dimensions,
//   Keyboard,
//   KeyboardAvoidingView,
//   Platform,
//   StyleSheet,
//   Text,
//   TouchableWithoutFeedback,
//   View,
// } from 'react-native';
// import { useTheme } from '../../hooks';
// import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
// import { moderateScale, scale, verticalScale } from '../../theme/scale';
// import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../theme/layout';

// type ModalBottomSheetProps = {
//   open: boolean;
//   title: string;
//   height?: number;
//   onClose?: () => void;
//   children: React.ReactNode;
// };

// const ModalBottomSheet: React.FC<ModalBottomSheetProps> = ({
//   open,
//   title,
//   height = Dimensions.get('window').height / 2,
//   onClose,
//   children,
// }) => {
//   const { Colors, Fonts, Layout } = useTheme();
//   const styles = React.useMemo(
//     () => stylesFn(Colors, Fonts, Layout, height),
//     [Colors, Fonts, Layout, height],
//   );

//   const slideAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current;

//   useEffect(() => {
//     if (open) {
//       Animated.timing(slideAnim, {
//         toValue: SCREEN_HEIGHT / 2 - height / 2,
//         duration: 300,
//         useNativeDriver: false,
//       }).start();
//     } else {
//       Animated.timing(slideAnim, {
//         toValue: SCREEN_HEIGHT,
//         duration: 200,
//         useNativeDriver: false,
//       }).start();
//     }
//   }, [open, height]);

//   if (!open) return null;

//   return (
//     <View style={styles.overlay}>
//       <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//         <View style={styles.touchableBackground}>
//           <KeyboardAvoidingView
//             behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//             style={styles.keyboardContainer}>
//             <Animated.View style={[styles.sheet, { top: slideAnim }]}>
//               <Text style={styles.title}>{title}</Text>
//               {children}
//             </Animated.View>
//           </KeyboardAvoidingView>
//         </View>
//       </TouchableWithoutFeedback>
//     </View>
//   );
// };

// const stylesFn = (
//   Colors: ThemeColors,
//   Fonts: ThemeFonts,
//   Layout: ThemeLayout,
//   HEIGHT: number,
// ) =>
//   StyleSheet.create({
//     overlay: {
//       position: 'absolute',
//       top: 0,
//       bottom: 0,
//       left: 0,
//       right: 0,
//       backgroundColor: 'rgba(0, 0, 0, 0.5)',
//       justifyContent: 'center',
//       alignItems: 'center',
//       zIndex: 9999,
//     },
//     touchableBackground: {
//       flex: 1,
//       width: '100%',
//     },
//     keyboardContainer: {
//       flex: 1,
//       width: SCREEN_WIDTH,
//       justifyContent: 'flex-end',
//     },
//     sheet: {
//       position: 'absolute',
//       alignSelf: 'center',
//       backgroundColor: Colors.black,
//       borderRadius: 20,
//       paddingVertical: verticalScale(15),
//       height: HEIGHT,
//       width: SCREEN_WIDTH - moderateScale(20),
//     },
//     title: {
//       ...Fonts.font600,
//       ...Fonts.defaultFontSize,
//       color: Colors.white,
//       textAlign: 'center',
//       marginBottom: 10,
//     },
//   });

// export default ModalBottomSheet;

import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useTheme } from '../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../theme/theme.type';
import { moderateScale, scale, verticalScale } from '../../theme/scale';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../theme/layout';
import Icon from 'react-native-vector-icons/AntDesign';

type ModalBottomSheetProps = {
  open: boolean;
  title: string;
  height?: number;
  onClose?: () => void;
  children: React.ReactNode;
};

const ModalBottomSheet: React.FC<ModalBottomSheetProps> = ({
  open,
  title,
  height = Dimensions.get('window').height / 2,
  onClose,
  children,
}) => {
  const { Colors, Fonts, Layout } = useTheme();
  const styles = React.useMemo(
    () => stylesFn(Colors, Fonts, Layout, height),
    [Colors, Fonts, Layout, height],
  );

  const scaleAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (open) {
      scaleAnim.setValue(0); // Reset before animating
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 180, // Faster animation
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(scaleAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }).start();
    }
  }, [open]);

  if (!open) return null;

  return (
    <View style={styles.overlay}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.touchableBackground}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.keyboardContainer}>
            <Animated.View
              style={[
                styles.sheet,
                { transform: [{ scale: scaleAnim }] },
              ]}>
              <Text style={styles.title}>{title}</Text>
              
              {children}

              <TouchableOpacity onPress={onClose} style={styles.closeIconBtn}>
                <Icon name='close' size={16} color={"black"} />
              </TouchableOpacity>
            </Animated.View>
          </KeyboardAvoidingView>
        </View>
      </TouchableWithoutFeedback>
    </View>
  );
};

const stylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
  HEIGHT: number,
) =>
  StyleSheet.create({
    overlay: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 9999,
    },
    touchableBackground: {
      flex: 1,
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    keyboardContainer: {
      flex: 1,
      width: SCREEN_WIDTH,
      alignItems: 'center',
      justifyContent: 'center',
    },
    sheet: {
      backgroundColor: Colors.black,
      borderRadius: 20,
      paddingVertical: verticalScale(15),
      height: HEIGHT,
      width: SCREEN_WIDTH - moderateScale(20),
    },
    title: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
      color: Colors.white,
      textAlign: 'center',
      marginBottom: 10,
    },
    closeIconBtn:{
          width:scale(30),
          height:scale(30),
          borderRadius:scale(30),
          backgroundColor:"#FFAA9B",
          position:"absolute",
          top:-scale(10),
          right:0,
          bottom:scale(30),
          justifyContent:"center",
          alignItems:"center"
          }
  });

export default ModalBottomSheet;
