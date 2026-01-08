import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

export default function GamesScreen() {
  const [url, setUrl] = useState("https://aviatoor.netlify.app");
  const [showWeb, setShowWeb] = useState(false);

  if (showWeb) {
    return (
      <View style={{ flex: 1 }}>
        <Button title="Back" onPress={() => setShowWeb(false)} color="#4CAF50" />
        <WebView source={{ uri: url }} style={{ flex: 1 }} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput placeholder="Enter URL" value={url} onChangeText={setUrl} style={styles.input} />
      <Button title="Open Game/Music" onPress={() => setShowWeb(true)} color="#4CAF50" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 12, marginVertical: 10, backgroundColor: "#fff" },
});
