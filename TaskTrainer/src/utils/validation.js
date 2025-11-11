export function validateTaskForm(form) {
  const errors = {};

  if (!form.title || form.title.trim().length < 4) {
    errors.title = "Provide a descriptive title (≥ 4 characters).";
  }

  if (!form.description || form.description.trim().length < 8) {
    errors.description = "Add context so teammates know what to do.";
  }

  if (!form.category) {
    errors.category = "Categorize tasks to mirror the fund tags.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export default {
  validateTaskForm,
};
