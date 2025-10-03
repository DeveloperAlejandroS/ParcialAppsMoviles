import React from 'react';
import { Image, StyleSheet, Switch, Text, View } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';


export default function ProfileScreen() {
  const { darkMode, toggleTheme } = useThemeContext();

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#000' : '#F2F2F7' }]}>
      {/* Foto circular */}
      <Image
        source={{ uri: 'https://avatars.githubusercontent.com/u/108769198?v=4' }}
        style={styles.avatar}
      />

      {/* Tarjeta con campos */}
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <View style={styles.row}>
          <Text style={[styles.label, darkMode && styles.labelDark]}>Nombre</Text>
          <Text style={[styles.value, darkMode && styles.valueDark]}>Alejandro Sierra Vargas</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.row}>
          <Text style={[styles.label, darkMode && styles.labelDark]}>Carrera</Text>
          <Text style={[styles.value, darkMode && styles.valueDark]}>Ingeniería de Sistemas</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.row}>
          <Text style={[styles.label, darkMode && styles.labelDark]}>Código</Text>
          <Text style={[styles.value, darkMode && styles.valueDark]}>134044</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.row}>
          <Text style={[styles.label, darkMode && styles.labelDark]}>Facultad</Text>
          <Text style={[styles.value, darkMode && styles.valueDark]}>Ingeniería</Text>
        </View>
        <View style={styles.separator} />
        <View style={styles.row}>
          <Text style={[styles.label, darkMode && styles.labelDark]}>Correo</Text>
          <Text style={[styles.value, darkMode && styles.valueDark]}>alejandrosi.vargas@ecci.edu.co</Text>
        </View>
      </View>

      {/* Switch para alternar tema */}
      <View style={[styles.card, darkMode && styles.cardDark]}>
        <View style={styles.row}>
          <Text style={[styles.label, darkMode && styles.labelDark]}>Modo Oscuro</Text>
          <Switch
            trackColor={{ false: '#ccc', true: '#34C759' }}
            thumbColor="#fff"
            ios_backgroundColor="#ccc"
            onValueChange={toggleTheme}
            value={darkMode}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  changeText: {
    color: '#007AFF',
    fontWeight: '500',
    marginBottom: 30,
  },

  card: {
    width: '90%',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  cardDark: {
    backgroundColor: 'rgba(28,28,30,0.9)',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  value: {
    fontSize: 16,
    color: '#555',
  },
  labelDark: { color: '#fff' },
  valueDark: { color: '#d1d5db' },

  separator: {
    height: 1,
    backgroundColor: '#e5e5ea2f',
    marginVertical: 5,
  },
});
