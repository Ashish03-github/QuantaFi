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

    if (
      actualVsProjectedExpenseChartData &&
      Object.keys(actualVsProjectedExpenseChartData.data).length
    ) {
      actualVsProjectedExpenseChartData.data.barData.dataSets.forEach(
        dataset => {
          barData.push({
            ...dataset,
            config: {
              ...dataset.config,
              drawValues: false,
              color: processColor(dataset.config.color),
              highlightColor: processColor(dataset.config.highlightColor),
            },
          });
        },
      );
      actualVsProjectedExpenseChartData.data.lineData.dataSets.forEach(
        dataset => {
          lineData.push({
            ...dataset,
            config: {
              ...staticConfig,
              ...dataset.config,
              color: processColor(dataset.config.color),
              circleColor: processColor(dataset.config.circleColor),
            },
          });
        },
      );
      chartDataFormattedTemp.barData = {dataSets: barData};
      chartDataFormattedTemp.lineData = {dataSets: lineData};
      setChartDataFormatted(chartDataFormattedTemp);
    }
  }, [actualVsProjectedExpenseChartData]);

  // React.useEffect(() => {
  //   const chartDataFormattedTemp: CombinedData = {};
  //   const barData: BarDataset[] = [];

  //   if (
  //     actualVsProjectedExpenseChartData &&
  //     Object.keys(actualVsProjectedExpenseChartData.data).length
  //   ) {
  //     actualVsProjectedExpenseChartData.chartConfig.datasets.forEach(
  //       dataset => {
  //         barData.push({
  //           ...dataset,
  //           config: {
  //             ...dataset.config,
  //             drawValues: false,
  //             color: processColor(dataset.config.color),
  //             highlightColor: processColor(dataset.config.color),
  //           },
  //         });
  //       },
  //     );

  //     chartDataFormattedTemp.barData = {
  //       dataSets: barData,
  //       config: {
  //         barWidth: 0.2,
  //         group: {
  //           fromX: 0,
  //           groupSpace: 0,
  //           barSpace: 0.05,
  //         },
  //       },
  //     };
  //     setChartDataFormatted(chartDataFormattedTemp);
  //   }
  // }, [actualVsProjectedExpenseChartData]);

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
        xAxisData={xAxisData}
        // labelRotationAngle={90}
        style={{height: styles.barCharContainer.height}}
      />
    </View>
  );
};

export default ActualVsProjectedExpensesChart;
