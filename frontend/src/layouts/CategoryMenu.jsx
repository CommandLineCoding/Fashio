import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { productCategories } from "../features/catalog/data/catalog";

// "Categories" dropdown in the header. A disclosure button, so it works with
// mouse, touch and keyboard: Escape or an outside click closes it.
export default function CategoryMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        rootRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="catmenu" ref={rootRef}>
      <button
        type="button"
        className="catmenu__btn"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        Categories <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <ul id={menuId} className="catmenu__list">
          {productCategories.map((category) => (
            <li key={category}>
              <Link
                to={`/shop/all?category=${encodeURIComponent(category)}`}
                onClick={() => setOpen(false)}
              >
                {category}
              </Link>
            </li>
          ))}
          <li className="catmenu__all">
            <Link to="/shop/all" onClick={() => setOpen(false)}>
              View all products
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}
