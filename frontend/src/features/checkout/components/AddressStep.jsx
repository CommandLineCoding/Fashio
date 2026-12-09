import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";
import AddressCard from "../../profile/components/AddressCard";
import AddressForm from "../../profile/components/AddressForm";
import {
  addAddress,
  selectAddresses,
  selectDefaultAddress,
} from "../../profile/store/addressesSlice";

// Step 1: choose a saved address or enter a new one.
export default function AddressStep({ initialAddress, onContinue }) {
  const dispatch = useDispatch();
  const saved = useSelector(selectAddresses);
  const defaultAddress = useSelector(selectDefaultAddress);
  const [adding, setAdding] = useState(saved.length === 0);
  const [selectedId, setSelectedId] = useState(
    initialAddress?.id ?? defaultAddress?.id ?? null,
  );
  // Coming back after entering a one-time address: keep what was typed.
  const unsavedAddress =
    initialAddress && !saved.some((a) => a.id === initialAddress.id)
      ? initialAddress
      : undefined;
  const selected = saved.find((a) => a.id === selectedId) ?? null;

  const submitNew = ({ saveForLater, ...values }) => {
    if (saveForLater) {
      const { payload } = dispatch(addAddress(values));
      onContinue({ ...values, id: payload.id });
    } else {
      onContinue({ ...values, id: "one-time" });
    }
  };

  if (adding) {
    return (
      <AddressForm
        defaultValues={unsavedAddress}
        showSaveOption
        submitLabel="Deliver to this address"
        onSubmit={submitNew}
        onCancel={saved.length ? () => setAdding(false) : undefined}
      />
    );
  }

  return (
    <div>
      <div
        className="address-list"
        role="radiogroup"
        aria-label="Saved addresses"
      >
        {saved.map((address) => (
          <AddressCard
            key={address.id}
            address={address}
            selected={address.id === selectedId}
            onSelect={() => setSelectedId(address.id)}
          />
        ))}
      </div>
      <button
        type="button"
        className="link-button"
        onClick={() => setAdding(true)}
      >
        <Plus size={16} /> Add a new address
      </button>
      <div className="step-actions">
        <button
          type="button"
          className="btn btn--brand btn--sm"
          disabled={!selected}
          onClick={() => onContinue(selected)}
        >
          Deliver to this address
        </button>
      </div>
    </div>
  );
}
