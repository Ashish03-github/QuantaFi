import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import GoalBottomSheet from '../../../../source/components/common/GoalBottomSheet';
import { Text } from 'react-native';

jest.mock('../../../assets/icons', () => ({
  DropdownIcon: () => <Text>DropdownIcon</Text>,
}));

jest.mock('../../hooks', () => ({
  useTheme: () => ({ Colors: { grey: '#ccc', primaryColor: '#000', backgroundColor: '#fff' } }),
}));

jest.mock('../../theme/scale', () => ({
  scale: (value: number) => value,
}));

jest.mock('../pages/Savings/useSavingStyle', () => () => ({
  styles: {
    bottomSheetContainer: { padding: 10 },
    deleteBottomsheetButtonsContainer: { padding: 10 },
    cancelDeleteText: { fontSize: 14 },
    cancelConfirmationButton: { padding: 10 },
    amountErrorText: {},
    dropdownItemContainer: {},
    categoryText: {},
    categoryDropdownContainer: {},
    dropdownErrorText: {},
    dropdownCategoriesText: {},
    bottomDropdownContainer: {},
    monthDropdwonContainer: {},
    yearDropdownContainer: {},
    saveButtonTextStyle: {},
    saveButtonStyle: {},
    activeGoalsCardContainer: {},
    goalCardContainer: {},
    circularGraphContainer: {},
    goalsDetailsContainer: {},
    goalsMessageContainer: {},
    goalsMessageText: {},
    priceEditAndDeleteContainer: {},
    goalPriceContainer: {},
    regularAmountText: {},
  },
}));

const mockState = {
  values: {
    name: 'New Goal',
    category: 'food',
    currentAmount: '200',
    targetAmount: '500',
    targetMonth: 'May',
    targetYear: '2025',
    percentage: '40%',
  },
  errors: {
    targetAmount: '',
    category: '',
    targetMonth: '',
    targetYear: '',
  },
};

describe('GoalBottomSheet Component', () => {
  const mockSetState = jest.fn();
  const mockOnPress = jest.fn();
  const mockOnClose = jest.fn();
  const dropDownCategories = [{ label: 'Food', value: 'food' }];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly in Add mode', () => {
    const { getByText } = render(
      <GoalBottomSheet
        dropDownCategories={dropDownCategories}
        onPress={mockOnPress}
        setState={mockSetState}
        state={mockState}
        type="Add"
      />
    );

    expect(getByText('Category')).toBeTruthy();
    expect(getByText('Save')).toBeTruthy();
  });

  it('renders correctly in Edit mode', () => {
    const { getByText } = render(
      <GoalBottomSheet
        dropDownCategories={dropDownCategories}
        onPress={mockOnPress}
        setState={mockSetState}
        state={mockState}
        type="Edit"
      />
    );

    expect(getByText('Category')).toBeTruthy();
    expect(getByText('Save')).toBeTruthy();
  });

  it('renders correctly in Delete mode and handles delete', () => {
    const { getByText } = render(
      <GoalBottomSheet
        dropDownCategories={dropDownCategories}
        onPress={mockOnPress}
        onClose={mockOnClose}
        setState={mockSetState}
        state={mockState}
        type="Delete"
      />
    );

    expect(getByText('Yes, delete')).toBeTruthy();
    fireEvent.press(getByText('Yes, delete'));
    expect(mockOnPress).toHaveBeenCalled();

    fireEvent.press(getByText('Cancel'));
    expect(mockOnClose).toHaveBeenCalled();
  });

  it('renders correctly in Edit Goal Details mode', () => {
    const { getByText } = render(
      <GoalBottomSheet
        dropDownCategories={dropDownCategories}
        onPress={mockOnPress}
        setState={mockSetState}
        state={mockState}
        type="Edit Goal Details"
      />
    );

    expect(getByText('Save')).toBeTruthy();
  });

  it('calls setState on increment/decrement in Add mode', () => {
    const { getAllByA11yRole } = render(
      <GoalBottomSheet
        dropDownCategories={dropDownCategories}
        onPress={mockOnPress}
        setState={mockSetState}
        state={mockState}
        type="Add"
      />
    );

    const buttons = getAllByA11yRole('button');
    fireEvent.press(buttons[0]); // Decrement
    fireEvent.press(buttons[1]); // Increment

    expect(mockSetState).toHaveBeenCalledTimes(2);
  });
});
