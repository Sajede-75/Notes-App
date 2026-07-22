import type { Note } from "../../types/note";
import { NoteList } from "./noteList.tsx/NoteList";
// import { ToolsSidebar } from "./tools/toolsSidebar";

interface SidebarProps {
  notes: Note[];
  onAddClick: () => void;
  onNoteClick: (note: Note) => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export const Sidebar = ({
  notes,
  onAddClick,
  onNoteClick,
  isMobileOpen,
  onMobileClose,
}: SidebarProps) => {
  const lastThreeNotes = notes.slice(-3);

  return (
    <>
      <div className="hidden top-20 left-2 mr-2 w-1/4 fixed md:flex flex-col gap-y-4 h-[calc(100vh-4.5rem)]">
        <div className="flex flex-col relative gap-y-3">
          <NoteList notes={lastThreeNotes} onAddClick={onAddClick} onNoteClick={onNoteClick} />
          {/* <ToolsSidebar /> */}
        </div>
      </div>

      {isMobileOpen && (
        <div
          onClick={onMobileClose}
          className="fixed inset-0 z-90 bg-black/40 backdrop-blur-sm md:hidden"
        />
      )}

      <div
        className={`fixed top-0 left-0 z-95 h-full w-11/12 max-w-xs bg-white p-4 transition-transform duration-300 md:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex lg:hidden mb-2 justify-end" onClick={onMobileClose}>
            <img alt='logo' src='./icons/close.svg' className="realtive aspect-square"/>
        </div>
        <div className="flex flex-col gap-y-3 mt-12 md:mt-0">
          <NoteList notes={lastThreeNotes} onAddClick={onAddClick} onNoteClick={onNoteClick} />
          {/* <ToolsSidebar /> */}
        </div>
      </div>
    </>
  );
};