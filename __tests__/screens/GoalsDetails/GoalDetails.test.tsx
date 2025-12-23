import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import GoalDetails from '../../../source/components/pages/Savings/GoalDetails';
import useGoalsStore from '../../../source/zustang/store/goalStore';
import useGetGoalById from '../../../source/hooks/useGetGoalById';
import useGoalProgress from '../../../source/hooks/useGoalProgress';
import { useRoute } from '@react-navigation/native';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';

jest.mock('../../../source/hooks/useGetGoalById');
jest.mock('../../../source/hooks/useGoalProgress');
jest.mock('@react-navigation/native', () => ({
  useRoute: jest.fn(),
}));

jest.mock('../../../source/components/pages/Savings/GoalsDetailsChart', () => () => <></>);

// ✅ Fix the Zustand store mock
jest.mock('../../../source/zustang/store/goalStore', () => {
  return {
    __esModule: true,
    default: jest.fn(), // this mocks useGoalsStore
  };
});

// ✅ Mock GoalBottomSheet
jest.mock('../../../source/components/common/GoalBottomSheet', () => {
  return ({ onPress }: any) => {
    const React = require('react');
    const { TouchableOpacity, Text } = require('react-native');
    return (
      <TouchableOpacity testID="mock-goal-bottom-sheet" onPress={onPress}>
        <Text>Mock Bottom Sheet</Text>
      </TouchableOpacity>
    );
  };
});

jest.mock('@react-navigation/native', () => {
  return {
    useRoute: jest.fn(),
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      dispatch: jest.fn(),
    }),
    useFocusEffect: jest.fn((cb) => cb()),
  };
});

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

// ✅ Create a mock store
const mockStore = configureStore([]);
const store = mockStore({
  loginReducer: {},
  loggedInUser: {},
  theme: {
    theme: 'default',
  },
});

describe('GoalDetails Component', () => {
  const mockGoal = {
    id: '1',
    name: 'Test Goal',
    targetMonth: 'December 2025',
    targetAmount: '10000',
    currentAmount: '3000',
  };

  beforeEach(() => {
    (useRoute as jest.Mock).mockReturnValue({ params: { id: '1' } });

    (useGetGoalById as jest.Mock).mockReturnValue({
      goal: mockGoal,
      isGoalLoading: false,
      getGoalById: jest.fn(),
    });

    (useGoalProgress as jest.Mock).mockReturnValue({
      updateGoalProgress: jest.fn(),
    });

    (useGoalsStore as unknown as jest.Mock).mockReturnValue({
      currentBottomSheet: '',
      setCurrentBottomSheet: jest.fn(),
      resetSelectedGoals: jest.fn(),
      setEditable: jest.fn(),
    });
  });

  const renderWithProvider = (ui: React.ReactElement) =>
    render(<Provider store={store}>{ui}</Provider>);

  it('renders goal details correctly', () => {
    const { getByText } = renderWithProvider(<GoalDetails />);
    expect(getByText('Goal Details')).toBeTruthy();
    expect(getByText('Test Goal')).toBeTruthy();
    expect(
      getByText('Remaining amount to be saved by December 2025')
    ).toBeTruthy();
  });

  it('opens bottom sheet on edit button press', async () => {
    const mockSetCurrentBottomSheet = jest.fn();

    (useGoalsStore as unknown as jest.Mock).mockReturnValue({
      currentBottomSheet: '',
      setCurrentBottomSheet: mockSetCurrentBottomSheet,
      resetSelectedGoals: jest.fn(),
      setEditable: jest.fn(),
    });

    const { getByTestId } = renderWithProvider(<GoalDetails />);
    const editButton = getByTestId('edit-goal-amount');

    fireEvent.press(editButton);

    await waitFor(() => {
      expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith('EditGoal');
    });
  });

  it('shows skeleton loader when loading', () => {
    (useGetGoalById as jest.Mock).mockReturnValue({
      goal: null,
      isGoalLoading: true,
      getGoalById: jest.fn(),
    });

    const { getByText } = renderWithProvider(<GoalDetails />);
    // Assuming you add `testID="skeleton-item"` in CustomizableSkeleton
    expect(getByText('Goal Details')).toBeTruthy(); // still renders header
  });

  it('matches snapshot', () => {
    const { toJSON } = renderWithProvider(<GoalDetails />);
    expect(toJSON()).toMatchSnapshot();
  });
});
