import {StyleSheet} from 'react-native';

import {FontSize} from './variables';
import {ThemeColors} from './theme.type';
import { moderateScale, scale } from './scale';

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
    extraSmallFontSize: {fontSize: moderateScale(10)},
    smallFontSize: {fontSize: moderateScale(12)},
    defaultFontSize: {fontSize: moderateScale(14)},
    mediumFontSize: {fontSize: moderateScale(15)},
    bigFontSize: {fontSize: moderateScale(18)},
    hugeFontSize: {fontSize: moderateScale(25)},
    sz1: {
      fontSize:  moderateScale(1),
    },
    sz2: {
      fontSize: moderateScale(2),
    },
    sz3: {
      fontSize: moderateScale(3),
    },
    sz4: {
      fontSize: moderateScale(4),
    },
    sz5: {
      fontSize: moderateScale(5),
    },
    sz6: {
      fontSize: moderateScale(6),
    },
    sz7: {
      fontSize: moderateScale(7),
    },
    sz8: {
      fontSize: moderateScale(8),
    },
    sz9: {
      fontSize: moderateScale(9),
    },
    sz10: {
      fontSize: moderateScale(10),
    },
    sz11: {
      fontSize: moderateScale(11),
    },
    sz12: {
      fontSize: moderateScale(12),
    },
    sz13: {
      fontSize: moderateScale(13),
    },
    sz14: {
      fontSize: moderateScale(14),
    },
    sz15: {
      fontSize: moderateScale(15),
    },
    sz16: {
      fontSize: moderateScale(16),
    },
    sz17: {
      fontSize: moderateScale(17),
    },
    sz18: {
      fontSize: moderateScale(18),
    },
    sz19: {
      fontSize: moderateScale(19),
    },
    sz20: {
      fontSize: moderateScale(20),
    },
    sz21: {
      fontSize: moderateScale(21),
    },
    sz22: {
      fontSize: moderateScale(22),
    },
    sz23: {
      fontSize: moderateScale(23),
    },
    sz24: {
      fontSize: moderateScale(24),
    },
    sz25: {
      fontSize: moderateScale(25),
    },
    sz26: {
      fontSize: moderateScale(26),
    },
    sz27: {
      fontSize: moderateScale(27),
    },
    sz28: {
      fontSize: moderateScale(28),
    },
    sz29: {
      fontSize: moderateScale(29),
    },
    sz30: {
      fontSize: moderateScale(30),
    },
    sz31: {
      fontSize: moderateScale(31),
    },
    sz32: {
      fontSize: moderateScale(32),
    },
    sz33: {
      fontSize: moderateScale(33),
    },
    sz34: {
      fontSize: moderateScale(34),
    },
    sz35: {
      fontSize: moderateScale(35),
    },
    sz36: {
      fontSize: moderateScale(36),
    },
    sz37: {
      fontSize: moderateScale(37),
    },
    sz38: {
      fontSize: moderateScale(38),
    },
    sz39: {
      fontSize: moderateScale(39),
    },
    sz40: {
      fontSize: moderateScale(40),
    },
  });
}
