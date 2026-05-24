import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserModel } from "../models/db";

const JWT_SECRET = process.env.JWT_SECRET || "portfolio-default-jwt-secret-key-2026";

export async function login(req: Request, res: Response): Promise<void> {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ message: "Username and password are required." });
    return;
  }

  try {
    // Check if there are any users in the DB at all. If none, auto-create a default admin
    const defaultUser = await UserModel.findOne({ username: "admin" });
    if (!defaultUser) {
      // Create admin user with default password 'admin123'
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await UserModel.create({
        username: "admin",
        password: hashedPassword,
      });
      console.log("Initialized default admin user: admin / admin123");
    }

    const user = await UserModel.findOne({ username });
    if (!user) {
      res.status(401).json({ message: "Invalid username or password." });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: "Invalid username or password." });
      return;
    }

    const token = jwt.sign({ id: user._id, username: user.username }, JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      token,
      user: { id: user._id, username: user.username },
      message: "Login successful!"
    });
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error?.message });
  }
}

export async function getProfile(req: any, res: Response): Promise<void> {
  try {
    const user = await UserModel.findOne({ username: req.user.username });
    if (!user) {
      res.status(404).json({ message: "Admin user not found." });
      return;
    }
    res.json({ id: user._id, username: user.username });
  } catch (error: any) {
    res.status(500).json({ message: "Server error", error: error?.message });
  }
}
