import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { NoteFormValues } from "../../types/note";
import { noteSchema } from "../../schemas/note";

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: NoteFormValues) => void;
  defaultValues?: NoteFormValues;
  mode: "add" | "edit";
}

export const NoteModal = ({
  isOpen,
  onClose,
  onSubmit,
  defaultValues,
  mode,
}: NoteModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NoteFormValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: { title: "", description: "" },
  });

  useEffect(() => {
    if (isOpen) {
      reset(defaultValues ?? { title: "", description: "" });
    }
  }, [isOpen, defaultValues, reset]);

  if (!isOpen) return null;

  const submitHandler = (values: NoteFormValues) => {
    onSubmit(values);
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-md rounded border border-purple-700 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium text-purple-800">
            {mode === "add" ? "Add Note" : "Edit Note"}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(submitHandler)} className="flex flex-col gap-3">
          <div>
            <input
              {...register("title")}
              placeholder="Title"
              className="w-full rounded border border-gray-300 p-2 outline-none focus:border-purple-600"
            />
            {errors.title && (
              <span className="text-sm text-red-500">{errors.title.message}</span>
            )}
          </div>

          <div>
            <textarea
              {...register("description")}
              placeholder="Description"
              rows={4}
              className="w-full rounded border border-gray-300 p-2 outline-none focus:border-purple-600"
            />
            {errors.description && (
              <span className="text-sm text-red-500">{errors.description.message}</span>
            )}
          </div>

          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="rounded px-4 py-2 text-gray-600 hover:bg-gray-100"
            >
              cancel
            </button>
            <button
              type="submit"
              className="rounded bg-purple-700 px-4 py-2 text-white hover:bg-purple-800"
            >
              {mode === "add" ? "Add" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};