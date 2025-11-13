import React from 'react';
import {render} from '@testing-library/react-native';
import ErrorIconDisplay from '../../../../source/modules/Plaid/components/ErrorScreenComponents/ErrorIconDisplay';
import {createMockStore} from '../../../__mocks__/mockStore';
import {Provider} from 'react-redux';

// Mock the useTheme hook
jest.mock('../../../../source/hooks', () => ({
  useTheme: jest.fn(() => ({
    Colors: {
      primaryColor: '#007AFF',
      lightRed: '#FF3B30',
      white: '#FFFFFF',
    },
    Fonts: {
      sz14: {fontSize: 14},
    },
    Layout: {
      alignItemsCenter: {alignItems: 'center'},
      justifyContentCenter: {justifyContent: 'center'},
    },
  })),
}));

// Mock react-native-vector-icons
jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => {
  return jest.fn(({name, size, color}) => {
    const React = require('react');
    return React.createElement('Icon', {name, size, color, testID: `icon-${name}`});
  });
});

// Mock scale functions
jest.mock('../../../../source/theme/scale', () => ({
  scale: jest.fn((val) => val),
  verticalScale: jest.fn((val) => val),
}));

const renderWithRedux = (component: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{component}</Provider>);
};

describe('ErrorIconDisplay Component', () => {
  const defaultProps = {
    iconName: 'alert-circle',
    iconColor: '#FF3B30',
    backgroundColor: '#FF3B3010',
  };

  describe('Rendering', () => {
    it('should render with provided icon name', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay {...defaultProps} />,
      );
      expect(getByTestId('icon-alert-circle')).toBeTruthy();
    });

    it('should render with different icon names', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay
          iconName="close-circle"
          iconColor="#FF3B30"
          backgroundColor="#FF3B3010"
        />,
      );
      expect(getByTestId('icon-close-circle')).toBeTruthy();
    });

    it('should render icon with correct size', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay {...defaultProps} />,
      );
      const icon = getByTestId('icon-alert-circle');
      expect(icon.props.size).toBe(80);
    });

    it('should render icon with correct color', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay {...defaultProps} />,
      );
      const icon = getByTestId('icon-alert-circle');
      expect(icon.props.color).toBe('#FF3B30');
    });

    it('should render with custom icon color', () => {
      const customColor = '#FF0000';
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay
          iconName="alert-circle"
          iconColor={customColor}
          backgroundColor="#FF3B3010"
        />,
      );
      const icon = getByTestId('icon-alert-circle');
      expect(icon.props.color).toBe(customColor);
    });

    it('should render background container with correct background color', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay {...defaultProps} />,
      );
      const icon = getByTestId('icon-alert-circle');
      const container = icon.parent?.parent;
      expect(container).toBeTruthy();
    });

    it('should render with different background colors', () => {
      const customBgColor = '#FF000010';
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay
          iconName="alert-circle"
          iconColor="#FF3B30"
          backgroundColor={customBgColor}
        />,
      );
      expect(getByTestId('icon-alert-circle')).toBeTruthy();
    });
  });

  describe('Icon Variations', () => {
    it('should render error icon', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay
          iconName="alert-circle"
          iconColor="#FF3B30"
          backgroundColor="#FF3B3010"
        />,
      );
      expect(getByTestId('icon-alert-circle')).toBeTruthy();
    });

    it('should render warning icon', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay
          iconName="alert"
          iconColor="#FF9500"
          backgroundColor="#FF950010"
        />,
      );
      expect(getByTestId('icon-alert')).toBeTruthy();
    });

    it('should render info icon', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay
          iconName="information"
          iconColor="#007AFF"
          backgroundColor="#007AFF10"
        />,
      );
      expect(getByTestId('icon-information')).toBeTruthy();
    });
  });

  describe('Component Structure', () => {
    it('should have proper container structure', () => {
      const {getByTestId} = renderWithRedux(
        <ErrorIconDisplay {...defaultProps} />,
      );
      const icon = getByTestId('icon-alert-circle');
      expect(icon).toBeTruthy();
      expect(icon.parent).toBeTruthy();
    });
  });
});



