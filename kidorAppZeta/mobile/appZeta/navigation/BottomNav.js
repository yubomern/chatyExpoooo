import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Dashboard from "../screens/Dashboard";
import Chat from "../screens/chat";
import CalendarScreen from "../screens/calendarScreen";
import Icon from "react-native-vector-icons/MaterialIcons";
import Profile from "../screens/Profile";
import MessageScreen from "../screens/MessengerScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tabs = createBottomTabNavigator();

export default function BottomTabs(){
  return (
    <Tabs.Navigator
      screenOptions={({route})=>({
        headerRight: () => null,
        tabBarIcon: ({color,size}) => {
          let name = "home";
          if (route.name === "Dashboard") name = "dashboard";
          if (route.name === "Chat") name = "chat";
          if (route.name === "Calendar") name = "calendar-today";
          if (route.name === "Profile") name = "person";
          return <Icon name={name} size={22} color={color} />;
        }
      })}
    >
      <Tabs.Screen name="Dashboard" component={Dashboard} />
      <Tabs.Screen name="Chat" component={MessageScreen} />
      <Tabs.Screen name="Calendar" component={CalendarScreen} />
      <Tabs.Screen name="Profile" component={ProfileScreen} />
    </Tabs.Navigator>
  );
}
