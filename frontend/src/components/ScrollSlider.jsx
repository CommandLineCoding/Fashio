import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Horizontal scroll-snap slider with prev/next buttons. The buttons only show
// when the content actually overflows. Swipe, trackpad and keyboard scrolling
// work natively.
export default function ScrollSlider({
  children,
  label,
  slideWidth = 240,
  className = "",
}) {
  const trackRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  const count = Children.count(children);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  // ResizeObserver reports the initial size, so no direct call is needed.
  useEffect(() => {
    const el = trackRef.current;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, count]);

  const scrollByPage = (direction) => {
    const el = trackRef.current;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    el.scrollBy({
      left: direction * el.clientWidth * 0.85,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const overflowing = !(edges.start && edges.end);

  return (
    <div
      className={`slider ${className}`}
      style={{ "--slide-w": `${slideWidth}px` }}
    >
      {overflowing && (
        <button
          type="button"
          className="slider__btn slider__btn--prev"
          aria-label={`Previous ${label}`}
          disabled={edges.start}
          onClick={() => scrollByPage(-1)}
        >
          <ChevronLeft size={20} />
        </button>
      )}
      <ul
        ref={trackRef}
        className="slider__track"
        aria-label={label}
        tabIndex={0}
        onScroll={update}
      >
        {Children.map(children, (child, i) => (
          <li key={child?.key ?? i}>{child}</li>
        ))}
      </ul>
      {overflowing && (
        <button
          type="button"
          className="slider__btn slider__btn--next"
          aria-label={`Next ${label}`}
          disabled={edges.end}
          onClick={() => scrollByPage(1)}
        >
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
}
