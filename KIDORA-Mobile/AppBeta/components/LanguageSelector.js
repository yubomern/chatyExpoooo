import React, { useState, useMemo } from "react";
import { View, Image, TouchableOpacity, StyleSheet, Modal } from "react-native";

// Define flag mappings at the top to avoid require() issues
const FLAGS = {
  en: require("../assets/flags/en.png"),
  fr: require("../assets/flags/fr.png"),
  ar: require("../assets/flags/ar.png"),
};

export default function LanguageSelector({ onLanguageChange, initialLanguage = "en" }) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState({
    code: initialLanguage,
    flag: FLAGS[initialLanguage] || FLAGS.en,
  });

  const languages = useMemo(() => [
    { code: "en", flag: FLAGS.en },
    { code: "fr", flag: FLAGS.fr },
    { code: "ar", flag: FLAGS.ar },
  ], []);

  // Filter out the currently selected language
  const availableLanguages = languages.filter((lang) => lang.code !== language.code);

  const handleLanguageSelect = (lang) => {
    setLanguage(lang);
    setOpen(false);
    // Notify parent component about language change
    if (onLanguageChange) {
      onLanguageChange(lang.code);
    }
  };

  return (
    <View>
      {/* Selected Flag Only */}
      <TouchableOpacity style={styles.selected} onPress={() => setOpen(true)}>
        <Image source={language.flag} style={styles.flag} />
      </TouchableOpacity>

      {/* Dropdown Modal */}
      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setOpen(false)}
        >
          <View style={styles.dropdown}>
            {availableLanguages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={styles.option}
                onPress={() => handleLanguageSelect(lang)}
              >
                <Image source={lang.flag} style={styles.flag} />
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  selected: {
    padding: 4,
    borderRadius: 6,
    backgroundColor: "#fbf7ff",
    justifyContent: "center",
    alignItems: "center",
  },
  flag: {
    width: 28,
    height: 20,
    borderRadius: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.1)",
    justifyContent: "flex-start",
    alignItems: "flex-end",
    paddingTop: 50,
    paddingRight: 15,
  },
  dropdown: {
    backgroundColor: "#fbf7ff",
    borderRadius: 8,
    padding: 4,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  option: {
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
});