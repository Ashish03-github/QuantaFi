import { View, Text, StyleSheet } from 'react-native';
import React, { useCallback } from 'react';
import { useTheme } from '../../../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../../theme/theme.type';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../../../../theme/layout';
import { scale } from '../../../../theme/scale';

const useProfileStyle = () => {

    const { Colors, Fonts, Layout } = useTheme();
    const styles = React.useMemo(
        ()=> styleFn(Colors, Fonts, Layout),
        [Colors, Fonts, Layout]
    );

    return { styles };
};

const styleFn = (
    Colors:ThemeColors,
    Fonts:ThemeFonts,
    Layout:ThemeLayout
) => StyleSheet.create({

    // Main Screen
    container:{
        ...Layout.fill,
    },
    userDetailsContainer:{
        height:SCREEN_HEIGHT * 0.35,
        ...Layout.colCenter,
        // backgroundColor:"red"
    },
    userIconContainer:{
        width:scale(86),
        height:scale(86),
        borderRadius:scale(86),
        borderWidth:1,
        backgroundColor:Colors.backgroundColor2,
        borderColor:Colors.primaryColor,
        ...Layout.colCenter,
    },
    usernameText:{
        ...Fonts.font600,
        ...Fonts.sz16,
        color:Colors.white,
        marginTop:scale(10),
    },
    emailText:{
        ...Fonts.font500,
        ...Fonts.sz13,
        color:Colors.white,
        // marginTop:scale(10)
    },
    editButton:{
        width:scale(120),
        height:scale(36),
        borderRadius:scale(40),
        marginTop:scale(15),
        backgroundColor:Colors.primaryColor,
        ...Layout.colCenter,
    },
    editButtonText:{
        ...Fonts.font500,
        ...Fonts.sz15,
        color:Colors.black,
    },
    profileServicesDetailsContainer:{
        // height:SCREEN_HEIGHT * 0.7,
        borderTopWidth:scale(1),
        borderTopColor:Colors.grey,
        paddingTop:scale(10),
    },
    notificationPreferenceHeadingText:{
        ...Fonts.font500,
        ...Fonts.defaultFontSize,
        color:Colors.white,
    },
    notificationPreferenceBodyText:{
        ...Fonts.font500Italic,
        ...Fonts.sz10,
        color:Colors.white,
    },
    notificationContainer:{
        ...Layout.row,
    },
    notificationItemContainer:{
        flex:0.8,
        ...Layout.justifyContentCenter,
    },
    toogleButtonContainer:{
        flex:0.2,
        ...Layout.alignItemsCenter,
    },
    toggleButtonOuterContainer:{
        width: 33,
        height: 20,
        borderRadius: 25,
    },
    toggleButtonCircle:{
        width: 16,
        height: 16,
        borderRadius: 20,
    },
    editDetailsInputFieldContainer:{
        marginTop:scale(14),
        backgroundColor:Colors.backgroundColor2,
    },
    dropdownItemContainerStyle: {
        width: Layout.screenWidth.width - 60,
        marginLeft: scale(-20),
        // height:scale(200)
      },
      errorText: {
        ...Fonts.font500,
        ...Fonts.defaultFontSize,
        color: Colors.lightRed,
        marginTop: 10,
        marginHorizontal: scale(25),
      },
    containerStyle: {
        ...Layout.alignItemSelfCenter,
        marginTop: 14,
        borderRadius: scale(20),
      },
      subContainerStyle: {
        backgroundColor: Colors.backgroundColor2,
        height: SCREEN_HEIGHT * 0.085,
        width: Layout.screenWidth.width - 60,
        borderRadius: scale(20),
        borderWidth: 0,
        ...Layout.alignItemSelfCenter,
      },
    durationFontText: {
        ...Fonts.sz10,
      },
      durationButtonStyle: {
        marginHorizontal: 4,
        paddingVertical: 6,
        paddingHorizontal: 16,
      },
      placeholderTextStyle: {
        ...Fonts.font500,
        ...Fonts.mediumFontSize,
        color: Colors.lightGrey,
      },
    saveProfileDetailsButtonsContainer:{
        width: SCREEN_WIDTH - scale(60),
        marginTop:scale(20),
        ...Layout.row,
        ...Layout.justifyContentBetween,
    },
    saveProfileDetailsButton:{
        width:scale(127),
        height:scale(50),
        borderRadius:scale(1000),
        backgroundColor:Colors.primaryColor,
    },
    cancelDeleteText:{
        ...Fonts.sz14,
        ...Fonts.font600,
        color:Colors.white,
    },
    deleteWaringText:{
        ...Fonts.sz13,
        ...Fonts.font600,
        color:Colors.lightRed,
        ...Fonts.textCenter,
    },
    cancelButton:{
        ...Layout.alignItemSelfCenter,
    },
    deleteButton:{
        width: scale(177),
        borderRadius: 100,
        paddingVertical: scale(10),
        paddingHorizontal: scale(10),
        backgroundColor: Colors.lightRed,
    },
});

export default useProfileStyle;
