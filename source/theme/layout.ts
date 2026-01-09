import { Dimensions, StyleSheet } from 'react-native';
import { ThemeColors } from './theme.type';

const { width: WINDOW_WIDTH, height: WINDOW_HEIGHT } = Dimensions.get('window');
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('screen');
export { SCREEN_HEIGHT, SCREEN_WIDTH, WINDOW_HEIGHT, WINDOW_WIDTH };
export const RPW = (percentage: number) => {
  return (percentage / 100) * SCREEN_WIDTH;
};

export const RPH = (percentage: number) => {
  return (percentage / 100) * SCREEN_HEIGHT;
};

export default function (Colors: ThemeColors) {
  return StyleSheet.create({
    /* Column Layouts */
    column: {
      flexDirection: 'column',
    },
    columnReverse: {
      flexDirection: 'column-reverse',
    },
    colCenter: {
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
    },
    colVCenter: {
      flexDirection: 'column',
      alignItems: 'center',
    },
    colHCenter: {
      flexDirection: 'column',
      justifyContent: 'center',
    },
    /* Row Layouts */
    row: {
      flexDirection: 'row',
    },
    rowReverse: {
      flexDirection: 'row-reverse',
    },
    rowCenter: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    rowVCenter: {
      flexDirection: 'row',
      justifyContent: 'center',
    },
    rowHCenter: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    /* Default Layouts */
    center: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    alignItemsCenter: {
      alignItems: 'center',
    },
    alignItemsStart: {
      alignItems: 'flex-start',
    },
    aignSelfStart: {
      alignSelf: "flex-start"
    },
    alignItemSelfCenter: {
      alignSelf: 'center',
    },
    alignSelfEnd: {
      alignSelf: 'flex-end',
    },
    alignItemsEnd: {
      alignItems: 'flex-end',
    },
    alignItemsStretch: {
      alignItems: 'stretch',
    },
    justifyContentStart: {
      justifyContent: 'flex-start',
    },
    justifyContentEnd: {
      justifyContent: 'flex-end',
    },
    justifyContentCenter: {
      justifyContent: 'center',
    },
    justifyContentEvenly: {
      justifyContent: 'space-evenly',
    },
    justifyContentAround: {
      justifyContent: 'space-around',
    },
    justifyContentBetween: {
      justifyContent: 'space-between',
    },
    scrollSpaceAround: {
      flexGrow: 1,
      justifyContent: 'space-around',
    },
    scrollSpaceBetween: {
      flexGrow: 1,
      justifyContent: 'space-between',
    },
    selfStretch: {
      alignSelf: 'stretch',
    },
    selfStart: {
      alignSelf: 'flex-start',
    },
    selfCenter: {
      alignSelf: 'center',
    },
    selfEnd: {
      alignSelf: 'flex-end',
    },
    /* Sizes Layouts */
    fill: {
      flex: 1,
    },
    shrink: {
      flex: 0,
    },
    flexWrap: {
      flexWrap: 'wrap',
    },
    FlexNoWrap: {
      flexWrap: 'nowrap',
    },
    fillScroll: {
      flexGrow: 1,
    },
    flexGrow: {
      flexGrow: 1,
    },
    spanHeight: {
      minHeight: '100%',
    },
    fullSize: {
      height: '100%',
      width: '100%',
    },
    fullWidth: {
      width: '100%',
    },
    halfWidth: {
      width: '50%',
    },
    fullHeight: {
      height: '100%',
    },
    halfHeight: {
      height: '50%',
    },
    minFullHeight: {
      minHeight: '100%',
    },
    /* Operation Layout */
    screenHeight: {
      height: WINDOW_HEIGHT,
    },
    screenWidth: {
      width: WINDOW_WIDTH,
    },
    fullScreen: {
      width: WINDOW_WIDTH,
      height: WINDOW_HEIGHT,
    },
    overflowVisible: {
      overflow: 'visible',
    },
    overflowHidden: {
      overflow: 'hidden',
    },
    displayNone: {
      display: 'none',
    },
    displayFlex: {
      display: 'flex',
    },
    opacityHide: {
      opacity: 0,
    },
    opacityVisible: {
      opacity: 1,
    },
    shadow: {
      // shadowColor: Colors.shadowColorLight,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 4.65,
      elevation: 8,
    },
    shadowDark: {
      // shadowColor: Colors.shadowColor,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 4.65,
      elevation: 8,
    },
  });
}
