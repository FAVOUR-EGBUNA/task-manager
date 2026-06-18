import { Router, Response } from "express";
import Task from "../models/Task";
import auth, { AuthRequest } from "../middleware/auth";

const router = Router();

// GET all tasks for logged-in user
router.get("/", auth, async (req: AuthRequest, res: Response) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    res.status(200).json(tasks);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// POST create a task for logged-in user
router.post("/", auth, async (req: AuthRequest, res: Response) => {
  try {
    const task = new Task({ ...req.body, userId: req.userId });
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update a task (only if it belongs to the logged-in user)
router.put("/:id", auth, async (req: AuthRequest, res: Response) => {
  try {
    const updated = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true, runValidators: true },
    );
    if (!updated) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(updated);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a task (only if it belongs to the logged-in user)
router.delete("/:id", auth, async (req: AuthRequest, res: Response) => {
  try {
    const deleted = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!deleted) return res.status(404).json({ message: "Task not found" });
    res.status(200).json({ message: "Task deleted" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
