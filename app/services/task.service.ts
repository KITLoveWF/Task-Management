import { get } from "http";
import api from "../data/api";
export const TaskService = {
    createTaskService(task: Task ) {
        return api.post<Task>("/task", task,{
            withCredentials: true,
            headers:{
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            }
        });
    },
    updateTaskService(id: number|undefined, updatedTask: Task) {
        return api.put<Task>(`/task/${id}`, updatedTask,{
            withCredentials: true,
            headers:{
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            }
        });
    },
    deleteTaskService(id: number|undefined) {
        return api.delete(`/task/${id}`,{
            withCredentials: true,
            headers:{
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            }
        });
    },
    getTasksByUserIdService() {
        return api.get<Task[]>(`/tasks/user`,{
            withCredentials: true,
            headers:{
                Authorization: `Bearer ${localStorage.getItem("accessToken")}`
            }
        });
    }
}