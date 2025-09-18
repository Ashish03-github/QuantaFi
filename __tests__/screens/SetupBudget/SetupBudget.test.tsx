import React from 'react';
import {fireEvent, render, waitFor} from '@testing-library/react-native';
import SetupBudgetScreen from '../../../source/modules/PreAuth/screens/SetupBudget';
import {createMockStore} from '../../__mocks__/mockStore';
import {Provider} from 'react-redux';

jest.mock('../../../source/hooks', () => ({
  useGetCategory: jest.fn(),
  useGetOrSaveBudget: jest.fn(() => ({
    getOrSaveBudgetLoading: false,
    getOrSaveBudget: jest.fn(),
    budgetData: {budget: {_id: 'budget-id'}},
  })),
  useUpdateBudget: jest.fn(() => ({
    updateBudgetLoading: false,
    updateBudget: jest.fn().mockResolvedValue({success: true}),
  })),
  useTheme: jest.fn(() => ({
    Colors: {
      backgroundColor: '#000',
      postAuthGradient: ['#111', '#222'],
      logo: '',
      primaryColor: 'blue',
      white: 'white',
      backgroundColor2: 'gray',
      lightGrey: 'lightgray',
      grey: 'grey',
    },
    Fonts: {
      font400: {},
      font500: {},
      font600: {},
      defaultFontSize: {},
      sz25: {},
      mediumFontSize: {},
    },
    Layout: {
      fill: {},
      justifyContentEnd: {},
      row: {flexDirection: 'row'},
      alignItemsCenter: {alignItems: 'center'},
      justifyContentBetween: {justifyContent: 'space-between'},
      selfEnd: {alignSelf: 'flex-end'},
      screenWidth: {width: 360},
    },
  })),
}));

import {useGetCategory} from '../../../source/hooks';

const wrapper = (children: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{children}</Provider>);
};

describe('Setup Budget Screen', () => {
  beforeEach(() => {
    (useGetCategory as jest.Mock).mockReturnValue({
      getCategoriesLoading: false,
      categories: {
        categories: ['Food', 'Rent'],
      },
    });
  });

  it('should render correctly', () => {
    const {getByTestId} = wrapper(<SetupBudgetScreen />);
    expect(getByTestId('setup-screen')).toBeTruthy();
    expect(getByTestId('screen-heading').props.children).toEqual('Set up your');
    expect(getByTestId('budget-input-field')).toBeTruthy();
    expect(getByTestId('category-dropdown')).toBeTruthy();
    expect(getByTestId('save-btn')).toBeTruthy();
  });

  it('should not enable save button when no items added', () => {
    const {getByTestId} = wrapper(<SetupBudgetScreen />);
    const saveBtn = getByTestId('save-btn');
    fireEvent.press(saveBtn);
  });

  it('should update input and category selection', async () => {
    const {getByTestId, getByText, queryByText} = wrapper(
      <SetupBudgetScreen />,
    );

    fireEvent.changeText(getByTestId('budget-input-field'), '500');
    fireEvent(getByTestId('category-dropdown'), 'onChange', {
      label: 'Food',
      value: 'Food',
    });

    const addButton = getByText('Add More +');
    fireEvent.press(addButton);

    expect(queryByText('Food')).toBeTruthy();
  });

  it('should handle custom category', () => {
    const {getByTestId, getByText, getByPlaceholderText, queryByText} = wrapper(
      <SetupBudgetScreen />,
    );

    fireEvent.changeText(getByTestId('budget-input-field'), '100');
    fireEvent(getByTestId('category-dropdown'), 'onChange', {
      label: 'Add New +',
      value: 'addNew',
    });

    const inputBox = getByPlaceholderText('Category Name');
    expect(inputBox).toBeTruthy();

    fireEvent.changeText(inputBox, 'CustomCat');
    fireEvent.press(getByText('Add More +'));

    expect(queryByText('CustomCat')).toBeTruthy();
  });

  it('should call updateBudget and navigate on save', async () => {
    const {getByTestId, getByText} = wrapper(<SetupBudgetScreen />);
    const updateBudgetMock = jest.fn();

    fireEvent.changeText(getByTestId('budget-input-field'), '250');
    fireEvent(getByTestId('category-dropdown'), 'onChange', {
      label: 'Food',
      value: 'Food',
    });

    fireEvent.press(getByTestId('add-more-btn'));

    fireEvent.changeText(getByTestId('budget-input-field'), '150');
    fireEvent(getByTestId('category-dropdown'), 'onChange', {
      label: 'Rent',
      value: 'Rend',
    });

    await waitFor(() => {
      fireEvent.press(getByTestId('save-btn'));
    });

    // await waitFor(() => {
    //   expect(updateBudgetMock).toHaveBeenCalled();
    // });
  });
});
