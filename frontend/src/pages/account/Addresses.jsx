import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";
import Modal from "../../components/Modal";
import AddressCard from "../../features/profile/components/AddressCard";
import AddressForm from "../../features/profile/components/AddressForm";
import {
  addAddress,
  removeAddress,
  selectAddresses,
  setDefaultAddress,
  updateAddress,
} from "../../features/profile/store/addressesSlice";
import { useToast } from "../../features/notifications/useToast";

export default function AccountAddresses() {
  const dispatch = useDispatch();
  const addresses = useSelector(selectAddresses);
  const toast = useToast();
  // null | { type: "add" } | { type: "edit" | "delete", address }
  const [modal, setModal] = useState(null);
  const close = useCallback(() => setModal(null), []);

  const submit = (values) => {
    if (modal.type === "edit") {
      dispatch(updateAddress({ id: modal.address.id, changes: values }));
      toast.success("Address updated");
    } else {
      dispatch(addAddress(values));
      toast.success("Address added");
    }
    close();
  };

  return (
    <>
      <div className="panel__head">
        <h2 className="panel__title">Saved addresses</h2>
        <button
          type="button"
          className="btn btn--brand btn--sm"
          onClick={() => setModal({ type: "add" })}
        >
          <Plus size={16} /> Add address
        </button>
      </div>

      {addresses.length ? (
        <div className="address-list">
          {addresses.map((address) => (
            <AddressCard
              key={address.id}
              address={address}
              actions={
                <>
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => setModal({ type: "edit", address })}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="link-button link-button--danger"
                    onClick={() => setModal({ type: "delete", address })}
                  >
                    Delete
                  </button>
                  {!address.isDefault && (
                    <button
                      type="button"
                      className="link-button"
                      onClick={() => {
                        dispatch(setDefaultAddress(address.id));
                        toast.success("Default address changed");
                      }}
                    >
                      Set as default
                    </button>
                  )}
                </>
              }
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          <h2>No saved addresses</h2>
          <p>Add one now and checkout will be a few taps faster.</p>
        </div>
      )}

      {modal && modal.type !== "delete" && (
        <Modal
          open
          title={modal.type === "edit" ? "Edit address" : "Add a new address"}
          onClose={close}
        >
          <AddressForm
            defaultValues={modal.address}
            submitLabel={
              modal.type === "edit" ? "Save changes" : "Save address"
            }
            onSubmit={submit}
            onCancel={close}
          />
        </Modal>
      )}

      {modal?.type === "delete" && (
        <Modal open title="Delete this address?" onClose={close}>
          <p className="muted">
            {modal.address.name}, {modal.address.address}, {modal.address.city}{" "}
            will be removed from your saved addresses.
          </p>
          <div className="address-form__actions">
            <button
              type="button"
              className="btn btn--crimson btn--sm"
              data-autofocus
              onClick={() => {
                dispatch(removeAddress(modal.address.id));
                toast.info("Address deleted");
                close();
              }}
            >
              Delete
            </button>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={close}
            >
              Keep it
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
