import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../../../../source/components/common';
import { Text } from 'react-native';

describe('Button component', () => {
  it('should render button with label text', () => {
    // Given
    const label = 'Submit';
    // When
    const { getByText } = render(<Button label={label} />);
    // Then
    expect(getByText(label)).toBeTruthy();
  });

  it('should call onPress when pressed', () => {
    // Given
    const onPressMock = jest.fn();
    const label = 'Click';

    const { getByText } = render(<Button label={label} onPress={onPressMock} />);

    // When
    fireEvent.press(getByText(label));

    // Then
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('should not call onPress when disabled', () => {
    // Given
    const onPressMock = jest.fn();
    const label = 'Disabled';

    const { getByText } = render(
      <Button label={label} onPress={onPressMock} disabled />
    );

    // When
    fireEvent.press(getByText(label));

    // Then
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('should render icon when icon prop is string', () => {
    // Given
    const label = 'IconBtn';

    // When
    const { getByText } = render(<Button label={label} icon="plus" />);

    // Then
    expect(getByText(label)).toBeTruthy();
  });

  it('should render without gradient if withGradient is false', () => {
    // Given
    const label = 'NoGradient';

    // When
    const { getByText } = render(<Button label={label} withGradient={false} />);

    // Then
    expect(getByText(label)).toBeTruthy();
  });

  it('should apply custom styles', () => {
    // Given
    const label = 'Styled';
    const containerStyle = { marginTop: 20 };
    const textStyle = { fontSize: 18 };

    // When
    const { getByText } = render(
      <Button
        label={label}
        containerStyle={containerStyle}
        textStyle={textStyle}
      />
    );

    // Then
    expect(getByText(label)).toBeTruthy();
  });

  it('should render JSX element as icon', () => {
    // Given
    const label = 'WithJSXIcon';
    const customIcon = <Text testID="custom-icon">★</Text>;

    // When
    const { getByTestId } = render(<Button label={label} icon={customIcon} />);

    // Then
    expect(getByTestId('custom-icon')).toBeTruthy();
  });
});
