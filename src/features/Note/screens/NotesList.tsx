import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";
import { AnimatedPressable } from "@/src/shared/components/Button/AnimatedPressable";
import { useRouter } from "expo-router";
import {
  useNotesList,
  useDeleteNote,
} from "@/src/features/Note/hooks/useNotes";
import { Colors } from "@/src/shared/constants/Colors";
import { Typography } from "@/src/shared/constants/Typography";
import { toastMessage } from "@/src/shared/libs/toastMessage";
import type { INote } from "@/src/shared/types/note";

export default function NotesList() {
  const router = useRouter();
  const { data: notes = [], isLoading } = useNotesList();
  const { mutate: deleteNote } = useDeleteNote();

  const onDelete = (id: string) => {
    deleteNote(id, {
      onSuccess: () => toastMessage("Note deleted", "success"),
      onError: () => toastMessage("Delete failed", "danger"),
    });
  };

  const renderItem = ({ item, index }: { item: INote; index: number }) => {
    return (
      <AnimatedPressable
        style={styles.item}
        onPress={() => {
          router.push(`/notes/${item.id}`);
        }}
        accessibilityLabel={`Open note ${item.title}`}
        entering={FadeIn.duration(250).delay(index * 40)}
        exiting={FadeOut.duration(180)}
        layout={Layout.springify().damping(14)}
      >
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.status}>{item.status}</Text>
        </View>
        <Text style={styles.desc} numberOfLines={2}>
          {item.description}
        </Text>
        <View style={styles.row}>
          <Text style={styles.updatedAt}>
            {new Date(item.updatedAt).toLocaleString()}
          </Text>
          <AnimatedPressable
            onPress={() => onDelete(item.id)}
            accessibilityLabel="Delete note"
            pressedScale={0.98}
          >
            <Text style={styles.delete}>Delete</Text>
          </AnimatedPressable>
        </View>
      </AnimatedPressable>
    );
  };

  return (
    <View style={styles.container}>
      {isLoading ? (
        <Text style={styles.loading}>Loading...</Text>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(n) => n.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text style={styles.headerTitle}>Technician Notes</Text>
              <AnimatedPressable
                style={styles.newButton}
                onPress={() => router.push("/notes/create")}
                accessibilityLabel="Create new note"
                entering={FadeIn.duration(200)}
              >
                <Text style={styles.newButtonText}>New</Text>
              </AnimatedPressable>
            </View>
          }
          ListEmptyComponent={
            <Animated.View entering={FadeIn.duration(250)} style={styles.emptyContainer}>
              <Text style={styles.emptyTitle}>No notes yet</Text>
              <Text style={styles.emptySubtitle}>Create your first note to get started.</Text>
              <AnimatedPressable
                style={[styles.newButton, { marginTop: 12 }]}
                onPress={() => router.push("/notes/create")}
                accessibilityLabel="Create first note"
              >
                <Text style={styles.newButtonText}>Create Note</Text>
              </AnimatedPressable>
            </Animated.View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white, padding: 16 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
  },
  newButton: {
    backgroundColor: Colors.primaryBrand,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  newButtonText: {
    color: Colors.white,
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
  },
  loading: { color: Colors.textSecondary },
  item: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    minHeight: 44,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.textPrimary,
    flex: 1,
    marginRight: 8,
  },
  status: { fontSize: Typography.fontSize.sm, color: Colors.darkGray },
  desc: {
    fontSize: Typography.fontSize.base,
    color: Colors.textDark,
    marginTop: 6,
  },
  updatedAt: { fontSize: Typography.fontSize.sm, color: Colors.textSecondary },
  delete: {
    fontSize: Typography.fontSize.sm,
    color: Colors.danger,
    fontWeight: Typography.fontWeight.medium,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    gap: 6,
  },
  emptyTitle: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.semiBold,
  },
  emptySubtitle: {
    color: Colors.textDark,
    fontSize: Typography.fontSize.base,
  },
});
