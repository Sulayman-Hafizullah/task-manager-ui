import type {Task} from "../types/Task.ts";
import {useState} from "react";

interface Props {
    tasks: Task[];
    toggleTask: (id: number) => void;
}

const TaskList = ({toggleTask, tasks}: Props) => {

    // const [showModal, setShowModal] = useState(true);
    return (
        <>
            <ul className="list-group">
                {tasks.map(task => (
                    <li key={task.id} className="list-group-item d-flex align-items-start">
                        <input
                            className="form-check-input me-3"
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => toggleTask(task.id)}
                        ></input>

                        <div className="task-text">
                            <div className={`task-title ${task.completed ? 'completed' : ''}`}>
                                {task.title}
                            </div>

                            {task.description && (
                                <div className="task-description text-muted small">
                                    {task.description}
                                </div>
                            )}

                            {task.dueDate && (
                                <div className="task-date text-muted small">
                                    Due: {new Date(task.dueDate).toLocaleDateString()}
                                </div>
                            )}
                        </div>
                        {/*//add edit button to show modal*/}
                    </li>
                ))}
            </ul>

            {/*{tasks.map( task=> (<div className={`modal fade ${showModal ? 'show' : ''}`}*/}
            {/*     style={{ display: showModal ? 'block' : 'none' }}*/}
            {/*     tabIndex={-1} key={task.id}>*/}
            {/*    <div className="modal-dialog">*/}
            {/*        <div className="modal-content">*/}
            {/*            <div className="modal-header">*/}
            {/*                <h5 className="modal-title">{task.title.toUpperCase()}</h5>*/}
            {/*                <button type="button" className="btn-close" data-bs-dismiss="modal"*/}
            {/*                        aria-label="Close"></button>*/}
            {/*            </div>*/}
            {/*            <div className="modal-body">*/}
            {/*                <p>{task.description}</p>*/}
            {/*            </div>*/}
            {/*            <div className="modal-footer">*/}
            {/*                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>*/}
            {/*                <button type="button" className="btn btn-primary">Save changes</button>*/}
            {/*            </div>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*</div>))}*/}
        </>
    );
};

export default TaskList;