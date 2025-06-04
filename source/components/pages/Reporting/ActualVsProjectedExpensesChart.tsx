import {Text, View, processColor} from 'react-native';
import React from 'react';
import {CombinedChart} from '../../common';
import useReportingStyle from './useReportingStyle';
import {useTheme} from '../../../hooks';
import {CategoryExpense, CategoryExpenseResponse} from '../../../hooks/index.type';
import {
  BarDataset,
  CombinedData,
  LineDataset,
  LineDatasetConfig,
} from 'react-native-charts-wrapper';
import { BarChart } from 'react-native-gifted-charts';
import { Colors } from '../../../theme';
import { SCREEN_WIDTH } from '../../../theme/layout';
import { moderateScale, scale } from '../../../theme/scale';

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

  const {styles} = useReportingStyle();
  const { Colors } = useTheme()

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

  // React.useEffect(() => {
  //   const chartDataFormattedTemp: CombinedData = {};
  //   const barData: BarDataset[] = [];
  //   const lineData: LineDataset[] = [];

  //   if (
  //     actualVsProjectedExpenseChartData &&
  //     Object.keys(actualVsProjectedExpenseChartData.data).length
  //   ) {
  //     actualVsProjectedExpenseChartData.data.barData.dataSets.forEach(
  //       dataset => {
  //         barData.push({
  //           ...dataset,
  //           config: {
  //             ...dataset.config,
  //             drawValues: false,
  //             color: processColor(dataset.config.color),
  //             highlightColor: processColor(dataset.config.highlightColor),
  //           },
  //         });
  //       },
  //     );
  //     actualVsProjectedExpenseChartData.data.lineData.dataSets.forEach(
  //       dataset => {
  //         lineData.push({
  //           ...dataset,
  //           config: {
  //             ...staticConfig,
  //             ...dataset.config,
  //             color: processColor(dataset.config.color),
  //             circleColor: processColor(dataset.config.circleColor),
  //           },
  //         });
  //       },
  //     );
  //     chartDataFormattedTemp.barData = {dataSets: barData};
  //     chartDataFormattedTemp.lineData = {dataSets: lineData};
  //     setChartDataFormatted(chartDataFormattedTemp);
  //   }
  // }, [actualVsProjectedExpenseChartData]);

  console.log("Formated chart data ==>",actualVsProjectedExpenseChartData?.data);
  

  const data = [
    {value: 2500, frontColor: Colors.backgroundColor2, spacing: 6, label:'Jan'},
    {value: 2400, frontColor: Colors.primaryColor },

    {value: 3500, frontColor: Colors.backgroundColor2, spacing: 6, label:'Feb'},
    {value: 3000, frontColor: Colors.primaryColor },

    {value: 4500, frontColor: Colors.backgroundColor2, spacing: 6, label:'Mar'},
    {value: 4000, frontColor: Colors.primaryColor },

    {value: 5200, frontColor: Colors.backgroundColor2, spacing: 6, label:'Apr'},
    {value: 4900, frontColor: Colors.primaryColor },

    {value: 3000, frontColor: Colors.backgroundColor2, spacing: 6, label:'May'},
    {value: 2800, frontColor: Colors.primaryColor },
  ];

  // const convertChartData = (barData, lineData, colors) => {
  //   const actualValues = barData?.dataSets?.[0]?.values || [];
  //   const projectedValues = lineData?.dataSets?.[0]?.values || [];

  //   const chartData = [];

  //   for (let i = 0; i < projectedValues.length; i++) {
  //     const projected = projectedValues[i];
  //     console.log("Projected Values =>",projected)
  //     const actual = actualValues[i];

  //     const label = projected?.marker?.split('-')?.[1]?.trim()?.split(' ')?.[0] || '';

  //     chartData.push({
  //       value: projected.y,
  //       frontColor: colors.backgroundColor2,
  //       spacing: 6,
  //       label,
  //     });

  //     chartData.push({
  //       value: actual.y,
  //       frontColor: colors.primaryColor,
  //     });
  //   }

  //   return chartData;
  // };

  // const chart = convertChartData(chartDataFormatted.barData, chartDataFormatted.lineData, Colors);
  // console.log(chart);

  // const convertToChartData = (response, colors) => {
  //   const { monthwiseData } = response;
  //   const chartData = [];
  //   monthwiseData.forEach((item, index:number) => {
  //     const label = item.month.split(' ')[0];
  //     chartData.push({
  //       value: item.budgeted,
  //       frontColor: colors.backgroundColor2,
  //       spacing: 6,
  //       label,
  //     });
  //     chartData.push({
  //       value: item.spent,
  //       frontColor: colors.primaryColor,
  //     });
  //   });
  //   return chartData;
  // };

  // const graphColors = {
  //   backgroundColor2: '#88E1FA',
  //   primaryColor: '#005871',
  // };

  // const chartData = convertToChartData(actualVsProjectedExpenseChartData, graphColors);
  // console.log(chartData);

  return (
    <View style={styles.barCharContainer}>
      {/* <CombinedChart
        data={chartDataFormatted}
        xAxisData={xAxisData}
        // labelRotationAngle={90}
        style={{height: styles.barCharContainer.height}}
      /> */}
        <BarChart
          data={actualVsProjectedExpenseChartData?.data}
          barWidth={moderateScale(21)}
          // width={SCREEN_WIDTH - scale(40)}
          initialSpacing={moderateScale(15)}
          spacing={moderateScale(25)}
          barBorderRadius={moderateScale(30)}
          showLine={false}
          hideRules={true}
          hideOrigin={false}
          yAxisThickness={1}
          xAxisThickness={1}
          yAxisColor={Colors.white}
          xAxisColor={Colors.white}
          yAxisTextStyle={styles.graphLabelMarkerTextStyle}
          xAxisLabelTextStyle={styles.graphLabelMarkerTextStyle}
          noOfSections={6}
          labelWidth={moderateScale(40)}
          // xAxisLabelTextStyle={{color: 'white', textAlign: 'center'}}
          renderTooltip={(item:{value:number,label:string,marker:string}, index:number) => {
            return (
              <View key={index.toString()} style={styles.graphLabelContainerStyle}>
                <Text style={styles.graphLabelMarkerTextStyle}>{item.marker}</Text>
              </View>
            );
          }}
        />
    </View>
  );
};

export default ActualVsProjectedExpensesChart;
