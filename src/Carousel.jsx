import { useCallback, useEffect, useRef, useState } from "react";

export default function Carousel({ items, renderItem }) {
  const trackRef = useRef(null);
  const slideRef = useRef(null);
  const [index, setIndex] = useState(0);

  const step = useCallback(() => {
    const track = trackRef.current;
    const slide = slideRef.current;
    if (!track || !slide) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    return slide.offsetWidth + gap;
  }, []);

  const scrollByDirection = useCallback(
    (direction) => {
      const track = trackRef.current;
      if (!track) return;
      track.scrollBy({ left: step() * direction, behavior: "smooth" });
    },
    [step]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const s = step();
        if (!s) return;
        const i = Math.round(track.scrollLeft / s);
        setIndex(Math.min(items.length - 1, Math.max(0, i)));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items.length, step]);

  return (
    <div className="carousel">
      <button
        type="button"
        className="carousel-arrow carousel-arrow-prev"
        onClick={() => scrollByDirection(-1)}
        aria-label="Previous photo"
        disabled={index === 0}
      >
        ‹
      </button>

      <div className="carousel-track" ref={trackRef}>
        {items.map((item, i) => (
          <div
            className="carousel-slide"
            ref={i === 0 ? slideRef : null}
            key={i}
          >
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="carousel-arrow carousel-arrow-next"
        onClick={() => scrollByDirection(1)}
        aria-label="Next photo"
        disabled={index === items.length - 1}
      >
        ›
      </button>

      <p className="carousel-counter">
        {index + 1} / {items.length}
      </p>
    </div>
  );
}
