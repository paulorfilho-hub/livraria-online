import React from "react";
import ProductList from "./Components/ProductList";
import Cart from "./Components/Cart";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>📖 Livraria Online</h1>
      <ProductList />
      <Cart />
    </div>
  );
}

export default App;
