import "react-native-gesture-handler";

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { enableScreens } from "react-native-screens";

import AuthStack from "./navigation/AuthStack";
import MainDrawer from "./navigation/MainDrawer";
import StoryView from "./screens/StoryView";

enableScreens();

const Stack = createStackNavigator();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Auth"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Auth" component={AuthStack} />
          <Stack.Screen name="Main" component={MainDrawer} />
        <Stack.Screen name="StoryView" component={StoryView} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
