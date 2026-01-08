import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import axios from "axios";

const API_BASE = "http://192.168.100.73:5000";

export default function ChildActivity(){
  const [childId, setChildId] = useState("");
  const [activity, setActivity] = useState(null);
  const token = global.token;

  const load = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/children/${childId}/activity`, { headers: { Authorization: "Bearer "+token }});
      setActivity(res.data);
    } catch (err) { console.error(err); alert("fail"); }
  };

  return (
    <View style={{flex:1,padding:10}}>
      <TextInput placeholder="Child ID" value={childId} onChangeText={setChildId} style={{borderWidth:1,padding:8}} />
      <Button title="Load activity" onPress={load} />
      {activity && (
        <View style={{marginTop:10}}>
          <Text style={{fontWeight:"700"}}>{activity.name} ({activity.age}y)</Text>
          <Text>Level: {activity.level}</Text>
          <Text>Score: {activity.score}</Text>
          <Text>Game: {activity.game_score}</Text>
          <Text>Quiz: {activity.quiz_score}</Text>
        </View>
      )}
    </View>
  );
}
