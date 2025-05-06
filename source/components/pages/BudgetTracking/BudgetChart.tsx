import {View, Text, processColor} from 'react-native';
import React, {useCallback} from 'react';
import useBudgetStyles from './useBudgetStyles';
import {
  LineDataset,
  LineDatasetConfig,
  LineValue,
} from 'react-native-charts-wrapper';
import {Chart, Dropdown, DropdownSkeleton} from '../../common';
import {useGetExpensesAgainstBudget, useTheme} from '../../../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import BudgetChartSkeleton from './BudgetChartSkeleton';

interface BudgetChartProps {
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
  
  const datasets: LineDataset[] = [
    {
      values: [{y: 10, marker: 'afsd'}, {y: 15}, {y: 10}, {y: 25}],
      label: '',
      config: {
        ...staticConfig,
        color: processColor(Colors.primaryColor),
        circleColor: processColor(Colors.primaryColor),
      },
    },
    {
      values: [{y: 15}, {y: 25}, {y: 5}, {y: 35}],
      label: '',
      config: {
        ...staticConfig,
        color: processColor(Colors.green),
        circleColor: processColor(Colors.green),
      },
    },
  ];
  const axisData = ['Oct 24', 'Nov 24', 'Dec 24', 'Jan 25'];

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
    <View style={styles.chartContainer}>
      <Text style={styles.heading}>Expenses against the projected budget</Text>

      <View style={styles.dropdown}>
        {getChartDataLoading ? (
          <DropdownSkeleton />
        ) : (
          <View>
            <Dropdown
              data={activeCategories}
              dropdownPosition="top"
              value={currentChartData}
              placeholder="Select Category"
              onChange={item => setCurrentChartData(item.value)}
              containerStyle={{width: Layout.screenWidth.width / 2}}
              style={{paddingVertical: 5}}
            />
            {currentChartData === 'custom' ? (
              <View style={[{marginTop: 10}]}>
                <Text style={styles.subHeading}>
                  Start Date: {filterDates.startDate}
                </Text>
                <Text style={styles.subHeading}>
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
          datasets={chartDatasets}
          xAxisData={chartData?.xAxisData}
          style={{height: SCREEN_HEIGHT / 4}}
        />
      ) : null}
    </View>
  );
};

export default BudgetChart;
