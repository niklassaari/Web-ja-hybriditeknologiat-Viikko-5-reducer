import React from 'react';
import { StyleSheet, Text , View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import TaskList from './Components/tasklistForm';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Opettajalle: Pistin textin värin vaihtumaan kun ne on merkitty tehdyksi. line-through taitaa olla rikki omassa versiossa</Text>
      <TaskList/>
      <StatusBar style="auto" />
    </View>
  );
}

// Stylesheetit
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    paddingTop: 50,
    alignItems: 'center',
  },
});