import { useId, useState } from "react";
import { Pencil } from "lucide-react";

// One profile row that turns into an input in place. `schema` is a Zod schema
// for the single value; `onSave` receives the parsed value.
export default function EditableField({
  label,
  value,
  type = "text",
  schema,
  placeholder,
  autoComplete,
  onSave,
}) {
  const id = useId();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(null);

  const start = () => {
    setDraft(value ?? "");
    setError(null);
    setEditing(true);
  };

  const save = (event) => {
    event.preventDefault();
    const result = schema.safeParse(draft);
    if (!result.success) {
      setError(result.error.issues[0].message);
      return;
    }
    onSave(result.data);
    setEditing(false);
  };

  if (!editing) {
    return (
      <div className="editable">
        <div>
          <dt>{label}</dt>
          <dd>{value || <span className="muted">Not provided</span>}</dd>
        </div>
        <button
          type="button"
          className="link-button editable__edit"
          aria-label={`Edit ${label.toLowerCase()}`}
          onClick={start}
        >
          <Pencil size={14} /> Edit
        </button>
      </div>
    );
  }

  return (
    <form
      className="editable editable--form"
      onSubmit={save}
      onKeyDown={(e) => e.key === "Escape" && setEditing(false)}
      noValidate
    >
      <div className="editable__field">
        <label htmlFor={id} className="field__label">
          {label}
        </label>
        <input
          id={id}
          className="input input--sm"
          type={type}
          value={draft}
          placeholder={placeholder}
          autoComplete={autoComplete}
          autoFocus
          aria-invalid={!!error}
          onChange={(e) => {
            setDraft(e.target.value);
            setError(null);
          }}
        />
        {error && (
          <p className="field__error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="editable__actions">
        <button type="submit" className="btn btn--brand btn--sm">
          Save
        </button>
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => setEditing(false)}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
