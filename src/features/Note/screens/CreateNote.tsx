import React from "react";
import { View, StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";
import { NoteForm } from "@/src/features/Note/components/NoteForm";
import { useCreateNote } from "@/src/features/Note/hooks/useNotes";
import { Colors } from "@/src/shared/constants/Colors";
import { useRouter } from "expo-router";
import { toastMessage } from "@/src/shared/libs/toastMessage";

export default function CreateNote() {
  const { mutate: createNote } = useCreateNote();
  const router = useRouter();

  const onSubmit = (payload: Parameters<typeof createNote>[0]) => {
    createNote(payload, {
      onSuccess: () => {
        toastMessage("Note created", "success");
        router.replace("/");
      },
      onError: () => toastMessage("Create failed", "danger"),
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeIn.duration(220)}>
        <NoteForm onSubmit={onSubmit} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.white, padding: 16 },
});
