import {StyleProp, StyleSheet, ViewStyle, processColor} from 'react-native';
import React from 'react';
import {
  AxisLimitLine,
  LineChart,
  LineDataset,
  ValueFormatter,
  CombinedChart,
  CombinedData,
} from 'react-native-charts-wrapper';
import {useTheme} from '../../hooks';
import {SCREEN_HEIGHT} from '../../theme/layout';

export interface ChartProps {
  data: CombinedData;
  drawOrder?:
    | Array<'BAR' | 'BUBBLE' | 'LINE' | 'CANDLE' | 'SCATTER'>
    | undefined;
  xAxisData?: ValueFormatter;
  valueFormatterPattern?: string;
  labelRotationAngle?: number;
  limitLines?: AxisLimitLine[];
  drawXGridLines?: boolean;
  drawYGridLines?: boolean;
  valueFormatter?: ValueFormatter;
  style?: StyleProp<ViewStyle>;
}

const Chart: React.FC<ChartProps> = props => {
  const {Colors, Fonts} = useTheme();

  return (
    <CombinedChart
      style={[styles.chart, props.style]}
      drawOrder={props.drawOrder}
      data={props.data}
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
        labelRotationAngle: props.labelRotationAngle,
        drawLabels: true,
        position: 'BOTTOM',
        drawAxisLine: true,
        drawGridLines: props.drawXGridLines,
        fontFamily: Fonts.font600.fontFamily,
        // fontWeight: 'bold',
        textSize: 10,
        textColor: processColor(Colors.lighterGrey),
        gridColor: processColor(Colors.grey),
        valueFormatter: props.xAxisData,
        limitLines: props.limitLines,
        avoidFirstLastClipping: true,
        // axisMinimum: -0.5,
        // axisMaximum: 4.5,
      }}
      yAxis={{
        left: {
          enabled: true,
          textColor: processColor(Colors.lighterGrey),
          drawAxisLine: true,
          drawGridLines: props.drawYGridLines,
          gridLineWidth: 1,
          drawLabels: true,
          position: 'OUTSIDE_CHART',
          fontFamily: Fonts.font600.fontFamily,
          fontWeight: 'bold',
          textSize: 10,
          gridColor: processColor(Colors.grey),

          valueFormatter: props.valueFormatter,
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
    marginBottom: 20,
  },
});

export default Chart;
