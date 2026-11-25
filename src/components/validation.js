// Small form-validation helpers.
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());
export const required = (msg) => [(v) => String(v ?? '').trim() !== '', msg];

// rules = { field: [[testFn, message], ...] } → { field: firstFailingMessage }
export function validate(values, rules) {
  const errors = {};
  for (const [field, checks] of Object.entries(rules)) {
    for (const [test, message] of checks) {
      if (!test(values[field] ?? '', values)) {
        errors[field] = message;
        break;
      }
    }
  }
  return errors;
}

// Moves keyboard focus to the first field with an error
export function focusFirstError(errors) {
  const first = Object.keys(errors)[0];
  if (first) setTimeout(() => document.getElementById(first)?.focus(), 0);
}
