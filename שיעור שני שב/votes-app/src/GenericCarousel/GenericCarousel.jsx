import { useState, useEffect, Children } from "react";
import GenericCarouselItem from "./GenericCarouselItem";
import "../Carousel/Carousel.css";

function GenericCarousel({ children, intervalSeconds = 3 }) {
  const items = Children.toArray(children);
  const [selected, setSelected] = useState(0);

  function move(step) {
    if (items.length === 0) return;
    setSelected((prev) => (prev + step + items.length) % items.length);
  }

  useEffect(() => {
    if (items.length <= 1) return;

    const timer = setTimeout(() => {
      move(1);
    }, intervalSeconds * 1000);

    return () => clearTimeout(timer);
  }, [selected, intervalSeconds, items.length]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="carousel">
      {items.map(
        (item, index) =>
          index === selected && (
            <GenericCarouselItem key={index}>{item}</GenericCarouselItem>
          )
      )}

      <button
        className="carousel-arrow prev"
        onClick={() => move(-1)}
        aria-label="הקודם"
      >
        ❮
      </button>

      <button
        className="carousel-arrow next"
        onClick={() => move(1)}
        aria-label="הבא"
      >
        ❯
      </button>

      <div className="carousel-dots">
        {items.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === selected ? "active" : ""}`}
            onClick={() => setSelected(index)}
            aria-label={`שקופית ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default GenericCarousel;