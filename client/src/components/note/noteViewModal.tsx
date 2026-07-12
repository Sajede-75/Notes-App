import type { Note } from "../../types/note";

interface NoteViewModalProps {
  note: Note | null;
  onClose: () => void;
}

export const NoteViewModal = ({ note, onClose }: NoteViewModalProps) => {
  if (!note) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose} >
      <div className={`w-full max-w-md rounded border border-purple-700 ${note.color} p-6`}>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-900">{note.title}</h2>
          <button onClick={onClose} className="text-gray-600 hover:text-gray-900">
            ✕
          </button>
        </div>
        <p className="text-gray-900 whitespace-pre-wrap">{note.description}</p>
      </div>
    </div>
  );
};