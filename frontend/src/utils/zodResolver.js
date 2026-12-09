// Minimal react-hook-form resolver for zod (avoids adding @hookform/resolvers).
export const zodResolver = (schema) => async (values) => {
  const result = schema.safeParse(values);
  if (result.success) return { values: result.data, errors: {} };

  const errors = {};
  for (const issue of result.error.issues) {
    const name = issue.path.join(".");
    if (name && !errors[name]) {
      errors[name] = { type: issue.code, message: issue.message };
    }
  }
  return { values: {}, errors };
};
