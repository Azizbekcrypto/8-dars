import React, { useState } from "react";

export const Form = ({ setProducts }) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price) return;

    setProducts((prev) => [
      ...prev,
      { id: Date.now(), name, price },
    ]);

    setName("");
    setPrice("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Mahsulot nomi"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Narxi"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button type="submit">Qo‘shish</button>
    </form>
  );
};
