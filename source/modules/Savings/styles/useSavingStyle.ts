
import { StyleSheet } from 'react-native';
import React from 'react';
import { useTheme } from '../../../hooks';
import { ThemeColors, ThemeFonts, ThemeLayout } from '../../../theme/theme.type';
import { scale } from '../../../theme/scale';
import { SCREEN_WIDTH } from '../../../theme/layout';

const useSavingStyle = () => {
    let { Colors, Fonts, Layout } = useTheme();
    const styles = React.useMemo(
        () => styleFn(Colors, Fonts, Layout),
        [Colors, Fonts, Layout]
    );

    return { styles };
};

export default useSavingStyle;

const styleFn = (
    Colors: ThemeColors,
    Fonts: ThemeFonts,
    Layout: ThemeLayout
) => StyleSheet.create({
    container: {
        flex: 1,
    },
    activeGoalsContainer: {
        ...Layout.fullWidth,
        borderRadius: scale(20),
        backgroundColor: Colors.black,
        paddingVertical: scale(16),
        paddingHorizontal: scale(20),
    },
    activeAndAddGoalsContainer: {
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter,
    },
    activeText: {
        ...Fonts.sz13,
        ...Fonts.font600,
        color: Colors.white,
    },
    addText: {
        ...Fonts.sz11,
        ...Fonts.font600,
        color: Colors.primaryColor,
        textDecorationLine: 'underline',
    },
    activeGoalsCardContainer: {
        marginTop: scale(14),
    },
    goalCardContainer: {
        ...Layout.row,
        ...Layout.fullWidth,
        height: scale(72),
        borderRadius: scale(20),
        backgroundColor: Colors.backgroundColor,
    },
    circularGraphContainer: {
        flex: 0.25,
        ...Layout.colCenter,
    },
    goalsDetailsContainer: {
        flex: 0.78,
    },
    goalsMessageContainer: {
        flex: 0.4,
        ...Layout.justifyContentEnd,
    },
    priceEditAndDeleteContainer: {
        flex: 0.6,
        ...Layout.row,
    },
    goalsMessageText: {
        ...Fonts.smallFontSize,
        ...Fonts.font500,
        color: Colors.textGrey,
        marginRight: scale(15),
    },
    regularAmountText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        color: Colors.white,
    },
    goalPriceContainer: {
        flex: 0.55,
    },
    editAndDeleteContainer: {
        flex: 0.45,
        ...Layout.colCenter,
        ...Layout.row,
    },
    editButton: {
        width: scale(35),
        height: scale(22),
        ...Layout.colCenter,
        backgroundColor: Colors.primaryColor,
        borderRadius: scale(20),
        marginHorizontal: scale(3),
    },
    deleteButton: {
        width: scale(35),
        height: scale(22),
        ...Layout.colCenter,
        backgroundColor: Colors.lightRed,
        borderRadius: scale(20),
        marginHorizontal: scale(3),
    },
    increaseAndDecreaseButton: {
        width: scale(40),
        height: scale(40),
        borderRadius: scale(40),
        backgroundColor: Colors.primaryColor,
        ...Layout.colCenter,
    },
    saveButtonStyle: {
        backgroundColor: Colors.backgroundColor2,
        //height: scale(72),
        borderRadius: scale(100),
        marginTop: scale(30),
    },
    saveButtonTextStyle: {
        ...Fonts.sz20,
        ...Fonts.font700,
    },
    bottomSheetContainer: {
        ...Layout.fullWidth,
        // backgroundColor:'red'
    },
    dollarIconText: {
        ...Fonts.sz40,
        ...Fonts.font600,
        color: Colors.white,

    },
    inputContainer: {
        width: scale(143),
        height: scale(60),
        ...Layout.rowCenter,
    },
    minusText: {
        fontSize: scale(26),
    },
    plusText: {
        fontSize: scale(26),
    },
    inputStyle: {
        height: scale(80),
        color: Colors.white,
        ...Fonts.sz40,
        ...Fonts.font300,
        marginTop: scale(15),
    },
    amountContainer: {
        ...Layout.fullWidth,
        height: scale(70),
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter,
    },
    dropdownItemContainer: {
        ...Layout.fullWidth,
        height: scale(90),
        ...Layout.justifyContentEvenly,
        ...Layout.alignItemsCenter,
    },
    bottomDropdownContainer: {
        ...Layout.rowCenter,
        width: '40%',
    },
    categoryDropdownContainer: {
        width: scale(170),
        height: scale(35),
        ...Layout.alignItemSelfCenter,
        paddingVertical: scale(6),
    },
    monthDropdwonContainer: {
        width: scale(140),
        height: scale(35),
        ...Layout.alignItemSelfCenter,
        paddingVertical: scale(6),
    },
    yearDropdownContainer: {
        width: scale(100),
        height: scale(35),
        ...Layout.alignItemSelfCenter,
        paddingVertical: scale(5),
    },
    categoryText: {
        ...Fonts.font500,
        color: Colors.white,
        ...Fonts.sz14,
        marginVertical: scale(2),
    },
    dropdownCategoriesText: {
        ...Fonts.font500,
        color: Colors.white,
        ...Fonts.sz12,
    },
    categoryDropdownSkeletonContainer: {
        width: scale(133),
        height: scale(33),
        borderRadius: scale(1000),
    },
    monthYearDropdownContainer: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        // alignItems:"center",
        // backgroundColor:'red'
    },
    monthDropdwonSkeleton: {
        width: scale(130),
        height: scale(33),
        borderRadius: scale(1000),
        marginLeft: scale(5),
    },
    yearDropdownSkeleton: {
        width: scale(80),
        height: scale(33),
        borderRadius: scale(1000),
        marginHorizontal: scale(5),
    },
    amountErrorText: {
        ...Fonts.textCenter,
        marginTop: scale(-10),
        ...Fonts.sz12,
        ...Fonts.font500,
        color: Colors.lightRed,
    },
    dropdownErrorText: {
        ...Fonts.textCenter,
        marginTop: scale(5),
    },
    deleteBottomsheetButtonsContainer: {
        ...Layout.fullWidth,
        marginTop: scale(20),
        ...Layout.row,
        ...Layout.justifyContentBetween,
    },
    cancelConfirmationButton: {
        width: scale(140),
        height: scale(50),
        borderRadius: scale(1000),
        backgroundColor: Colors.lightRed,
    },
    cancelDeleteText: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
    },
    goalHistoryContainer: {
        width: SCREEN_WIDTH - scale(40),
        ...Layout.alignItemSelfCenter,
    },
    history_dropdownContainer: {
        height: scale(60),
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter,
        paddingTop: scale(10),
    },
    goal_amountContainer: {
        height: scale(35),
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter,
        borderBottomWidth: scale(1),
        borderColor: Colors.backgroundColor2,
    },
    historyDropdownContainer: {
        width: scale(120),
        height: scale(33),
        position: 'absolute',
        paddingVertical: 5,
        paddingHorizontal: scale(10),
        right: scale(60),
        top: scale(-16),
    },
    historyText: {
        ...Fonts.sz15,
        ...Fonts.font600,
        color: Colors['#BBBBBB'],
    },
    historyItemContainer: {
        height: scale(45),
        ...Layout.row,
        borderBottomWidth: scale(1),
        borderColor: Colors.backgroundColor2,
    },
    historyItemSkeleton: {
        height: scale(200),
        borderRadius: scale(20),
        ...Layout.row,
    },
    itemHistoryMessageText: {
        ...Fonts.sz13,
        ...Fonts.font400,
        color: Colors.white,
    },
    itemHistoryAmountText: {
        ...Fonts.sz14,
        ...Fonts.font600,
        color: Colors.white,
    },

    // Goals Details Screen Styles
    goalNameAndEditButtonContainer: {
        ...Layout.fullWidth,
        ...Layout.row,
    },
    goalNameContainer: {
        flex: 0.7,
        ...Layout.justifyContentCenter,
    },
    goalNameText: {
        ...Fonts.sz20,
        ...Fonts.font600,
        color: Colors.white,
    },
    editButtonContainer: {
        flex: 0.3,
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsEnd,
    },
    goalsDetailsEditButton: {
        width: scale(60),
        height: scale(36),
        ...Layout.colCenter,
        backgroundColor: Colors.primaryColor,
        borderRadius: scale(40),
    },
    remainingText: {
        marginTop: scale(15),
        ...Fonts.sz13,
        ...Fonts.font600,
        color: Colors.white,
    },
    remainingAmountText: {
        ...Fonts.sz40,
        ...Fonts.font300,
        color: Colors.white,
    },


    goalTextAmountContainer: {
        ...Layout.fullWidth,
        height: scale(30),
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter,
        borderBottomWidth: 1,
        borderBottomColor: Colors['#BBBBBB'],
    },
    goalAmountText: {
        ...Fonts.sz13,
        ...Fonts.font500,
        color: Colors.white,
    },
    goalAmount: {
        ...Fonts.sz20,
        ...Fonts.font500,
        color: Colors.white,
    },


    // Goals Details Graph Container
    graphContainer: {
        ...Layout.row,
        marginTop: scale(50),
    },
    savedAmountGraphContainer: {
        height: scale(216),
        ...Layout.justifyContentEnd,
    },
    savedTextAndAmountContainer: {
        // marginBottom:scale(5),
        borderBottomWidth: 1,
        borderBottomColor: Colors.white,
        ...Layout.row,
        ...Layout.justifyContentBetween,
        ...Layout.alignItemsCenter,
    },
    savedAmountLiningContainer: {
        ...Layout.row,
        ...Layout.alignItemsEnd,
    },
    remainingAmountGraphContainer: {
        ...Layout.row,
    },
    graphLineStyle: {
        width: scale(1),
        backgroundColor: Colors.grey,
        marginHorizontal: scale(3),
    },
    savedText: {
        ...Fonts.sz13,
        ...Fonts.font500,
        color: Colors.white,
    },
    savedAmountText: {
        ...Fonts.sz20,
        ...Fonts.font500,
        color: Colors.white,
    },
    noGoalsHistoryContainer: {
        height: scale(100),
        ...Layout.justifyContentCenter,
        ...Layout.alignItemsCenter,
    },
    noGoalsHistoryText: {
        ...Fonts.sz12,
        ...Fonts.font500,
        color: Colors.white,
    },

    // Edit Goals Details Sheet
    editGoalsDetailsSheetInputContainer: {
        marginTop: scale(16),
        ...Layout.alignItemSelfCenter,
        backgroundColor: Colors.backgroundColorLight,
    },

});
