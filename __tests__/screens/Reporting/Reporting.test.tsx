import React from 'react';
import { render } from '@testing-library/react-native';
import Reporting from '../../../source/screens/Reporting';

// Mock children components to isolate the Reporting screen test
jest.mock('../../../source/components/common', () => {
    const React = require('react');
    const { Text } = require('react-native');
    return {
        Content: ({ children, headerText }) => (
            <>
                <Text>{headerText}</Text>
                {children}
            </>
        ),
    };

});

jest.mock('../../../source/components/pages/Reporting', () => {
    const React = require('react');
    const { Text } = require('react-native');
    return {
        BudgetTrendChart: () => <Text>BudgetTrendChart</Text>,
        ActualVsProjectedExpenses: () => <Text>ActualVsProjectedExpenses</Text>,
        SummaryReport: () => <Text>SummaryReport</Text>,
    };
});

describe('Reporting Screen', () => {
  it('renders the header', () => {
    const { getByText } = render(<Reporting />);
    expect(getByText('Reporting')).toBeTruthy();
  });

  it('renders the BudgetTrendChart section', () => {
    const { getByText } = render(<Reporting />);
    expect(getByText('BudgetTrendChart')).toBeTruthy();
  });

  it('renders the ActualVsProjectedExpenses section', () => {
    const { getByText } = render(<Reporting />);
    expect(getByText('ActualVsProjectedExpenses')).toBeTruthy();
  });

  it('renders the SummaryReport section', () => {
    const { getByText } = render(<Reporting />);
    expect(getByText('SummaryReport')).toBeTruthy();
  });
});
