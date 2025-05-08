import { createStackNavigator } from '@react-navigation/stack';
import DebtManagement from '../../screens/DebtManagement';
import AddDebt from '../../components/pages/Debt/AddDebt';

const Stack = createStackNavigator();

export default function DebtStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DebtScreen" component={DebtManagement} />
      <Stack.Screen name="AddDebt" component={AddDebt} />
    </Stack.Navigator>
  );
}
