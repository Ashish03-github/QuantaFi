// import {View, Text, processColor, StyleSheet} from 'react-native';
// import React, {useCallback} from 'react';
// import useBudgetStyles from '../BudgetTracking/useBudgetStyles';
// import {
//   BarDataset,
//   CombinedData,
//   LineDataset,LineChart,
//   LineDatasetConfig,CombinedChart
// } from 'react-native-charts-wrapper';
// import { BarChart } from 'react-native-gifted-charts';
// import { Dropdown, DropdownSkeleton} from '../../common';
// import {useTheme} from '../../../hooks';
// import {SCREEN_HEIGHT, SCREEN_WIDTH} from '../../../theme/layout';
// import {useFocusEffect} from '@react-navigation/native';
// import BudgetChartSkeleton from '../BudgetTracking/BudgetChartSkeleton';
// import {IChartDataRes} from '../../../hooks/index.type';
// import { scale } from '../../../theme/scale';

// interface ExpenseChartProps {
//   getChartDataLoading: boolean;
//   chartData?: IChartDataRes;
//   setfilterDates: React.Dispatch<
//     React.SetStateAction<{
//       startDate: string;
//       endDate: string;
//     }>
//   >;
// }

// const ExpenseChart: React.FC<ExpenseChartProps> = ({
//   setfilterDates,
//   chartData,
//   getChartDataLoading,
// }) => {
//   const [currentChartData, setCurrentChartData] =
//     React.useState<string>('6months');
//   const [chartDataFormatted, setChartDataFormatted] =
//     React.useState<CombinedData>({});

//   const {Colors, Layout} = useTheme();
//   const {styles} = useBudgetStyles();

//   const activeCategories = [
//     {label: 'Last 30 days', value: '30days'},
//     {label: 'Last 6 months', value: '6months'},
//     {label: 'Last 1 year', value: '1year'},
//   ];

//   const petrel = 'rgb(59, 145, 153)';
//   const staticConfig: LineDatasetConfig = {
//     // mode: 'LINEAR',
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
//     const chartDataFormattedTemp: CombinedData = {};
//     const barData: BarDataset[] = [];
//     const lineData: LineDataset[] = [];

//     if (chartData && Object.keys(chartData.data).length) {
//       chartData.data.barData.dataSets.forEach(dataset => {
//         barData.push({
//           ...dataset,
//           config: {
//             ...dataset.config,
//             drawValues:false,
//             color: processColor(dataset.config.color),
//             highlightColor: processColor(dataset.config.highlightColor),
//           },
//         });
//       });
//       chartData.data.lineData.dataSets.forEach(dataset => {
//         lineData.push({
//           ...dataset,
//           config: {
//             ...staticConfig,
//             ...dataset.config,
//             color: processColor(dataset.config.color),
//             circleColor: processColor(dataset.config.circleColor),
//           },
//         });
//       });
//       chartDataFormattedTemp.barData = {dataSets: barData};
//       chartDataFormattedTemp.lineData = {dataSets: lineData};
//       setChartDataFormatted(chartDataFormattedTemp);
//     }
//   }, [chartData]);

//   const data: CombinedData = {
//     barData: {
//       dataSets: [
//         {
//           values: [70, 120, 10, 80, 20],
//           label: 'Budget',
//           config: {
//             color: processColor(Colors.backgroundColor2),
//             highlightColor: processColor(Colors.backgroundColor2),
//           },
//         },
//       ],
//       config: {
//         barWidth: 0.5,
//       },
//     },
//     lineData: {
//       dataSets: [
//         {
//           values: [50, 100, 50, 100, 50],
//           label: 'Expense',
//           config: {
//             ...staticConfig,
//             color: processColor(Colors.primaryColor),
//             circleColor: processColor(Colors.primaryColor),
//           },
//         },
//       ],
//     },
//   };
//   const axisData = ['Oct 24', 'Nov 24', 'Dec 24', 'Jan 25', 'Feb 25'];

//   useFocusEffect(
//     useCallback(() => {
//       const today = new Date(Date.now());
//       let fromDate = new Date();
//       fromDate.setHours(0, 0, 0, 0);

//       let toDate = new Date();
//       toDate.setHours(0, 0, 0, 0);

//       if (currentChartData) {
//         switch (currentChartData) {
//           case '6months':
//             fromDate.setDate(today.getDate() - 180);
//             toDate.setDate(today.getDate());
//             setfilterDates({
//               startDate: fromDate.toISOString().split('T')[0],
//               endDate: toDate.toISOString().split('T')[0],
//             });
//             break;
//           case '1year':
//             fromDate.setDate(today.getDate() - 365);
//             toDate.setDate(today.getDate());
//             setfilterDates({
//               startDate: fromDate.toISOString().split('T')[0],
//               endDate: toDate.toISOString().split('T')[0],
//             });
//             break;
//           case '30days':
//             fromDate.setDate(today.getDate() - 30);
//             toDate.setDate(today.getDate());
//             setfilterDates({
//               startDate: fromDate.toISOString().split('T')[0],
//               endDate: toDate.toISOString().split('T')[0],
//             });
//             break;
//           default:
//             break;
//         }
//       }
//     }, [currentChartData]),
//   );

//   // const barData = [
//   //   { 
//   //     value: 10, 
//   //     label: 'Food',
//   //     marker: 'Budget: 50'
//   //   },
//   //   { value: 20, label: 'Rent',marker: 'Budget: 50' },
//   //   { value: 15, label: 'Utilities',marker: 'Budget: 50'},
//   //   { value: 30, label: 'Entertainment',marker: 'Budget: 50'},
//   // ];

//   // const lineData = [
//   //   { value: 8, label: 'Food',marker: 'Expense: 90' },
//   //   { value: 18, label: 'Rent',marker: 'Expense: 60' },
//   //   { value: 10, label: 'Utilities',marker: 'Expense: 80' },
//   //   { value: 25, label: 'Entertainment',marker: 'Expense: 40' },
//   // ];
 
//   const lineConfig = {
//     thickness: 2,
//     curved: true,
//     curvature: 0.15,
//     dataPointsRadius: 4,
//     color: Colors.primaryColor,
//     dataPointsColor: Colors.primaryColor,
//   }

//   const graphValues = (apiResponse) => {
//     if (!apiResponse || !apiResponse.data || !apiResponse.xAxisData) {
//       return { updatedBarData: [], updatedLineData: [] };
//     }

//     const { xAxisData, data } = apiResponse;

//     const barValues = data.barData?.dataSets?.[0]?.values || [];
//     const lineValues = data.lineData?.dataSets?.[0]?.values || [];

//     const updatedBarData = xAxisData.map((label:string, index:number) => {
//       const barItem = barValues[index] || { y: 0 };
//       const lineItem = lineValues[index] || { y: 0 };

//       return {
//         label,
//         value: barItem.y,
//         marker: `Budget: $${barItem.y} \nExpense: $${lineItem.y}`,
//       };
//     });

//     const updatedLineData = xAxisData.map((label:string, index:number) => {
//       const lineItem = lineValues[index] || { y: 0 };
//       return {
//         label,
//         value: lineItem.y,
//         marker: `Expense: $${lineItem.y}`,
//       };
//     });

//     return { updatedBarData, updatedLineData };
//   };

//   const { updatedBarData, updatedLineData } = graphValues(chartData)
  

//   return (
//     <View style={styles.chartContainer}>
//       <Text style={styles.heading}>Expenses</Text>

//       <View style={styles.dropdown}>
//         {getChartDataLoading ? (
//           <DropdownSkeleton />
//         ) : (
//           <Dropdown
//             data={activeCategories}
//             dropdownPosition="top"
//             value={currentChartData}
//             placeholder="Select Category"
//             onChange={item => setCurrentChartData(item.value)}
//             containerStyle={{width: Layout.screenWidth.width / 2}}
//             dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
//             style={{paddingVertical: 5}}
//           />
//         )}

//         <View>
//           <View style={styles.legend}>
//             <View
//               style={[
//                 styles.legendBox,
//                 {backgroundColor: Colors.backgroundColor2},
//               ]}></View>
//             <Text style={styles.legendText}>Budget</Text>
//           </View>
//           <View style={styles.legend}>
//             <View
//               style={[
//                 styles.legendBox,
//                 {backgroundColor: Colors.primaryColor},
//               ]}></View>
//             <Text style={styles.legendText}>Expense</Text>
//           </View>
//         </View>
//       </View>

//       {getChartDataLoading ? (
//         <BudgetChartSkeleton />
//       ) : chartData && Object.keys(chartData.data).length ? (
//         <View style={{marginTop:scale(20)}}>
//           <BarChart
//             data={updatedBarData}
//             lineData={updatedLineData}
//             width={SCREEN_WIDTH - scale(40)}
//             height={250}
//             barWidth={scale(28)}
//             barBorderRadius={scale(30)}
//             frontColor={Colors.backgroundColor2}
//             showLine={true}
//             hideRules={true}
//             noOfSections={6}
//             yAxisThickness={1}
//             xAxisThickness={1}
//             initialSpacing={30}
//             xAxisColor={Colors.white}
//             yAxisColor={Colors.white}
//             yAxisTextStyle={styles.graphLabelMarkerTextStyle}
//             spacing={(SCREEN_WIDTH - scale(40)) / 5 - scale(35)}
//             xAxisLabelTextStyle={styles.graphLabelMarkerTextStyle}
//             lineConfig={lineConfig}
//             renderTooltip={(item:{value:number,label:string,marker:string}, index:number) => {
//               return (
//                 <View 
//                   key={index.toString()} 
//                   style={ item.value === 0 ? styles.graphLabelContainerWithoutValue : styles.graphLabelContainerStyle}>
//                   <Text style={styles.graphLabelMarkerTextStyle}>{item.marker}</Text>
//                 </View>
//               );
//             }}
//           />
//         </View>
//       ) : null}
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F5FCFF',
//   },
//   chart: {
   
//   },
// });
// export default ExpenseChart;

import React, {Fragment, useCallback, useEffect, useState} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {BarChart} from 'react-native-gifted-charts';
import {Dropdown, DropdownSkeleton} from '../../common';
import BudgetChartSkeleton from '../BudgetTracking/BudgetChartSkeleton';
import useBudgetStyles from '../BudgetTracking/useBudgetStyles';
import {useTheme} from '../../../hooks';
import {scale} from '../../../theme/scale';
import {SCREEN_WIDTH} from '../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';

interface ExpenseChartProps {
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
    if (!chartData || !chartData.data || !chartData.xAxisData) return {bar: [], line: []};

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
    }, [currentChartData])
  );

  const lineConfig = {
    thickness: 2,
    curved: true,
    dataPointsRadius: 4,
    color: Colors.primaryColor,
    dataPointsColor: Colors.primaryColor,
  };

  return (
    <Fragment>
      { barData.length > 0 ?
        <View style={styles.chartContainer}>
          <Text style={styles.heading}>Expenses</Text>

          <View style={styles.dropdown}>
            {getChartDataLoading ? (
              <DropdownSkeleton />
            ) : (
              <Dropdown
                data={[
                  {label: 'Last 30 days', value: '30days'},
                  {label: 'Last 6 months', value: '6months'},
                  {label: 'Last 1 year', value: '1year'},
                ]}
                placeholder='select'
                dropdownPosition="top"
                value={currentChartData}
                onChange={item => setCurrentChartData(item.value)}
                containerStyle={{width: Layout.screenWidth.width / 2}}
                dropDownStyle={{width: Layout.screenWidth.width / 2.5}}
                style={{paddingVertical: 5}}
              />
            )}
            <View>
              <View style={styles.legend}>
                <View
                  style={[styles.legendBox, {backgroundColor: Colors.backgroundColor2}]}
                />
                <Text style={styles.legendText}>Budget</Text>
              </View>
              <View style={styles.legend}>
                <View
                  style={[styles.legendBox, {backgroundColor: Colors.primaryColor}]}
                />
                <Text style={styles.legendText}>Expense</Text>
              </View>
            </View>
          </View>

          {getChartDataLoading ? (
            <BudgetChartSkeleton />
          ) : barData.length > 0 ? (
            <BarChart
              data={barData}
              width={SCREEN_WIDTH - scale(40)}
              lineData={lineData}
              height={250}
              barWidth={scale(28)}
              barBorderRadius={scale(30)}
              showLine
              hideRules
              noOfSections={6}
              yAxisThickness={1}
              xAxisThickness={1}
              initialSpacing={30}
              xAxisColor={Colors.white}
              yAxisColor={Colors.white}
              yAxisTextStyle={styles.graphLabelMarkerTextStyle}
              spacing={(SCREEN_WIDTH - scale(40)) / 5 - scale(35)}
              xAxisLabelTextStyle={styles.graphLabelMarkerTextStyle}
              lineConfig={lineConfig}
              renderTooltip={(item:{ value:number,marker:string }, index:number) =>
                item.value === 0 ? null : (
                  <View key={index.toString()} style={styles.graphLabelContainerStyle}>
                    <Text style={styles.graphLabelMarkerTextStyle}>{item.marker}</Text>
                  </View>
                )
              }
            />
          ) : null}
        </View> 
        : null }
    </Fragment>
  );
};

const styles = StyleSheet.create({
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
});

export default ExpenseChart;

