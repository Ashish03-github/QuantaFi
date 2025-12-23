import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {useTheme} from '../../../../hooks';
import {IBudgetHistoryEntry} from '../../hooks/useBudgetHistory';
import {ThemeColors, ThemeFonts, ThemeLayout} from '../../../../theme/theme.type';
import {verticalScale} from '../../../../theme/scale';
import {formattedTime} from '../../../../utils/datetime';

interface HistoryItemProps {
  item: IBudgetHistoryEntry;
}

const HistoryItem: React.FC<HistoryItemProps> = ({item}) => {
  const {Colors, Fonts, Layout} = useTheme();

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const monthNames = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ];
      const month = monthNames[date.getMonth()];
      const day = date.getDate();
      const time = formattedTime(date, true);
      return `${month} ${day}, ${time}`;
    } catch {
      return dateString;
    }
  };

  const isPositive = item.netChange >= 0;
  const changeColor = isPositive ? Colors.green : Colors.lightRed;

  const itemStyles = React.useMemo(
    () => itemStylesFn(Colors, Fonts, Layout),
    [Colors, Fonts, Layout],
  );

  return (
    <View
      style={[
        itemStyles.container,
        {borderBottomColor: Colors.backgroundColor2},
      ]}>
      <View style={itemStyles.contentContainer}>
        <Text style={itemStyles.category}>{item.category}</Text>
        <Text style={itemStyles.budgetChange}>
          ${item.oldBudget} → ${item.newBudget}
        </Text>
        {item.reason && (
          <Text style={itemStyles.reason}>Reason : {item.reason}</Text>
        )}
        <Text style={itemStyles.date}>Date : {formatDate(item.date)}</Text>
      </View>
      <View style={itemStyles.changeContainer}>
        <Text style={[itemStyles.netChange, {color: changeColor}]}>
          {isPositive ? '+' : ''}
          {item.netChange}
        </Text>
      </View>
    </View>
  );
};

const itemStylesFn = (
  Colors: ThemeColors,
  Fonts: ThemeFonts,
  Layout: ThemeLayout,
) =>
  StyleSheet.create({
    container: {
      width: '100%',
      marginBottom: 0,
      flexDirection: 'row',
      borderBottomWidth: 1,
      paddingVertical: verticalScale(16),
    },
    contentContainer: {
      width: '90%',
    },
    category: {
      ...Fonts.font500,
      ...Fonts.defaultFontSize,
      color: Colors.white,
    },
    budgetChange: {
      ...Fonts.font500,
      ...Fonts.sz12,
      color: Colors.white,
    },
    reason: {
      ...Fonts.font400,
      ...Fonts.sz12,
      color: Colors.lightGrey,
    },
    date: {
      ...Fonts.font400,
      ...Fonts.sz11,
      color: Colors.lightGrey,
    },
    changeContainer: {
      width: '10%',
      justifyContent: 'center',
      alignItems: 'center',
    },
    netChange: {
      ...Fonts.font600,
      ...Fonts.defaultFontSize,
    },
  });

export default HistoryItem;

