import { useState } from "react";
import { ConfirmModal } from "./components/common/ConfirmModal";
import type { Note, NoteFormValues } from "./types/note";
import { NoteModal } from "./components/note/noteModal";
import { NoteViewModal } from "./components/note/noteViewModal";
import { PageLayout } from "./components/layout/pagelayout";
import { MainContent } from "./components/mainContent/mainContent";
import { Sidebar } from "./components/sidebar/sidebar";
import Navbar from "./components/navbar";

const COLORS = ["bg-pink-200", "bg-blue-200", "bg-green-200", "bg-gray-200", "bg-red-200"];

function App() {
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", title: "note1", description: "description 1", color: "bg-pink-200" },
    { id: "2", title: "note2", description: "description 2", color: "bg-blue-200" },
    { id: "3", title: "note3", description: "description 3", color: "bg-green-200" },
    { id: "4", title: "note4", description: "description 4", color: "bg-gray-200" },
    { id: "5", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "6", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "7", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "8", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "9", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "10", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "11", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "12", title: "note5", description: "description 5", color: "bg-red-200" },
    { id: "13", title: "note5", description: "description 5", color: "bg-red-200" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [deletingNote, setDeletingNote] = useState<Note | null>(null);

  const openAddModal = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const openEditModal = (note: Note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  const openViewModal = (note: Note) => setViewingNote(note);
  const closeViewModal = () => setViewingNote(null);

  const openDeleteConfirm = (note: Note) => setDeletingNote(note);
  const closeDeleteConfirm = () => setDeletingNote(null);

  const handleSubmit = (values: NoteFormValues) => {
    if (editingNote) {
      setNotes((prev) =>
        prev.map((n) => (n.id === editingNote.id ? { ...n, ...values } : n))
      );
    } else {
      const newNote: Note = {
        id: crypto.randomUUID(),
        ...values,
        color: COLORS[notes.length % COLORS.length],
      };
      setNotes((prev) => [...prev, newNote]);
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingNote) return;
    setNotes((prev) => prev.filter((n) => n.id !== deletingNote.id));
    closeDeleteConfirm();
  };

  return (
    <div className="relative flex flex-col overflow-hidden h-screen">
      <Navbar/>
      <Sidebar notes={notes} onAddClick={openAddModal} onNoteClick={openViewModal} />
      <PageLayout>
        <MainContent
          notes={notes}
          onEditClick={openEditModal}
          onNoteClick={openViewModal}
          onDeleteClick={openDeleteConfirm}
        />
      </PageLayout>

      <NoteModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        mode={editingNote ? "edit" : "add"}
        defaultValues={
          editingNote
            ? { title: editingNote.title, description: editingNote.description }
            : undefined
        }
      />

      <NoteViewModal note={viewingNote} onClose={closeViewModal} />

      <ConfirmModal
        isOpen={deletingNote !== null}
        title="Delete Note"
        message={`Are you sure you want to delete "${deletingNote?.title}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={closeDeleteConfirm}
      />
    </div>
  );
}

export default App;