import React from "react";
import { render, fireEvent } from "@testing-library/react-native";
import { DeleteExpenses } from "../../../../source/components/pages/Expenses";
import { createMockStore } from "../../../__mocks__/mockStore";
import { Provider } from "react-redux";


const mockOnPress = jest.fn()
const mockSetCurrentBottomSheet = jest.fn()
const defaultProps = {
    text: "Expense of $100 in category Food will be deleted.",
    onPress: mockOnPress,
    setCurrentBottomSheet: mockSetCurrentBottomSheet
}
const wrapper = (children:React.ReactNode) =>{
    const store = createMockStore()
    return render(
        <Provider store={store}>
            {children}
        </Provider>
    )
}

describe('DeleteExpense', () => {

    it('should render delete sheet properly', ()=>{
        const { getByTestId } = wrapper(<DeleteExpenses {...defaultProps} />);

        expect(getByTestId('delete-expense')).toBeTruthy();
        expect(getByTestId('expense-name')).toBeTruthy();
        expect(getByTestId('delete-btn')).toBeTruthy();
        expect(getByTestId('cancel-btn')).toBeTruthy();
    });

    it('calls onPress when delete button is pressed', ()=>{
        const { getByTestId } = wrapper(<DeleteExpenses {...defaultProps} />);
        
        fireEvent.press(getByTestId('delete-btn'));
        expect(mockOnPress).toHaveBeenCalled();
    });

    it('calls setCurrentBottomSheet with empty string when cancel is pressed', ()=>{
        const { getByTestId } = wrapper(<DeleteExpenses {...defaultProps} />);
        
        fireEvent.press(getByTestId('cancel-btn'));
        expect(mockSetCurrentBottomSheet).toHaveBeenCalled();
    });
})