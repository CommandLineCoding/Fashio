import { formatPrice } from "../../../utils/format";

// Two stacked range inputs form a dual-thumb slider. Values are always kept
// at least one step apart.
export default function PriceRangeSlider({
  min,
  max,
  step,
  low,
  high,
  onChange,
}) {
  const pct = (v) => ((v - min) / (max - min)) * 100;

  return (
    <div className="range">
      <div className="range__values">
        <span>{formatPrice(low)}</span>
        <span>{formatPrice(high)}</span>
      </div>
      <div
        className="range__track"
        style={{ "--lo": `${pct(low)}%`, "--hi": `${pct(high)}%` }}
      >
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={low}
          aria-label="Minimum price"
          onChange={(e) =>
            onChange(Math.min(Number(e.target.value), high - step), high)
          }
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={high}
          aria-label="Maximum price"
          onChange={(e) =>
            onChange(low, Math.max(Number(e.target.value), low + step))
          }
        />
      </div>
    </div>
  );
}
