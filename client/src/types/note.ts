export interface Note {
  id: string;
  title: string;
  description: string;
  color: string;
}

export type NoteFormValues = {
  title: string;
  description: string;
};

export interface NoteListProps {
  notes: Note[];
  onAddClick: () => void;
}