import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import Savings from '../../../source/screens/Savings';
import { Provider } from 'react-redux';
import { createMockStore } from '../../__mocks__/mockStore';
import { NavigationContainer } from '@react-navigation/native';
import ActiveGoalSection from '../../../source/components/pages/Savings/ActiveGoalSection';
import { IActiveGoalSection } from '../../../source/components/pages/Savings/ActiveGoalSection';
import { IActiveGoals } from '../../../source/hooks/index.type';
import { useGetActiveGoals } from '../../../source/hooks';
import useGetGoalsHistory from '../../../source/hooks/useGetGoalsHistory';
import GoalsHistory from '../../../source/components/pages/Savings/GoalsHistory';

// ✅ Mock gesture handler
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

// ✅ Mock navigation
jest.mock('@react-navigation/native', () => {
  const actualNav = jest.requireActual('@react-navigation/native');
  return {
    ...actualNav,
    useRoute: () => ({ name: 'Savings' }),
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
    }),
  };
});

// ✅ Static mock return to avoid infinite re-renders
const mockCategories = { categories: ['Education', 'Travel', 'Health'] };
jest.mock('../../../source/hooks/useGetSavingGoalsCategories', () => () => ({
  categories: mockCategories,
}));

jest.mock('../../../source/zustang/store/goalStore', () => () => ({
  resetSelectedGoals: jest.fn(),
  currentBottomSheet: null,
}));

jest.mock('../../../source/components/pages/Savings/useSavingStyle', () => () => ({
  styles: { container: { padding: 10 } },
}));

jest.mock('../../../source/hooks/useGetActiveGoals', () => jest.fn());
jest.mock('../../../source/hooks/useGetGoalsHistory', () => jest.fn());

jest.mock('../../../source/components/pages/Savings', () => {
  const React = require('react');
  const GoalsHistory = require('../../../source/components/pages/Savings/GoalsHistory').default;
  return {
    goalHandlerFunctions: () => ({
      state: {},
      setState: jest.fn(),
      loading: false,
      handleSave: jest.fn(),
      handleEdit: jest.fn(),
      handleDelete: jest.fn(),
    }),
    GoalBottomSheetManager: () => ({
      show: true,
      title: 'Goal Sheet',
      height: 400,
      content: <></>,
      handleClose: jest.fn(),
    }),
    GoalsHistory,
  };
});

const wrapper = (children: React.ReactNode) => {
  const store = createMockStore({
    theme: {
      theme: 'light',
    },
    loggedInUser: {
      loading: false,
      user: {
        userProfile: {
          firstName: 'John',
          lastName: 'Doe',
          phoneNumber: '1234567890',
        },
      },
    },
    loginReducer: {
      userDetails: {
        userId: 'test-user-id',
        name: 'Test User',
        emailVerified: true,
      },
    },
  });

  return render(
    <NavigationContainer>
      <Provider store={store}>{children}</Provider>
    </NavigationContainer>
  );
};

const activeGoal: IActiveGoals = {
  values: {
    _id: '1',
    name: 'Emergency Fund',
    targetAmount: '50000',
    currentAmount: '20000',
    percentage: '40',
    category: 'Savings',
    targetMonth: 'December',
    targetYear: '2025',
  },
  errors: {
    _id: '',
    name: '',
    targetAmount: '',
    currentAmount: '',
    percentage: '',
    category: '',
    targetMonth: '',
    targetYear: '',
  },
};

describe('Savings Screen', () => {
  it('renders the full screen', async () => {
    (useGetActiveGoals as jest.Mock).mockReturnValue({
      activeGoals: [],
      isActiveGoalsLoading: false,
      getActiveGoals: jest.fn(),
    });

    (useGetGoalsHistory as jest.Mock).mockReturnValue({
      goalsHistory: [],
      isGoalsHistoryLoading: false,
      getGoalsHistory: jest.fn(),
    });

    const { getByTestId } = wrapper(<Savings />);
    await waitFor(() => {
      expect(getByTestId('saving-screen')).toBeTruthy();
    });
  });

  it('renders the ActiveGoalSection independently', () => {
    (useGetActiveGoals as jest.Mock).mockReturnValue({
      activeGoals: [],
      isActiveGoalsLoading: false,
      getActiveGoals: jest.fn(),
    });

    const defaultProps: IActiveGoalSection = {
      isLoading: false,
      refresh: false,
      state: activeGoal,
      setState: jest.fn(),
    };

    const { getByTestId } = render(<ActiveGoalSection {...defaultProps} />);
    expect(getByTestId('active-goal-section')).toBeTruthy();
  });

  it('renders the GoalsHistorySection independently', () =>{
    (useGetGoalsHistory as jest.Mock).mockReturnValue({
      goalsHistory: [],
      isGoalsHistoryLoading: false,
      getGoalsHistory: jest.fn(),
    });

    const { getByTestId, getByText } = wrapper(<GoalsHistory isLoading={false} />);
    expect(getByTestId('goal-history-section')).toBeTruthy();

  });
});
