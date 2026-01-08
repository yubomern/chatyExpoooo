import React, { useState, useEffect } from "react";
import { View, Text, FlatList, TextInput, Button, TouchableOpacity } from "react-native";
import axios from "axios";

const API_BASE = "http://192.168.100.73:5000";

export default function Chat({ navigation }) {
  const [users, setUsers] = useState([]);
  const [selected,setSelected] = useState(null);
  const [msg, setMsg] = useState("");
  const [conv, setConv] = useState([]);
  const token = global.token;
  const me = global.me;

  useEffect(()=> {
    getUsers();
  }, []);

  const getUsers = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/parents`, { headers: { Authorization: "Bearer "+token }});
      setUsers(res.data || []);
    } catch (err) { console.error(err); }
  };

  const openConv = async (user) => {
    setSelected(user);
    const res = await axios.get(`${API_BASE}/api/chat/conv/${me.id || me._id}/${user._id}`, { headers: { Authorization: "Bearer "+token }});
    setConv(res.data || []);
  };

  const send = async () => {
    if(!selected) return alert("select user");
    await axios.post(`${API_BASE}/api/chat/send`, { from: me.id || me._id, to: selected._id, message: msg }, { headers: { Authorization: "Bearer "+token }});
    const res = await axios.get(`${API_BASE}/api/chat/conv/${me.id || me._id}/${selected._id}`, { headers: { Authorization: "Bearer "+token }});
    setConv(res.data || []);
    setMsg("");
  };

  return (
    <View style={{flex:1,flexDirection:"row"}}>
      <View style={{width:140,borderRightWidth:1}}>
        <FlatList data={users} keyExtractor={u=>u._id} renderItem={({item})=>(
          <TouchableOpacity onPress={()=> openConv(item)} style={{padding:10,borderBottomWidth:1}}>
            <Text>{item.username}</Text>
          </TouchableOpacity>
        )} />
      </View>

      <View style={{flex:1,padding:10}}>
        <Text style={{fontWeight:"bold"}}>{selected?.username || "Select user"}</Text>
        <FlatList data={conv} keyExtractor={m=>m._id} renderItem={({item})=>(
          <View style={{alignSelf: item.from._id === (me.id||me._id) ? "flex-end":"flex-start", background:"#eee", marginVertical:6, padding:8, borderRadius:8}}>
            <Text>{item.message}</Text>
          </View>
        )} style={{flex:1}} />

        <View style={{flexDirection:"row",alignItems:"center"}}>
          <TextInput value={msg} onChangeText={setMsg} style={{flex:1,borderWidth:1,padding:8}} placeholder="Message" />
          <Button title="Send" onPress={send} />
        </View>
      </View>
    </View>
  );
}
