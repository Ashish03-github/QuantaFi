import { View, Text, processColor } from 'react-native'
import React from 'react'
import useReportingStyle from './useReportingStyle';
import { useGetActualVsProjectedChartData, useTheme } from '../../../hooks';
import { BarChart, BarDataset, LineDatasetConfig } from 'react-native-charts-wrapper';

const ActualVsProjectedExpensesChart = () => {

    const { Colors,Fonts } = useTheme()
    const { styles } = useReportingStyle()
    const { xAxisData, actualVsProjectedExpenseChartData } = useGetActualVsProjectedChartData()
    const [chartDatasets, setChartDatasets] = React.useState<BarDataset[]>();
    console.log(actualVsProjectedExpenseChartData)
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

    let data = {
      "success": true,
      "category": "All Categories",
      "data": [
        {
          "month": "Dec 2024",
          "budgeted": 0,
          "spent": 0
        },
        {
          "month": "Jan 2025",
          "budgeted": 0,
          "spent": 0
        },
        {
          "month": "Feb 2025",
          "budgeted": 0,
          "spent": 0
        },
        {
          "month": "Mar 2025",
          "budgeted": 0,
          "spent": 0
        },
        {
          "month": "Apr 2025",
          "budgeted": 1050,
          "spent": 0
        },
        {
          "month": "May 2025",
          "budgeted": 0,
          "spent": 831521
        }
      ],
      "chartConfig": {
        "success": true,
        "message": "Actual vs Projected expenses calculated successfully.",
        "xAxisData": [
          "Dec 2024",
          "Jan 2025",
          "Feb 2025",
          "Mar 2025",
          "Apr 2025",
          "May 2025"
        ],
        "datasets": [
          {
            "values": [
              {
                "y": 0,
                "marker": "Actual - Dec 2024: $0"
              },
              {
                "y": 0,
                "marker": "Actual - Jan 2025: $0"
              },
              {
                "y": 0,
                "marker": "Actual - Feb 2025: $0"
              },
              {
                "y": 0,
                "marker": "Actual - Mar 2025: $0"
              },
              {
                "y": 0,
                "marker": "Actual - Apr 2025: $0"
              },
              {
                "y": 831521,
                "marker": "Actual - May 2025: $831521"
              }
            ],
            "label": "Actual",
            "config": {
              "color": "#005871",
              "circleColor": "#005871"
            }
          },
          {
            "values": [
              {
                "y": 0,
                "marker": "Projected - Dec 2024: $0"
              },
              {
                "y": 0,
                "marker": "Projected - Jan 2025: $0"
              },
              {
                "y": 0,
                "marker": "Projected - Feb 2025: $0"
              },
              {
                "y": 0,
                "marker": "Projected - Mar 2025: $0"
              },
              {
                "y": 1050,
                "marker": "Projected - Apr 2025: $1050"
              },
              {
                "y": 0,
                "marker": "Projected - May 2025: $0"
              }
            ],
            "label": "Projected",
            "config": {
              "color": "#88E1FA",
              "circleColor": "#88E1FA"
            }
          }
        ]
      }
    }

    const months = data.chartConfig.xAxisData;

const actualData = data.chartConfig.datasets[0].values.map(item => ({ y: item.y }));
const projectedData = data.chartConfig.datasets[1].values.map(item => ({ y: item.y }));

const markers = data.chartConfig.datasets[0].values.map(item => item.marker);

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
    data={{
      dataSets: [
        {
          values: actualData,
          label: 'Actual',
          config: {
            color: processColor('#005871'),
            barShadowColor: processColor('#f0f0f0'),
            highlightAlpha: 90,
            highlightColor: processColor('#005871'),
          },
        },
        {
          values: projectedData,
          label: 'Projected',
          config: {
            color: processColor('#88E1FA'),
            barShadowColor: processColor('#f0f0f0'),
            highlightAlpha: 90,
            highlightColor: processColor('#88E1FA'),
          },
        },
      ],
      config: {
        barWidth: 0.3,
        group: {
          fromX: 0,
          groupSpace: 0.2,
          barSpace: 0.1,
        },
      },
    }}
    xAxis={{
      valueFormatter: months,
      granularityEnabled: true,
      granularity: 1,
      drawLabels: true,
      position: 'BOTTOM',
    }}
    yAxis={{
      left: {
        drawGridLines: false,
      },
      right: {
        enabled: false,
      },
    }}
    animation={{
      durationX: 1000,
    }}
    legend={{
      enabled: true,
      textSize: 14,
      form: 'SQUARE',
      formSize: 14,
      xEntrySpace: 10,
    }}
    marker={{
      enabled: true,
      markerColor: processColor('#F0C0FF8C'),
      textColor: processColor('black'),
      textSize: 14,
      // You'll need to customize this further using native `MarkerView` if you want detailed formatting.
    }}
    drawValueAboveBar={false}
    drawBarShadow={false}
    highlightPerTapEnabled={true}
    drawGridBackground={false}
    chartDescription={{ text: '' }}
    onSelect={(event) => {
      const entry = event.nativeEvent;
      if (entry && entry.data) {
        console.log('Selected marker: ', entry);
      }
    }}
  />
        </View>
    )
}

export default ActualVsProjectedExpensesChart