import {View, Text, processColor} from 'react-native';
import React, {Fragment, useCallback} from 'react';
import useBudgetStyles from './useBudgetStyles';
import {
  LineDataset,
  LineDatasetConfig,
  LineValue,
} from 'react-native-charts-wrapper';
import {Chart, Dropdown, DropdownSkeleton} from '../../common';
import {useBudgetSummaryTable, useGetExpensesAgainstBudget, useTheme} from '../../../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import BudgetChartSkeleton from './BudgetChartSkeleton';
import {IBudgetChartDataRes} from '../../../hooks/index.type';

interface BudgetChartProps {
  chartData?: IBudgetChartDataRes;
  getChartDataLoading?: boolean;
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

const BudgetChart: React.FC<BudgetChartProps> = ({
  chartData,
  filterDates,
  setfilterDates,
  handleCustomFilter,
  getChartDataLoading,
}) => {
  const [currentChartData, setCurrentChartData] =
    React.useState<string>('6months');

  const [chartDatasets, setChartDatasets] = React.useState<LineDataset[]>([]);
  const {getSummaryTableLoading, getSummaryTable, summaryTableDataFormatted} =
    useBudgetSummaryTable();
  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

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
    if (chartData) {
      const datasets: LineDataset[] = [];
      chartData.datasets.forEach(dataset => {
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
  }, [chartData]);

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
            fromDate.setDate(today.getDate() - 150);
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

  //console.log("Chart dataset =>",chartDatasets)

  return (
    <Fragment>
      { summaryTableDataFormatted.length > 0 ? 
        <View style={styles.chartContainer}>
          <Text style={styles.heading}>Expenses against the projected budget</Text>

          <View style={styles.dropdown}>
            {getChartDataLoading ? (
              <DropdownSkeleton />
            ) : (
              <View>
                <Dropdown
                  testID="chart-dropdown"
                  data={activeCategories}
                  dropdownPosition="top"
                  value={currentChartData}
                  placeholder="Select Category"
                  onChange={item => setCurrentChartData(item.value)}
                  containerStyle={{width: Layout.screenWidth.width / 2}}
                  dropDownStyle={{width: Layout.screenWidth.width / 3}}
                  style={{paddingVertical: 5}}
                />
                {currentChartData === 'custom' ? (
                  <View style={[{marginTop: 10}]}>
                    <Text testID="start-date" style={styles.subHeading}>
                      Start Date: {filterDates.startDate}
                    </Text>
                    <Text testID="end-date" style={styles.subHeading}>
                      End Date: {filterDates.endDate}
                    </Text>
                  </View>
                ) : null}
              </View>
            )}

            <View>
              <View style={styles.legend}>
                <View
                  style={[
                    styles.legendBox,
                    {backgroundColor: Colors.green},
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
          ) : chartDatasets.length ? (
            <Chart
              testID="budget-chart"
              datasets={chartDatasets}
              xAxisData={chartData?.xAxisData}
              style={{height: SCREEN_HEIGHT / 4}}
            />
          ) : null}
        </View>
      : null }
    </Fragment>
  );
};

export default BudgetChart;
