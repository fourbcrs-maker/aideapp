import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import FillupPage from "./screens/FillupPage";
import Department from "./screens/Department";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Fillup">
        <Stack.Screen name="Fillup" component={FillupPage} options={{ title: "Fill Up" }}/>
        <Stack.Screen name="Department" component={Department} options={{ title: "Department" }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
