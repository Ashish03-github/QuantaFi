import React from 'react';
import {render, fireEvent} from '@testing-library/react-native';
import { Button } from '../../../../source/components/common';
import { createMockStore } from '../../../__mocks__/mockStore';
import { Provider } from 'react-redux';
// import {ThemeProvider} from '../../../source/theme/ThemeProvider'; // adjust path if needed

// Wrapper to provide theme context
// const Wrapper = ({children}: {children: React.ReactNode}) => (
//   <ThemeProvider>{children}</ThemeProvider>
// );
const renderWithRedux = (component:React.ReactNode) =>{
  const store = createMockStore();
  return render(<Provider store={store}>{component}</Provider>);
};

describe('Button Component', () => {

  it('renders with label', () => {
    const {getByText} = renderWithRedux(<Button label="Click me" />);
    expect(getByText('Click me')).toBeTruthy();
  });

  it('calls onPress when tapped', () => {
    const onPressMock = jest.fn();
    const {getByTestId} = renderWithRedux(
      <Button label="Tap" testID="btn" onPress={onPressMock} />
    );
    fireEvent.press(getByTestId('btn'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPressMock = jest.fn();
    const {getByTestId} = renderWithRedux(
      <Button label="Disabled" testID="btn" onPress={onPressMock} disabled />
    );
    fireEvent.press(getByTestId('btn'));
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('renders with icon when icon is string', () => {
    const {getByTestId, toJSON} = renderWithRedux(
      <Button label="Icon Btn" icon="plus" testID="icon-btn" />
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('renders without gradient when withGradient is false', () => {
    const {toJSON} = renderWithRedux(
      <Button label="No Gradient" withGradient={false} />
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('applies custom containerStyle, style, and textStyle', () => {
    const {getByText} = renderWithRedux(
      <Button
        label="Styled"
        containerStyle={{margin: 10}}
        style={{backgroundColor: 'red'}}
        textStyle={{fontSize: 18}}
      />
    );
    const text = getByText('Styled');
    expect(text.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({fontSize: 18}),
      ]),
    );
  });
});
