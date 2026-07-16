import { Schema, model, Document, Types } from "mongoose";

export interface INote extends Document {
  title: string;
  description: string;
  color: string;
  user: Types.ObjectId;
}

const noteSchema = new Schema<INote>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    color: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Note = model<INote>("Note", noteSchema);