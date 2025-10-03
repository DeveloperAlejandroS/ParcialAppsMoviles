import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';


export default function HomeScreen({ navigation }: any) {
  const { darkMode } = useThemeContext();

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#000' : '#F2F2F7' }]}>
      <Text style={[styles.title, { color: darkMode ? '#fff' : '#000' }]}>
        Bienvenido al Parcial
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          darkMode ? styles.buttonDark : styles.buttonLight,
          { opacity: pressed ? 0.7 : 1 },
        ]}
        onPress={() =>
          navigation.navigate('Profile', { name: 'Alejandro Sierra Vargas' })
        }
      >
        <Text style={[styles.buttonText, { color: darkMode ? '#fff' : '#000' }]}>
          Ir al Perfil
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  buttonLight: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  buttonDark: {
    backgroundColor: 'rgba(28,28,30,0.9)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
