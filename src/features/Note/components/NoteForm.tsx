import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { Colors } from "@/src/shared/constants/Colors";
import { Typography } from "@/src/shared/constants/Typography";
import { INote, NoteStatus } from "@/src/shared/types/note";
import AnimatedPressable from "@/src/shared/components/Button/AnimatedPressable";

type Props = {
  initial?: Partial<INote>;
  onSubmit: (note: Omit<INote, "id" | "updatedAt">) => void;
};

export function NoteForm({ initial, onSubmit }: Props) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [status, setStatus] = useState<NoteStatus>(initial?.status ?? "Open");
  const [error, setError] = useState("");

  const handleSave = () => {
    if (!title.trim()) {
      setError("Title is required");
      return;
    }
    setError("");
    onSubmit({ title: title.trim(), description, status });
  };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.duration(200)}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          accessibilityLabel="Title input"
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Enter title"
        />
      </Animated.View>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Animated.View entering={FadeIn.duration(220)}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          accessibilityLabel="Description input"
          style={[styles.input, { height: 100 }]}
          value={description}
          onChangeText={setDescription}
          multiline
          placeholder="Enter description"
        />
      </Animated.View>

      <Animated.View entering={FadeIn.duration(240)}>
        <Text style={styles.label}>Status</Text>
        <View style={styles.statusRow}>
          {(["Open", "In Progress", "Done"] as NoteStatus[]).map((s) => (
            <AnimatedPressable
              key={s}
              onPress={() => setStatus(s)}
              style={[styles.statusBtn, status === s && styles.statusBtnActive]}
              accessibilityLabel={`Set status ${s}`}
              pressedScale={0.98}
            >
              <Text
                style={[
                  styles.statusText,
                  status === s && styles.statusTextActive,
                ]}
              >
                {s}
              </Text>
            </AnimatedPressable>
          ))}
        </View>
      </Animated.View>

      <AnimatedPressable
        accessibilityLabel="Save note"
        style={styles.saveBtn}
        onPress={handleSave}
      >
        <Text style={styles.saveBtnText}>Save</Text>
      </AnimatedPressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  label: {
    fontSize: Typography.fontSize.base,
    color: Colors.textPrimary,
    fontWeight: Typography.fontWeight.medium,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: Typography.fontSize.base,
    minHeight: 44,
    color: Colors.textDark,
  },
  error: { color: Colors.error, fontSize: Typography.fontSize.sm },
  statusRow: { flexDirection: "row", gap: 8, marginTop: 4 },
  statusBtn: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
  },
  statusBtnActive: {
    borderColor: Colors.primaryBrand,
    backgroundColor: Colors.gray,
  },
  statusText: { fontSize: Typography.fontSize.base, color: Colors.textPrimary },
  statusTextActive: { fontWeight: Typography.fontWeight.bold },
  saveBtn: {
    backgroundColor: Colors.primaryBrand,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 12,
  },
  saveBtnText: {
    color: Colors.white,
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    textAlign: "center",
  },
});
