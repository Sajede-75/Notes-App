import { z } from "zod";

export const noteSchema = z.object({
  title: z.string().min(1, "Title is required").max(40, "Title is too long"),
  description: z.string().min(1, "Description is required").max(300, "Description is too long"),
  color: z.string().min(1, "Color is required"),
});

export type NoteInput = z.infer<typeof noteSchema>;