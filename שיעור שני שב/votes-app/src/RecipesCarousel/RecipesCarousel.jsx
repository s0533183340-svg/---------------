import { useState, useEffect } from "react";
import GenericCarousel from "../GenericCarousel/GenericCarousel";

const RECIPES_URL = "https://dummyjson.com/recipes?limit=6&select=name,image";

function RecipesCarousel() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadImages() {
      try {
        const response = await fetch(RECIPES_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`שגיאה בטעינה: ${response.status}`);
        }

        const data = await response.json();
        const urls = data.recipes.map((recipe) => recipe.image);

        setImages(urls);
        setLoading(false);
      } catch (err) {
        if (err.name === "AbortError") return;

        setError(err.message);
        setLoading(false);
      }
    }

    loadImages();

    return () => controller.abort();
  }, []);

  if (loading) {
    return <div className="carousel-message">טוען...</div>;
  }

  if (error) {
    return <div className="carousel-message error">{error}</div>;
  }

  return (
    <GenericCarousel intervalSeconds={4}>
      {images.map((src) => (
        <img key={src} src={src} alt="מתכון" />
      ))}
    </GenericCarousel>
  );
}

export default RecipesCarousel;