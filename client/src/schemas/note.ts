import { z } from "zod";

export const noteSchema = z.object({
  title: z
    .string()
    .min(1, "Title cannot be empty")
    .max(40, "Title cannot be longer than 40 characters"),
  description: z
    .string()
    .min(1, "Description cannot be empty")
    .max(300, "Description cannot be longer than 300 characters"),
});