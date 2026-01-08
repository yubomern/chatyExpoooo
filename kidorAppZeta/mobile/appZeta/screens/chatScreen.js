import React, { useState, useCallback, useEffect } from "react";
import { GiftedChat } from "react-native-gifted-chat";
import io from "socket.io-client";

const socket = io("http://172.27.105.174:5001"); // Android emulator

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.emit("join_room", "parent-educator");

    socket.on("receive_message", (msg) => {
      setMessages((prev) => GiftedChat.append(prev, msg));
    });
  }, []);

  const onSend = useCallback((msg = []) => {
    const message = msg[0];
    socket.emit("send_message", { ...message, room: "parent-educator" });
    setMessages((prev) => GiftedChat.append(prev, message));
  }, []);

  return (
    <GiftedChat
      messages={messages}
      onSend={(msg) => onSend(msg)}
      user={{ _id: 1, name: "Parent" }}
      alwaysShowSend
    />
  );
}
