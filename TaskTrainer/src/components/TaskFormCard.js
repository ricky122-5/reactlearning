import { useState, useCallback, useMemo } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";

import GlobalText from "./GlobalText";
import PrimaryButton from "./PrimaryButton";
import { validateTaskForm } from "../utils/validation";

const INITIAL_FORM = {
  title: "",
  description: "",
  category: "",
  dueDate: null,
};

export default function TaskFormCard({ onSubmit, isSubmitting }) {
  const [formState, setFormState] = useState(INITIAL_FORM);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const { isValid, errors } = useMemo(
    () => validateTaskForm(formState),
    [formState]
  );

  const updateField = useCallback((key, value) => {
    setFormState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleDateChange = useCallback(
    (_, selectedDate) => {
      setShowDatePicker(false);
      if (selectedDate) {
        updateField("dueDate", selectedDate.toISOString());
      }
    },
    [updateField]
  );

  const handleSubmit = useCallback(() => {
    if (!isValid) {
      // TODO: Replace with inline error handling (snackbar/toast) instead of console.
      console.warn("Form invalid", errors);
      return;
    }
    onSubmit(formState);
  }, [errors, formState, isValid, onSubmit]);

  return (
    <View style={styles.card}>
      <GlobalText style={styles.label}>Title</GlobalText>
      <TextInput
        style={styles.input}
        placeholder="Write a clear, actionable task"
        placeholderTextColor="#64748B"
        value={formState.title}
        onChangeText={(text) => updateField("title", text)}
      />
      {errors.title ? (
        <GlobalText style={styles.error}>{errors.title}</GlobalText>
      ) : null}

      <GlobalText style={styles.label}>Description</GlobalText>
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="What needs to happen?"
        placeholderTextColor="#64748B"
        value={formState.description}
        onChangeText={(text) => updateField("description", text)}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />

      <GlobalText style={styles.label}>Category</GlobalText>
      <TextInput
        style={styles.input}
        placeholder="e.g. Product, GTM, Design"
        placeholderTextColor="#64748B"
        value={formState.category}
        onChangeText={(text) => updateField("category", text)}
      />

      <PrimaryButton
        label={
          formState.dueDate
            ? `Due ${new Date(formState.dueDate).toDateString()}`
            : "Set Due Date"
        }
        onPress={() => setShowDatePicker(true)}
        mode="secondary"
        style={styles.dateButton}
      />
      {showDatePicker ? (
        <DateTimePicker
          mode="date"
          display="default"
          value={formState.dueDate ? new Date(formState.dueDate) : new Date()}
          onChange={handleDateChange}
        />
      ) : null}

      <PrimaryButton
        label="Create Task"
        onPress={handleSubmit}
        isLoading={isSubmitting}
        disabled={!isValid || isSubmitting}
        style={styles.submit}
      />
      <GlobalText style={styles.todo}>
        TODO: replicate multi-step form (with progress) like `CreateFundScreen`.
      </GlobalText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 18,
    padding: 20,
    borderWidth: 1,
    borderColor: "#1E293B",
  },
  label: {
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#111C34",
    color: "#F8FAFC",
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  multiline: {
    minHeight: 100,
  },
  dateButton: {
    marginBottom: 16,
  },
  submit: {
    marginTop: 8,
  },
  error: {
    color: "#F87171",
    marginTop: -12,
    marginBottom: 12,
  },
  todo: {
    marginTop: 16,
    color: "#FACC15",
  },
});
