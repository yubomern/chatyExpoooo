import React, { useEffect, useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet,
  useColorScheme, Image, Modal, KeyboardAvoidingView, Platform
} from 'react-native';
import io from 'socket.io-client';
import { useSelector } from 'react-redux';
import { API_BASE } from '../utils/api';
import axios from 'axios';
import EmojiSelector from 'react-native-emoji-selector';

let socket;

export default function ChatRoomScreen({ route, navigation }) {
  const { roomId, other } = route.params;
  const { token, me } = useSelector(state => state.auth);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [emojiModal, setEmojiModal] = useState(false);
  const typingTimeout = useRef(null);
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const styles = createStyles(isDark);

  const [stories, setStories] = useState([]);

  useEffect(() => {
    navigation.setOptions({
      title: other?.name,
      headerShown: true,
      headerStyle: { backgroundColor: isDark ? '#121212' : '#fff', elevation: 0 },
      headerTitleStyle: { color: isDark ? '#fff' : '#000' },
      headerLeft: () => (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {other?.avatar && <Image source={{ uri: other.avatar }} style={styles.headerAvatar} />}
          <Text style={{ color: isDark ? '#fff' : '#000', marginLeft: 8, fontWeight: '600' }}>
            {other?.name}
          </Text>
        </View>
      ),
    });

    // Load previous messages
    axios.get(`${API_BASE}/api/rooms/${roomId}/messages`)
      .then(res => setMessages(res.data.reverse()))
      .catch(err => console.log(err));

    // Load stories
    axios.get(`${API_BASE}/api/stories`)
      .then(res => setStories(res.data))
      .catch(err => console.log(err));

    // Socket connection
    socket = io(API_BASE, { transports: ['websocket'] });
    socket.on('connect', () => {
      socket.emit('authenticate', token);
      socket.emit('join', roomId);
    });

    socket.on('message', msg => {
      if (msg) setMessages(prev => [msg, ...prev]);
    });

    socket.on('typing', ({ userId, typing }) => {
      if (userId !== me?.id) setTyping(typing);
    });

    return () => socket.disconnect();
  }, []);

  const send = () => {
    if (!input.trim()) return;
    const payload = { roomId, text: input.trim(), from: me?.id, to: other?._id };
    socket.emit('message', payload);
    setMessages(prev => [
      { ...payload, _id: Date.now().toString(), createdAt: new Date() },
      ...prev,
    ]);
    setInput('');
  };

  const onChange = text => {
    setInput(text);
    if (!socket) return;
    socket.emit('typing', { roomId, userId: me?.id, typing: true });
    clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => {
      socket.emit('typing', { roomId, userId: me?.id, typing: false });
    }, 900);
  };

  const openCall = () => {
    const jitsiRoom = `room_${roomId}`;
    navigation.navigate('Jitsi', { roomName: jitsiRoom });
  };

  const addEmoji = emoji => {
    setInput(prev => prev + emoji);
    setEmojiModal(false);
  };

  const toggleEmojiModal = () => setEmojiModal(!emojiModal);

  const openStory = index => {
    navigation.navigate('StoryView', { stories, startIndex: index });
  };

  const renderItem = ({ item }) => {
    if (!item) return null;
    const fromMe = me?.id && item?.from === me.id;
    return (
      <View style={[styles.messageContainer, fromMe ? styles.msgMe : styles.msgOther]}>
        {!fromMe && other?.avatar && <Image source={{ uri: other.avatar }} style={styles.msgAvatar} />}
        <View style={[styles.msgBubble, fromMe ? styles.bubbleMe : styles.bubbleOther]}>
          <Text style={[styles.msgText, fromMe ? styles.textMe : styles.textOther]}>{item.text}</Text>
          <Text style={styles.timeText}>
            {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      
      {/* Stories Bar */}
      <TouchableOpacity
  onPress={() => navigation.navigate("CreateStory")}
  style={{ marginHorizontal: 6 }}
>
  <View
    style={{
      width: 70,
      height: 70,
      borderRadius: 35,
      backgroundColor: "#1877F2",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Text style={{ color: "#fff", fontSize: 30 }}>+</Text>
  </View>
  <Text style={{ textAlign: "center", fontSize: 12, marginTop: 4 }}>
    Add Story
  </Text>
</TouchableOpacity>

      <FlatList
        data={stories}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ paddingVertical: 10 }}
        keyExtractor={(item, index) => item._id}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => openStory(index)} style={{ marginHorizontal: 6 }}>
            <Image source={{ uri: item.image }} style={{ width: 70, height: 70, borderRadius: 35, borderWidth: 2, borderColor: '#1877F2' }} />
            <Text style={{ textAlign: 'center', fontSize: 12, marginTop: 4 }}>{item.userName}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Chat messages */}
      <FlatList
        data={messages}
        inverted
        keyExtractor={(item, index) => item._id || index.toString()}
        contentContainerStyle={{ padding: 12 }}
        renderItem={renderItem}
      />

      {typing && <Text style={styles.typing}>{other?.name || ''} is typing...</Text>}

      <Modal visible={emojiModal} transparent animationType='slide'>
        <View style={styles.emojiModalContainer}>
          <EmojiSelector onEmojiSelected={addEmoji} showSearchBar={false} />
          <TouchableOpacity style={styles.closeEmoji} onPress={toggleEmojiModal}>
            <Text style={{ color: '#fff', fontSize: 18 }}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      <View style={styles.inputRow}>
        <TextInput
          value={input}
          onChangeText={onChange}
          placeholder="Type a message..."
          placeholderTextColor={isDark ? '#aaa' : '#666'}
          style={styles.input(isDark)}
        />
        <TouchableOpacity onPress={toggleEmojiModal} style={styles.emojiBtn}>
          <Text style={{ color: '#fff', fontSize: 18 }}>😊</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={send} style={styles.sendBtn}>
          <Text style={styles.btnText}>Send</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={openCall} style={styles.callBtn}>
          <Text style={styles.btnText}>Call</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const createStyles = isDark => StyleSheet.create({
  container: { flex: 1, backgroundColor: isDark ? '#121212' : '#f2f6fb' },
  headerAvatar: { width: 36, height: 36, borderRadius: 18 },
  messageContainer: { flexDirection: 'row', marginVertical: 6, alignItems: 'flex-end' },
  msgMe: { alignSelf: 'flex-end', justifyContent: 'flex-end' },
  msgOther: { alignSelf: 'flex-start', justifyContent: 'flex-start' },
  msgAvatar: { width: 36, height: 36, borderRadius: 18, marginRight: 8 },
  msgBubble: { maxWidth: '80%', paddingVertical: 14, paddingHorizontal: 18, borderRadius: 24 },
  bubbleMe: { backgroundColor: '#1877F2', borderTopRightRadius: 6 },
  bubbleOther: { backgroundColor: isDark ? '#333' : '#eee', borderTopLeftRadius: 6 },
  msgText: { fontSize: 18 },
  textMe: { color: '#fff' },
  textOther: { color: isDark ? '#eee' : '#000' },
  timeText: { fontSize: 12, color: '#999', alignSelf: 'flex-end', marginTop: 4 },
  typing: { paddingHorizontal: 12, color: isDark ? '#aaa' : '#666', marginBottom: 6, fontStyle: 'italic' },
  inputRow: { flexDirection: 'row', padding: 12, borderTopWidth: 0.3, borderColor: isDark ? '#555' : '#ddd', alignItems: 'center' },
  input: isDark => ({ flex: 1, backgroundColor: isDark ? '#222' : '#fff', paddingVertical: 14, paddingHorizontal: 18, borderRadius: 30, fontSize: 16, color: isDark ? '#fff' : '#000' }),
  sendBtn: { backgroundColor: '#1877F2', paddingHorizontal: 20, paddingVertical: 14, borderRadius: 30, marginLeft: 6 },
  callBtn: { backgroundColor: '#34a853', paddingHorizontal: 18, paddingVertical: 14, borderRadius: 30, marginLeft: 6 },
  emojiBtn: { backgroundColor: '#ff9f00', paddingHorizontal: 16, paddingVertical: 14, borderRadius: 30, marginLeft: 6 },
  btnText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  emojiModalContainer: { flex: 1, backgroundColor: isDark ? '#222' : '#fff', justifyContent: 'flex-end' },
  closeEmoji: { backgroundColor: '#1877F2', padding: 14, alignItems: 'center' },
});
