import type { Task } from "../types/task";

const API_URL = "http://localhost:5000";

export async function getTasks(): Promise<Task[]> {
    const response = await fetch(`${API_URL}/tasks`);
    return response.json();
}

export async function createTask(
    title: string,
    description: string
): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            title,
            description,
        }),
    });

    return response.json();
}

export async function toggleTask(id: number): Promise<Task> {
    const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PATCH",
    });

    return response.json();
}

export async function deleteTask(id: number): Promise<void> {
    await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
    });
}