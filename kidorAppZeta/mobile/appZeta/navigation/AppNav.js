import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";

import Login from "../screens/Login";
import Register from "../screens/Register";
import ChatScreen from "../screens/ChatScreen";
import VideoCall from "../screens/VideoCall";
import CalendarScreen from "../screens/CalendarScreen";
import Dashboard from "../screens/Dashboard";
import StoryView from "../screens/StoryView";

const Stack = createStackNavigator();
const Tabs = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function TabMenu() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen name="Dashboard" component={Dashboard} />
      <Tabs.Screen name="Chat" component={ChatScreen} />
      <Tabs.Screen name="Calendar" component={CalendarScreen} />

    </Tabs.Navigator>
  );
}

function DrawerMenu() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Home" component={TabMenu} />
      <Drawer.Screen name="Video Call" component={VideoCall} />
    </Drawer.Navigator>
  );
}

export default function AppNav() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Register" component={Register} />
         <Stack.Screen name="StoryView" component={StoryView} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={DrawerMenu} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
