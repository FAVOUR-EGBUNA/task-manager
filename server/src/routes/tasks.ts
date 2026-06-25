import { Router, Response } from "express";
import Task from "../models/Task";
import auth, { AuthRequest } from "../middleware/auth";

const router = Router();

// GET all active tasks for logged-in user
router.get("/", auth, async (req: AuthRequest, res: Response) => {
  try {
    const tasks = await Task.find({ userId: req.userId, deleted: false });
    res.status(200).json(tasks);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// GET trashed tasks for logged-in user
router.get("/trash", auth, async (req: AuthRequest, res: Response) => {
  try {
    const tasks = await Task.find({ userId: req.userId, deleted: true });
    res.status(200).json(tasks);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// POST create a task
router.post("/", auth, async (req: AuthRequest, res: Response) => {
  try {
    const task = new Task({ ...req.body, userId: req.userId });
    const saved = await task.save();
    res.status(201).json(saved);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update a task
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

// PUT restore a trashed task
router.put("/:id/restore", auth, async (req: AuthRequest, res: Response) => {
  try {
    const restored = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { deleted: false },
      { new: true },
    );
    if (!restored) return res.status(404).json({ message: "Task not found" });
    res.status(200).json(restored);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE soft delete a task (move to trash)
router.delete("/:id", auth, async (req: AuthRequest, res: Response) => {
  try {
    const deleted = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { deleted: true },
      { new: true },
    );
    if (!deleted) return res.status(404).json({ message: "Task not found" });
    res.status(200).json({ message: "Task moved to trash" });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE permanently delete a task from trash
router.delete(
  "/:id/permanent",
  auth,
  async (req: AuthRequest, res: Response) => {
    try {
      const deleted = await Task.findOneAndDelete({
        _id: req.params.id,
        userId: req.userId,
      });
      if (!deleted) return res.status(404).json({ message: "Task not found" });
      res.status(200).json({ message: "Task permanently deleted" });
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  },
);

export default router;
