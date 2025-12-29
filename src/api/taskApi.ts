import type {Task} from '../types/Task';
import apiClient from "./api-client.ts";

class TaskApi {

    getAllTasks() {
        const controller = new AbortController();
        const request = apiClient.get<Task[]>('/tasks');
        return {request, cancel: () => controller.abort()}
    }

    createTask(task: Task) {
        return apiClient.post('/tasks/', task);
    }

    updateTask(newTask: Task , id: number) {
        return apiClient.put(`/tasks/${id}`, newTask);
    }

    deleteTask(id: number) {
        return apiClient.delete(`/tasks/${id}`);
    }

}
export default new TaskApi();