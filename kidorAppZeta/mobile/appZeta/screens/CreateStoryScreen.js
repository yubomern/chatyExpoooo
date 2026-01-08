import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert, Platform } from "react-native";
import * as ImagePicker from "expo-image-picker";

const API_BASE = "http://172.27.105.174:5001/api"; // replace with your backend

export default function CreateStoryScreen({ navigation }) {
  const [image, setImage] = useState(null);

  // Pick image from library
  const pickImage = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        Alert.alert("Permission requise", "Autorise l’accès aux photos.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets?.length > 0) {
        setImage(result.assets[0].uri);
      }
    } catch (err) {
      console.log("Pick image error:", err);
    }
  };

  // Upload story to backend
  const uploadStory = async () => {
    if (!image) {
      Alert.alert("Erreur", "Sélectionne une image d’abord.");
      return;
    }

    try {
      const formData = new FormData();

      // For iOS, uri must start with "file://"
      const localUri = Platform.OS === "ios" ? image.replace("file://", "") : image;

      formData.append("image", {
        uri: localUri,
        name: "story.jpg",
        type: "image/jpeg",
      });

      formData.append("userId", "12345"); // replace with logged-in user id
      formData.append("userName", "Ayoub"); // replace with logged-in username
      formData.append("avatar", "https://i.pravatar.cc/150?u=12345"); // replace with avatar URL

      const response = await fetch(`${API_BASE}/stories`, {
        method: "POST",
        body: formData,
     /*   headers: {
          "Content-Type": "multipart/form-data",
        },*/
      });

      const data = await response.json();
      if (response.ok) {
        Alert.alert("✔ Story ajoutée !");
        navigation.goBack();
      } else {
        console.log("Upload failed:", data);
        Alert.alert("Erreur", data.message || "Upload failed");
      }
    } catch (err) {
      console.log("Upload error:", err);
      Alert.alert("Erreur", "Problème lors de l'envoi de la story");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Créer une Story</Text>

      <TouchableOpacity style={styles.pickBtn} onPress={pickImage}>
        <Text style={styles.pickText}>Choisir une image</Text>
      </TouchableOpacity>

      {image && <Image source={{ uri: image }} style={styles.preview} />}

      <TouchableOpacity style={styles.uploadBtn} onPress={uploadStory}>
        <Text style={styles.uploadText}>Publier la Story</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: "center", backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  pickBtn: { backgroundColor: "#1877F2", padding: 15, borderRadius: 10, marginBottom: 20 },
  pickText: { color: "#fff", fontSize: 16 },
  preview: { width: 250, height: 250, borderRadius: 15, marginVertical: 20 },
  uploadBtn: { backgroundColor: "green", padding: 15, borderRadius: 10, marginTop: 10 },
  uploadText: { color: "#fff", fontSize: 16 },
});
