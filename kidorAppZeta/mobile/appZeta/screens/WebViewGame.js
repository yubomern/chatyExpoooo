import React from "react";
import { View } from "react-native";
import { WebView } from "react-native-webview";

export default function WebViewGame({ route }) {
  const url = route.params?.url || "https://aviatoor.netlify.app";
  return <WebView source={{ uri: url }} style={{flex:1}} />;
}
