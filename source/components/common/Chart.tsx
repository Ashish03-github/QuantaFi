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
  testID?: string;
  datasets: LineDataset[];
  xAxisData?: ValueFormatter;
  valueFormatterPattern?: string;
  labelRotationAngle?: number;
  limitLines?: AxisLimitLine[];
  drawXGridLines?: boolean;
  drawYGridLines?: boolean;
  valueFormatter?: ValueFormatter;
  drawGridLines?: boolean;
  drawAxisLine?: boolean;
  drawLabels?: boolean;
  style?: StyleProp<ViewStyle>;
}

const Chart: React.FC<ChartProps> = props => {
  const {Colors, Fonts} = useTheme();
  // console.log('CHART =>', props.datasets);
  return (
    <LineChart
      testID={props.testID}
      style={[styles.chart, props.style]}
      data={{
        dataSets: props.datasets,
      }}
      chartDescription={{text: ''}}
      legend={{
        enabled: false,
      }}
      marker={{
        enabled: true,
        markerColor: processColor(Colors.black),
        textColor: processColor(Colors.white),
      }}
      xAxis={{
        enabled: true,
        granularity: 1,
        axisLineWidth: 1,
        labelRotationAngle: props.labelRotationAngle,
        position: 'BOTTOM',
        fontFamily: Fonts.font600.fontFamily,
        // fontWeight: 'bold',
        textSize: 10,
        textColor: processColor(Colors.lighterGrey),
        gridColor: processColor(Colors.grey),
        valueFormatter: props.xAxisData,
        limitLines: props.limitLines,
        drawGridLines: false,
        drawAxisLine: true,
        drawLabels: true,
      }}
      yAxis={{
        left: {
          enabled: true,
          textColor: processColor(Colors.lighterGrey),
          gridLineWidth: 1,
          position: 'OUTSIDE_CHART',
          fontFamily: Fonts.font600.fontFamily,
          fontWeight: 'bold',
          textSize: 10,
          gridColor: processColor(Colors.grey),
          valueFormatter: props.valueFormatter,
          drawGridLines: false,
          drawAxisLine: true,
          drawLabels: true,
        },
        right: {
          enabled: false,
        },
      }}
      autoScaleMinMaxEnabled={true}
      animation={{
        durationX: 0,
        durationY: 1500,
        easingY: 'EaseInOutQuart',
      }}
      drawGridBackground={false}
      drawBorders={false}
      touchEnabled={true}
      // dragEnabled={false}
      // scaleEnabled={false}
      // scaleXEnabled={false}
      // scaleYEnabled={false}
      // pinchZoom={false}
      // doubleTapToZoomEnabled={false}
      // dragDecelerationEnabled={true}
      // dragDecelerationFrictionCoef={0.99}
      keepPositionOnRotation={false}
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
