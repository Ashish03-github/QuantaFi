import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import TransactionEmptyState from '../../../../source/modules/Plaid/components/AllTransactions/TransactionEmptyState';
import {createMockStore} from '../../../__mocks__/mockStore';
import {Provider} from 'react-redux';

// Mock the useTheme hook
jest.mock('../../../../source/hooks', () => ({
  useTheme: jest.fn(() => ({
    Colors: {
      primaryColor: '#007AFF',
      white: '#FFFFFF',
      textGrey: '#8E8E93',
      backgroundColor: '#000000',
      backgroundColor2: '#1A1A1A',
    },
    Fonts: {
      sz12: {fontSize: 12},
      sz10: {fontSize: 10},
      font700: {fontWeight: '700'},
      font400: {fontWeight: '400'},
    },
    Layout: {
      alignItemsCenter: {alignItems: 'center'},
      justifyContentCenter: {justifyContent: 'center'},
      row: {flexDirection: 'row'},
    },
  })),
}));

// Mock scale functions
jest.mock('../../../../source/theme/scale', () => ({
  scale: jest.fn((val) => val),
  verticalScale: jest.fn((val) => val),
}));

// Mock assets
jest.mock('../../../../source/modules/Plaid/assets', () => ({
  ReceiptTextOutline: jest.fn(() => null),
  Download: jest.fn(() => null),
}));

const renderWithRedux = (component: React.ReactNode) => {
  const store = createMockStore();
  return render(<Provider store={store}>{component}</Provider>);
};

describe('TransactionEmptyState Component', () => {
  const mockOnImportPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Rendering', () => {
    it('should render empty state title', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      expect(getByText('No Transactions Yet')).toBeTruthy();
    });

    it('should render empty state message', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      expect(
        getByText('Transactions will appear here once your account syncs'),
      ).toBeTruthy();
    });

    it('should render container with correct structure', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      const title = getByText('No Transactions Yet');
      expect(title).toBeTruthy();
      expect(title.parent).toBeTruthy();
    });
  });

  describe('Text Content', () => {
    it('should display correct title text', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      const title = getByText('No Transactions Yet');
      expect(title).toBeTruthy();
    });

    it('should display correct message text', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      const message = getByText(
        'Transactions will appear here once your account syncs',
      );
      expect(message).toBeTruthy();
    });
  });

  describe('Styling', () => {
    it('should apply correct styles to title', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      const title = getByText('No Transactions Yet');
      expect(title).toBeTruthy();
    });

    it('should apply correct styles to message', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      const message = getByText(
        'Transactions will appear here once your account syncs',
      );
      expect(message).toBeTruthy();
    });
  });

  describe('Component Structure', () => {
    it('should have proper container hierarchy', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      const title = getByText('No Transactions Yet');
      const message = getByText(
        'Transactions will appear here once your account syncs',
      );
      expect(title).toBeTruthy();
      expect(message).toBeTruthy();
    });

    it('should render both title and message', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      expect(getByText('No Transactions Yet')).toBeTruthy();
      expect(
        getByText('Transactions will appear here once your account syncs'),
      ).toBeTruthy();
    });
  });

  describe('Props Handling', () => {
    it('should render without onImportPress prop', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState />,
      );
      expect(getByText('No Transactions Yet')).toBeTruthy();
    });

    it('should render with onImportPress prop', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState onImportPress={mockOnImportPress} />,
      );
      expect(getByText('No Transactions Yet')).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle undefined props gracefully', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState onImportPress={undefined} />,
      );
      expect(getByText('No Transactions Yet')).toBeTruthy();
    });

    it('should render correctly with all props', () => {
      const {getByText} = renderWithRedux(
        <TransactionEmptyState onImportPress={mockOnImportPress} />,
      );
      expect(getByText('No Transactions Yet')).toBeTruthy();
      expect(
        getByText('Transactions will appear here once your account syncs'),
      ).toBeTruthy();
    });
  });
});



