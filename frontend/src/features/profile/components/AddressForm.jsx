import { useForm } from "react-hook-form";
import { ADDRESS_LABELS, addressSchema } from "../schemas";
import { zodResolver } from "../../../utils/zodResolver";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", wide: true },
  {
    name: "phone",
    label: "Mobile number",
    autoComplete: "tel-national",
    inputMode: "numeric",
  },
  {
    name: "pincode",
    label: "Pincode",
    autoComplete: "postal-code",
    inputMode: "numeric",
  },
  {
    name: "address",
    label: "Address (house no., street, area)",
    autoComplete: "street-address",
    wide: true,
  },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "state", label: "State", autoComplete: "address-level1" },
];

// Shared by checkout and the address manager. `onSubmit` receives the
// validated address (plus `saveForLater` when `showSaveOption` is on).
export default function AddressForm({
  defaultValues,
  submitLabel = "Save address",
  showSaveOption = false,
  onSubmit,
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addressSchema),
    defaultValues: { label: "Home", ...defaultValues },
  });

  const submit = (values, event) => {
    const saveForLater =
      event?.target?.elements?.saveForLater?.checked ?? false;
    return onSubmit({ ...values, ...(showSaveOption ? { saveForLater } : {}) });
  };

  return (
    <form onSubmit={handleSubmit(submit)} noValidate className="address-form">
      <div className="form-grid">
        {fields.map((f) => (
          <div key={f.name} className={f.wide ? "form-grid__wide" : ""}>
            <label htmlFor={`addr-${f.name}`} className="field__label">
              {f.label}
            </label>
            <input
              id={`addr-${f.name}`}
              className="input input--sm"
              autoComplete={f.autoComplete}
              inputMode={f.inputMode}
              aria-invalid={!!errors[f.name]}
              {...register(f.name)}
            />
            {errors[f.name] && (
              <p className="field__error" role="alert">
                {errors[f.name].message}
              </p>
            )}
          </div>
        ))}

        <fieldset className="form-grid__wide chips">
          <legend className="field__label">Address type</legend>
          {ADDRESS_LABELS.map((label) => (
            <label key={label} className="chip">
              <input type="radio" value={label} {...register("label")} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      {showSaveOption && (
        <label className="check address-form__save">
          <input type="checkbox" name="saveForLater" defaultChecked />
          <span>Save this address for next time</span>
        </label>
      )}

      <div className="address-form__actions">
        <button type="submit" className="btn btn--brand btn--sm">
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn--outline btn--sm"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
