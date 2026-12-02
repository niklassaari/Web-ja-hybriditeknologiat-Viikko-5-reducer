import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';


import TaskListItem from './tasklistItem';

import React, { useState } from 'react';
import useTasklist from '../Hooks/useTasklist';


export default function TaskList() {


    const [text, setText] = useState('');
   
const {
    state,
    handleAddTask,
    handleRemoveTask,
    handleMarkTask
} = useTasklist();

const tasks = state.tasks;
   


// Funktiot (addToList, removeTask, ja  markTask)

function addToList() {
    
    if (text.trim() === '') {
        return;
    }

    const newId = state.latestId + 1;

    const newTask = {
        id: newId,
        taskName: text,
        status: false
    };

    // Lisätty hookista 
    handleAddTask(newTask);
    setText('');
}


// Renderöinti
return (
  <View>
    <TextInput
      style={formStyles.inputForm}
      value={text}
      onChangeText={setText}
      placeholder="New Task"
    />

    <Button 
        title="Save task" 
        onPress={addToList} 
    />


 {/*tasks.map luo todo listan taskit käyttöliittymään*/}
    {tasks.map(task => (
      <TaskListItem
        key={task.id}
        task={task}

        // handleRemove ja -markTask on hookista
        deleteTask={handleRemoveTask}
        toggleCompleted={handleMarkTask}

      />
    ))}

    <StatusBar style="auto" />
  </View> // Suljetaan renderöinnin koodi
);
}

const formStyles = StyleSheet.create({
  inputForm: {
    height: 40,
    alignItems: 'center',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },


});