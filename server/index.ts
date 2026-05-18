import express from "express";
import cors from "cors";
import { prisma } from "./lib/prisma.ts";

const app = express();

app.use(cors());
app.use(express.json());

/**
 * GET all tasks
 */
app.get("/tasks", async (_, res) => {
    const tasks = await prisma.task.findMany({
        orderBy: {
            createdAt: "desc",
        },
    });

    res.json(tasks);
});

/**
 * CREATE task
 */
app.post("/tasks", async (req, res) => {
    const { title, description } = req.body;

    if (!title || !description) {
        return res.status(400).json({
            message: "Title and description are required",
        });
    }

    const task = await prisma.task.create({
        data: {
            title,
            description,
        },
    });

    res.status(201).json(task);
});

/**
 * TOGGLE complete
 */
app.patch("/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);

    const existingTask = await prisma.task.findUnique({
        where: { id },
    });

    if (!existingTask) {
        return res.status(404).json({
            message: "Task not found",
        });
    }

    const updatedTask = await prisma.task.update({
        where: { id },
        data: {
            completed: !existingTask.completed,
        },
    });

    res.json(updatedTask);
});

/**
 * DELETE task
 */
app.delete("/tasks/:id", async (req, res) => {
    const id = Number(req.params.id);

    await prisma.task.delete({
        where: { id },
    });

    res.status(204).send();
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});