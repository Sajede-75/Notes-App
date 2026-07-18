import { Response } from "express";
import { noteSchema } from "../schemas/noteSchema";
import { Note } from "../models.ts/Note";
import { AuthRequest } from "../middelwares/authMiddleware";

export const getNotes = async (req: AuthRequest, res: Response) => {
  const notes = await Note.find({ user: req.userId }).sort({ createdAt: 1 });
  res.status(200).json(notes);
};

export const createNote = async (req: AuthRequest, res: Response) => {
  const parsed = noteSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }

  const note = await Note.create({
    ...parsed.data,
    user: req.userId,
  });

  res.status(201).json(note);
};

export const updateNote = async (req: AuthRequest, res: Response) => {
  const parsed = noteSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: parsed.error.issues[0].message });
  }

  const note = await Note.findOne({ _id: req.params.id, user: req.userId });
  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  Object.assign(note, parsed.data);
  await note.save();

  res.status(200).json(note);
};

export const deleteNote = async (req: AuthRequest, res: Response) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.userId,
  });

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json({ message: "Note deleted successfully" });
};