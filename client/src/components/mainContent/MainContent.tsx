import type { Note } from "../../types/note";

interface MainContentProps {
  notes: Note[];
  onEditClick: (note: Note) => void;
  onNoteClick: (note: Note) => void;
  onDeleteClick: (note: Note) => void;
}

export const MainContent = ({
  notes,
  onEditClick,
  onNoteClick,
  onDeleteClick,
}: MainContentProps) => {
  return (
    <div className="relative h-full w-full overflow-hidden pt-4">
      <div className="relative w-full max-h-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 overflow-y-auto">
        {notes.map((note) => (
          <div
            key={note.ـid}
            onClick={() => onNoteClick(note)}
            className={`relative flex flex-col w-full rounded ${note.color} p-2 h-50 cursor-pointer hover:opacity-80`}
          >
            <label>{note.title}</label>
            <span className="h-12 overflow-hidden text-ellipsis text-gray-900 mt-4">
              {note.description}
            </span>

            <div className="absolute bottom-2 right-0 flex flex-row gap-1">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteClick(note);
                }}
                className="w-8 h-8 cursor-pointer"
              >
                <img alt="delete" src="./icons/note-delete.svg" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEditClick(note);
                }}
                className="w-8 h-8 cursor-pointer"
              >
                <img alt="edit" src="./icons/note-edit.svg" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};