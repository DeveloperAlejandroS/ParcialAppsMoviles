import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { ThemeProvider, useThemeContext } from './src/context/ThemeContext';
import StackNavigator from './src/navigation/StackNavigator';

function RootNavigator() {
  const { navigationTheme } = useThemeContext();

  return (
    <NavigationContainer theme={navigationTheme}>
      <StackNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}
