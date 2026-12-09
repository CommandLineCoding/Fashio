// Read-only address block, optionally selectable (checkout) or with actions
// (address manager).
export default function AddressCard({
  address,
  selected = false,
  onSelect,
  actions,
}) {
  const body = (
    <>
      <span className="address-card__top">
        <strong>{address.name}</strong>
        <span className="address-card__tag">{address.label}</span>
        {address.isDefault && (
          <span className="address-card__tag address-card__tag--default">
            Default
          </span>
        )}
      </span>
      <span className="address-card__lines">
        {address.address}, {address.city}, {address.state} – {address.pincode}
      </span>
      <span className="address-card__phone">Mobile: {address.phone}</span>
    </>
  );

  if (onSelect) {
    return (
      <label
        className={`address-card is-selectable${selected ? " is-selected" : ""}`}
      >
        <input
          type="radio"
          name="address"
          checked={selected}
          onChange={onSelect}
        />
        <span className="address-card__body">{body}</span>
      </label>
    );
  }

  return (
    <div className="address-card">
      <div className="address-card__body">{body}</div>
      {actions && <div className="address-card__actions">{actions}</div>}
    </div>
  );
}
