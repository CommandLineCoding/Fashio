import {
  PRICE_MAX,
  PRICE_STEP,
  brands,
  colorSwatches,
  productCategories,
  productColors,
} from "../data/catalog";
import { discountOptions } from "../utils/filterProducts";
import PriceRangeSlider from "./PriceRangeSlider";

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
    onChange({ [key]: next.join(",") });
  };

  const low = Math.min(Number(params.get("minPrice")) || 0, PRICE_MAX);
  const high = Math.min(Number(params.get("maxPrice")) || PRICE_MAX, PRICE_MAX);
  const selectedColors = list("color");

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
      <fieldset className="filter-group">
        <legend>Price</legend>
        <PriceRangeSlider
          min={0}
          max={PRICE_MAX}
          step={PRICE_STEP}
          low={low}
          high={high}
          onChange={(nextLow, nextHigh) =>
            onChange({
              minPrice: nextLow > 0 ? String(nextLow) : "",
              maxPrice: nextHigh < PRICE_MAX ? String(nextHigh) : "",
            })
          }
        />
      </fieldset>
      <fieldset className="filter-group">
        <legend>Color</legend>
        <div className="swatches">
          {productColors.map((color) => {
            const on = selectedColors.includes(color);
            return (
              <button
                key={color}
                type="button"
                className={`swatch${on ? " is-on" : ""}`}
                style={{ "--swatch": colorSwatches[color] }}
                aria-pressed={on}
                aria-label={color}
                title={color}
                onClick={() => toggle("color")(color)}
              />
            );
          })}
        </div>
      </fieldset>
      <RadioGroup
        title="Discount"
        name="discount"
        options={discountOptions}
        value={params.get("discount")}
        onChange={(v) => onChange({ discount: v })}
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
