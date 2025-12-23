import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import GoalBottomSheet from '../../../../source/components/common/GoalBottomSheet';
import { Text } from 'react-native';

require('../../../../source/components/pages/Savings/useSavingStyle');
jest.mock('../../../../assets/icons', () => {
  const { React } = require('react');
  const { Text } = require('react-native');
  return {
    DropdownIcon: () => <Text>DropdownIcon</Text>,
  };
});

jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: { grey: '#ccc', primaryColor: '#000', backgroundColor: '#fff' },
    Layout:{},
    Fonts:{},
  }),
}));

jest.mock('../../../../source/theme/scale', () => ({
  scale: (value: number) => value,
  verticalScale: (value: number) => value,
  moderateScale: (value: number) => value,
  fontScale: (value:number) => value,
}));

jest.mock('../../../../source/components/pages/Savings/useSavingStyle', () => () => ({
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

// jest.mock('../../../../source/theme/scale', () => ({
//   scale: (value: number) => value,
//   verticalScale: (value: number) => value,
//   moderateScale: (value: number) => value,
// }));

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

  // beforeEach(() => {
  //   jest.clearAllMocks();
  // });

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
    const { getByTestId } = render(
      <GoalBottomSheet
        dropDownCategories={dropDownCategories}
        onPress={mockOnPress}
        setState={mockSetState}
        state={mockState}
        type="Add"
      />
    );

    const decBtn = getByTestId('dec-btn');
    const incBtn = getByTestId('inc-btn');
    fireEvent.press(decBtn);
    fireEvent.press(incBtn);

    expect(mockSetState).toHaveBeenCalledTimes(7);
  });
});
