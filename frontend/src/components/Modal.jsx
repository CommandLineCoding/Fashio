import { useId, useRef } from "react";
import { X } from "lucide-react";
import { useDialog } from "../hooks/useDialog";

// Centered dialog with a scrim. `onClose` must be a stable function
// (useCallback or a state setter). Put `data-autofocus` on the element that
// should receive focus first.
export default function Modal({ open, title, onClose, children }) {
  const panelRef = useRef(null);
  const titleId = useId();
  useDialog({ open, onClose, containerRef: panelRef });

  if (!open) return null;

  return (
    <div className="modal">
      <div className="modal__scrim" onClick={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <header className="modal__head">
          <h2 id={titleId}>{title}</h2>
          <button
            type="button"
            className="drawer__close"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </header>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
