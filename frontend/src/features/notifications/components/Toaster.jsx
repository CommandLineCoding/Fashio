import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { dismissToast } from "../store/toastSlice";

const ICONS = { success: CircleCheck, error: CircleAlert, info: Info };
const DURATION = { success: 4000, info: 4000, error: 7000 };

function Toast({ toast }) {
  const dispatch = useDispatch();
  const [paused, setPaused] = useState(false);
  const Icon = ICONS[toast.type];

  // Auto-dismiss, but not while the pointer or keyboard focus is on the toast.
  useEffect(() => {
    if (paused) return undefined;
    const timer = setTimeout(
      () => dispatch(dismissToast(toast.id)),
      DURATION[toast.type],
    );
    return () => clearTimeout(timer);
  }, [paused, dispatch, toast.id, toast.type]);

  return (
    <li
      className={`toast toast--${toast.type}`}
      role={toast.type === "error" ? "alert" : "status"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Icon size={20} aria-hidden="true" />
      <span className="toast__message">{toast.message}</span>
      <button
        type="button"
        className="toast__close"
        aria-label="Dismiss notification"
        onClick={() => dispatch(dismissToast(toast.id))}
      >
        <X size={16} />
      </button>
    </li>
  );
}

// The list is always rendered so screen readers register it before the first
// message arrives.
export default function Toaster() {
  const items = useSelector((s) => s.toasts.items);

  return (
    <ul className="toaster" aria-label="Notifications">
      {items.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </ul>
  );
}
