import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { UpcomingBillSection } from '../../../../source/components/pages/Home';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import { useGetNextUpcomingBills } from '../../../../source/hooks';
import { NextUpcomingBill } from '../../../../source/hooks/index.type';

jest.mock('@react-navigation/native', () => ({
  ...jest.requireActual('@react-navigation/native'),
  useNavigation: () => ({
    navigate: mockNavigation,
  }),
}));

jest.mock('../../../../source/hooks/useApi',()=>({
    __esModule: true,
    default: jest.fn(),
}));

jest.mock('../../../../source/hooks',()=>({
    __esModule: true,
    useTheme: () => ({
        Layout: {},
        Fonts: {},
        Colors: {},
    }),
    useGetNextUpcomingBills: jest.fn(),
}));

const mockUseGetNextUpcomingBills = useGetNextUpcomingBills as jest.Mock;
const mockNavigation = jest.fn();

const mockValue:NextUpcomingBill = {
    _id: '1234',
    user: 'Test',
    name: 'Credit Card Bill',
    amount: 1200,
    dueDate: '2025-06-12',
    recurrence: 'One-Time' ,
    category: 'Food',
    paymentMethod: 'Credit Card',
    notes: 'Note',
    status: 'Unpaid',
    createdAt: '2025-06-12',
    __v: 12345,
};

const wrapper = (children:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            {children}
        </Provider>
    );
};
describe('UpcomingBillSection',()=>{

    beforeEach(()=>{
        mockUseGetNextUpcomingBills.mockReturnValue({
            comingBill:[mockValue],
            isComingBillLoading:false,
        });
    });

    it('should show loader when data is coming from api',()=>{
        mockUseGetNextUpcomingBills.mockReturnValue({
            comingBill:[],
            isComingBillLoading:true,
        });
        const { getByTestId } = wrapper(<UpcomingBillSection loading={true} />);
        expect(getByTestId('skeleton-loader-0')).toBeTruthy();
    });

    it('should render upcoming bill section', async ()=>{
        const { getByTestId, getByText } = wrapper(<UpcomingBillSection loading={false} />);

        await waitFor(()=>{
            // upcoming bill section
            expect(getByTestId('upcoming-bill-section')).toBeTruthy();

            // section heading
            const sectionHeading = getByTestId('section-heading');
            expect(sectionHeading).toBeTruthy();

            // view all btn
            const viewAllBtn = getByTestId('view-all-btn');
            expect(viewAllBtn).toBeTruthy();

            // bill card
            const billCard = getByTestId('bill-card');
            expect(billCard).toBeTruthy();

            // bill name
            const billName = getByTestId('bill-name');
            expect(billName.props.children).toBeTruthy();
            expect(billName.props.children).toContain('Credit Card Bill');

            expect(getByText('Food')).toBeTruthy();
        });

    });

    it('should navigate to bills screen when press view all button',()=>{
        const { getByTestId, getByText } = wrapper(<UpcomingBillSection loading={false} />);

        const viewAllBtn = getByTestId('view-all-btn');
        expect(viewAllBtn).toBeTruthy();
        fireEvent.press(viewAllBtn);
        expect(mockNavigation).toHaveBeenCalled();

    });
});
