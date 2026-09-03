import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { SampleScreen } from "../screens/SampleScreen";

export type RootStackParamList = {
  SampleScreen: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const StackNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SampleScreen" component={SampleScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
