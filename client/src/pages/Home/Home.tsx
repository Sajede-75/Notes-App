import { useState } from "react";
import { MainContent } from "../../components/mainContent/MainContent";
import Navbar from "../../components/Navbar";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import type { Note, NoteFormValues } from "../../types/note";
import { PageLayout } from "../../components/layout/Pagelayout";
import { NoteModal } from "../../components/note/noteModal";
import { NoteViewModal } from "../../components/note/noteViewModal";

const COLORS = ["bg-pink-200", "bg-blue-200", "bg-green-200", "bg-gray-200", "bg-red-200"];

export const Home = () => {
  const [notes, setNotes] = useState<Note[]>([
    { id: "1", title: "note1", description: "description 1", color: "bg-pink-200" },
    { id: "2", title: "note2", description: "description 2", color: "bg-blue-200" },
    { id: "3", title: "note3", description: "description 3", color: "bg-green-200" },
    { id: "4", title: "note4", description: "description 4", color: "bg-gray-200" },
    { id: "5", title: "note5", description: "description 5", color: "bg-red-200" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [viewingNote, setViewingNote] = useState<Note | null>(null);
  const [deletingNote, setDeletingNote] = useState<Note | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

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

  const openMobileSidebar = () => setIsMobileSidebarOpen(true);
  const closeMobileSidebar = () => setIsMobileSidebarOpen(false);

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
    <div className="relative flex flex-col h-screen overflow-hidden">
      <Navbar onMenuClick={openMobileSidebar} />
      <Sidebar
        notes={notes}
        onAddClick={openAddModal}
        onNoteClick={openViewModal}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={closeMobileSidebar}
      />
      <PageLayout>
        <MainContent
          notes={notes}
          onEditClick={openEditModal}
          onNoteClick={openViewModal}
          onDeleteClick={openDeleteConfirm}
        />
      </PageLayout>

      {/* Mobile-only FAB for adding a note */}
      <button
        onClick={openAddModal}
        className="fixed bottom-6 right-6 z-80 flex h-14 w-14 items-center justify-center rounded-full bg-purple-700 text-3xl text-white shadow-lg hover:bg-purple-800 md:hidden"
      >
        +
      </button>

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
};