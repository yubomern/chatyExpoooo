import React, { useState } from "react";
import { View, TextInput, Button, Text, StyleSheet, TouchableOpacity } from "react-native";
import api, { API_BASE } from "../utils/api";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setAuthData } from "../redux/authSlice";

export default function Login({ navigation }) {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {
    try {
      const res = await axios.post(`${API_BASE}/api/auth/login`, { email, password });
      dispatch(setAuthData({ token: res.data.token, me: res.data.user }));
      navigation.replace("Main");
    } catch (err) {
      console.log(err?.response?.data || err.message);
      alert("Login failed: " + (err?.response?.data?.error || err.message));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messenger Demo</Text>
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      <Button title="Login" onPress={loginUser} />
      <TouchableOpacity onPress={() => navigation.navigate("Register")} style={{ marginTop: 12 }}>
        <Text style={{ color: "#1877F2" }}>Create account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 12, borderRadius: 10, marginBottom: 12 }
});
