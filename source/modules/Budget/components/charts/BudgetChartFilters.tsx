import React from 'react';
import {View, StyleSheet} from 'react-native';
import {Dropdown, DropdownSkeleton} from '../../../../components/common';
import {useTheme} from '../../../../hooks';
import {fontScale, scale, verticalScale} from '../../../../theme/scale';
import useBudgetStyles from '../useBudgetStyles';

export const TIME_PERIOD_OPTIONS = [
  {label: 'Last 30 days', value: '30days'},
  {label: 'Last 6 months', value: '6months'},
  {label: 'Last 1 year', value: '1year'},
  {label: 'Custom Date', value: 'custom'},
];

export const GRAPH_TYPE_OPTIONS = [
  {label: 'Budget vs Expenses', value: 'budgetVsExpenses'},
  {label: 'Categories', value: 'categories'},
];

interface BudgetChartFiltersProps {
  isLoading?: boolean;
  graphType: string;
  currentChartData: string;
  onGraphTypeChange: (value: string) => void;
  onTimePeriodChange: (value: string) => void;
  graphTypeTestID?: string;
  timePeriodTestID?: string;
  containerStyle?: any;
  useCategoryStyles?: boolean;
}

const BudgetChartFilters: React.FC<BudgetChartFiltersProps> = ({
  isLoading = false,
  graphType,
  currentChartData,
  onGraphTypeChange,
  onTimePeriodChange,
  graphTypeTestID = 'graph-type-dropdown',
  timePeriodTestID = 'chart-dropdown',
  containerStyle,
  useCategoryStyles = false,
}) => {
  const {Layout} = useTheme();
  const {styles} = useBudgetStyles();

  const dropdownContainerStyle = useCategoryStyles
    ? filterStyles.dropdownRow
    : styles.dropdown;

  return (
    <View style={[dropdownContainerStyle, containerStyle]}>
      {/* Graph type dropdown */}
      {isLoading ? (
        <DropdownSkeleton />
      ) : (
        <View style={{alignItems: 'flex-end'}}>
          <Dropdown
            testID={graphTypeTestID}
            data={GRAPH_TYPE_OPTIONS}
            dropdownPosition="top"
            value={graphType}
            placeholder="Select Graph Type"
            placeholderTextStyle={{fontSize: fontScale(10)}}
            onChange={item => onGraphTypeChange(item.value)}
            containerStyle={{width: Layout.screenWidth.width / 3}}
            dropDownStyle={{width: Layout.screenWidth.width / 3}}
            style={{
              paddingVertical: verticalScale(3),
              paddingHorizontal: scale(10),
            }}
            selectedTextStyle={{fontSize: fontScale(10)}}
          />
        </View>
      )}

      {/* Time period dropdown */}
      {isLoading ? (
        <DropdownSkeleton />
      ) : (
        <View
          style={{
            alignItems: 'flex-end',
            marginLeft: scale(useCategoryStyles ? 10 : 8),
          }}>
          <Dropdown
            testID={timePeriodTestID}
            data={TIME_PERIOD_OPTIONS}
            dropdownPosition="top"
            value={currentChartData}
            placeholder="Select Period"
            placeholderTextStyle={{fontSize: fontScale(10)}}
            onChange={item => onTimePeriodChange(item.value)}
            containerStyle={{
              width: Layout.screenWidth.width / (useCategoryStyles ? 3 : 3.2),
              ...(useCategoryStyles ? {} : {paddingVertical: 10}),
            }}
            dropDownStyle={{
              width: Layout.screenWidth.width / (useCategoryStyles ? 3 : 3.2),
            }}
            style={{
              paddingVertical: verticalScale(3),
              paddingHorizontal: scale(10),
            }}
            selectedTextStyle={{fontSize: fontScale(10)}}
          />
        </View>
      )}
    </View>
  );
};

const filterStyles = StyleSheet.create({
  dropdownRow: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginVertical: scale(10),
  },
});

export default BudgetChartFilters;

