import { View, Text, Pressable, StyleSheet } from 'react-native';


type Task = {
    id: number;
    taskName: string;
    status: boolean;
};

type TaskListItems = {
    task: Task;
    deleteTask: (id: number) => void;
    toggleCompleted: (id: number) => void;
};

export default function TaskListItem({
    task,
    deleteTask,
    toggleCompleted

}: TaskListItems) {

    return (
        <View style={TaskListStyles.taskStyle}>
            
            {/*Taskin otsikkoa painettaessa status vaihtuu ja punainen viiva merkitsee sen tehdyksi */}
            <Pressable 
            onPress={() => toggleCompleted(task.id)}
            style={{ flex: 1 }}
            >
                <Text style={{
                    textAlign: 'center',
                    textDecorationLine: task.status ? 'line-through' : 'none',
                    textDecorationColor: 'red',
                    fontSize: 16,
                }}>
                    {task.taskName}
                </Text>
            </Pressable>



{/*Poistonappi */}
            <Pressable
                style={TaskListStyles.buttonStyle}
                onPress={() => deleteTask(task.id)}
            >
                <Text style={TaskListStyles.buttonText}>Poista</Text>
            </Pressable>
        </View>
    );
}

// Stylesheetit
const TaskListStyles = StyleSheet.create({
    taskStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        marginBottom: 0,
        width: '90%',
        height: 80,
        borderBottomWidth: 1,

    },

    buttonStyle: {
        backgroundColor: 'red',
        padding: 10,
        borderRadius: 8,
        marginTop: 0,
        alignItems: 'right',
    },

    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 10,
    },

});