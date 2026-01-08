import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import axios from "axios";
import { API_BASE } from "../utils/api";
import { useSelector } from "react-redux";

export default function ChatListScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const { me } = useSelector(state => state.auth);

  useEffect(() => {
    axios.get(`${API_BASE}/api/users`).then(res => {
      // show other users except me
      setUsers(res.data.filter(u => u.id !== me?.id));
    }).catch(err => console.log(err));
  }, [me]);

  const openChat = (user) => {
    const roomId = createRoomId(me.id, user.id);
    navigation.navigate("ChatRoom", { roomId, other: user });
  };

  const createRoomId = (a,b) => {
    // deterministic room id for two users
    return a < b ? `room_${a}_${b}` : `room_${b}_${a}`;
  };

  return (
    <View style={{flex:1, backgroundColor:"#fff"}}>
      <FlatList
        data={users}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <TouchableOpacity style={styles.row} onPress={() => openChat(item)}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={{flex:1, marginLeft:12}}>
              <Text style={{fontWeight:"700"}}>{item.name}</Text>
              <Text style={{color:"#666"}}>{item.email}</Text>
            </View>
            <Text style={{color:"#888", fontSize:12}}>New</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection:"row", padding:14, borderBottomWidth:0.3, borderColor:"#eee", alignItems:"center" },
  avatar: { width:55, height:55, borderRadius:28 }
});
