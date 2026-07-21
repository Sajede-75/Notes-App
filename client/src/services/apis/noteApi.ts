import { axiosInstance } from "./axiosInstance";
import type { Note, NoteFormValues } from "../../types/note";

export const getNotesApi = async (): Promise<Note[]> => {
  const { data } = await axiosInstance.get<Note[]>("/notes");
  return data;
};

export const createNoteApi = async (values: NoteFormValues & { color: string }): Promise<Note> => {
  const { data } = await axiosInstance.post<Note>("/notes", values);
  return data;
};

export const updateNoteApi = async (
  id: string,
  values: Partial<NoteFormValues>
): Promise<Note> => {
  const { data } = await axiosInstance.patch<Note>(`/notes/${id}`, values);
  return data;
};

export const deleteNoteApi = async (id: string): Promise<void> => {
  await axiosInstance.delete(`/notes/${id}`);
};