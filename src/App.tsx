import "./components/TaskList.css"
import './App.css'
import useTasks from "./hooks/useTasks.ts";
import TaskList from "./components/TaskList.tsx";
import TaskApi from "./api/taskApi.ts";

function App() {

 const {tasks, isLoading, error, setTasks, setError} = useTasks();

    const toggleTask = (id: number) => {
        const taskToUpdate = tasks.find(t => t.id === id);
        if (taskToUpdate) {
            const updatedTask = {...taskToUpdate, completed: !taskToUpdate.completed};
            const original = [...tasks];

            setTasks(tasks.map(t => t.id === id ? updatedTask : t));

            TaskApi.updateTask(updatedTask, id)
                .catch(error => {
                    setError(error.message);
                    setTasks(original);
                });
        }
    }



  return (
    <>
        {/*add edit, add and delete buttons*/}
        {/*create modals for add and edit*/}

        {error && <div>{error}</div>}
        {isLoading && <div className="spinner-border"></div>}
        <TaskList tasks={tasks} toggleTask={toggleTask}/>
    </>
  )
}

export default App
