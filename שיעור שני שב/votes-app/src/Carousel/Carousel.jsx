import { useState, useEffect } from "react";
import CarouselItem from "./CarouselItem";
import "./Carousel.css";

function Carousel({ images, intervalSeconds = 3 }) {
  const [selected, setSelected] = useState(0);

  function move(step) {
    setSelected((prev) => (prev + step + images.length) % images.length);
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      move(1);
    }, intervalSeconds * 1000);

    return () => clearTimeout(timer);
  }, [selected, intervalSeconds, images.length]);

  return (
    <div className="carousel">
      {images.map((src, index) => (
        index === selected && (
          <CarouselItem key={src} src={src} alt={`תמונה ${index + 1}`} />
        )
      ))}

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
        {images.map((src, index) => (
          <button
            key={src}
            className={`carousel-dot ${index === selected ? "active" : ""}`}
            onClick={() => setSelected(index)}
            aria-label={`תמונה ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Carousel;