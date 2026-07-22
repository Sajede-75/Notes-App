import type { Note } from "../../../types/note";

interface NoteListProps {
  notes: Note[];
  onAddClick: () => void;
  onNoteClick: (note: Note) => void;
}

export const NoteList = ({ notes, onAddClick, onNoteClick }: NoteListProps) => {
  return (
    <div className="w-full felx flex-col rounded border border-purple-700 min-h-fit max-h-[calc(55vh-80px)] p-2 gap-y-4 overflow-y-hidden">
      <div className="w-full relative text-md font-medium text-purple-800 px-2 mx-autp border-b border-purple-700 flex flex-row justify-between items-center">
        <span>Notes</span>
        <button onClick={onAddClick} className="relative w-8 h-8">
          <img src="./icons/note-add.svg" alt="add" className="relative" />
        </button>
      </div>
      <div className="w-full relative mt-4 ">
        <ul className="flex flex-col justify-between gap-3 max-h-125 overflow-y-auto">
          {notes.length === 0 ? (
            <li className="text-gray-400 text-center p-4">Empty!</li>
          ) : (
            notes.map((note) => (
              <li
                key={note.ـid}
                onClick={() => onNoteClick(note)}
                className={`${note.color} w-full rounded p-4 cursor-pointer`}
              >
                {note.title}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};