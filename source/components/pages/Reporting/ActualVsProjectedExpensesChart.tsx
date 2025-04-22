import { View, Text, processColor } from 'react-native'
import React from 'react'
import { BarChart, BarDataset, LineDatasetConfig } from 'react-native-charts-wrapper';
import { SCREEN_WIDTH } from '../../../theme/layout';
import { scale } from '../../../theme/scale';
import { useGetActualVsProjectedChartData, useTheme } from '../../../hooks';
import useReportingStyle from './useReportingStyle';

const ActualVsProjectedExpensesChart = () => {

    const { Colors,Fonts } = useTheme()
    const { styles } = useReportingStyle()
    const { xAxisData, actualVsProjectedExpenseChartData } = useGetActualVsProjectedChartData()
    const [chartDatasets, setChartDatasets] = React.useState<BarDataset[]>();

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
    if (actualVsProjectedExpenseChartData) {
        const datasets: BarDataset[] = [];
        actualVsProjectedExpenseChartData.chartConfig?.datasets.forEach(dataset => {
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
    }, [actualVsProjectedExpenseChartData]);

    let dataset = {
        dataSets: [
            {
              "values": [
                {
                  "y": 500
                },
                {
                  "y": 400
                },
                {
                  "y": 600
                },
                {
                  "y": 500
                },
                {
                  "y": 600
                },
                {
                  "y": 700
                }
              ],
              "label": "Actual",
              "config": {
                "color": processColor("#005871"),
                "circleColor": "#1E3A8A",
                drawValues: false,
              }
            },
            {
              "values": [
                {
                  "y": 400
                },
                {
                  "y": 350
                },
                {
                  "y": 800
                },
                {
                  "y": 600
                },
                {
                  "y": 200
                },
                {
                  "y": 700
                }
              ],
              "label": "Projected",
              "config": {
                "color": processColor("#88E1FA"),
                "circleColor": "#60A5FA",
                drawValues: false,
              }
            }
        ],
        config: {
          barWidth: 0.3,
          barCornerRadius: 50,
          group: {
            fromX: 0,
            groupSpace: 0.25,
            barSpace: 0.08,
          },
        },
    }

    const barConfig = {
        barWidth: 0.3,
        group: {
          fromX: 0,
          groupSpace: 0.25,
          barSpace: 0.08,
        },
    }

    let xAxisConfig = {
        valueFormatter: xAxisData,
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
        <View style={styles.barCharContainer}>
          <BarChart
            style={{ flex: 1 }}
            data={dataset}
            xAxis={xAxisConfig}
            yAxis={yAxisConfig}
            legend={{ enabled: false, textSize: 14, form: 'SQUARE'}}
            chartDescription={{ text: '' }}
            animation={{ durationX: 500 }}
          />
        </View>
    )
}

export default ActualVsProjectedExpensesChart