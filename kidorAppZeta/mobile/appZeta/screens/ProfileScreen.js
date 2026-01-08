import React from "react";
import { View, Text, Button } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { clearAuth } from "../redux/authSlice";

export default function ProfileScreen({ navigation }) {
  const { me } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  return (
    <View style={{flex:1, padding:20}}>
      <Text style={{fontSize:20, fontWeight:"700"}}>{me?.name}</Text>
      <Text style={{marginTop:6}}>{me?.email}</Text>
      <View style={{marginTop:20}}>
        <Button title="Logout" onPress={() => { dispatch(clearAuth()); navigation.replace("Auth"); }} />
      </View>
    </View>
  );
}
