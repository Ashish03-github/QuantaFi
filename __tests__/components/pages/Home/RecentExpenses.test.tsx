import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import { RecentExpense } from '../../../../source/hooks/index.type';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import { RecentExpensesSection } from '../../../../source/components/pages/Home';
import { useGetRecentExpenses } from '../../../../source/hooks';


// directly mock useGetRecentExpenses
jest.mock('../../../../source/hooks/useGetRecentExpenses', () => ({
  __esModule: true,
  default: jest.fn(),
}));

// mock useTheme if used inside useDashboardStyle
jest.mock('../../../../source/hooks/useTheme', () => ({
  __esModule: true,
  default: () => ({
    Layout: {},
    Fonts: {},
    Colors: {},
  }),
}));

const mockUseGetRecentSection = useGetRecentExpenses as jest.Mock;
const mockValue:RecentExpense[] = [
    {
        _id: '1',
        userId: '1',
        amount: 500,
        category: '',
        date: '2025-06-12',
        isCustomCategory: true,
        source: 'Manual',
        __v: 123,
    },
    {
        _id: '2',
        userId: '2',
        amount: 500,
        category: '',
        date: '2025-06-12',
        isCustomCategory: true,
        source: 'Manual',
        __v: 123,
    },
    {
        _id: '3',
        userId: '3',
        amount: 500,
        category: '',
        date: '2025-06-12',
        isCustomCategory: true,
        source: 'Manual',
        __v: 123,
    },
];

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};

describe('RecentExpenses',()=>{

    beforeEach(() => {
        mockUseGetRecentSection.mockReturnValue({
            recentExpenses: mockValue,
            isRecentExpenseLoading: false,
        });
    });

    it('should render recent expenses component', async () => {
        const { getByTestId } = wrapper(<RecentExpensesSection loading={false} />);

        await waitFor(()=>{
            // recent expense section
            expect(getByTestId('recent-expense-section')).toBeTruthy();

            // recent section heading
            const sectionHeading = getByTestId('section-heading');
            expect(sectionHeading).toBeTruthy();
            expect(sectionHeading.props.children).toEqual('Recent Expenses');
        });

    });

    it('should render no data view', ()=>{
        mockUseGetRecentSection.mockReturnValue({
            recentExpenses: [],
            isRecentExpenseLoading: false,
        });
        const { getByTestId } = wrapper(<RecentExpensesSection loading={false} />);

        // no data view
        const noDataView = getByTestId('no-data');
        expect(noDataView).toBeTruthy();

        // no data text
        const noDataText = getByTestId('no-expeses-txt');
        expect(noDataText).toBeTruthy();
        expect(noDataText.props.children).toEqual('No recent expenses found.');
    });

    it('should show skeleton loader when receiving data from api', ()=>{
        mockUseGetRecentSection.mockReturnValue({
            recentExpenses: mockValue,
            isRecentExpenseLoading: true,
        });

        const { getByTestId } = wrapper(<RecentExpensesSection loading={true}/>);

        // skeleton loader
        const skeletonLoader = getByTestId('skeleton-loader-0');
        expect(skeletonLoader).toBeTruthy();
    });

    it('should render recent expenses list', async ()=>{
        const { getByTestId } = wrapper(<RecentExpensesSection loading={false} />);

        await waitFor(()=>{
            const expense1 = getByTestId('recent-expeses-0');
            const expense2 = getByTestId('recent-expeses-1');
            const expense3 = getByTestId('recent-expeses-2');

            expect(expense1).toBeTruthy();
            expect(expense2).toBeTruthy();
            expect(expense3).toBeTruthy();
        });
    });

});
