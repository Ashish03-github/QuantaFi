import { View, Text, processColor } from 'react-native'
import React from 'react'
import { BarChart } from 'react-native-charts-wrapper';
import { SCREEN_WIDTH } from '../../../theme/layout';
import { scale } from '../../../theme/scale';
import { useTheme } from '../../../hooks';

const ActualVsProjectedExpensesChart = () => {

    const { Colors,Fonts } = useTheme()

    let dataset = {
        dataSets: [
          {
            label: 'Product A',
            values: [300, 700, 700, 600,550],
            config: {
              color: processColor(Colors.backgroundColor2),
              barCornerRadius: 8,
              drawRoundedBarEnabled: true, 
              drawValues: false,
            },
          },
          {
            label: 'Product B',
            values: [400, 600, 800, 800,600],
            config: {
              color:processColor(Colors.primaryColor),
              barCornerRadius: 8,
              drawRoundedBarEnabled: true, 
              drawValues: false,
            },
          },
        ],
        config: {
          barWidth: 0.3,
          group: {
            fromX: 0,
            groupSpace: 0.25,
            barSpace: 0.08,
          },
        },
    }

    let xAxisConfig = {
        valueFormatter: ['Oct 24', 'Nov 24', 'Dec 24', 'Jan 24','Feb 24'],
        position: 'BOTTOM',
        granularityEnabled: true,
        granularity: 1,
        axisMinimum: 0,
        axisMaximum: 5,
        centerAxisLabels: true,
        drawGridLines: false,
        drawAxisLine: true,
        drawLabels: true,
        textColor: processColor('white'),
        textSize: 12,  
    }

    let yAxisConfig = {
        left: {
          axisMaximum: 800,
          labelCount: 4,
          granularity: 100,
          granularityEnabled: true,
          drawGridLines: false,
          drawAxisLine: true,
          drawLabels: true,
          textColor: processColor('white'),
          textSize: 12,
        },
        right: {
          enabled: false,
        },
    }

    return (
        <View style={{ width:SCREEN_WIDTH - scale(40), height:175,marginTop:scale(8) }}>
          <BarChart
            style={{ flex: 1 }}
            data={dataset}
            xAxis={xAxisConfig}
            yAxis={yAxisConfig}
            legend={{
              enabled: false,
              textSize: 14,
              form: 'SQUARE',
            }}
            chartDescription={{ text: '' }}
            animation={{ durationX: 500 }}
          />
        </View>
    )
}

export default ActualVsProjectedExpensesChart