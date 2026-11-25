import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

import React, { useState, useEffect } from 'react';

import TaskListItem from './tasklistItem';


import AsyncStorage from '@react-native-async-storage/async-storage';


export default function TaskList() {

type Task = {
    id: number;
    taskName: string;
    status: boolean;
};


    const [tasks, setNewTask] = useState<Task[]>([]);
    const [text, setText] = useState('');

    // Tallennetaa ns. viimeisimmän ID joka noudetaan käynnistäessä
    const [latestId, setLatestId] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(false);


// AsyncStorage koodi

    // Noutaa aiemmat Todo taskit puhelimen muistista
useEffect(() => {
    async function loadTasks() {
        try {
            
            //await AsyncStorage.clear(); 
            // Tyhjentää tallennustilan, testauskoodia

            
            const saved = await AsyncStorage.getItem('tasks');
            const savedId = await AsyncStorage.getItem('latestId');


            if (saved !== null) {
                const loadedTasks: Task[] = JSON.parse(saved);
                setNewTask(loadedTasks);
            }

                // Päivitetään ID-laskuri
            if (savedId !== null) {
                setLatestId(Number(savedId));
            }


        } catch (error) {
            console.log('Todo listaa ei löytynyt', error);
        } finally {
            setLoading(true);
        }
    }

    loadTasks();
}, []);


// Tallennetaan tehtävät
useEffect(() => {
    async function saveTasks() {
        try {
            await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
            await AsyncStorage.setItem('latestId', latestId.toString());
        } catch (error) {
            console.log('Taskin tallentaminen ei onnistunut', error);
        }
    }

    if (loading) {
        saveTasks();
    }
}, [tasks, latestId, loading]);

// AsyncStorage koodi loppuu


// Loput funktiot (addToList, removeTask, ja  markTask)

function addToList() {
    
    if (text.trim() === '') {
        return;
    }
    
    const newId = latestId + 1;

    const newTask = {
        id: newId,
        taskName: text,
        status: false
    };

    setLatestId(newId);
    setNewTask([...tasks, newTask]);
    setText('');
}

// Tehtävänanto ei tainnut vaatia tätä? Tekaisin silti koska oli id:eiden kanssa hankaluuksia
function removeTask(id: number) {
    setNewTask(tasks.filter((task) => task.id !== id));
}

// Merkitsee tehtävän tehdyksi tai toisinpäin (status)
function markTask(id: number) {
    setNewTask(tasks.map(task => (task.id === id ? { ...task, status: !task.status } : task)));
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
        deleteTask={removeTask}
        toggleCompleted={markTask}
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