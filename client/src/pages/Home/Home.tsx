import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MainContent } from "../../components/mainContent/MainContent";
import Navbar from "../../components/Navbar";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import {
  getNotesApi,
  createNoteApi,
  updateNoteApi,
  deleteNoteApi,
} from "../../services/apis/noteApi";
import { noteKeys } from "../../services/apis/queryKeys";
import type { Note, NoteFormValues } from "../../types/note";
import { PageLayout } from "../../components/layout/Pagelayout";
import { NoteViewModal } from "../../components/note/noteViewModal";
import { NoteModal } from "../../components/note/noteModal";

const COLORS = ["bg-pink-200", "bg-blue-200", "bg-green-200", "bg-gray-200", "bg-red-200"];

export const Home = () => {
  const queryClient = useQueryClient();

  const { data: notes = [], isLoading, isError } = useQuery({
    queryKey: noteKeys.all,
    queryFn: getNotesApi,
  });

  const createMutation = useMutation({
    mutationFn: createNoteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: noteKeys.all });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<NoteFormValues> }) =>
      updateNoteApi(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: noteKeys.all });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNoteApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: noteKeys.all });
    },
  });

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
      updateMutation.mutate({ id: editingNote._id, values });
    } else {
      const color = COLORS[notes.length % COLORS.length];
      createMutation.mutate({ ...values, color });
    }
  };

  const handleConfirmDelete = () => {
    if (!deletingNote) return;
    deleteMutation.mutate(deletingNote._id);
    closeDeleteConfirm();
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p className="text-purple-700">Loading notes...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <p className="text-red-600">Failed to load notes. Please try again.</p>
      </div>
    );
  }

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