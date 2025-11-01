import React, { useState } from "react";
import { Form } from "./components/form";
import { List } from "./components/list";


function App() {
  const [products, setProducts] = useState([]);

  return (
    <div className="container">
      <h1>Mahsulot CRUD</h1>
      <Form setProducts={setProducts} />
      <List products={products} setProducts={setProducts} />
    </div>
  );
}

export default App;
