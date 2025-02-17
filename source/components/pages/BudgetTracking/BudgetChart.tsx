import {View, Text, processColor} from 'react-native';
import React from 'react';
import useBudgetStyles from './useBudgetStyles';
import {
  LineDataset,
  LineDatasetConfig,
  LineValue,
} from 'react-native-charts-wrapper';
import {Chart, Dropdown} from '../../common';
import {useTheme} from '../../../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';

const BudgetChart = () => {
  const [currentChartData, setCurrentChartData] =
    React.useState<string>('6months');

  const {Colors, Layout} = useTheme();
  const {styles} = useBudgetStyles();

  const activeCategories = [
    {label: 'Last 6 months', value: '6months'},
    {label: 'Last 1 year', value: '1year'},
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

  const datasets: LineDataset[] = [
    {
      values: [{y: 10}, {y: 15}, {y: 10}, {y: 25}],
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

  return (
    <View style={styles.chartContainer}>
      <Text style={styles.heading}>Expenses against the projected budget</Text>

      <View style={styles.dropdown}>
        <Dropdown
          data={activeCategories}
          // dropdownPosition="auto"
          dropdownPosition="top"
          value={currentChartData}
          placeholder="Select Category"
          onChange={item => setCurrentChartData(item.value)}
          containerStyle={{width: Layout.screenWidth.width / 2}}
          style={{paddingVertical: 5}}
          // style={styles.textBox}
          // textStyle={{marginRight: 10, width: 80}}
        />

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

      <Chart
        datasets={datasets}
        xAxisData={axisData}
        style={{height: SCREEN_HEIGHT / 4}}
      />
    </View>
  );
};

export default BudgetChart;
