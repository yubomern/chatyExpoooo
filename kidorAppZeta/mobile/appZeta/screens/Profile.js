import React, { useEffect, useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import axios from "axios";

const API_BASE = "http://172.27.105.174:5000";

export default function Profile(){
  const [profile,setProfile] = useState(null);
  const [firstName,setFirstName] = useState("");
  const [lastName,setLastName] = useState("");
  const token = global.token;

  useEffect(()=> { load(); }, []);

  const load = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/users/profile`, { headers: { Authorization: "Bearer "+token }});
      setProfile(res.data); setFirstName(res.data.firstName||""); setLastName(res.data.lastName||"");
    } catch (err) { console.error(err); }
  };

  const save = async () => {
    try {
      const res = await axios.put(`${API_BASE}/api/users/profile`, { firstName, lastName }, { headers: { Authorization: "Bearer "+token }});
      setProfile(res.data); alert("Saved");
    } catch (err) { console.error(err); alert("Fail"); }
  };

  return (
    <View style={{flex:1,padding:10}}>
      <Text style={{fontWeight:"700",fontSize:18}}>Profile</Text>
      <TextInput placeholder="First name" value={firstName} onChangeText={setFirstName} style={{borderWidth:1,padding:8,marginTop:10}} />
      <TextInput placeholder="Last name" value={lastName} onChangeText={setLastName} style={{borderWidth:1,padding:8,marginTop:10}} />
      <Button title="Save" onPress={save} />
      {profile && <Text style={{marginTop:12}}>Email: {profile.email}</Text>}
    </View>
  );
}
