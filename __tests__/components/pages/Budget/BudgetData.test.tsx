import React from "react";
import { fireEvent, render } from "@testing-library/react-native";
import { BudgetData } from "../../../../source/components/pages/BudgetTracking";
import { ButtonProps } from "react-native";
import { createMockStore } from "../../../__mocks__/mockStore";
import { Provider } from "react-redux";
import { ISaveBudgetRes } from "../../../../source/hooks/index.type";


const mockButton:ButtonProps[] = [
    {
        title:"Button1",
        onPress:jest.fn()
    },
    {
        title:"Button2",
        onPress:jest.fn()
    }
];

const mockCategory = {
  _id: 'cat1',
  name: 'Food',
  budgetedAmount: 5000,
};

const mockBudgetData: ISaveBudgetRes = {
  budget: {
    _id: 'budget1',
    categories: [mockCategory],
  },
};

const wrapper = (childeren:React.ReactNode) =>{
    const store = createMockStore()
    return render(
        <Provider store={store}>
            { childeren }
        </Provider>
    )
}

describe("BudgetData", ()=>{

    it("renders loading state correctly", ()=>{
        const { getByTestId } = wrapper(
            <BudgetData
                loading={true}
                buttons={mockButton}
                headingText="Testing Budget"
                handleEdit={jest.fn()}
                handleDelete={jest.fn()}
            />
        );

        expect(getByTestId('loader')).toBeTruthy();
        expect(getByTestId('heading-text').props.children).toBe('Testing Budget');
    });

    it("renders budget data and responds to button actions", ()=>{
        let mockNextBtn = jest.fn();
        let mockPrevBtn = jest.fn();
        let mockAddMoreBtn = jest.fn();
        let mockEditBtn = jest.fn();
        let mockDeleteBtn = jest.fn();
        
        const { getByTestId } = wrapper(
            <BudgetData
                loading={false}
                buttons={mockButton}
                headingText="Testing data"
                budgetData={mockBudgetData}
                handleNext={mockNextBtn}
                handlePrevious={mockPrevBtn}
                onAddMore={mockAddMoreBtn}
                handleEdit={mockEditBtn}
                handleDelete={mockDeleteBtn}
            />
        );

        // Check heading and budget amount
        expect(getByTestId('heading-text').props.children).toBe('Testing data');
        expect(getByTestId('budget-amount').props.children.join('')).toContain('$5000');

        // Press Edit
        fireEvent.press(getByTestId('edit-budget-btn'));
        expect(mockEditBtn).toHaveBeenCalledWith(mockCategory);

        // Press Delete
        fireEvent.press(getByTestId('delete-budget-btn'));
        expect(mockDeleteBtn).toHaveBeenCalledWith({
        budgetId: 'budget1',
        categoryId: 'cat1',
        text: 'Budget of $5,000 in category Food will be deleted.',
        });

        // Press Navigation
        fireEvent.press(getByTestId('pre-btn'));
        expect(mockPrevBtn).toHaveBeenCalled();

        fireEvent.press(getByTestId('next-btn'));
        expect(mockNextBtn).toHaveBeenCalled();

        // Press Add More
        fireEvent.press(getByTestId('add-more-btn'));
        expect(mockAddMoreBtn).toHaveBeenCalled();

    });

    it("renders fallback text when no budget data is present", ()=>{
        const { getByTestId } = wrapper(
            <BudgetData
                headingText="Test Budget"
                buttons={mockButton}
                loading={false}
                showAddBtn={true}
                budgetData={{
                budget: {
                    _id: 'budget1',
                    categories: [],
                },
                }}
                handleEdit={jest.fn()}
                handleDelete={jest.fn()}
            />
        );

        expect(getByTestId('empty-budget-section-text')).toBeTruthy();
    });

});