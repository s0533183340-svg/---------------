import { useState } from "react";

export default function AddCandidate({ onAdd }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !image.trim()) return;
    onAdd(name.trim(), image.trim());
    setName("");
    setImage("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="שם המועמד/ת"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="אימוג'י (למשל😍)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <button type="submit">הוסף מועמד/ת</button>
    </form>
  );
}