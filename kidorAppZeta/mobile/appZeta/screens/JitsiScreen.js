import React from "react";
import { View, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function JitsiScreen({ route }) {
  const { roomName } = route.params;
  // simple embed using meet.jit.si
  const url = `https://meet.jit.si/${roomName}#userInfo.displayName="${encodeURIComponent("Guest")}"`;

  return (
    <View style={{flex:1}}>
      <WebView source={{ uri: url }} style={{ flex:1 }} />
    </View>
  );
}
