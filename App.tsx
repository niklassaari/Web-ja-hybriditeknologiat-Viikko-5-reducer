import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import TaskList from './Components/tasklistForm';

export default function App() {
  return (
    <View style={styles.container}>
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