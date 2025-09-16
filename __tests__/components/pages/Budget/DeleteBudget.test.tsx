import { fireEvent, render } from '@testing-library/react-native';
import { DeleteBudget } from '../../../../source/components/pages/BudgetTracking';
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

const mockSetCurrentBottomSheet = jest.fn();

const defaultProps = {
    text:'Delete $1000 budgeted for Rent.',
    onPress:jest.fn(),
    setCurrentBottomSheet:mockSetCurrentBottomSheet,
};
describe('DeleteBudget', ()=>{

    it('should render delete budget section correctly when props are passed', ()=>{
        const { getByTestId } = wrapper(<DeleteBudget {...defaultProps} />);
        expect(getByTestId('budget-name')).toBeTruthy();
        expect(getByTestId('delete-btn')).toBeTruthy();
        expect(getByTestId('cancel-btn')).toBeTruthy();
    });

    it('should allow user to press delete and cancle button', ()=>{
        const { getByTestId } = wrapper(<DeleteBudget {...defaultProps} />);

        fireEvent.press(getByTestId('delete-btn'));
        fireEvent.press(getByTestId('cancel-btn'));
    });
});
