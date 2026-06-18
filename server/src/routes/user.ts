import { Router, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User";
import auth, { AuthRequest } from "../middleware/auth";

const router = Router();

// GET profile
router.get("/me", auth, async (req: AuthRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE profile (name and/or password)
router.put("/me", auth, async (req: AuthRequest, res: Response) => {
  try {
    const { name, password } = req.body;
    const updates: any = {};

    if (name) updates.name = name;
    if (password) {
      updates.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(req.userId, updates, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
