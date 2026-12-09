import { useEffect } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Modal behaviour for drawers and dialogs while `open` is true: moves focus
// inside, keeps Tab within the container, closes on Escape, locks page
// scrolling and gives focus back to whatever opened it. `onClose` should be a
// stable function (wrap it in useCallback).
export function useDialog({ open, onClose, containerRef }) {
  useEffect(() => {
    const container = containerRef.current;
    if (!open || !container) return undefined;

    const opener = document.activeElement;
    const focusables = () => [...container.querySelectorAll(FOCUSABLE)];
    // Prefer an element marked data-autofocus, else the first focusable one.
    (
      container.querySelector("[data-autofocus]") ??
      focusables()[0] ??
      container
    ).focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [open, onClose, containerRef]);
}
