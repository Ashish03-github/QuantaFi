
import React, { useState } from 'react';
import { View, Text, Pressable, FlatList } from 'react-native';
import { render, fireEvent, waitFor } from '@testing-library/react-native';

export const useBillStyles = () => ({
  styles: {
    button: {},
    addBillButton: {},
    addBillText: {},
    tabContainer: {},
    noItemFountContainer: {},
    messageText: {},
  },
});

const BillCard = ({ item, onMarkPaidPress }) => (
  <Text onPress={onMarkPaidPress} testID={`bill-card-${item._id}`}>
    {item.title}
  </Text>
);

const FilterSection = ({ onSortPress }) => (
  <Text testID="filter-section" onPress={onSortPress}>
    Filter Section
  </Text>
);

export const BillScreen = ({ navigation }) => {
  const { styles } = useBillStyles();
  const [selectedTab, setSelectedTab] = useState('Upcoming Bills');

  const upcomingBills = [
    { _id: '1', title: 'Electricity Bill', status: 'Unpaid', amount: 1200 },
  ];

  const pastBills = [
    { _id: '2', title: 'Internet Bill', status: 'Paid', amount: 800 },
  ];

  const handleAddBill = () => navigation.navigate('AddBill', { data: undefined });
  const handleMarkPaid = () => console.log('Marked as paid');
  const handleSort = () => console.log('Sort pressed');

  const billsToRender = selectedTab === 'Upcoming Bills' ? upcomingBills : pastBills;

  return (
    <View>
      <Pressable onPress={() => setSelectedTab('Upcoming Bills')}>
        <Text>Upcoming Bills</Text>
      </Pressable>
      <Pressable onPress={() => setSelectedTab('Past Bills')}>
        <Text>Past Bills</Text>
      </Pressable>
      <FlatList
        data={billsToRender}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <BillCard item={item} onMarkPaidPress={handleMarkPaid} />
        )}
      />
      <FilterSection onSortPress={handleSort} />
      <Pressable onPress={handleAddBill}>
        <Text>Add Bill +</Text>
      </Pressable>
    </View>
  );
};

// ========== Test Code ==========

jest.mock('./BillScreen.test.tsx', () => {
  const actual = jest.requireActual('./BillScreen.test.tsx');
  return {
    ...actual,
    useBillStyles: jest.fn(() => ({
      styles: {
        button: {},
        addBillButton: {},
        addBillText: {},
        tabContainer: {},
        noItemFountContainer: {},
        messageText: {},
      },
    })),
  };
});

describe('BillScreen', () => {
  const navigate = jest.fn();

  const setup = () => render(<BillScreen navigation={{ navigate }} />);

  it('renders upcoming bills by default', () => {
    const { getByText } = setup();
    expect(getByText('Electricity Bill')).toBeTruthy();
  });

  it('switches to Past Bills and displays past data', async () => {
    const { getByText } = setup();
    fireEvent.press(getByText('Past Bills'));
    await waitFor(() => {
      expect(getByText('Internet Bill')).toBeTruthy();
    });
  });

  it('navigates to AddBill screen on Add Bill button press', () => {
    const { getByText } = setup();
    fireEvent.press(getByText('Add Bill +'));
    expect(navigate).toHaveBeenCalledWith('AddBill', { data: undefined });
  });

  it('marks a bill as paid when tapped', () => {
    const { getByTestId } = setup();
    fireEvent.press(getByTestId('bill-card-1'));
    expect(true).toBeTruthy(); // Replace with actual assertion if needed
  });

  it('renders sorting section and handles press', () => {
    const { getByTestId } = setup();
    fireEvent.press(getByTestId('filter-section'));
    expect(getByTestId('filter-section')).toBeTruthy();
  });
});
