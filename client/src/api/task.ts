import axios from "axios";
import type { Task } from "../types/task";

const BASE_URL = "http://localhost:5000/tasks";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return { Authorization: `Bearer ${token}` };
};

export const getTasks = async (): Promise<Task[]> => {
  const res = await axios.get(BASE_URL, { headers: getAuthHeaders() });
  return res.data;
};

export const createTask = async (task: Omit<Task, "_id">): Promise<Task> => {
  const res = await axios.post(BASE_URL, task, { headers: getAuthHeaders() });
  return res.data;
};

export const updateTask = async (
  id: string,
  task: Partial<Task>,
): Promise<Task> => {
  const res = await axios.put(`${BASE_URL}/${id}`, task, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`, { headers: getAuthHeaders() });
};

export const getTrashedTasks = async (): Promise<Task[]> => {
  const res = await axios.get(`${BASE_URL}/trash`, {
    headers: getAuthHeaders(),
  });
  return res.data;
};

export const restoreTask = async (id: string): Promise<Task> => {
  const res = await axios.put(
    `${BASE_URL}/${id}/restore`,
    {},
    { headers: getAuthHeaders() },
  );
  return res.data;
};

export const permanentDeleteTask = async (id: string): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}/permanent`, {
    headers: getAuthHeaders(),
  });
};
