import { useId, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useDebouncedValue } from "../../../hooks/useDebouncedValue";
import { formatPrice } from "../../../utils/format";
import { suggest } from "../utils/search";

// Wraps the first match of the typed term in <mark>.
function Highlight({ text, term }) {
  const index = term ? text.toLowerCase().indexOf(term.toLowerCase()) : -1;
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark>{text.slice(index, index + term.length)}</mark>
      {text.slice(index + term.length)}
    </>
  );
}

// Header search with debounced autocomplete, following the ARIA combobox
// pattern: arrow keys move through options, Enter picks one, Escape closes.
export default function SearchBar({ onNavigate }) {
  const navigate = useNavigate();
  const listId = useId();
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const term = useDebouncedValue(query.trim(), 250);
  const results = useMemo(() => suggest(term), [term]);

  // One flat list so keyboard navigation can walk across the groups.
  const options = useMemo(() => {
    const list = [
      ...results.products.map((p) => ({
        key: `p-${p.id}`,
        kind: "product",
        product: p,
        to: `/product/${p.id}`,
      })),
      ...results.categories.map((c) => ({
        key: `c-${c}`,
        kind: "category",
        label: c,
        to: `/shop/all?category=${encodeURIComponent(c)}`,
      })),
      ...results.brands.map((b) => ({
        key: `b-${b}`,
        kind: "brand",
        label: b,
        to: `/shop/all?brand=${encodeURIComponent(b)}`,
      })),
    ];
    if (term.length >= 2) {
      list.push({
        key: "search",
        kind: "search",
        label: term,
        to: `/shop/all?q=${encodeURIComponent(term)}`,
      });
    }
    return list;
  }, [results, term]);

  const expanded = open && options.length > 0;

  const go = (to, clear = false) => {
    navigate(to);
    setOpen(false);
    setActive(-1);
    if (clear) setQuery("");
    onNavigate?.();
  };

  const submit = (event) => {
    event.preventDefault();
    const picked = options[active];
    if (picked) {
      go(picked.to, picked.kind === "product");
      return;
    }
    const q = query.trim();
    go(q ? `/shop/all?q=${encodeURIComponent(q)}` : "/shop/all");
  };

  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      if (open) {
        event.preventDefault();
        setOpen(false);
        setActive(-1);
      }
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    if (!options.length) return;
    setOpen(true);
    const step = event.key === "ArrowDown" ? 1 : -1;
    setActive((i) => (i + step + options.length) % options.length);
  };

  const optionId = (i) => `${listId}-${i}`;
  let lastKind = null;

  return (
    <form
      className="search"
      role="search"
      onSubmit={submit}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false);
          setActive(-1);
        }
      }}
    >
      <Search size={20} aria-hidden="true" />
      <input
        ref={inputRef}
        type="search"
        role="combobox"
        aria-label="Search"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          expanded && active >= 0 ? optionId(active) : undefined
        }
        autoComplete="off"
        placeholder="Search for clothing, brands, trends"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />

      {expanded && (
        <ul
          id={listId}
          role="listbox"
          className="suggest"
          aria-label="Suggestions"
        >
          {options.map((opt, i) => {
            const heading =
              opt.kind !== lastKind && opt.kind !== "search"
                ? {
                    product: "Products",
                    category: "Categories",
                    brand: "Brands",
                  }[opt.kind]
                : null;
            lastKind = opt.kind;
            return (
              <li key={opt.key} role="presentation">
                {heading && <p className="suggest__group">{heading}</p>}
                <div
                  id={optionId(i)}
                  role="option"
                  aria-selected={i === active}
                  className={`suggest__option suggest__option--${opt.kind}${i === active ? " is-active" : ""}`}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => go(opt.to, opt.kind === "product")}
                >
                  {opt.kind === "product" && (
                    <>
                      <img
                        src={opt.product.image}
                        alt=""
                        width="36"
                        height="45"
                      />
                      <span className="suggest__text">
                        <span>
                          <Highlight
                            text={`${opt.product.brand} ${opt.product.name}`}
                            term={term.split(/\s+/)[0]}
                          />
                        </span>
                        <span className="muted">
                          {formatPrice(opt.product.price)}
                        </span>
                      </span>
                    </>
                  )}
                  {(opt.kind === "category" || opt.kind === "brand") && (
                    <span className="suggest__text">
                      <span>
                        <Highlight
                          text={opt.label}
                          term={term.split(/\s+/)[0]}
                        />
                      </span>
                    </span>
                  )}
                  {opt.kind === "search" && (
                    <span className="suggest__text">
                      <span>
                        Search for <strong>“{opt.label}”</strong>
                      </span>
                    </span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </form>
  );
}
