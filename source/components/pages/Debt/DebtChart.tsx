import {View, Text, processColor} from 'react-native';
import React, {useCallback} from 'react';
import {useBudgetStyles} from '../BudgetTracking';
import {
  LineDataset,
  LineDatasetConfig,
  LineValue,
} from 'react-native-charts-wrapper';
import {Chart, Dropdown, DropdownSkeleton} from '../../common';
import {
  useGetActiveDebt,
  useGetExpensesAgainstBudget,
  useTheme,
} from '../../../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import BudgetChartSkeleton from '../BudgetTracking/BudgetChartSkeleton';
import {scale} from '../../../theme/scale';
import useGetDebtChartData from '../../../hooks/useGetDebtChartData';

interface BudgetChartProps {
  loading: boolean;
  filterDates: {
    startDate: string;
    endDate: string;
  };
  setfilterDates: React.Dispatch<
    React.SetStateAction<{
      startDate: string;
      endDate: string;
    }>
  >;
  handleCustomFilter: () => void;
}

const DebtChart: React.FC<BudgetChartProps> = ({
  loading,
  filterDates,
  setfilterDates,
  handleCustomFilter,
}) => {
  const [currentChartData, setCurrentChartData] =
    React.useState<string>('6months');

  const [chartDatasets, setChartDatasets] = React.useState<LineDataset[]>([]);

  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();
  const {getChartDataLoading, chartData} =
    useGetExpensesAgainstBudget(filterDates);
  const {getActiveDebts, activeDebt} = useGetActiveDebt();
  const {debtChartData, labels} = useGetDebtChartData();

  const activeCategories = [
    {label: 'Last 30 days', value: '30days'},
    {label: 'Last 6 months', value: '6months'},
    {label: 'Last 1 year', value: '1year'},
    {label: 'Custom Date', value: 'custom'},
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
    getActiveDebts();
  }, [loading]);

  React.useEffect(() => {
    if (debtChartData) {
      const datasets: LineDataset[] = [];
      debtChartData.datasets.forEach(dataset => {
        const data = {
          ...dataset,
          config: {
            ...staticConfig,
            color: processColor(dataset.config.color),
            circleColor: processColor(dataset.config.circleColor),
          },
        };
        datasets.push(data);
      });
      setChartDatasets(datasets);
    }
  }, [debtChartData]);

  // const datasets: LineDataset[] = [
  //   {
  //     values: [{y: 0}, {y: 0}, {y: 0}, {y: 0}],
  //     label: 'avalanche',
  //     config: {
  //       ...staticConfig,
  //       color: processColor(Colors.primaryColor),
  //       circleColor: processColor(Colors.primaryColor),
  //     },
  //   },
  //   {
  //     values: [{y: 0}, {y: 0}, {y: 0}, {y: 0}],
  //     label: 'snowball',
  //     config: {
  //       ...staticConfig,
  //       color: processColor(Colors.green),
  //       circleColor: processColor(Colors.green),
  //     },
  //   },
  // ];
  // const axisData = ['Oct 24', 'Nov 24', 'Dec 24', 'Jan 25'];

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
          case 'custom':
            // setfilterDates({
            //   startDate: '',
            //   endDate: '',
            // });
            handleCustomFilter();
            break;
          default:
            break;
        }
      }
    }, [currentChartData]),
  );

  return (
    <>
      {!getChartDataLoading &&
      chartDatasets.length > 0 &&
      activeDebt.length > 0 ? (
        <View style={styles.chartContainer}>
          <View style={styles.dropdown}>
            <View>
              <Text testID="chart-heading" style={[styles.heading, {fontSize: scale(12)}]}>
                Overall progress towards {'\n'} becoming debt-free
              </Text>
            </View>

            <View>
              <View testID="legend-snowball" style={styles.legend}>
                <View
                  style={[
                    styles.legendBox,
                    {backgroundColor: Colors.green},
                  ]}></View>
                <Text style={styles.legendText}>Snowball</Text>
              </View>
              <View testID="legend-avalanche" style={styles.legend}>
                <View
                  style={[
                    styles.legendBox,
                    {backgroundColor: Colors.primaryColor},
                  ]}></View>
                <Text style={styles.legendText}>Avalanche</Text>
              </View>
            </View>
          </View>

          {getChartDataLoading ? (
            <BudgetChartSkeleton />
          ) : chartDatasets.length > 0 ? (
            <Chart
              testID="debt-chart"
              datasets={chartDatasets}
              xAxisData={labels}
              style={{height: SCREEN_HEIGHT / 4}}
            />
          ) : null}
        </View>
      ) : null}
    </>
  );
};

export default DebtChart;
