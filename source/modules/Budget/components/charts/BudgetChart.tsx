// import {View, Text, processColor} from 'react-native';
// import React, {Fragment, useCallback} from 'react';
// import useBudgetStyles from './useBudgetStyles';
// import {
//   LineDataset,
//   LineDatasetConfig,
//   LineValue,
// } from 'react-native-charts-wrapper';
// import {Chart} from '../../../components/common';
// import {useBudgetSummaryTable} from '../hooks';
// import {useTheme} from '../../../hooks';
// import {SCREEN_HEIGHT} from '../../../theme/layout';
// import {fontScale, scale, verticalScale} from '../../../theme/scale';
// import {useFocusEffect} from '@react-navigation/native';
// import BudgetChartSkeleton from './BudgetChartSkeleton';
// import BudgetChartFilters from './BudgetChartFilters';
// import {IBudgetChartDataRes} from '../types';
// import {CategoryTransactionsDetails} from './CategoryTransactionsSheet';

// interface BudgetChartProps {
//   chartData?: IBudgetChartDataRes;
//   getChartDataLoading?: boolean;
//   filterDates: {
//     startDate: string;
//     endDate: string;
//   };
//   setfilterDates: React.Dispatch<
//     React.SetStateAction<{
//       startDate: string;
//       endDate: string;
//     }>
//   >;
//   handleCustomFilter: () => void;
//   onCategoryDrillDown?: (details: CategoryTransactionsDetails) => void;
// }

// const BudgetChart: React.FC<BudgetChartProps> = ({
//   chartData,
//   filterDates,
//   setfilterDates,
//   handleCustomFilter,
//   getChartDataLoading,
//   onCategoryDrillDown,
// }) => {
//   const [currentChartData, setCurrentChartData] =
//     React.useState<string>('6months');
//   const [graphType, setGraphType] = React.useState<string>('budgetVsExpenses');

//   const [chartDatasets, setChartDatasets] = React.useState<LineDataset[]>([]);
//   const {getSummaryTableLoading, getSummaryTable, summaryTableDataFormatted} =
//     useBudgetSummaryTable();
//   const {Colors, Layout} = useTheme();
//   const {styles} = useBudgetStyles();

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
//     if (chartData) {
//       const datasets: LineDataset[] = [];
//       chartData.datasets.forEach(dataset => {
//         const data = {
//           ...dataset,
//           config: {
//             ...staticConfig,
//             color: processColor(dataset.config.color),
//             circleColor: processColor(dataset.config.circleColor),
//           },
//         };
//         datasets.push(data);
//       });

//       setChartDatasets(datasets);
//     }
//   }, [chartData]);

//   useFocusEffect(
//     useCallback(() => {
//       const today = new Date(Date.now());
//       let fromDate = new Date();
//       let toDate = new Date();

//       if (currentChartData) {
//         switch (currentChartData) {
//           case '6months':
//             // Calculate 6 months back from current month (not today's date)
//             let targetMonth = today.getMonth() - 5; // -5 to get 6 months including current
//             let targetYear = today.getFullYear();

//             // Handle negative months by adjusting year
//             if (targetMonth < 0) {
//               targetMonth += 12;
//               targetYear -= 1;
//             }

//             // Set start date to 1st of target month
//             fromDate.setFullYear(targetYear);
//             fromDate.setMonth(targetMonth);
//             fromDate.setDate(1);
//             fromDate.setHours(0, 0, 0, 0);

//             // Set end date to last day of current month
//             toDate.setFullYear(today.getFullYear());
//             toDate.setMonth(today.getMonth() + 1);
//             toDate.setDate(0); // This sets to last day of current month
//             toDate.setHours(23, 59, 59, 999);

//             setfilterDates({
//               startDate: fromDate.toISOString().split('T')[0],
//               endDate: toDate.toISOString().split('T')[0],
//             });
//             break;
//           case '1year':
//             // Go back exactly 1 year from current month
//             fromDate.setFullYear(today.getFullYear() - 1);
//             fromDate.setMonth(today.getMonth());
//             fromDate.setDate(1);
//             fromDate.setHours(0, 0, 0, 0);

//             // Set end date to last day of current month
//             toDate.setFullYear(today.getFullYear());
//             toDate.setMonth(today.getMonth() + 1);
//             toDate.setDate(0); // This sets to last day of current month
//             toDate.setHours(23, 59, 59, 999);

//             setfilterDates({
//               startDate: fromDate.toISOString().split('T')[0],
//               endDate: toDate.toISOString().split('T')[0],
//             });
//             break;
//           case '30days':
//             // Go back exactly 30 days from today
//             fromDate.setTime(today.getTime() - 30 * 24 * 60 * 60 * 1000);
//             fromDate.setHours(0, 0, 0, 0);
//             toDate.setDate(today.getDate());
//             toDate.setHours(23, 59, 59, 999);

//             setfilterDates({
//               startDate: fromDate.toISOString().split('T')[0],
//               endDate: toDate.toISOString().split('T')[0],
//             });
//             break;
//           case 'custom':
//             // setfilterDates({
//             //   startDate: '',
//             //   endDate: '',
//             // });
//             handleCustomFilter();
//             break;
//           default:
//             break;
//         }
//       }
//     }, [currentChartData]),
//   );

//   // If categories view is selected, show the new component
//   if (graphType === 'categories') {
//     return null; // Categories view is now handled by CategoryGraphView component in BudgetTracking screen
//   }

//   // Default: Budget vs Expenses view (existing implementation)
//   return (
//     <Fragment>
//       {summaryTableDataFormatted.length > 0 ? (
//         <View style={styles.chartContainer}>
//           <Text style={styles.heading}>
//             Expenses against the projected budget
//           </Text>

//           {/* Dropdowns in row format */}
//           <BudgetChartFilters
//             isLoading={getChartDataLoading}
//             graphType={graphType}
//             currentChartData={currentChartData}
//             onGraphTypeChange={setGraphType}
//             onTimePeriodChange={setCurrentChartData}
//             graphTypeTestID="graph-type-dropdown"
//             timePeriodTestID="chart-dropdown"
//           />

//           {currentChartData === 'custom' ? (
//             <View style={[{marginTop: 10}]}>
//               <Text testID="start-date" style={styles.subHeading}>
//                 Start Date: {filterDates.startDate}
//               </Text>
//               <Text testID="end-date" style={styles.subHeading}>
//                 End Date: {filterDates.endDate}
//               </Text>
//             </View>
//           ) : null}

//           {/* Legend */}
//           <View style={styles.dropdown}>
//             <View>
//               <View style={styles.legend}>
//                 <View
//                   style={[styles.legendBox, {backgroundColor: Colors.green}]}
//                 />
//                 <Text style={styles.legendText}>Budget</Text>
//               </View>
//               <View style={styles.legend}>
//                 <View
//                   style={[
//                     styles.legendBox,
//                     {backgroundColor: Colors.primaryColor},
//                   ]}
//                 />
//                 <Text style={styles.legendText}>Expense</Text>
//               </View>
//             </View>
//           </View>

//           {getChartDataLoading ? (
//             <BudgetChartSkeleton />
//           ) : chartDatasets.length ? (
//             <Chart
//               testID="budget-chart"
//               datasets={chartDatasets}
//               xAxisData={chartData?.xAxisData}
//               style={{height: SCREEN_HEIGHT / 4}}
//             />
//           ) : null}
//         </View>
//       ) : null}
//     </Fragment>
//   );
// };

// export default BudgetChart;

// OLD IMPLEMENTATION

import {View, Text, processColor} from 'react-native';
import React, {Fragment, useCallback} from 'react';
import useBudgetStyles from '../useBudgetStyles';
import {
  LineDataset,
  LineDatasetConfig,
  LineValue,
} from 'react-native-charts-wrapper';
import {Chart, Dropdown, DropdownSkeleton} from '../../../../components/common';
import {useBudgetSummaryTable} from '../../hooks';
import {useTheme} from '../../../../hooks';
import {SCREEN_HEIGHT} from '../../../../theme/layout';
import {useFocusEffect} from '@react-navigation/native';
import BudgetChartSkeleton from './BudgetChartSkeleton';
import {IBudgetChartDataRes} from '../../types';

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
      let toDate = new Date();

      if (currentChartData) {
        switch (currentChartData) {
          case '6months':
            // Calculate 6 months back from current month (not today's date)
            let targetMonth = today.getMonth() - 5; // -5 to get 6 months including current
            let targetYear = today.getFullYear();

            // Handle negative months by adjusting year
            if (targetMonth < 0) {
              targetMonth += 12;
              targetYear -= 1;
            }

            // Set start date to 1st of target month
            fromDate.setFullYear(targetYear);
            fromDate.setMonth(targetMonth);
            fromDate.setDate(1);
            fromDate.setHours(0, 0, 0, 0);

            // Set end date to last day of current month
            toDate.setFullYear(today.getFullYear());
            toDate.setMonth(today.getMonth() + 1);
            toDate.setDate(0); // This sets to last day of current month
            toDate.setHours(23, 59, 59, 999);

            setfilterDates({
              startDate: fromDate.toISOString().split('T')[0],
              endDate: toDate.toISOString().split('T')[0],
            });
            break;
          case '1year':
            // Go back exactly 1 year from current month
            fromDate.setFullYear(today.getFullYear() - 1);
            fromDate.setMonth(today.getMonth());
            fromDate.setDate(1);
            fromDate.setHours(0, 0, 0, 0);

            // Set end date to last day of current month
            toDate.setFullYear(today.getFullYear());
            toDate.setMonth(today.getMonth() + 1);
            toDate.setDate(0); // This sets to last day of current month
            toDate.setHours(23, 59, 59, 999);

            setfilterDates({
              startDate: fromDate.toISOString().split('T')[0],
              endDate: toDate.toISOString().split('T')[0],
            });
            break;
          case '30days':
            // Go back exactly 30 days from today
            fromDate.setTime(today.getTime() - 30 * 24 * 60 * 60 * 1000);
            fromDate.setHours(0, 0, 0, 0);
            toDate.setDate(today.getDate());
            toDate.setHours(23, 59, 59, 999);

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
    <Fragment>
      {summaryTableDataFormatted.length > 0 ? (
        <View style={styles.chartContainer}>
          <Text style={styles.heading}>
            Expenses against the projected budget
          </Text>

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
                  style={[styles.legendBox, {backgroundColor: Colors.green}]}
                />
                <Text style={styles.legendText}>Budget</Text>
              </View>
              <View style={styles.legend}>
                <View
                  style={[
                    styles.legendBox,
                    {backgroundColor: Colors.primaryColor},
                  ]}
                />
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
      ) : null}
    </Fragment>
  );
};

export default BudgetChart;
