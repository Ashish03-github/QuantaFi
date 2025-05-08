import {View, processColor} from 'react-native';
import React from 'react';
import {CombinedChart} from '../../common';
import useReportingStyle from './useReportingStyle';
import {useTheme} from '../../../hooks';
import {CategoryExpenseResponse} from '../../../hooks/index.type';
import {
  BarDataset,
  CombinedData,
  LineDataset,
  LineDatasetConfig,
} from 'react-native-charts-wrapper';

interface ChartProps {
  xAxisData: string[];
  actualVsProjectedExpenseChartData?: CategoryExpenseResponse;
}

const ActualVsProjectedExpensesChart: React.FC<ChartProps> = ({
  xAxisData,
  actualVsProjectedExpenseChartData,
}) => {
  const [chartDataFormatted, setChartDataFormatted] =
    React.useState<CombinedData>({});
  const [xAxisDataFormatted, setXAxisDataFormatted] = React.useState<string[]>(
    [],
  );

  const {styles} = useReportingStyle();

  React.useEffect(() => {
    const chartDataFormattedTemp: CombinedData = {};
    const barData: BarDataset[] = [];

    if (
      actualVsProjectedExpenseChartData &&
      Object.keys(actualVsProjectedExpenseChartData.data).length
    ) {
      actualVsProjectedExpenseChartData.chartConfig.datasets.forEach(
        dataset => {
          barData.push({
            ...dataset,
            config: {
              ...dataset.config,
              drawValues: false,
              color: processColor(dataset.config.color),
              highlightColor: processColor(dataset.config.color),
            },
          });
        },
      );

      chartDataFormattedTemp.barData = {
        dataSets: barData,
        config: {
          barWidth: 0.2,
          group: {
            fromX: 0,
            groupSpace: 0,
            barSpace: 0.05,
          },
        },
      };
      setChartDataFormatted(chartDataFormattedTemp);
    }
  }, [actualVsProjectedExpenseChartData]);

  React.useEffect(() => {
    const xAxisDataTemp: string[] = [];
    if (xAxisData) {
      xAxisData.forEach(item => xAxisDataTemp.push(''));
    }
    setXAxisDataFormatted(xAxisDataTemp);
  }, [xAxisData]);

  return (
    <View style={styles.barCharContainer}>
      <CombinedChart
        data={chartDataFormatted}
        xAxisData={xAxisDataFormatted}
        style={{height: styles.barCharContainer.height}}
      />
    </View>
  );
};

export default ActualVsProjectedExpensesChart;
