import React, {useMemo} from 'react';
import {View, Text, processColor} from 'react-native';
import {Chart} from '../../../components/common';
import {TransformedPaymentData} from '../utils/paymentHistoryTransformer';
import useDebtStyle from './useDebtStyle';
import {LineDataset} from 'react-native-charts-wrapper';
import {useTheme} from '../../../hooks';

interface PaymentHistoryChartProps {
  data: TransformedPaymentData;
  labels: string[];
  onDataPointSelect?: (index: number) => void;
  selectedIndex?: number | null;
}

const PaymentHistoryChart: React.FC<PaymentHistoryChartProps> = ({
  data,
  labels,
  onDataPointSelect,
  selectedIndex,
}) => {
  const {styles} = useDebtStyle();
  const {Colors} = useTheme();

  const yAxisFormatter = useMemo(() => {
    return {
      format: (value: number) => {
        if (value >= 1000) {
          return `$${(value / 1000).toFixed(0)}K`;
        }
        return `$${value.toFixed(0)}`;
      },
    };
  }, []);

  const xAxisFormatter = useMemo(() => {
    return labels;
  }, [labels]);

  const chartDatasets = useMemo(() => {
    if (!data.combinedData || !data.combinedData.lineData.dataSets.length) {
      return [];
    }
    const datasets = data.combinedData.lineData.dataSets as LineDataset[];
    return datasets.map((dataset, index) => {
      const isLastDataset = index === datasets.length - 1;

      if (isLastDataset) {
        return {
          ...dataset,
          config: {
            ...dataset.config,
            color: processColor(Colors.primaryColor),
            circleColor: processColor(Colors.primaryColor),
            highlightColor: processColor(Colors.primaryColor),
          },
        };
      } else {
        return {
          ...dataset,
          config: {
            ...dataset.config,
            color: processColor(Colors.backgroundColor),
            fillColor: processColor(Colors.primaryColor),
            fillAlpha: 60,
            circleColor: processColor('transparent'),
          },
        };
      }
    });
  }, [data.combinedData, Colors.primaryColor, Colors.backgroundColor]);

  if (chartDatasets.length === 0) {
    return (
      <View style={styles.paymentHistoryChartContainer}>
        <Text style={styles.paymentHistoryEmptyText}>
          No payment data available
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.paymentHistoryChartContainer}>
      <View style={styles.paymentHistoryChartWrapper}>
        <Chart
          testID="payment-history-chart"
          datasets={chartDatasets}
          xAxisData={xAxisFormatter}
          drawXGridLines={false}
          drawYGridLines={false}
          valueFormatter={yAxisFormatter}
          style={styles.paymentHistoryChart}
        />
      </View>
      <View style={styles.paymentHistoryLegend}>
        <View style={styles.paymentHistoryLegendItem}>
          <View
            style={[
              styles.paymentHistoryLegendDot,
              {backgroundColor: Colors.primaryColor},
            ]}
          />
          <Text style={styles.paymentHistoryLegendText}>Interest</Text>
        </View>
        <View style={styles.paymentHistoryLegendItem}>
          <View
            style={[
              styles.paymentHistoryLegendDot,
              {backgroundColor: Colors.primaryColor},
            ]}
          />
          <Text style={styles.paymentHistoryLegendText}>Principal</Text>
        </View>
      </View>
    </View>
  );
};

export default PaymentHistoryChart;
