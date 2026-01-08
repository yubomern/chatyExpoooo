import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialIcons";

import Dashboard from "../screens/Dashboard";
import ChatStack from "./ChatStack";
import CalendarScreen from "../screens/calendarScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tabs = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#1877F2", // Messenger blue
        tabBarStyle: { height: 60, paddingTop: 5 },
        tabBarIcon: ({ color, size }) => {
          let icon = "home";
          if (route.name === "Chats") icon = "chat";
          if (route.name === "Calendar") icon = "calendar-today";
          if (route.name === "Profile") icon = "person";
          return <Icon name={icon} size={26} color={color} />;
        },
      })}
    >
      <Tabs.Screen name="Dashboard" component={Dashboard} />
      <Tabs.Screen name="Chats" component={ChatStack} />
      <Tabs.Screen name="Calendar" component={CalendarScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}
