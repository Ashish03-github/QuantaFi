import {Text, View, processColor} from 'react-native';
import React from 'react';
import {BarChart} from 'react-native-gifted-charts';
import useReportingStyle from '../styles/useReportingStyle';
import {useTheme} from '../../../hooks';
import {CategoryExpenseResponse} from '../types';
import {SCREEN_WIDTH} from '../../../theme/layout';
import {moderateScale, scale} from '../../../theme/scale';

interface ChartProps {
  testID?: string;
  xAxisData: string[];
  actualVsProjectedExpenseChartData?: CategoryExpenseResponse;
}

const ActualVsProjectedExpensesChart: React.FC<ChartProps> = ({
  testID,
  xAxisData,
  actualVsProjectedExpenseChartData,
}) => {
  const {styles} = useReportingStyle();
  const {Colors} = useTheme();

  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const now = new Date();

  // const dummyData = Array.from({ length: 6 }).map((_, i) => {
  //   const date = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
  //   return {
  //     value: 0,
  //     label: monthNames[date.getMonth()],
  //     marker: 'No Data',
  //     frontColor: Colors.backgroundColor2,
  //   };
  // });

  const dummyData = [
    {
      value: 0,
      frontColor: '#006DFF',
      gradientColor: '#009FFF',
      spacing: 6,
      label: 'Transportation',
    },
    {value: 0, frontColor: '#3BE9DE', gradientColor: '#93FCF8'},

    {
      value: 0,
      frontColor: '#006DFF',
      gradientColor: '#009FFF',
      spacing: 6,
      label: 'Entertainment',
    },
    {value: 0, frontColor: '#3BE9DE', gradientColor: '#93FCF8'},

    {
      value: 0,
      frontColor: '#006DFF',
      gradientColor: '#009FFF',
      spacing: 6,
      label: 'Utilities',
    },
    {value: 0, frontColor: '#3BE9DE', gradientColor: '#93FCF8'},

    {
      value: 0,
      frontColor: '#006DFF',
      gradientColor: '#009FFF',
      spacing: 6,
      label: 'Groceries',
    },
    {value: 0, frontColor: '#3BE9DE', gradientColor: '#93FCF8'},

    {
      value: 0,
      frontColor: '#006DFF',
      gradientColor: '#009FFF',
      spacing: 6,
      label: 'Rent',
    },
    {value: 0, frontColor: '#3BE9DE', gradientColor: '#93FCF8'},
  ];

  const hasValidChartData =
    Array.isArray(actualVsProjectedExpenseChartData?.data) &&
    actualVsProjectedExpenseChartData?.data.length > 0;

  return (
    <View testID={testID} style={styles.barCharContainer}>
      <BarChart
        data={
          hasValidChartData
            ? actualVsProjectedExpenseChartData?.data
            : dummyData
        }
        barWidth={moderateScale(21)}
        width={SCREEN_WIDTH - scale(60)}
        spacing={moderateScale(25)}
        initialSpacing={moderateScale(15)}
        barBorderRadius={moderateScale(30)}
        showLine={false}
        hideRules={true}
        hideOrigin={false}
        yAxisThickness={1}
        xAxisThickness={1}
        noOfSections={6}
        yAxisColor={Colors.white}
        xAxisColor={Colors.white}
        yAxisTextStyle={styles.graphLabelMarkerTextStyle}
        xAxisLabelTextStyle={styles.graphLabelMarkerTextStyle}
        labelWidth={moderateScale(50)}
        renderTooltip={(
          item: {value: number; label: string; marker: string},
          index: number,
        ) =>
          hasValidChartData ? (
            //console.log(item)
            <View
              key={index.toString()}
              style={
                item.value === 0
                  ? styles.graphLabelContainerWithoutValue
                  : styles.graphLabelContainerStyle
              }>
              <Text style={styles.graphLabelMarkerTextStyle}>
                {item.marker}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
};

export default ActualVsProjectedExpensesChart;
