import { useReducer } from 'react';


// Määritellään Taskin sisältö
export type Task = {
    id: number;
    taskName: string;
    status: boolean;
};

type State = {
    tasks: Task[];
    latestId: number;
}

// Määritellään eri toiminnot 
// addTaskiin menee Task, remove- ja markTask vaatii pelkän ID:n
type Action =
    | { type: 'addTask'; payload: Task }
    | { type: 'removeTask'; id: number }
    | { type: 'markTask'; id: number };



/*
const initialState: State = {
tasks: [
{ id: 1, taskName: 'Testi 1', status: false },
{ id: 2, taskName: 'Testi 2', status: false },
{ id: 3, taskName: 'Testi 3', status: true },
],
latestId: 3,
};
*/


const reducer = (state: State, action: Action): State => {

    switch (action.type) {

        case 'addTask':
            
        // tarkistaa löytyykö samannimistä taskiä listasta
            // some eikä has, koska some käy array:n läpi 
            if (state.tasks.some(task => task.taskName === action.payload.taskName)) {
                return state;
            }

            return {
                ...state,
                tasks: [...state.tasks, action.payload],
                latestId: action.payload.id
            };

        case 'removeTask':
            return {
                ...state,
                tasks: state.tasks.filter(task => task.id !== action.id)
            };

        case 'markTask':
            return {
                ...state,
                tasks: state.tasks.map(task => task.id === action.id
                    ? { ...task, status: !task.status }
                    : task
                ),
            };

        default:
            return state;
    }
};





// useTasklist hook

export function useTasklist() {

    //testikoodia
    //const [state, dispatch] = useReducer(reducer, initialState);


    const [state, dispatch] = useReducer(reducer, { tasks: [], latestId: 0 });


    // Tässä määritellään hookin funktiot joita käytetään tasklistFormin puolella
    const handleAddTask = (task: Task) => {
        dispatch({ type: 'addTask', payload: task });
    }

    const handleRemoveTask = (id: number) => {
        dispatch({ type: 'removeTask', id: id });
    }

    const handleMarkTask = (id: number) => {
        // console.log('markTask ID:', id);
        dispatch({ type: 'markTask', id: id });
    }


    return { state, handleAddTask, handleRemoveTask, handleMarkTask };
}

export default useTasklist;
