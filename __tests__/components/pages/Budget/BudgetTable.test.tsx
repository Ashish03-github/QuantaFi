import { render } from '@testing-library/react-native';
import { BudgetTable } from '../../../../source/components/pages/BudgetTracking';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';


const wrapper = (childeren:React.ReactNode) =>{
    const store = createMockStore();
    return render(
        <Provider store={store}>
            { childeren }
        </Provider>
    );
};
describe('BudgetTable', ()=>{

    it('should render skeleton loader table', ()=>{
        const data = [ ['Food','500'],['Rent', '1000']];
        const { getByTestId } = wrapper(
            <BudgetTable
                getSummaryTableLoading={true}
                summaryTableDataFormatted={data}
            />
        );
        expect(getByTestId('section-heading').props.children).toEqual('Summary Table');
        expect(getByTestId('table-skeleton')).toBeTruthy();
    });

    it('should render budget table with proper data.', ()=>{
        const data = [ ['Food','500'],['Rent', '1000']];
        const { getByTestId } = wrapper(
            <BudgetTable
                getSummaryTableLoading={false}
                summaryTableDataFormatted={data}
            />
        );

        expect(getByTestId('budget-table')).toBeTruthy();

        expect(getByTestId('table-head-cell-0')).toBeTruthy();

        // Food Item Name
        expect(getByTestId('table-row-0')).toBeTruthy();
        expect(getByTestId('table-cell-0-0')).toBeTruthy();
        expect(getByTestId('table-body-text-0-0').props.children).toEqual('Food');
        // Item Value
        expect(getByTestId('table-cell-0-1')).toBeTruthy();
        expect(getByTestId('table-body-text-0-1').props.children).toEqual('500');
    });

    it('should render no data section when data is not available.', ()=>{
        const data = [];
        const { queryByTestId } = wrapper(
            <BudgetTable
                getSummaryTableLoading={false}
                summaryTableDataFormatted={data}
            />
        );

        expect(queryByTestId('section-heading')).toBeNull();
        expect(queryByTestId('budget-table')).toBeNull();
    });
});
