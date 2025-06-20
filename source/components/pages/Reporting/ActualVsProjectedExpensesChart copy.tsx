// import {View, Text, processColor} from 'react-native';
// import React from 'react';
// import useReportingStyle from './useReportingStyle';
// import {useGetActualVsProjectedChartData, useTheme} from '../../../hooks';
// import {
//   BarChart,
//   BarDataset,
//   LineDatasetConfig,
// } from 'react-native-charts-wrapper';
// import {CategoryExpenseResponse} from '../../../hooks/index.type';

// interface ChartProps {
//   xAxisData: string[];
//   actualVsProjectedExpenseChartData?: CategoryExpenseResponse;
// }

// const ActualVsProjectedExpensesChart: React.FC<ChartProps> = ({
//   xAxisData,
//   actualVsProjectedExpenseChartData,
// }) => {
//   const {styles} = useReportingStyle();
//   const [chartDatasets, setChartDatasets] = React.useState<BarDataset[]>();

//   // console.log(actualVsProjectedExpenseChartData);

//   const petrel = 'rgb(59, 145, 153)';
//   const staticConfig: LineDatasetConfig = {
//     mode: 'CUBIC_BEZIER',
//     drawValues: false,
//     lineWidth: 2,
//     drawCircles: true,
//     circleColor: processColor(petrel),
//     drawCircleHole: false,
//     circleRadius: 5,
//     highlightColor: processColor('transparent'),
//     color: processColor(petrel),
//     valueTextSize: 15,
//   };

//   React.useEffect(() => {
//     if (actualVsProjectedExpenseChartData) {
//       const datasets: BarDataset[] = [];
//       actualVsProjectedExpenseChartData.chartConfig?.datasets.forEach(
//         dataset => {
//           const data = {
//             ...dataset,
//             config: {
//               ...staticConfig,
//               color: processColor(dataset.config.color),
//               circleColor: processColor(dataset.config.circleColor),
//             },
//           };
//           datasets.push(data);
//         },
//       );
//       setChartDatasets(datasets);
//     }
//   }, [actualVsProjectedExpenseChartData]);

//   const yAxisConfig = {
//     left: {
//       axisMinimum: 100,
//       axisMaximum: 1000,
//       labelCount: 4,
//       granularity: 200,
//       granularityEnabled: true,
//       drawGridLines: false,
//       drawAxisLine: true,
//       drawLabels: true,
//       textColor: processColor('white'),
//       textSize: 12,
//     },
//     right: {
//       enabled: false, // Disable the right axis
//     },
//   };

//   const barConfig = {
//     barWidth: 0.3,
//     group: {
//       fromX: 0,
//       groupSpace: 0.25,
//       barSpace: 0.08,
//     },
//   };

//   const xAxisConfig = {
//     valueFormatter: xAxisData,
//     position: 'BOTTOM',
//     granularityEnabled: true,
//     granularity: 1,
//     axisMinimum: 0,
//     axisMaximum: 5,
//     centerAxisLabels: true,
//     drawGridLines: false,
//     drawAxisLine: true,
//     drawLabels: true,
//     textColor: processColor('white'),
//     textSize: 12,
//   };

//   return (
//     <View style={styles.barCharContainer}>
//       <BarChart
//         style={{flex: 1}}
//         data={{dataSets: chartDatasets, config: barConfig}}
//         xAxis={xAxisConfig}
//         yAxis={yAxisConfig}
//         legend={{enabled: false, textSize: 14, form: 'SQUARE'}}
//         chartDescription={{text: ''}}
//         animation={{durationX: 500}}
//       />
//     </View>
//   );
// };

// export default ActualVsProjectedExpensesChart;
