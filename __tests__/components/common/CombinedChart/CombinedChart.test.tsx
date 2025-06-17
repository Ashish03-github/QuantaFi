import React from 'react';
import {render} from '@testing-library/react-native';
import Chart,{ChartProps} from '../../../../source/components/common/CombinedChart';

// Mock CombinedChart safely
jest.mock('react-native-charts-wrapper', () => ({
  CombinedChart: (props: any) => <mock-CombinedChart testID="mockChart" {...props} />,
}));

// Mock useTheme
jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: {
      black: '#000000',
      white: '#FFFFFF',
      grey: '#999999',
      lighterGrey: '#CCCCCC',
    },
    Fonts: {
      font600: {
        fontFamily: 'Inter-SemiBold',
      },
    },
  }),
}));

describe('Chart Component', () => {
  const mockData = {
    lineData: {
      dataSets: [],
    },
  };

  const defaultProps: ChartProps = {
    data: mockData as any,
    drawOrder: ['LINE'],
    xAxisData: {values: ['Jan', 'Feb'], valueFormatter: 'string'} as any,
    valueFormatter: {valueFormatter: '##.##'} as any,
    labelRotationAngle: 45,
    drawXGridLines: true,
    drawYGridLines: false,
    style: {backgroundColor: 'red'},
  };

  it('renders correctly and passes props to CombinedChart', () => {
    const {getByTestId} = render(<Chart {...defaultProps} />);
    const combinedChart = getByTestId('mockChart');

    expect(combinedChart.props.data).toBe(defaultProps.data);
    expect(combinedChart.props.drawOrder).toEqual(['LINE']);
    expect(combinedChart.props.xAxis.labelRotationAngle).toBe(45);
    expect(combinedChart.props.yAxis.left.drawGridLines).toBe(false);
  });
});
