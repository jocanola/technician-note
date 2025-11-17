import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { INote } from "@/src/shared/types/note";
import { deleteNote, generateId, getNote, getNotes, seedIfEmpty, upsertNote } from "@/src/shared/store/notesStorage";

export const NOTES_QK = {
  list: ["notes:list"] as const,
  detail: (id: string) => ["notes:detail", id] as const,
};

export function useNotesList() {
  return useQuery({
    queryKey: NOTES_QK.list,
    queryFn: async () => {
      await seedIfEmpty();
      return getNotes();
    },
  });
}

export function useNoteDetail(id: string) {
  return useQuery({
    queryKey: NOTES_QK.detail(id),
    queryFn: () => getNote(id),
    enabled: !!id,
  });
}

export function useUpsertNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (note: INote) => upsertNote(note),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: NOTES_QK.list });
    },
  });
}

export function useCreateNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Omit<INote, "id" | "updatedAt">) => {
      const note: INote = {
        ...payload,
        id: generateId(),
        updatedAt: new Date().toISOString(),
      };
      return upsertNote(note);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: NOTES_QK.list });
    },
  });
}

export function useDeleteNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteNote(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: NOTES_QK.list });
    },
  });
}