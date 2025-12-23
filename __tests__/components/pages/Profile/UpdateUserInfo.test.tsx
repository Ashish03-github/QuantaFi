import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import UpdateUserInfo from '../../../../source/components/pages/Profile/UpdateUserInfo';
import { useTheme } from '../../../../source/hooks';

// Mock useTheme
jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: {
      backgroundColor: '#fff',
      primaryColor: '#00f',
      lightRed: '#f00',
    },
    Layout:{
        screenWidth:{
            width: 370,
        },
    },
    Fonts:{},
  }),
}));

describe('UpdateUserInfo - testID based', () => {
  const initialState = {
    fname: { value: 'John', error: '' },
    lname: { value: 'Doe', error: '' },
    dob: { value: '', error: '' },
    phone: { value: '9876543210', error: '' },
  };

  let state = initialState;

  const setState = jest.fn((updater) => {
    state = typeof updater === 'function' ? updater(state) : updater;
  });

  const setCurrentBottomSheet = jest.fn();
  const handleSubmitProfileDetails = jest.fn();

  const getComponent = () =>
    render(
      <UpdateUserInfo
        state={state}
        setState={setState}
        initialState={initialState}
        setCurrentBottomSheet={setCurrentBottomSheet}
        handleSubmitProfileDetails={handleSubmitProfileDetails}
      />
    );

  it('should render all inputs and buttons with testIDs', () => {
    const { getByTestId } = getComponent();

    expect(getByTestId('input-first-name')).toBeTruthy();
    expect(getByTestId('input-last-name')).toBeTruthy();
    expect(getByTestId('input-phone')).toBeTruthy();
    expect(getByTestId('btn-save')).toBeTruthy();
    expect(getByTestId('btn-cancel')).toBeTruthy();
  });

  it('should update first name', () => {
    const { getByTestId } = getComponent();
    fireEvent.changeText(getByTestId('input-first-name'), 'Jane');
    expect(setState).toHaveBeenCalledWith(expect.any(Function));
  });

  it('should update last name', () => {
    const { getByTestId } = getComponent();
    fireEvent.changeText(getByTestId('input-last-name'), 'Smith');
    expect(setState).toHaveBeenCalledWith(expect.any(Function));
  });

  it('should update phone number with masking', () => {
    const { getByTestId } = getComponent();
    fireEvent.changeText(getByTestId('input-phone'), '9999999999');
    expect(setState).toHaveBeenCalledWith(expect.any(Function));
  });

  it('should call handleSubmitProfileDetails on save', () => {
    const { getByTestId } = getComponent();
    fireEvent.press(getByTestId('btn-save'));
    expect(handleSubmitProfileDetails).toHaveBeenCalled();
  });

  it('should reset state and close bottom sheet on cancel', () => {
    const { getByTestId } = getComponent();
    fireEvent.press(getByTestId('btn-cancel'));
    expect(setState).toHaveBeenCalledWith(initialState);
    expect(setCurrentBottomSheet).toHaveBeenCalledWith('');
  });
});
