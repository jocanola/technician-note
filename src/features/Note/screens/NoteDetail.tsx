import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  useDeleteNote,
  useNoteDetail,
  useUpsertNote,
} from "@/src/features/Note/hooks/useNotes";
import { Colors } from "@/src/shared/constants/Colors";
import { Typography } from "@/src/shared/constants/Typography";
import { NoteForm } from "@/src/features/Note/components/NoteForm";
import { toastMessage } from "@/src/shared/libs/toastMessage";
import { AnimatedPressable } from "@/src/shared/components/Button/AnimatedPressable";
import type { INote } from "@/src/shared/types/note";

export default function NoteDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: note } = useNoteDetail(id!);
  const { mutate: upsert } = useUpsertNote();
  const { mutate: del } = useDeleteNote();
  const [editing, setEditing] = useState(false);
  const router = useRouter();

  if (!note) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>Note not found</Text>
      </View>
    );
  }

  const onDelete = () => {
    del(note.id, {
      onSuccess: () => {
        toastMessage("Note deleted", "success");
        router.replace("/");
      },
      onError: () => toastMessage("Delete failed", "danger"),
    });
  };

  const onSubmit = (payload: Omit<INote, "id" | "updatedAt">) => {
    const updated = {
      ...note,
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    upsert(updated, {
      onSuccess: () => {
        toastMessage("Note updated", "success");
        setEditing(false);
      },
      onError: () => toastMessage("Update failed", "danger"),
    });
  };

  return (
    <View style={styles.container}>
      {editing ? (
        <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(180)} layout={Layout}>
          <NoteForm initial={note} onSubmit={onSubmit} />
        </Animated.View>
      ) : (
        <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(180)} layout={Layout.springify()} style={{ gap: 8 }}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{note.title}</Text>
            <Text style={styles.status}>{note.status}</Text>
          </View>
          <Text style={styles.updatedAt}>
            Updated {new Date(note.updatedAt).toLocaleString()}
          </Text>
          <Text style={styles.description}>{note.description}</Text>

          <View style={styles.actions}>
            <AnimatedPressable
              accessibilityLabel="Edit note"
              style={styles.btn}
              onPress={() => setEditing(true)}
            >
              <Text style={styles.btnText}>Edit</Text>
            </AnimatedPressable>
            <AnimatedPressable
              accessibilityLabel="Delete note"
              style={[styles.btn, styles.btnDanger]}
              onPress={onDelete}
            >
              <Text style={styles.btnText}>Delete</Text>
            </AnimatedPressable>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white, padding: 16 },
  empty: { color: Colors.textSecondary, fontSize: Typography.fontSize.base },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  status: { fontSize: Typography.fontSize.sm, color: Colors.darkGray },
  updatedAt: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  description: {
    fontSize: Typography.fontSize.base,
    color: Colors.textDark,
    marginTop: 8,
  },
  actions: { flexDirection: "row", gap: 8, marginTop: 16 },
  btn: {
    backgroundColor: Colors.primaryBrand,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },
  btnDanger: { backgroundColor: Colors.danger },
  btnText: {
    color: Colors.white,
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
  },
});
