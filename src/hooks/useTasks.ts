import taskApi from "../api/taskApi.ts";
import {useEffect, useState} from "react";
import type {Task} from "../types/Task.ts";
import {CanceledError} from "../api/api-client.ts";

const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [error, setError] = useState();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(()=> {
        // const controller = new AbortController();
        //get-> await -> promise
        setIsLoading(true);
        const {request, cancel} = taskApi.getAllTasks();
        request.then(response => {
            setTasks(response.data);
            setIsLoading(false);
        })
            .catch(error => {
                if (error instanceof CanceledError) return;
                setError(error);
                setIsLoading(false);
            })

        return () => cancel();
    },[])

    return {tasks, isLoading, error, setTasks, setError}
}
export default useTasks;