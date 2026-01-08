import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import ChatListScreen from "../screens/ChatListScreen";
import ChatRoomScreen from "../screens/ChatRoomScreen";
import JitsiScreen from "../screens/JitsiScreen";
import StoryView from "../screens/StoryView";
import CreateStoryScreen from "../screens/CreateStoryScreen";

const Stack = createStackNavigator();

export default function ChatStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ChatList" component={ChatListScreen} options={{ title: "Messages" }} />
      <Stack.Screen name="ChatRoom" component={ChatRoomScreen} options={{ headerShown: true }} />
      <Stack.Screen name="StoryView" component={StoryView} options={{ headerShown: false }} />
    <Stack.Screen name="CreateStory" component={CreateStoryScreen} />
      <Stack.Screen name="Jitsi" component={JitsiScreen} options={{ headerShown: true }} />
    </Stack.Navigator>
  );
}
