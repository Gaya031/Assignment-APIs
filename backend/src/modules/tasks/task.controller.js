import pool from "../../config/db.js";
import {createTaskSchema} from "./task.validation.js";
// CREATE
export const createTask = async (req, res) => {
  const parsed = createTaskSchema.safeParse(req.body);

  if (!parsed.success)
    return res.status(400).json({ message: "Invalid input" });

  const { title, description } = parsed.data;

  if (!title)
    return res.status(400).json({
      message: "Title required.",
    });

  const task = await pool.query(
    "INSERT INTO tasks(title, description, user_id) VALUES($1,$2,$3) RETURNING *",
    [title, description, req.user.id],
  );

  res.status(201).json(task.rows[0]);
};

// READ(own tasks)
export const getTasks = async (req, res) => {
  const tasks = await pool.query("SELECT * FROM tasks where user_id=$1", [
    req.user.id,
  ]);
  res.json(tasks.rows);
};

// UPDATE(only owner)
export const updateTasks = async (req, res) => {
  const { title, description } = req.body;
  const { id } = req.params;
  const task = await pool.query("SELECT * FROM tasks where id=$1", [id]);
  if (task.rows.length === 0)
    return res.status(404).json({ message: "Task not found" });

  if (task.rows[0].user_id !== req.user.id)
    return res.status(403).json({ message: "NOT Allowed" });

  const updated = await pool.query(
    "UPDATE tasks SET title=$1, description=$2 WHERE id=$3 RETURNING *",
    [title, description, id],
  );

  res.json(updated.rows[0]);
};

// DELETE
export const deleteTasks = async (req, res) => {
  const { id } = req.params;

  const task = await pool.query("SELECT * FROM tasks WHERE id=$1", [id]);

  if (task.rows.length === 0)
    return res.status(404).json({ message: "Task not found" });

  if (task.rows[0].user_id !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  if (task.user_id !== req.user.id && req.user.role !== "admin")
    return res.status(403).json({ message: "Not allowed" });

  await pool.query("DELETE FROM tasks WHERE id=$1", [id]);

  res.json({ message: "Task deleted" });
};
