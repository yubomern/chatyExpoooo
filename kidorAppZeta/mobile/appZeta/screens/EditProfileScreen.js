import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import * as ImagePicker from "expo-image-picker";
import { updateProfile } from "../store";
import axios from "axios";
import { API_BASE } from "../utils/api";

export default function EditProfileScreen({ navigation }) {
  const dispatch = useDispatch();
  const { me, token } = useSelector(state => state.auth);

  const [name, setName] = useState(me.name);
  const [email, setEmail] = useState(me.email);
  const [avatar, setAvatar] = useState(me.avatar);

  const pickAvatar = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, quality:0.5 });
    if (!result.cancelled) setAvatar(result.uri);
  };

  const saveProfile = async () => {
    try {
      const res = await axios.put(`${API_BASE}/api/users/${me.id}`, { name, avatar }, { headers:{ Authorization:`Bearer ${token}` } });
      dispatch(updateProfile(res.data.user));
      Alert.alert("Success", "Profile updated!");
      navigation.goBack();
    } catch(err) {
      Alert.alert("Error", "Failed to update profile");
      console.log(err);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={pickAvatar}>
        {avatar ? <Image source={{ uri: avatar }} style={styles.avatar} /> :
          <View style={[styles.avatar, {backgroundColor:"#888", justifyContent:"center", alignItems:"center"}]}>
            <Text style={{color:"#fff", fontSize:24}}>{name[0]}</Text>
          </View>}
      </TouchableOpacity>

      <TextInput value={name} onChangeText={setName} placeholder="Name" style={styles.input} />
      <TextInput value={email} editable={false} style={[styles.input, {backgroundColor:"#ddd"}]} />

      <TouchableOpacity style={styles.saveBtn} onPress={saveProfile}>
        <Text style={{color:"#fff"}}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, alignItems:"center", padding:20 },
  avatar:{ width:100, height:100, borderRadius:50, marginVertical:20 },
  input:{ width:"100%", padding:10, borderWidth:1, borderColor:"#ccc", borderRadius:10, marginVertical:10 },
  saveBtn:{ padding:12, backgroundColor:"#1877F2", borderRadius:10, marginTop:20, width:"100%", alignItems:"center" }
});
