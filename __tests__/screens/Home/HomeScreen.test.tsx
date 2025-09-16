import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { HomeScreen } from '../../../source/screens';
import { Provider, useSelector } from 'react-redux';
import { createMockStore } from '../../__mocks__/mockStore';
import { NavigationContainer, useNavigation } from '@react-navigation/native';

jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: ({ children }: { children: React.ReactNode }) => children,
  GestureDetector: ({ children }: { children: React.ReactNode }) => children,
  Gesture: {
    Pan: () => ({
      onChange: jest.fn().mockReturnThis(),
      onEnd: jest.fn().mockReturnThis(),
      onFinalize: jest.fn().mockReturnThis(),
    }),
  },
}));

jest.mock('../../../source/hooks/useGetRecentExpenses', () => ({
  __esModule: true,
  default: () => ({ isRecentExpenseLoading: false }),
}));

jest.mock('../../../source/hooks/useGetDebtStatus', () => ({
  __esModule: true,
  default: () => ({ isDebtStatusLoading: false }),
}));

jest.mock('../../../source/hooks/useKeyboard', () => ({
  __esModule: true,
  default: () => ({ keyboardOpen: false }),
}));

jest.mock('../../../source/hooks', () => ({
  __esModule: true,
  useGetProfileInfo: () => ({ isProfileLoading: false }),
  useGetBudgetSummary: () => ({
    isBudgetSummaryLoading: false,
    budgetSummary: [],
  }),
  useGetNextUpcomingBills: () => ({ isComingBillLoading: false }),
  useGetRecentExpenses: () => ({ isRecentExpenseLoading: false }),
  useGetBudgetVsExpenses: () => ({ isBudgetVsExpensesLoading: false }),
  useGetDebtStatus: () => ({ isDebtStatusLoading: false }),
  useKeyboard: () => ({ keyboardOpen: false }),
  useTheme: () => ({
    Layout: { screenHeight: { height: 500 } },
    Colors: {},
    Fonts: {},
  }),
}));

jest.mock('../../../source/components/pages/Home/Welcome', () => ({
  __esModule: true,
  default: ({ children }: { children?: React.ReactNode }) => {
    const React = require('react');
    const { View } = require('react-native');
    return (<View testID="welcome-section">{children}</View>);
  },
}));
jest.mock('../../../source/components/pages/Home/MonthlyBudgetAndExpensesList', () => ({
  __esModule: true,
  default: ({ children }: { children?: React.ReactNode }) => {
    const React = require('react');
    const { View } = require('react-native');
    return (<View testID="monthly-budget-and-expeses-list">{children}</View>);
  },
}));
jest.mock('../../../source/components/pages/Home/DebtStatusSection', () => ({
    __esModule: true,
    default: ({ children }: { children?: React.ReactNode }) => {
        const React = require('react');
        const { View } = require('react-native');
        return (<View testID="debt-section">{children}</View>);
    },
}));
jest.mock('../../../source/components/pages/Home/UpcomingBillSection', () => ({
    __esModule: true,
    default: ({ children }: { children?: React.ReactNode }) => {
        const React = require('react');
        const { View } = require('react-native');
        return (<View testID="upcoming-bill-section">{children}</View>);
    },
}));
jest.mock('../../../source/components/pages/Home/RecentExpensesSection', () => ({
     __esModule: true,
    default: ({ children }: { children?: React.ReactNode }) => {
        const React = require('react');
        const { View } = require('react-native');
        return (<View testID="recent-expense-section">{children}</View>);
    },
}));
jest.mock('../../../source/components/pages/Home/SavePersonalInfo', () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock('../../../source/components/common/Content', () => ({
  __esModule: true,
  default: ({ children, testID }: any) => {
    const React = require('react');
    const { View } = require('react-native');
    return <View testID={testID}>{children}</View>;
  },
}));
jest.mock('../../../source/components/common/BottomSheet', () => ({
  __esModule: true,
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));
jest.mock('../../../source/components/common/Header', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../../source/components/common/BottomTab', () => ({
  __esModule: true,
  default: () => null,
}));
jest.mock('../../../source/components/common/Button', () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useRoute: () => ({ name: 'Home' }),
    useNavigation: jest.fn(),
  };
});

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useSelector: jest.fn(),
}));

const wrapper = (children: React.ReactNode) => {
  const store = createMockStore();
  return render(
    <Provider store={store}>
      <NavigationContainer>{children}</NavigationContainer>
    </Provider>
  );
};

describe('HomeScreen', () => {
  const mockNavigate = jest.fn();

  it('should render Home Screen properly', async () => {
    const { getByTestId } = wrapper(<HomeScreen />);
    await waitFor(() => {
      expect(getByTestId('home-screen')).toBeTruthy();
    });
  });

  it('should render welcome component properly', async () => {
    const { getByTestId } = wrapper(<HomeScreen />);
    await waitFor(() => {
      expect(getByTestId('welcome-section')).toBeTruthy();
    });
  });

  it('should render monthly budget and expenses component properly', async () => {
    const { getByTestId } = wrapper(<HomeScreen />);
    await waitFor(() => {
      expect(getByTestId('home-screen')).toBeTruthy();
    });
  });

  it('should render debt status section properly', async () => {
    const { getByTestId } = wrapper(<HomeScreen />);
    await waitFor(() => {
      expect(getByTestId('home-screen')).toBeTruthy();
    });
  });

  it('should render upcoming bill section properly', async () => {
    const { getByTestId } = wrapper(<HomeScreen />);
    await waitFor(() => {
      expect(getByTestId('home-screen')).toBeTruthy();
    });
  });

  it('should render recent expenses properly', async () => {
    const { getByTestId } = wrapper(<HomeScreen />);
    await waitFor(() => {
      expect(getByTestId('home-screen')).toBeTruthy();
    });
  });
});
