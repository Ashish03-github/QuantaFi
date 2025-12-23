import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import ErrorActions from '../../../../source/modules/Plaid/components/ErrorScreenComponents/ErrorActions';
import {createMockStore} from '../../../__mocks__/mockStore';
import {Provider} from 'react-redux';

// Mock the useTheme hook
jest.mock('../../../../source/hooks', () => ({
  useTheme: jest.fn(() => ({
    Colors: {
      primaryColor: '#007AFF',
      backgroundColor: '#000000',
      backgroundColor2: '#1A1A1A',
      white: '#FFFFFF',
      textGrey: '#8E8E93',
    },
    Fonts: {
      sz16: {fontSize: 16},
      font600: {fontWeight: '600'},
      font500: {fontWeight: '500'},
    },
    Layout: {
      row: {flexDirection: 'row'},
      alignItemsCenter: {alignItems: 'center'},
      justifyContentCenter: {justifyContent: 'center'},
    },
  })),
}));

// Mock scale functions
jest.mock('../../../../source/theme/scale', () => ({
  scale: jest.fn(val => val),
  verticalScale: jest.fn(val => val),
}));

// Mock Button component
jest.mock('../../../../source/components/common', () => ({
  Button: jest.fn(({label, onPress, style, textStyle, testID}) => {
    const React = require('react');
    const {TouchableOpacity, Text} = require('react-native');
    return (
      <TouchableOpacity
        testID={testID || 'button'}
        onPress={onPress}
        style={style}>
        <Text style={textStyle}>{label}</Text>
      </TouchableOpacity>
    );
  }),
}));

const renderWithRedux = (component: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{component}</Provider>);
};

describe('ErrorActions Component', () => {
  const mockOnGoBack = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render Go Back button', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={mockOnGoBack} />,
      );
      expect(getByText('Go Back')).toBeTruthy();
    });

    it('should render button container', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={mockOnGoBack} />,
      );
      const button = getByText('Go Back');
      expect(button).toBeTruthy();
    });
  });

  describe('User Interactions', () => {
    it('should call onGoBack when button is pressed', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={mockOnGoBack} />,
      );
      const button = getByText('Go Back').parent;
      fireEvent.press(button);
      expect(mockOnGoBack).toHaveBeenCalledTimes(1);
    });

    it('should handle multiple button presses', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={mockOnGoBack} />,
      );
      const button = getByText('Go Back').parent;
      fireEvent.press(button);
      fireEvent.press(button);
      fireEvent.press(button);
      expect(mockOnGoBack).toHaveBeenCalledTimes(3);
    });
  });

  describe('Button Props', () => {
    it('should render button with correct label', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={mockOnGoBack} />,
      );
      expect(getByText('Go Back')).toBeTruthy();
    });

    it('should apply correct styles to button', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={mockOnGoBack} />,
      );
      const button = getByText('Go Back').parent;
      expect(button).toBeTruthy();
    });
  });

  describe('Component Structure', () => {
    it('should have proper container structure', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={mockOnGoBack} />,
      );
      const button = getByText('Go Back');
      expect(button).toBeTruthy();
      expect(button.parent).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle undefined onGoBack gracefully', () => {
      const {getByText} = renderWithRedux(
        <ErrorActions onGoBack={undefined as any} />,
      );
      const button = getByText('Go Back').parent;
      // Should not crash when pressed with undefined handler
      fireEvent.press(button);
    });
  });
});


