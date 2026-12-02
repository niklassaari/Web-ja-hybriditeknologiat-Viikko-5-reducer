import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';


import TaskListItem from './tasklistItem';

import React, { useState } from 'react';
import useTasklist from '../Hooks/useTasklist';

// Vanhat importit
//import { Task } from '../Hooks/useTasklist';
//import AsyncStorage from '@react-native-async-storage/async-storage';


export default function TaskList() {


// Vanhat tilamuuttujat 
    //const [loading, setLoading] = useState<boolean>(false);
    //const [tasks, setNewTask] = useState<Task[]>([]);

// Tallennetaa ns. viimeisimmän ID joka noudetaan käynnistäessä
    //const [latestId, setLatestId] = useState<number>(0);




    // textin useState jää tänne, latestId ja tasks menee reduceriin
    // loading poistetaan koska sitä ei enään käytetä
    const [text, setText] = useState('');
   
const {
    state,
    handleAddTask,
    handleRemoveTask,
    handleMarkTask
} = useTasklist();

const tasks = state.tasks;
   

// VANHA KOODI

// useTasklist hook hoitaa nämä
/*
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
*/
// VANHA KOODI LOPPUU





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

    // Vanhat statet
    //setLatestId(newId);
    //setNewTask([...tasks, newTask]);


    // Lisätty hookista 
    handleAddTask(newTask);
    setText('');
}


// mark- ja removeTask funktiot siirretty hookkiin
/*
// Tehtävänanto ei tainnut vaatia tätä? Tekaisin silti koska oli id:eiden kanssa hankaluuksia
function removeTask(id: number) {
    setNewTask(tasks.filter((task) => task.id !== id));
}

// Merkitsee tehtävän tehdyksi tai toisinpäin (status)
function markTask(id: number) {
    setNewTask(tasks.map(task => (task.id === id ? { ...task, status: !task.status } : task)));
}
*/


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

        // handleRemove ja -markTask on hookista, kommenteissa on vanhat funktiokutsut
        //deleteTask={removeTask}
        //toggleCompleted={markTask}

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