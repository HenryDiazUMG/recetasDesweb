import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CategoriesScreen from "./screens/CategoriesScreen";
import MealsScreen from "./screens/MealsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Categories" 
          component={CategoriesScreen} 
          options={{ title: "Categorías de Recetas" }} 
        />
        <Stack.Screen 
          name="Meals" 
          component={MealsScreen} 
          options={({ route }) => ({ title: route.params.category })} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
