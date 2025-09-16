import React from 'react';
import { render } from '@testing-library/react-native';
import { DebtSummary } from '../../../../source/components/pages/Debt';
import { useGetActiveDebt, useGetDebtComparision } from '../../../../source/hooks';
import { formatCurrency } from '../../../../source/utils/formattedText';
import { CustomizableSkeleton } from '../../../../source/components/common';
import useDebtStyle from '../../../../source/components/pages/Debt/useDebtStyle';

jest.mock('../../../../source/hooks', () => ({
  useGetActiveDebt: jest.fn(),
  useGetDebtComparision: jest.fn(),
}));

// jest.mock('../../../source/utils/formattedText', () => ({
//   formatCurrency: jest.fn((val) => `$${val}`),
// }));

jest.mock('../../../../source/components/common', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    CustomizableSkeleton: ({ style }: any) => <Text>Skeleton</Text>,
  };
});

jest.mock('../../../../source/components/pages/Debt/useDebtStyle', () => () => ({
  styles: {
    remainingDebtAndInterestItemContainer: {},
    remainingDebtAndInterestContainer: {},
    remainingDebtAndInterestItem: {},
    remainingDebtText: {},
    remainingAmountText: {},
    estimatedTimeText: {},
    savedInterestText: {},
    estimatedTimeTextSkeleton: {},
    savedInterestTextSkeleton: {},
    monthAndSavedAmountText: {},
  },
}));

describe('DebtSummary Component', () => {
  const mockGetActiveDebts = jest.fn();

  const comparisonMockData = {
    snowballMethod: {
      estimatedTimeToDebtFree: '12 months',
      totalInterestPaid: '$5000',
      totalInterestSaved: '$1000',
    },
    avalancheMethod: {
      estimatedTimeToDebtFree: '10 months',
      totalInterestPaid: '$4000',
      totalInterestSaved: '$1200',
    },
    totalRemainingDebt: '$20000',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (useGetActiveDebt as jest.Mock).mockReturnValue({
      activeDebt: [{ id: 1 }],
      getActiveDebts: mockGetActiveDebts,
    });

    (useGetDebtComparision as jest.Mock).mockReturnValue({
      comparisonData: comparisonMockData,
    });
  });

    it('renders correct values when loading is false', () => {
        const { getByTestId } = render(
        <DebtSummary activeTab="snowballMethod" loading={false} />
        );

        expect(getByTestId('remaining-debt-label').props.children).toBe('Total remaining debt');
        expect(getByTestId('remaining-debt-value').props.children).toBe('$20,000');

        expect(getByTestId('interest-paid-label').props.children).toBe('Total interest to be paid');
        expect(getByTestId('interest-paid-value').props.children).toBe('$5,000');

        expect(getByTestId('estimated-time-value').props.children.join('')).toBe(' 12 months');
        expect(getByTestId('interest-saved-value').props.children.join('')).toBe(' $1000');
    });

    it('renders avalanche method data when activeTab is avalancheMethod', () => {
        const { getByTestId } = render(
        <DebtSummary activeTab="avalancheMethod" loading={false} />
        );

        expect(getByTestId('estimated-time-value').props.children.join('')).toBe(' 10 months');
        expect(getByTestId('interest-saved-value').props.children.join('')).toBe(' $1200');
    });

    it('does not render anything when activeDebt is empty', () => {
        (useGetActiveDebt as jest.Mock).mockReturnValue({
        activeDebt: [],
        getActiveDebts: mockGetActiveDebts,
        });

        const { toJSON } = render(
            <DebtSummary activeTab="snowballMethod" loading={false} />
        );

        expect(toJSON()).toBeNull();
    });
});
