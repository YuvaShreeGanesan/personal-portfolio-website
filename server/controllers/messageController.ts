import { Request, Response } from "express";
import { MessageModel } from "../models/db";

export async function sendMessage(req: Request, res: Response): Promise<void> {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    res.status(400).json({ message: "All fields are required (name, email, message)." });
    return;
  }

  try {
    const newMessage = await MessageModel.create({ name, email, message });
    res.status(201).json({
      success: true,
      message: "Your message has been received! Thank you.",
      data: newMessage,
    });
  } catch (error: any) {
    res.status(500).json({ message: "Failed to store message", error: error?.message });
  }
}

export async function getAllMessages(req: Request, res: Response): Promise<void> {
  try {
    const messages = await MessageModel.find();
    res.json(messages);
  } catch (error: any) {
    res.status(500).json({ message: "Failed to fetch messages", error: error?.message });
  }
}

export async function deleteMessage(req: Request, res: Response): Promise<void> {
  try {
    const deleted = await MessageModel.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ message: "Message not found to delete." });
      return;
    }
    res.json({ message: "Message deleted successfully." });
  } catch (error: any) {
    res.status(500).json({ message: "Failed to delete message", error: error?.message });
  }
}
