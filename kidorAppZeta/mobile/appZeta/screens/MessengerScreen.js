import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Image,
  StyleSheet
} from "react-native";
import axios from "axios";
import { Ionicons } from "@expo/vector-icons";

const API_BASE = "http://192.168.100.73:5000"; // replace with your backend

export default function MessageScreen({ token, me, users }) {
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const pollRef = useRef(null);
  
  const loadConv = async (a, b) => {
       
    if (!token) console.error("token not found");
    try {
    const savedToken = await AsyncStorage.getItem("userToken");
    console.log(savedToken);
      const res = await axios.get(`${API_BASE}/api/chat/conv/${a}/${b}`, {
        headers: { Authorization: "Bearer " + savedToken }
      });
      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const sendMsg = async () => {
    if (!text || !selectedUser) return;
    try {
      await axios.post(
        `${API_BASE}/api/chat/send`,
        { from: me._id, to: selectedUser._id, message: text },
        { headers: { Authorization: "Bearer " + token } }
      );
      setText("");
      loadConv(me._id, selectedUser._id);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (selectedUser) {
      loadConv(me._id, selectedUser._id);
      pollRef.current = setInterval(() => loadConv(me._id, selectedUser._id), 3000);
      return () => clearInterval(pollRef.current);
    }
  }, [selectedUser]);

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : null}>
      <View style={styles.container}>
        <View style={styles.userList}>
          <FlatList
            data={users}
            keyExtractor={(i) => i._id}
            horizontal
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => setSelectedUser(item)} style={[styles.userItem, selectedUser?._id === item._id && styles.userSelected]}>
                <Image source={{ uri: item.imageProfile }} style={styles.userImg} />
                <Text style={styles.userName}>{item.username}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        <FlatList
          data={messages}
          keyExtractor={(m) => m._id}
          renderItem={({ item }) => (
            <View style={[styles.msgContainer, item.from._id === me._id ? styles.msgRight : styles.msgLeft]}>
              <Text style={styles.msgUser}>{item.from.username}</Text>
              <Text style={styles.msgText}>{item.message}</Text>
            </View>
          )}
          contentContainerStyle={{ padding: 10 }}
          inverted
        />

        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Type a message..."
            style={styles.input}
            value={text}
            onChangeText={setText}
          />
          <TouchableOpacity onPress={sendMsg} style={styles.sendBtn}>
            <Ionicons name="send" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  userList: { paddingVertical: 10, borderBottomWidth: 1, borderColor: "#ddd" },
  userItem: { alignItems: "center", marginHorizontal: 8 },
  userSelected: { borderBottomWidth: 2, borderColor: "#4CAF50" },
  userImg: { width: 50, height: 50, borderRadius: 25 },
  userName: { fontSize: 12, marginTop: 4 },
  msgContainer: { padding: 10, borderRadius: 10, marginVertical: 4, maxWidth: "70%" },
  msgLeft: { backgroundColor: "#e0e0e0", alignSelf: "flex-start" },
  msgRight: { backgroundColor: "#4CAF50", alignSelf: "flex-end" },
  msgUser: { fontWeight: "bold", marginBottom: 2, color: "#333" },
  msgText: { color: "#000" },
  inputContainer: { flexDirection: "row", padding: 10, borderTopWidth: 1, borderColor: "#ddd" },
  input: { flex: 1, backgroundColor: "#fff", paddingHorizontal: 10, borderRadius: 20, borderWidth: 1, borderColor: "#ccc" },
  sendBtn: { backgroundColor: "#4CAF50", padding: 12, borderRadius: 25, marginLeft: 8, justifyContent: "center", alignItems: "center" },
});
