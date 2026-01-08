import React from "react";
import { View, Text, Button } from "react-native";

export default function Settings({ navigation }) {
  return (
    <View style={{flex:1,padding:20}}>
      <Text style={{fontSize:18,fontWeight:"700"}}>Settings</Text>
      <Button title="Edit profile" onPress={() => navigation.navigate("Profile")} />
    </View>
  );
}
