import { StyleSheet } from 'react-native';

import { FontSize } from './variables';
import { ThemeColors } from './theme.type';
import { fontScale, scale } from './scale';

export default function (Colors: ThemeColors) {
  return StyleSheet.create({
    font100: {
      fontFamily: 'Poppins-Thin',
    },
    font100Italic: {
      fontFamily: 'Poppins-ThinItalic',
    },
    font200: {
      fontFamily: 'Poppins-ExtraLight',
    },
    font200Italic: {
      fontFamily: 'Poppins-ExtraLightItalic',
    },
    font300: {
      fontFamily: 'Poppins-Light',
    },
    font300Italic: {
      fontFamily: 'Poppins-LightItalic',
    },
    font400: {
      fontFamily: 'Poppins-Regular',
    },
    font400Italic: {
      fontFamily: 'Poppins-Italic',
    },
    font500: {
      fontFamily: 'Poppins-Medium',
    },
    font500Italic: {
      fontFamily: 'Poppins-MediumItalic',
    },
    font600: {
      fontFamily: 'Poppins-SemiBold',
    },
    font600Italic: {
      fontFamily: 'Poppins-SemiBoldItalic',
    },
    font700: {
      fontFamily: 'Poppins-Bold',
    },
    font700Italic: {
      fontFamily: 'Poppins-BoldItalic',
    },
    font800: {
      fontFamily: 'Poppins-ExtraBold',
    },
    font800Italic: {
      fontFamily: 'Poppins-ExtraBoldItalic',
    },
    font900: {
      fontFamily: 'Poppins-Black',
    },
    font900Italic: {
      fontFamily: 'Poppins-BlackItalic',
    },
    // textMicro: {
    //   fontSize: FontSize.micro,
    //   color: Colors.text,
    // },
    // textMini: {
    //   fontSize: FontSize.mini,
    //   color: Colors.text,
    // },
    // textSmall: {
    //   fontSize: FontSize.small,
    //   color: Colors.text,
    // },
    // textMidLarge: {
    //   fontSize: FontSize.midLarge,
    //   color: Colors.text,
    // },
    // textRegular: {
    //   fontSize: FontSize.regular,
    //   color: Colors.text,
    // },
    // textLarge: {
    //   fontSize: FontSize.large,
    //   color: Colors.text,
    // },
    textDecorationUnderline: {
      textDecorationLine: 'underline',
    },
    // textColorPrimary: {
    //   color: Colors.primaryText,
    // },
    textCenter: {
      textAlign: 'center',
    },
    textJustify: {
      textAlign: 'justify',
    },
    textLeft: {
      textAlign: 'left',
    },
    textRight: {
      textAlign: 'right',
    },
    textAlignVertical: {
      textAlignVertical: 'center',
    },
    extraSmallFontSize: { fontSize: fontScale(8) },
    smallFontSize: { fontSize: fontScale(10) },
    defaultFontSize: { fontSize: fontScale(12) },
    mediumFontSize: { fontSize: fontScale(13) },
    bigFontSize: { fontSize: fontScale(14) },
    hugeFontSize: { fontSize: fontScale(22) },
    sz1: {
      fontSize: fontScale(1),
    },
    sz2: {
      fontSize: fontScale(2),
    },
    sz3: {
      fontSize: fontScale(3),
    },
    sz4: {
      fontSize: fontScale(4),
    },
    sz5: {
      fontSize: fontScale(5),
    },
    sz6: {
      fontSize: fontScale(6),
    },
    sz7: {
      fontSize: fontScale(7),
    },
    sz8: {
      fontSize: fontScale(8),
    },
    sz9: {
      fontSize: fontScale(9),
    },
    sz10: {
      fontSize: fontScale(10),
    },
    sz11: {
      fontSize: fontScale(11),
    },
    sz12: {
      fontSize: fontScale(12),
    },
    sz13: {
      fontSize: fontScale(13),
    },
    sz14: {
      fontSize: fontScale(14),
    },
    sz15: {
      fontSize: fontScale(15),
    },
    sz16: {
      fontSize: fontScale(16),
    },
    sz17: {
      fontSize: fontScale(17),
    },
    sz18: {
      fontSize: fontScale(18),
    },
    sz19: {
      fontSize: fontScale(19),
    },
    sz20: {
      fontSize: fontScale(20),
    },
    sz21: {
      fontSize: fontScale(21),
    },
    sz22: {
      fontSize: fontScale(22),
    },
    sz23: {
      fontSize: fontScale(23),
    },
    sz24: {
      fontSize: fontScale(24),
    },
    sz25: {
      fontSize: fontScale(25),
    },
    sz26: {
      fontSize: fontScale(26),
    },
    sz27: {
      fontSize: fontScale(27),
    },
    sz28: {
      fontSize: fontScale(28),
    },
    sz29: {
      fontSize: fontScale(29),
    },
    sz30: {
      fontSize: fontScale(30),
    },
    sz31: {
      fontSize: fontScale(31),
    },
    sz32: {
      fontSize: fontScale(32),
    },
    sz33: {
      fontSize: fontScale(33),
    },
    sz34: {
      fontSize: fontScale(34),
    },
    sz35: {
      fontSize: fontScale(35),
    },
    sz36: {
      fontSize: fontScale(36),
    },
    sz37: {
      fontSize: fontScale(37),
    },
    sz38: {
      fontSize: fontScale(38),
    },
    sz39: {
      fontSize: fontScale(39),
    },
    sz40: {
      fontSize: fontScale(40),
    },
  });
}
