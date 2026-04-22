import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <View style={[styles.container, darkMode ? styles.darkBackground : styles.lightBackground]}>
      <Text style={[styles.text, darkMode ? styles.darkText : styles.lightText]}>
        {darkMode ? "Modo Escuro" : "Modo Claro"}
      </Text>
      <TouchableOpacity
        style={[styles.button, darkMode ? styles.darkButton : styles.lightButton]}
        onPress={toggleMode}
      >
        <Text style={[styles.buttonText, darkMode ? styles.darkButtonText : styles.lightButtonText]}>
          Mudar Modo
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  darkBackground: {
    backgroundColor: '#121212',
  },
  lightBackground: {
    backgroundColor: '#ffffff',
  },
  text: {
    fontSize: 24,
    marginBottom: 20,
  },
  darkText: {
    color: '#ffffff',
  },
  lightText: {
    color: '#121212',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  darkButton: {
    backgroundColor: '#ffffff',
  },
  lightButton: {
    backgroundColor: '#121212',
  },
  buttonText: {
    fontSize: 16,
  },
  darkButtonText: {
    color: '#121212',
  },
  lightButtonText: {
    color: '#ffffff',
  },
});