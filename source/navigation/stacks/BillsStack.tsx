import { createStackNavigator } from '@react-navigation/stack';
import BillScreen from '../../screens/BillScreen';
import AddBills from '../../components/pages/Bills/AddBills';

const Stack = createStackNavigator();

export default function BillsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BillsScreen" component={BillScreen} />
      <Stack.Screen name="AddBill" component={AddBills} />
    </Stack.Navigator>
  );
}
