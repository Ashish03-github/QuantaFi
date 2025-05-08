import { createStackNavigator } from '@react-navigation/stack';
import Savings from '../../screens/Savings';
import { GoalDetails } from '../../components/pages/Savings';

const Stack = createStackNavigator();

export default function SavingsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SavingScreen" component={Savings} />
      <Stack.Screen name="GoalDetails" component={GoalDetails} />
    </Stack.Navigator>
  );
}
