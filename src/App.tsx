import "./components/TaskList.css"
import './App.css'
import useTasks from "./hooks/useTasks.ts";

function App() {

 const {tasks, isLoading, error, setTasks, setError} = useTasks();

 const toggleTask = (id: number) => {
     console.log(id);
 }

 console.log(tasks);


  return (
    <>
        {error && <div>{error}</div>}
        {isLoading && <div className="spinner-border"></div>}

        {tasks.map(task=> (
            <div key={task.id} className="task-row">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                />

                <div className="task-text">
                    <div className="task-title ${task.completed ? 'completed' : ''}">
                        {task.title}
                    </div>

                    {task.description && (
                        <div className="task-description">
                            {task.description}
                        </div>
                    )}

                    {task.dueDate && (
                        <div className ="task-date">
                            Due: {new Date(task.dueDate).toLocaleDateString()}
                        </div>
                    )}
            </div>
            </div>
        ))}
        {/*<ul className={"list-group"}>*/}
        {/*    {tasks.map(task => <li className = {"list-group-item d-flex justify-content-between"} key={task.id}>{task.title}{task.description}</li>)}*/}
        {/*</ul>*/}
    </>
  )
}

export default App
