import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import BottomTabs from "./MainTabs";
import Settings from "../screens/Settings";

const Drawer = createDrawerNavigator();

export default function MainDrawer() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="HomeTabs" component={BottomTabs} options={{ title: "Home" }} />
      <Drawer.Screen name="Settings" component={Settings} />
      
    </Drawer.Navigator>
  );
}
