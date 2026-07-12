
import type { Note } from "../../types/note";
import { NoteList } from "./noteList.tsx/noteList";
import { ToolsSidebar } from "./tools/toolsSidebar";

interface SidebarProps {
  notes: Note[];
  onAddClick: () => void;
  onNoteClick: (note: Note) => void;
}

export const Sidebar = ({notes, onAddClick, onNoteClick }: SidebarProps) => {
  const lastThreeNotes = notes.slice(-3);
  return (
<div className="hidden top-20 left-2 mr-2 w-1/4 fixed md:flex flex-col gap-y-4 h-[calc(100vh-4.5rem)]">
      <div className="flex flex-col relative gap-y-3">
        <NoteList notes={lastThreeNotes} onAddClick={onAddClick} onNoteClick={onNoteClick} />
        <ToolsSidebar />
      </div>
    </div>
  );
};