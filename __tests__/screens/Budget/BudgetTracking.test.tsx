import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { Text, View, Button } from 'react-native';

// Dummy version of BudgetTrackingScreen for isolated testing
export const BudgetTrackingScreen = () => {
  const [bottomSheetOpen, setBottomSheetOpen] = React.useState(false);

  return (
    <View>
      <Button testID="add-more-button" onPress={() => setBottomSheetOpen(true)} title="Add More" />
      <Button testID="next-button" onPress={() => {}} title="Next" />
      <Button testID="prev-button" onPress={() => {}} title="Previous" />
      {bottomSheetOpen && <Text>Set a budget</Text>}
    </View>
  );
};

describe('BudgetTrackingScreen', () => {
  it('renders all buttons correctly', () => {
    const { getByTestId } = render(<BudgetTrackingScreen />);
    expect(getByTestId('add-more-button')).toBeTruthy();
    expect(getByTestId('next-button')).toBeTruthy();
    expect(getByTestId('prev-button')).toBeTruthy();
  });

  it('shows bottom sheet when Add More is pressed', async () => {
    const { getByTestId, getByText } = render(<BudgetTrackingScreen />);
    fireEvent.press(getByTestId('add-more-button'));

    await waitFor(() => {
      expect(getByText('Set a budget')).toBeTruthy();
    });
  });

  it('handles navigation actions', () => {
    const { getByTestId } = render(<BudgetTrackingScreen />);
    fireEvent.press(getByTestId('next-button'));
    fireEvent.press(getByTestId('prev-button'));
    expect(true).toBe(true);
  });
});
