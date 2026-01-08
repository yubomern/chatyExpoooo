import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setAuthData } from "../redux/authSlice";
import { API_BASE } from "../utils/api";

export default function Register({ navigation }) {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      const res = await axios.post(`${API_BASE}/api/auth/register`, { name, email, password });
      dispatch(setAuthData({ token: res.data.token, me: res.data.user }));
      navigation.replace("Main");
    } catch (err) {
      console.log(err?.response?.data || err.message);
      alert("Register failed");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Name" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Password" value={password} secureTextEntry onChangeText={setPassword} />
      <Button title="Register" onPress={register} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 12, borderRadius: 10, marginBottom: 12 }
});
