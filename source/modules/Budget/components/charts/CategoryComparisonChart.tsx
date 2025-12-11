import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryLabel,
  VictoryAxis,
} from 'victory-native';
import {useBudgetStyles} from '../index';
import {fontScale, scale, verticalScale} from '../../../../theme/scale';
import {
  CategoryTransactionsDetails,
} from '../CategoryTransactionsSheet';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import useCategoryComparisonChart, {
  CategoryWithTransactions,
} from '../../hooks/useCategoryComparisonChart';

interface CategoryComparisonChartProps {
  budgetId?: string;
  currentMonthData: CategoryWithTransactions[];
  previousMonthData: CategoryWithTransactions[];
  onCategoryPress?: (details: CategoryTransactionsDetails) => void;
}

const CategoryComparisonChart: React.FC<CategoryComparisonChartProps> = ({
  budgetId,
  currentMonthData,
  previousMonthData,
  onCategoryPress,
}) => {
  const {styles} = useBudgetStyles();
  const CHART_HEIGHT = verticalScale(280);

  const {
    handleCategoryPress,
    currentMonthVictoryData,
    previousMonthVictoryData,
    maxValue,
    chartConfig,
    chartWidth,
    hasRealData,
    Colors,
    Fonts,
  } = useCategoryComparisonChart({
    budgetId,
    currentMonthData,
    previousMonthData,
    onCategoryPress,
  });

  return (
    <View>
      <View style={comparisonStyles.chartWrapper}>
        <ScrollView
          horizontal
          bounces={false}
          nestedScrollEnabled={true}
          alwaysBounceHorizontal={false}
          style={comparisonStyles.scrollView}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={comparisonStyles.scrollContent}>
          <VictoryChart
            width={chartWidth}
            height={CHART_HEIGHT}
            domainPadding={chartConfig.domainPadding}
            domain={{y: [0, maxValue]}}
            padding={chartConfig.padding}>
            <VictoryAxis
              dependentAxis
              tickFormat={chartConfig.yAxis.tickFormat}
              style={chartConfig.yAxis.style}
            />

            <VictoryAxis
              tickFormat={chartConfig.xAxis.tickFormat}
              style={chartConfig.xAxis.style}
            />

            <VictoryGroup offset={chartConfig.bar.offset}>
              <VictoryBar
                data={previousMonthVictoryData}
                barWidth={chartConfig.bar.width}
                cornerRadius={4}
                style={{
                  data: {
                    fill: Colors.primaryColor,
                    opacity: hasRealData ? 1 : 0,
                  },
                }}
                labels={({datum}: any) =>
                  (hasRealData ? datum.changeText : '') || ''
                }
                labelComponent={
                  <VictoryLabel
                    dy={chartConfig.label.dy}
                    style={{
                      fill: ({datum}: any) =>
                        datum.changeColor || Colors.primaryColor,
                      ...Fonts.font400,
                      ...Fonts.sz8,
                    }}
                  />
                }
                animate={chartConfig.animation}
              />

              <VictoryBar
                data={currentMonthVictoryData}
                barWidth={chartConfig.bar.width}
                cornerRadius={4}
                style={{
                  data: {
                    fill: Colors.backgroundColor2,
                    opacity: hasRealData ? 1 : 0,
                  },
                }}
                labels={({datum}: any) =>
                  (hasRealData ? datum.changeText : '') || ''
                }
                labelComponent={
                  <VictoryLabel
                    dy={chartConfig.label.dy}
                    style={{
                      fill: ({datum}: any) =>
                        datum.changeColor || Colors.backgroundColor2,
                      ...Fonts.font400,
                      ...Fonts.sz8,
                    }}
                  />
                }
                animate={chartConfig.animation}
              />
            </VictoryGroup>
          </VictoryChart>
        </ScrollView>
      </View>

      {/* Legend */}
      <Text style={comparisonStyles.statusLabel}>status</Text>
      <View style={comparisonStyles.legendRow}>
        <View style={styles.legend}>
          <View
            style={[
              styles.legendBox,
              {backgroundColor: Colors.primaryColor || 'rgb(59, 145, 153)'},
            ]}
          />
          <Text style={styles.legendText}>Increase</Text>
        </View>
        <View style={styles.legend}>
          <View
            style={[
              styles.legendBox,
              {backgroundColor: Colors.orange || '#FF7B01'},
            ]}
          />
          <Text style={styles.legendText}>Stable</Text>
        </View>
        <View style={styles.legend}>
          <FontAwesome
            name="caret-down"
            size={scale(18)}
            color={Colors.lightRed}
          />
          <Text style={styles.legendText}>Decrease</Text>
        </View>
      </View>
    </View>
  );
};

const comparisonStyles = StyleSheet.create({
  chartWrapper: {
    // marginTop: verticalScale(10),
    width: '100%',
  },
  scrollView: {
    flexGrow: 0,
    width: '100%',
  },
  scrollContent: {
    paddingRight: scale(10),
    flexGrow: 0,
  },
  changeLabelText: {
    fontSize: 10,
    fontWeight: '500',
  },
  legendRow: {
    marginTop: scale(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flexWrap: 'wrap',
  },
  statusLabel: {
    color: '#FFFFFF',
    fontSize: fontScale(14),
    fontWeight: '500',
  },
});

export default CategoryComparisonChart;
