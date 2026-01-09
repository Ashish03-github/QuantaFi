import React from 'react';
import {render} from '@testing-library/react-native';
import { Chart } from '../../../../source/components/common';
import {LineChart} from 'react-native-charts-wrapper';
import {processColor} from 'react-native';
import { ChartProps } from '../../../../source/components/common/Chart';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';

// Mock react-native-charts-wrapper
jest.mock('react-native-charts-wrapper', () => ({
  LineChart: jest.fn().mockImplementation(({children}) => children),
}));

// Mock useTheme hook
let hookDir = require('../../../../source/hooks');
jest.mock( hookDir, () => ({
  useTheme: () => ({
    Colors: {
      black: '#000000',
      white: '#ffffff',
      lighterGrey: '#d3d3d3',
      grey: '#a9a9a9',
    },
    Fonts: {
      font600: {
        fontFamily: 'Roboto-Bold',
      },
    },
  }),
}));

const reduxWrapper = (comonent:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {comonent}
    </Provider>
  );
};

describe('Chart Component', () => {
  const mockProps: ChartProps = {
    datasets: [
      {
        values: [{y: 1}, {y: 2}, {y: 3}],
        label: 'Test Data',
        config: {
          color: processColor('#FF0000'),
        },
      },
    ],
    xAxisData: ['Jan', 'Feb', 'Mar'],
    labelRotationAngle: 45,
    valueFormatter: ['1', '2', '3'],
    limitLines: [
      {
        limit: 1.5,
        label: 'Limit',
        lineColor: processColor('red'),
      },
    ],
    style: {marginTop: 10},
  };

  it('renders correctly with given props', () => {
    const {toJSON} = reduxWrapper(<Chart {...mockProps} />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('passes the correct dataset to LineChart', () => {
    const {UNSAFE_getByType} = reduxWrapper(<Chart {...mockProps} />);
    const chart = UNSAFE_getByType(LineChart);
    expect(chart.props.data.dataSets).toEqual(mockProps.datasets);
  });

  it('applies custom style to LineChart', () => {
    const {UNSAFE_getByType} = reduxWrapper(<Chart {...mockProps} />);
    const chart = UNSAFE_getByType(LineChart);
    expect(chart.props.style).toEqual(
      expect.arrayContaining([{height: expect.any(Number), marginBottom: 10}, {marginTop: 10}])
    );
  });
});
