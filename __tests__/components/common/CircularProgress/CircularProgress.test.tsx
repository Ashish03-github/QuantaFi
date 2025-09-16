import React, { RefObject } from 'react';
import { render, act, RenderAPI } from '@testing-library/react-native';
import CircularProgress from '../../../../source/components/common/CircularProgress';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';


jest.mock('react-native-svg', () => {
  const React = require('react');
  const { View } = require('react-native');
  const MockSvg = (props: any) => <View {...props} />;
  const MockCircle = React.forwardRef((props:any, ref:any) => (
    <View {...props} ref={ref} />
  ));

  return {
    __esModule: true,
    default: MockSvg,
    Svg: MockSvg,
    Circle: MockCircle,
  };
});

let hookDir = require('../../../../source/hooks');
jest.mock( hookDir, () => ({
  useTheme: () => ({
    Colors: { white: '#ffffff' },
    Fonts: {
      extraSmallFontSize: { fontSize: 12 },
      font600: { fontWeight: '600' },
    },
    Layout: {
      justifyContentCenter: { justifyContent: 'center' },
      alignItemsCenter: { alignItems: 'center' },
    },
  }),
}));

const reduxWrapper = (component: React.ReactNode) => {
  const store = createMockStore();
  return render(
    <Provider store={store}>
      {component}
    </Provider>
  );
};

describe('CircularProgress', () => {

  it('renders correctly with given props', () => {
    const { getByText } = reduxWrapper(
      <CircularProgress size={100} strokeWidth={10} progress={0.75} />
    );

    expect(getByText('75%')).toBeTruthy();
  });

  it('updates animation when progress changes', () => {
    jest.useFakeTimers();

    const { rerender, getByText } = reduxWrapper(
      <CircularProgress size={100} strokeWidth={10} progress={0.25} />
    );
    expect(getByText('25%')).toBeTruthy();

    const store = createMockStore();
    rerender(
      <Provider store={store}>
        <CircularProgress size={100} strokeWidth={10} progress={0.5} />
      </Provider>
    );

    act(() => {
      jest.runAllTimers();
    });

    expect(getByText('50%')).toBeTruthy();

    jest.useRealTimers();
  });
});
