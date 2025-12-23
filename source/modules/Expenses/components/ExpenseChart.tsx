import React, {Fragment, useCallback, useMemo, useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {Dropdown, DropdownSkeleton} from '../../../components/common';
import {BudgetChartSkeleton, useBudgetStyles} from '../../Budget/components';
import {useTheme} from '../../../hooks';
import {scale, verticalScale} from '../../../theme/scale';
import {SCREEN_WIDTH} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';

export interface ExpenseChartProps {
  getChartDataLoading: boolean;
  chartData?: any;
  setfilterDates: React.Dispatch<
    React.SetStateAction<{
      startDate: string;
      endDate: string;
    }>
  >;
}

const ExpenseChart: React.FC<ExpenseChartProps> = ({
  setfilterDates,
  chartData,
  getChartDataLoading,
}) => {
  const [currentChartData, setCurrentChartData] = useState('6months');
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  const getGiftedChartData = () => {
    if (!chartData || !chartData.data || !chartData.xAxisData) {
      return {bar: [], line: []};
    }

    const xLabels = chartData.xAxisData;
    const barValues = chartData.data.barData?.dataSets?.[0]?.values || [];
    const lineValues = chartData.data.lineData?.dataSets?.[0]?.values || [];

    const bar = xLabels.map((label: string, index: number) => {
      const barY = barValues[index]?.y ?? 0;
      const lineY = lineValues[index]?.y ?? 0;

      return {
        label,
        value: barY,
        marker: `Budget: $${barY} \nExpense: $${lineY}`,
        frontColor: Colors.backgroundColor2,
      };
    });

    const line = xLabels.map((label: string, index: number) => {
      const lineY = lineValues[index]?.y ?? 0;
      return {
        label,
        value: lineY,
        marker: `Expense: $${lineY}`,
      };
    });

    return {bar, line};
  };

  const {bar: barData, line: lineData} = getGiftedChartData();
  const maxChartValue = React.useMemo(() => {
    if (!chartData || !chartData.data) {
      return 0;
    }

    const barValues =
      chartData.data.barData?.dataSets?.[0]?.values?.map(
        (item: {y?: number}) => item?.y || 0,
      ) || [];
    const lineValues =
      chartData.data.lineData?.dataSets?.[0]?.values?.map(
        (item: {y?: number}) => item?.y || 0,
      ) || [];

    const maxBar = barValues.length ? Math.max(...barValues) : 0;
    const maxLine = lineValues.length ? Math.max(...lineValues) : 0;

    return Math.max(maxBar, maxLine);
  }, [chartData]);
  const paddedMaxValue = maxChartValue ? maxChartValue * 1.1 : undefined;

  useFocusEffect(
    useCallback(() => {
      const today = new Date();
      let fromDate = new Date(today);
      let toDate = new Date(today);

      switch (currentChartData) {
        case '6months':
          fromDate.setMonth(today.getMonth() - 6);
          break;
        case '1year':
          fromDate.setFullYear(today.getFullYear() - 1);
          break;
        case '30days':
          fromDate.setDate(today.getDate() - 30);
          break;
      }

      setfilterDates({
        startDate: fromDate.toISOString().split('T')[0],
        endDate: toDate.toISOString().split('T')[0],
      });
    }, [currentChartData]),
  );

  const lineConfig = {
    thickness: 2,
    // curved: true,
    // curvature: 0.06,
    dataPointsRadius: 4,
    color: Colors.primaryColor,
    dataPointsColor: Colors.primaryColor,
  };

  return (
    <Fragment>
      {barData.length > 0 ? (
        <View testID="expense-chart-section" style={styles.chartContainer}>
          <Text testID="expense-chart-heading" style={styles.heading}>
            Expenses
          </Text>

          <View style={localStyles.dropdown}>
            {getChartDataLoading ? (
              <DropdownSkeleton testID="dropdown-skeleton" />
            ) : (
              <Dropdown
                testID="month-dropdown"
                data={[
                  {label: 'Last 30 days', value: '30days'},
                  {label: 'Last 6 months', value: '6months'},
                  {label: 'Last 1 year', value: '1year'},
                ]}
                placeholder="select"
                dropdownPosition="top"
                value={currentChartData}
                onChange={item => setCurrentChartData(item.value)}
                containerStyle={{width: Layout.screenWidth.width / 2.5}}
                dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
                style={{
                  paddingVertical: scale(3),
                  paddingHorizontal: scale(12),
                }}
              />
            )}
            <View>
              <View testID="budget-legend" style={styles.legend}>
                <View
                  style={[
                    styles.legendBox,
                    {backgroundColor: Colors.backgroundColor2},
                  ]}
                />
                <Text style={styles.legendText}>Budget</Text>
              </View>
              <View testID="expense-legend" style={styles.legend}>
                <View
                  style={[
                    styles.legendBox,
                    {backgroundColor: Colors.primaryColor},
                  ]}
                />
                <Text style={styles.legendText}>Expense</Text>
              </View>
            </View>
          </View>

          {getChartDataLoading ? (
            <BudgetChartSkeleton testID="budget-chart-skeleton" />
          ) : barData.length > 0 ? (
            (() => {
              const chartProps = {
                data: barData,
                width: SCREEN_WIDTH - scale(40),
                lineData: lineData,
                height: 250,
                barWidth: scale(28),
                barBorderRadius: scale(30),
                showLine: true,
                hideRules: true,
                noOfSections: 6,
                yAxisThickness: 1,
                xAxisThickness: 1,
                initialSpacing: 30,
                xAxisColor: Colors.grey,
                yAxisColor: Colors.grey,
                yAxisTextStyle: styles.graphLabelMarkerTextStyle,
                spacing: (SCREEN_WIDTH - scale(40)) / 5 - scale(35),
                xAxisLabelTextStyle: styles.graphLabelMarkerTextStyle,
                lineConfig: lineConfig,
                minValue: 0,
                maxValue: paddedMaxValue,
                renderTooltip: (
                  item: {value: number; marker: string},
                  index: number,
                ) =>
                  item.value === 0 ? null : (
                    <View
                      key={index.toString()}
                      style={styles.graphLabelContainerStyle}>
                      <Text style={styles.graphLabelMarkerTextStyle}>
                        {item.marker}
                      </Text>
                    </View>
                  ),
              };
              return <BarChart {...(chartProps as any)} />;
            })()
          ) : null}
        </View>
      ) : null}
    </Fragment>
  );
};

const localStyles = StyleSheet.create({
  graphLabelContainerStyle: {
    padding: 4,
    backgroundColor: '#ffffffaa',
    borderRadius: 6,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  legendBox: {
    width: 14,
    height: 14,
    marginRight: 6,
  },
  legendText: {
    color: '#fff',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignContent: 'center',
    marginVertical: verticalScale(10),
    // backgroundColor: 'red'
  },
});

export default ExpenseChart;
