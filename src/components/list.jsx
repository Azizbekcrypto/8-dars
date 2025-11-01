import React, { useState } from "react";

export const List = ({ products, setProducts }) => {
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setEditName(product.name);
    setEditPrice(product.price);
  };

  const handleSave = () => {
    setProducts(products.map((p) =>
      p.id === editId ? { ...p, name: editName, price: editPrice } : p
    ));
    setEditId(null);
  };

  return (
    <div>
      <h2>Mahsulotlar ro‘yxati</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {editId === p.id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <input
                  type="number"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                />
                <button onClick={handleSave}>Saqlash</button>
              </>
            ) : (
              <>
                {p.name} — {p.price} so‘m
                <button onClick={() => handleEdit(p)}>✏️</button>
                <button onClick={() => handleDelete(p.id)}>🗑️</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
