import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import Logoutsheet from '../../../../source/components/pages/Profile/Logoutsheet';
import { useTheme } from '../../../../source/hooks';
import { useDispatch } from 'react-redux';
import { logoutUser } from '../../../../source/redux/reducers/login/index.action';
import { resetLoggedInData } from '../../../../source/redux/reducers/user';
import * as helper from '../../../../source/utils/helper';

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useDispatch: jest.fn(),
}));

jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: {
      backgroundColor: '#fff',
      primaryColor: '#0000ff',
    },
    Layout:{
        screenWidth:{
            width: 370,
        },
    },
    Fonts:{},
  }),
}));

jest.mock('../../../../source/utils/helper', () => ({
  signOut: jest.fn(),
}));

describe('Logoutsheet', () => {
  const mockDispatch = jest.fn();
  const mockSetState = jest.fn();
  const mockSetCurrentBottomSheet = jest.fn();
  const initialState = { some: 'value' };

  beforeEach(() => {
    (useDispatch as unknown as jest.Mock).mockReturnValue(mockDispatch);
    jest.clearAllMocks();
  });

  const renderComponent = () =>
    render(
      <Logoutsheet
        setState={mockSetState}
        initialState={initialState}
        setCurrentBottomSheet={mockSetCurrentBottomSheet}
      />
    );

    it('should call handleLogout when logout button is pressed', async () => {
    const { getByTestId } = renderComponent();
    const signOutMock = helper.signOut as jest.Mock;

    await act(async () => {
        fireEvent.press(getByTestId('logout-button'));
    });

    expect(signOutMock).toHaveBeenCalled();
    expect(mockDispatch).toHaveBeenCalledWith(logoutUser());
    expect(mockDispatch).toHaveBeenCalledWith(resetLoggedInData());
    expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith('');
    });


    it('should cancel logout and reset state when cancel is pressed', () => {
        const { getByTestId } = renderComponent();

        fireEvent.press(getByTestId('cancel-button'));

        expect(mockSetState).toHaveBeenCalledWith(initialState);
        expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith('');
    });
});
