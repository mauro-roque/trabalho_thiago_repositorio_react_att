import * as React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

// --- Telas Drawer ---
function DrawerHomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📂 Drawer Home</Text>
    </View>
  );
}

function DrawerSettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚙️ Drawer Settings</Text>
    </View>
  );
}

// --- Drawer Navigator ---
const Drawer = createDrawerNavigator();
function MainDrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="DrawerHome" component={DrawerHomeScreen} />
      <Drawer.Screen name="DrawerSettings" component={DrawerSettingsScreen} />
    </Drawer.Navigator>
  );
}

// --- Estilos ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6200ee',
    textAlign: 'center',
  },
});

// --- App ---
export default function App() {
  return (
    <NavigationContainer>
      <MainDrawerNavigator />
    </NavigationContainer>
  );
}
