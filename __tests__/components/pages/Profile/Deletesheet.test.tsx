import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import Deletesheet from '../../../../source/components/pages/Profile/Deletesheet';
import { useTheme } from '../../../../source/hooks';

jest.mock('../../../../source/hooks', () => ({
  useTheme: () => ({
    Colors: {
      backgroundColor: '#ffffff',
      lightRed: '#ff0000',
    },
    Layout:{
        screenWidth:{
            width: 370,
        },
    },
    Fonts:{},
  }),
}));

describe('Deletesheet component', () => {
  const mockSetState = jest.fn();
  const mockSetCurrentBottomSheet = jest.fn();
  const mockOnPress = jest.fn();

  const initialState = {
    some: 'initial-state',
  };

  const getComponent = () =>
    render(
      <Deletesheet
        setState={mockSetState}
        initialState={initialState}
        onPress={mockOnPress}
        setCurrentBottomSheet={mockSetCurrentBottomSheet}
      />
    );

  it('should render both warning lines', () => {
    const { getByTestId } = getComponent();

    expect(getByTestId('warning-line-1').props.children).toBe(
      'You will permanently lose all your data.'
    );
    expect(getByTestId('warning-line-2').props.children).toBe(
      'After this, there is no turning back.'
    );
  });

  it('should call onPress when confirm deletion is pressed', () => {
    const { getByTestId } = getComponent();

    fireEvent.press(getByTestId('btn-confirm-delete'));
    expect(mockOnPress).toHaveBeenCalled();
  });

  it('should reset state and close bottom sheet on cancel', () => {
    const { getByTestId } = getComponent();

    fireEvent.press(getByTestId('btn-cancel-delete'));
    expect(mockSetState).toHaveBeenCalledWith(initialState);
    expect(mockSetCurrentBottomSheet).toHaveBeenCalledWith('');
  });
});
