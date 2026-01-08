import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Dashboard() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>Welcome to Messenger Demo</Text>
      <Text style={{ marginTop: 10 }}>This is a placeholder dashboard screen.</Text>

      <TouchableOpacity
        style={{ marginTop:20, padding:10, backgroundColor:"#1877F2", borderRadius:10 }}
        onPress={() => navigation.navigate("ChatRoom", { roomId:"room_1", other:{id:"2", name:"Alice", avatar:"https://i.pravatar.cc/150?u=alice"} })}
      >
        <Text style={{color:"#fff"}}>Open Chat with Alice</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{ marginTop:10, padding:10, backgroundColor:"#34a853", borderRadius:10 }}
        onPress={() => navigation.navigate("EditProfile")}
      >
        <Text style={{color:"#fff"}}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex:1, alignItems:"center", justifyContent:"center" } });
