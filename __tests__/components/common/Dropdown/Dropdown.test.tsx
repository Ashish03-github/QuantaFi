import React from 'react';
import {render, fireEvent, act} from '@testing-library/react-native';
import DropdownComponent from '../../../../source/components/common/Dropdown';
import { Text } from 'react-native-gesture-handler';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

jest.useFakeTimers();

const mockData = [
  {label: 'Option 1', value: 'option1'},
  {label: 'Option 2', value: 'option2'},
];

const wrapper = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(
    <Provider store={store}>
        {component}
    </Provider>
  );
};


describe('DropdownComponent', () => {
  it('renders correctly with label and placeholder', () => {
    const {getByText} = wrapper(
      <DropdownComponent
        data={mockData}
        value=""
        placeholder="Select an option"
        label="Test Label"
        onChange={jest.fn()}
      />
    );

    expect(getByText('Test Label')).toBeTruthy();
    fireEvent.press(getByText('Select an option'));
  });

  it('calls onFocus and scrolls to top on focus', () => {
    const mockOnFocus = jest.fn();

    const {getByTestId} = wrapper(
      <DropdownComponent
        label="Test"
        value="option1"
        data={mockData}
        testID="dropdown"
        onChange={jest.fn()}
        onFocus={mockOnFocus}
        placeholder="Select an option"
      />
    );

    act(() => {
      jest.runAllTimers();
    });
    fireEvent(getByTestId('dropdown'), 'focus');
    expect(mockOnFocus).toHaveBeenCalled();
  });

  // it('calls onChange when an option is selected', async () => {
  //   const mockOnChange = jest.fn();

  //   const {getByText, findByText} = wrapper(
  //     <DropdownComponent
  //       data={mockData}
  //       value=""
  //       placeholder="Select"
  //       label="Label"
  //       onChange={mockOnChange}
  //     />
  //   );

  //   fireEvent.press(getByText('Select'));

  //   const option = await findByText('Option 2');
  //   fireEvent.press(option);

  //   expect(mockOnChange).toHaveBeenCalledWith({label: 'Option 2', value: 'option2'});
  // });

  it('renders error text when error is passed', () => {
    const {getByText} = wrapper(
      <DropdownComponent
        data={mockData}
        value=""
        error="This is an error"
        placeholder="Select"
        label="Label"
        onChange={jest.fn()}
      />
    );

    expect(getByText('This is an error')).toBeTruthy();
  });

  it('renders custom icon when renderCustomRightIcon is a string', () => {
    const {getByTestId} = wrapper(
      <DropdownComponent
        data={mockData}
        value=""
        placeholder="Select"
        label="Label"
        renderCustomRightIcon="plus"
        onChange={jest.fn()}
      />
    );

    expect(getByTestId('custom-icon')).toBeTruthy();
  });

  it('renders custom JSX icon when renderCustomRightIcon is a component', () => {
    const CustomIcon = () => <Icon testID="custom-jsx-icon" name="plus" size={20}/>;

    const {getByTestId} = wrapper(
      <DropdownComponent
        data={mockData}
        value=""
        placeholder="Select"
        label="Label"
        renderCustomRightIcon={<CustomIcon />}
        onChange={jest.fn()}
      />
    );

    expect(getByTestId('custom-jsx-icon')).toBeTruthy();
  });
});
