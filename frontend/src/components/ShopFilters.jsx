import { brands, productCategories } from "../data/catalog";
import { discountOptions, priceRanges } from "../utils/filterProducts";

function CheckGroup({ title, options, selected, onToggle }) {
  return (
    <fieldset className="filter-group">
      <legend>{title}</legend>
      {options.map((opt) => (
        <label key={opt} className="check">
          <input
            type="checkbox"
            checked={selected.includes(opt)}
            onChange={() => onToggle(opt)}
          />
          <span>{opt}</span>
        </label>
      ))}
    </fieldset>
  );
}

function RadioGroup({ title, name, options, value, onChange }) {
  return (
    <fieldset className="filter-group">
      <legend>{title}</legend>
      {options.map((opt) => (
        <label key={opt.id} className="check">
          <input
            type="radio"
            name={name}
            checked={value === opt.id}
            onChange={() => onChange(opt.id)}
          />
          <span>{opt.label}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default function ShopFilters({ params, onChange, onClear }) {
  const list = (key) => params.get(key)?.split(",").filter(Boolean) ?? [];
  const toggle = (key) => (value) => {
    const current = list(key);
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange(key, next.join(","));
  };

  return (
    <div className="filters">
      <div className="filters__head">
        <h2>Filters</h2>
        <button type="button" onClick={onClear}>
          Clear all
        </button>
      </div>
      <CheckGroup
        title="Category"
        options={productCategories}
        selected={list("category")}
        onToggle={toggle("category")}
      />
      <RadioGroup
        title="Price"
        name="price"
        options={priceRanges}
        value={params.get("price")}
        onChange={(v) => onChange("price", v)}
      />
      <RadioGroup
        title="Discount"
        name="discount"
        options={discountOptions}
        value={params.get("discount")}
        onChange={(v) => onChange("discount", v)}
      />
      <CheckGroup
        title="Brand"
        options={brands}
        selected={list("brand")}
        onToggle={toggle("brand")}
      />
    </div>
  );
}
