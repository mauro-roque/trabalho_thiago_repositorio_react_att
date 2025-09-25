import * as React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// --- Telas das Tabs ---
function Tab1Screen() {
  return (
    <View style={styles.container}>
      <Text style={styles.tabText}>📑 Tab 1</Text>
    </View>
  );
}

function Tab2Screen() {
  return (
    <View style={styles.container}>
      <Text style={styles.tabText}>📑 Tab 2</Text>
    </View>
  );
}

// --- Tab Navigator ---
const Tab = createBottomTabNavigator();
function MainTabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Tab1" component={Tab1Screen} />
      <Tab.Screen name="Tab2" component={Tab2Screen} />
    </Tab.Navigator>
  );
}

// --- Estilos ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5', // cor de fundo original
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  tabText: {
    fontSize: 24,
    margin: 20,
    textAlign: 'center',
    color: '#6200ee',
  },
});

// --- App ---
export default function App() {
  return (
    <NavigationContainer>
      <MainTabNavigator />
    </NavigationContainer>
  );
}
