import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, processColor} from 'react-native';
import {useBudgetStyles} from '../../../components/pages/BudgetTracking';
import {LineDataset, LineDatasetConfig} from 'react-native-charts-wrapper';
import {Chart, DropdownSkeleton} from '../../../components/common';
import {useTheme} from '../../../hooks';
import {useGetBudgetTrends} from '../hooks';
import {SCREEN_HEIGHT} from '../../../theme/layout';
import BudgetChartSkeleton from '../../../components/pages/BudgetTracking/BudgetChartSkeleton';
import {scale} from '../../../theme/scale';
import {Button} from '../../../components/common';
import useReportingStyle from '../styles/useReportingStyle';
import CrashReporter from '../../../utils/Crashlytics/CrashReporter';

const BudgetTrendChart: React.FC = () => {
  const [chartDatasets, setChartDatasets] = useState<LineDataset[]>([]);
  const [currentExpenses, setCurrentExpenses] = useState<'Monthly' | 'Yearly'>(
    'Monthly',
  );

  const {Colors} = useTheme();
  const {styles} = useBudgetStyles();
  const {styles: reportingStyle} = useReportingStyle();
  const {expenseChartData, isExpenseChartLoading} = useGetBudgetTrends(
    currentExpenses.toLowerCase(),
  );

  const petrel = 'rgb(59, 145, 153)';
  const staticConfig: LineDatasetConfig = {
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

  useEffect(() => {
    CrashReporter.setScreen('BudgetTrendChart');
    CrashReporter.logEvent('Opened BudgetTrendChart screen', {
      defaultView: currentExpenses,
    });
  }, []);

  useEffect(() => {
    try {
      if (!expenseChartData) {return;}

      const datasets = expenseChartData.datasets.map(dataset => ({
        ...dataset,
        config: {
          ...staticConfig,
          color: processColor(dataset.config.borderColor),
          circleColor: processColor(dataset.config.backgroundColor),
        },
      }));

      setChartDatasets(datasets);

      CrashReporter.logEvent('Loaded budget trend chart data', {
        view: currentExpenses,
        points: expenseChartData?.xAxisData?.length || 0,
      });
    } catch (error) {
      CrashReporter.reportScreenError('BudgetTrendChart', error, {
        reason: 'Failed to prepare chart datasets',
      });
    }
  }, [expenseChartData]);

  useEffect(() => {
    CrashReporter.logEvent('Changed expense view', {view: currentExpenses});
  }, [currentExpenses]);

  const buttons = useMemo(
    () => [
      {
        label: 'Monthly',
        tesID: 'button-Monthly',
        withGradient: false,
        style: [
          styles.button,
          {
            borderColor:
              currentExpenses === 'Monthly'
                ? Colors.primaryColor
                : Colors.backgroundColor2,
          },
        ],
        textStyle: {
          color:
            currentExpenses === 'Monthly' ? Colors.primaryColor : Colors.white,
        },
        onPress: () => setCurrentExpenses('Monthly'),
      },
      {
        label: 'Yearly',
        testID: 'button-Yearly',
        withGradient: false,
        style: [
          styles.button,
          {
            marginLeft: scale(5),
            borderColor:
              currentExpenses === 'Yearly'
                ? Colors.primaryColor
                : Colors.backgroundColor2,
          },
        ],
        textStyle: {
          color:
            currentExpenses === 'Yearly' ? Colors.primaryColor : Colors.white,
        },
        onPress: () => setCurrentExpenses('Yearly'),
      },
    ],
    [currentExpenses, Colors, styles.button],
  );

  return (
    <View style={styles.chartContainer}>
      <View style={styles.dropdown}>
        <Text style={reportingStyle.actualVsProjectedChartHeadingText}>
          Budget trends
        </Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {isExpenseChartLoading ? (
            <DropdownSkeleton testID="dropdown-skeleton" />
          ) : (
            buttons.map(button => <Button key={button.label} {...button} />)
          )}
        </View>
      </View>

      {isExpenseChartLoading ? (
        <BudgetChartSkeleton testID="budget-chart-skeleton" />
      ) : (
        chartDatasets.length > 0 && (
          <Chart
            datasets={chartDatasets}
            xAxisData={expenseChartData?.xAxisData}
            style={{height: SCREEN_HEIGHT / 4}}
            drawGridLines={false}
            drawAxisLine={true}
            drawLabels={true}
          />
        )
      )}
    </View>
  );
};

export default BudgetTrendChart;
