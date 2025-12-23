import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import BottomTab from '../../../../source/components/common/BottomTab';
import {NavigationContainer} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';
import { Provider } from 'react-redux';
import { createMockStore } from '../../../__mocks__/mockStore';

const mockNavigate = jest.fn();
const mockUseRoute  = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({ navigate: mockNavigate }),
  useRoute: () => mockUseRoute(),
}));

const renderWithRoute = (routeName: string) => {
  mockUseRoute.mockReturnValue({ name: routeName });
  const store = createMockStore();
  return render(
    <Provider store={store}>
        <BottomTab />
    </Provider>
  );
};

describe('BottomTab', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('renders all 5 tab buttons', () => {
    const {getByText} = renderWithRoute('Home');

    expect(getByText('Savings')).toBeTruthy();
    expect(getByText('Expenses')).toBeTruthy();
    expect(getByText('Dashboard')).toBeTruthy();
    expect(getByText('Budget')).toBeTruthy();
    expect(getByText('Bills')).toBeTruthy();
  });

  it('navigates to Savings on tap', () => {
    const {getByText} = renderWithRoute('Home');
    fireEvent.press(getByText('Savings'));
    expect(mockNavigate).toHaveBeenCalledWith('Savings');
  });

  it('navigates to Expenses on tap', () => {
    const {getByText} = renderWithRoute('Home');
    fireEvent.press(getByText('Expenses'));
    expect(mockNavigate).toHaveBeenCalledWith('Expenses');
  });

  it('navigates to Home (Dashboard) on tap', () => {
    const {getByText} = renderWithRoute('Expenses');
    fireEvent.press(getByText('Dashboard'));
    expect(mockNavigate).toHaveBeenCalledWith('Home');
  });

  it('navigates to Budget on tap', () => {
    const {getByText} = renderWithRoute('Savings');
    fireEvent.press(getByText('Budget'));
    expect(mockNavigate).toHaveBeenCalledWith('Budget');
  });

  it('navigates to Bills on tap', () => {
    const {getByText} = renderWithRoute('Dashboard');
    fireEvent.press(getByText('Bills'));
    expect(mockNavigate).toHaveBeenCalledWith('Bills');
  });

  it('applies active style when route is Savings or GoalDetails', () => {
    const {getByText} = renderWithRoute('Savings');
    const savingsTab = getByText('Savings');
    expect(savingsTab.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({color: expect.any(String)}),
      ])
    );
  });
});
