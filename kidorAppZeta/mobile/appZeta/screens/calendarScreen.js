import React, { useState, useEffect } from "react";
import { View, Text, Button, TextInput, FlatList } from "react-native";
import { Calendar } from "react-native-calendars";
import axios from "axios";

const API_BASE = "http://192.168.100.73:5000";

export default function CalendarScreen({ route, navigation }) {
  const [selected, setSelected] = useState("");
  const [events, setEvents] = useState([]);
  const [title, setTitle] = useState("");
  const token = global.token;

  useEffect(()=> { fetchEvents(); }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/events`, { headers: { Authorization: "Bearer "+token }});
      setEvents(res.data || []);
    } catch (err) { console.error(err); }
  };

  const createEvent = async () => {
    if(!title || !selected) return alert("title & date");
    try {
      await axios.post(`${API_BASE}/api/events`, { title, date: selected }, { headers: { Authorization: "Bearer "+token }});
      setTitle(""); fetchEvents();
    } catch (err) { console.error(err); }
  };

  const marked = {};
  events.forEach(ev => { marked[ev.date] = { marked: true }; });

  return (
    <View style={{flex:1}}>
      <Calendar onDayPress={(d)=> setSelected(d.dateString)} markedDates={{ ...marked, [selected]: { selected: true, selectedColor: "#3b82f6" } }} />
      <View style={{padding:10}}>
        <Text style={{fontWeight:"600", marginBottom:6}}>New Event on {selected || "select a date"}</Text>
        <TextInput placeholder="Event title" value={title} onChangeText={setTitle} style={{borderWidth:1,padding:8, marginBottom:6}} />
        <Button title="Create Event" onPress={createEvent} />
      </View>

      <FlatList data={events} keyExtractor={e=>e._id} renderItem={({item})=>(
        <View style={{padding:10,borderBottomWidth:1}}>
          <Text style={{fontWeight:"600"}}>{item.title} — {item.date}</Text>
          <Text>{item.description}</Text>
        </View>
      )} />
    </View>
  );
}
