import {View, Text, processColor, StyleSheet} from 'react-native';
import React, {useCallback} from 'react';
import useBudgetStyles from '../BudgetTracking/useBudgetStyles';
import {
  BarDataset,
  CombinedData,
  LineDataset,LineChart,
  LineDatasetConfig,CombinedChart
} from 'react-native-charts-wrapper';
import { BarChart } from 'react-native-gifted-charts';
import { Dropdown, DropdownSkeleton} from '../../common';
import {useTheme} from '../../../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import BudgetChartSkeleton from '../BudgetTracking/BudgetChartSkeleton';
import {IChartDataRes} from '../../../hooks/index.type';

interface ExpenseChartProps {
  getChartDataLoading: boolean;
  chartData?: IChartDataRes;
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
  const [currentChartData, setCurrentChartData] =
    React.useState<string>('6months');
  const [chartDataFormatted, setChartDataFormatted] =
    React.useState<CombinedData>({});

  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  const activeCategories = [
    {label: 'Last 30 days', value: '30days'},
    {label: 'Last 6 months', value: '6months'},
    {label: 'Last 1 year', value: '1year'},
  ];

  const petrel = 'rgb(59, 145, 153)';
  const staticConfig: LineDatasetConfig = {
    // mode: 'LINEAR',
    mode: 'CUBIC_BEZIER',
    drawValues: false,
    lineWidth: 2,
    drawCircles: true,
    circleColor: processColor(petrel),
    drawCircleHole: false,
    circleRadius: 5,
    highlightColor: processColor('transparent'),
    color: processColor(petrel),
    valueTextSize: 15,
  };

  React.useEffect(() => {
    const chartDataFormattedTemp: CombinedData = {};
    const barData: BarDataset[] = [];
    const lineData: LineDataset[] = [];

    if (chartData && Object.keys(chartData.data).length) {
      chartData.data.barData.dataSets.forEach(dataset => {
        barData.push({
          ...dataset,
          config: {
            ...dataset.config,
            drawValues:false,
            color: processColor(dataset.config.color),
            highlightColor: processColor(dataset.config.highlightColor),
          },
        });
      });
      chartData.data.lineData.dataSets.forEach(dataset => {
        lineData.push({
          ...dataset,
          config: {
            ...staticConfig,
            ...dataset.config,
            color: processColor(dataset.config.color),
            circleColor: processColor(dataset.config.circleColor),
          },
        });
      });
      chartDataFormattedTemp.barData = {dataSets: barData};
      chartDataFormattedTemp.lineData = {dataSets: lineData};
      setChartDataFormatted(chartDataFormattedTemp);
    }
  }, [chartData]);

  const data: CombinedData = {
    barData: {
      dataSets: [
        {
          values: [70, 120, 10, 80, 20],
          label: 'Budget',
          config: {
            color: processColor(Colors.backgroundColor2),
            highlightColor: processColor(Colors.backgroundColor2),
          },
        },
      ],
      config: {
        barWidth: 0.5,
      },
    },
    lineData: {
      dataSets: [
        {
          values: [50, 100, 50, 100, 50],
          label: 'Expense',
          config: {
            ...staticConfig,
            color: processColor(Colors.primaryColor),
            circleColor: processColor(Colors.primaryColor),
          },
        },
      ],
    },
  };
  const axisData = ['Oct 24', 'Nov 24', 'Dec 24', 'Jan 25', 'Feb 25'];

  useFocusEffect(
    useCallback(() => {
      const today = new Date(Date.now());
      let fromDate = new Date();
      fromDate.setHours(0, 0, 0, 0);

      let toDate = new Date();
      toDate.setHours(0, 0, 0, 0);

      if (currentChartData) {
        switch (currentChartData) {
          case '6months':
            fromDate.setDate(today.getDate() - 180);
            toDate.setDate(today.getDate());
            setfilterDates({
              startDate: fromDate.toISOString().split('T')[0],
              endDate: toDate.toISOString().split('T')[0],
            });
            break;
          case '1year':
            fromDate.setDate(today.getDate() - 365);
            toDate.setDate(today.getDate());
            setfilterDates({
              startDate: fromDate.toISOString().split('T')[0],
              endDate: toDate.toISOString().split('T')[0],
            });
            break;
          case '30days':
            fromDate.setDate(today.getDate() - 30);
            toDate.setDate(today.getDate());
            setfilterDates({
              startDate: fromDate.toISOString().split('T')[0],
              endDate: toDate.toISOString().split('T')[0],
            });
            break;
          default:
            break;
        }
      }
    }, [currentChartData]),
  );
  const barData = [
    { value: 10, label: 'Jan' },
    { value: 20, label: 'Feb' },
    { value: 15, label: 'Mar' },
    { value: 30, label: 'Apr' },
    { value: 25, label: 'May' },
  ];
  const lineData = [
    { value: 15, label: 'Jan' },
    { value: 25, label: 'Feb' },
    { value: 20, label: 'Mar' },
    { value: 35, label: 'Apr' },
    { value: 30, label: 'May' },
  ];
  return (
    <View style={styles.chartContainer}>
      <Text style={styles.heading}>Expenses</Text>

      <View style={styles.dropdown}>
        {getChartDataLoading ? (
          <DropdownSkeleton />
        ) : (
          <Dropdown
            data={activeCategories}
            dropdownPosition="top"
            value={currentChartData}
            placeholder="Select Category"
            onChange={item => setCurrentChartData(item.value)}
            containerStyle={{width: Layout.screenWidth.width / 2}}
            dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
            style={{paddingVertical: 5}}
          />
        )}

        <View>
          <View style={styles.legend}>
            <View
              style={[
                styles.legendBox,
                {backgroundColor: Colors.backgroundColor2},
              ]}></View>
            <Text style={styles.legendText}>Budget</Text>
          </View>
          <View style={styles.legend}>
            <View
              style={[
                styles.legendBox,
                {backgroundColor: Colors.primaryColor},
              ]}></View>
            <Text style={styles.legendText}>Expense</Text>
          </View>
        </View>
      </View>

      {getChartDataLoading ? (
        <BudgetChartSkeleton />
      ) : chartData && Object.keys(chartData.data).length ? (
        <BarChart
        width={300}
        height={200}
        barWidth={22}
        noOfSections={5}
        barBorderRadius={4}
        frontColor="#FF5733"
        data={barData}
        yAxisThickness={0}
        xAxisThickness={0}
        showLine
        lineData={lineData}
        lineConfig={{
          color: '#33FF57',
          thickness: 2,
          dataPointsRadius: 5,
        }}
      />
      ) : null}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FCFF',
  },
  chart: {
   
  },
});
export default ExpenseChart;
