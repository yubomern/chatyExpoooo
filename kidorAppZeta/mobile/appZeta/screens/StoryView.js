import React, { useEffect, useState, useRef } from "react";
import { View, Image, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useColorScheme } from "react-native";

const { width, height } = Dimensions.get("window");

export default function StoryView({ route, navigation }) {
  const { stories, startIndex } = route.params;
  const [currentIndex, setCurrentIndex] = useState(startIndex || 0);
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const timerRef = useRef(null);

  useEffect(() => {
    startTimer();
    return () => clearTimeout(timerRef.current);
  }, [currentIndex]);

  const startTimer = () => {
    timerRef.current = setTimeout(() => nextStory(), 4000);
  };

  const nextStory = () => {
    clearTimeout(timerRef.current);
    if (currentIndex < stories.length - 1) setCurrentIndex(currentIndex + 1);
    else navigation.goBack();
  };

  const prevStory = () => {
    clearTimeout(timerRef.current);
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
    else navigation.goBack();
  };

  const story = stories[currentIndex];

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#000" : "#fff" }]}>
      <Image source={{ uri: `http://YOUR_SERVER_IP:5000/${story.image}` }} style={styles.image} resizeMode="cover" />
      <View style={styles.header}>
        <Image source={{ uri: story.avatar }} style={styles.avatar} />
        <Text style={[styles.name, { color: isDark ? "#fff" : "#000" }]}>{story.userName}</Text>
      </View>
      <View style={styles.progressContainer}>
        {stories.map((s, i) => (
          <View key={i} style={[styles.progress, { flex: 1, backgroundColor: i <= currentIndex ? "#fff" : "rgba(255,255,255,0.3)" }]} />
        ))}
      </View>
      <View style={styles.tapContainer}>
        <TouchableOpacity style={{ flex: 1 }} onPress={prevStory} />
        <TouchableOpacity style={{ flex: 1 }} onPress={nextStory} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width, height },
  header: { position: "absolute", top: 50, left: 20, flexDirection: "row", alignItems: "center" },
  avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
  name: { fontWeight: "bold", fontSize: 16 },
  progressContainer: { position: "absolute", top: 30, left: 10, right: 10, flexDirection: "row", height: 3 },
  progress: { marginHorizontal: 2, borderRadius: 2 },
  tapContainer: { position: "absolute", width, height, flexDirection: "row" },
});
