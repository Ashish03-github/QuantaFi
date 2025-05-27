import {StyleProp, StyleSheet, ViewStyle, processColor} from 'react-native';
import React from 'react';
import {
  AxisLimitLine,
  LineChart,
  LineDataset,
  ValueFormatter,
} from 'react-native-charts-wrapper';
import {useTheme} from '../../hooks';
import {SCREEN_HEIGHT} from '../../theme/layout';

export interface ChartProps {
  datasets: LineDataset[];
  xAxisData?: ValueFormatter;
  valueFormatterPattern?: string;
  labelRotationAngle?: number;
  limitLines?: AxisLimitLine[];
  drawXGridLines?: boolean;
  drawYGridLines?: boolean;
  valueFormatter?: ValueFormatter;
  drawGridLines?:boolean;
  drawAxisLine?:boolean;
  drawLabels?:boolean;
  style?: StyleProp<ViewStyle>;
}

const Chart: React.FC<ChartProps> = props => {
  const {Colors, Fonts} = useTheme();

  return (
    <LineChart
      style={styles.chart}
      data={{
        dataSets: [
          {
            values: [{x: 1, y: 50}, {x: 2, y: 100}],
            label: 'Test',
            config: {
              color: processColor('red'),
              drawCircles: true,
              circleRadius: 5,
            },
          },
        ],
      }}
      xAxis={{
        enabled: true,
        valueFormatter: ['Jan', 'Feb'],
        position: 'BOTTOM',
        textSize: 12,
        textColor: processColor('black'),
      }}
      yAxis={{
        left: {
          enabled: true,
          drawGridLines: false,
          drawLabels: true,
          drawAxisLine: true,
          textColor: processColor('black'),
        },
        right: {enabled: false},
      }}
    />

  );
};

const styles = StyleSheet.create({
  chart: {
    height: SCREEN_HEIGHT / 2,
    marginBottom: 10,
  },
});

export default Chart;
