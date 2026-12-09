import { useState } from "react";

const canHover = () => window.matchMedia("(hover: hover)").matches;

// Thumbnail switcher with a 2x zoom: follows the pointer on devices that
// hover, toggles on tap/Enter elsewhere.
export default function ProductGallery({ images, thumbs, alt }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(null); // { x, y } in percent, or null

  const originFrom = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - box.left) / box.width) * 100,
      y: ((e.clientY - box.top) / box.height) * 100,
    };
  };

  return (
    <div className="gallery">
      <ul className="gallery__thumbs">
        {images.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              className={i === active ? "is-active" : ""}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              onClick={() => {
                setActive(i);
                setZoom(null);
              }}
            >
              <img
                src={thumbs[i]}
                alt=""
                loading="lazy"
                decoding="async"
                width="84"
                height="105"
              />
            </button>
          </li>
        ))}
      </ul>

      <div
        className={`gallery__main${zoom ? " is-zoomed" : ""}`}
        role="button"
        tabIndex={0}
        aria-label={zoom ? "Zoom out" : "Zoom in"}
        onMouseMove={(e) => canHover() && setZoom(originFrom(e))}
        onMouseLeave={() => canHover() && setZoom(null)}
        onClick={(e) => {
          if (canHover()) return;
          // Read the pointer position now: the event is gone by the time a
          // state updater function runs.
          const origin = originFrom(e);
          setZoom((z) => (z ? null : origin));
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setZoom((z) => (z ? null : { x: 50, y: 50 }));
          }
          if (e.key === "Escape") setZoom(null);
        }}
      >
        <img
          src={images[active]}
          alt={alt}
          width="800"
          height="1000"
          decoding="async"
          fetchPriority="high"
          style={
            zoom
              ? {
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                  transform: "scale(2)",
                }
              : undefined
          }
        />
      </div>
    </div>
  );
}
