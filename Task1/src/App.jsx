import React, { useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar.jsx";
import ProductList from "./components/ProductList.jsx";
import useSearchs from "./hooks/UseSearchs.jsx";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Tablet", price: 15000 },
  { id: 4, name: "Keyboard", price: 1000 },
  { id: 5, name: "Mouse", price: 500 },
];

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = useSearchs(products, searchTerm);

  return (
    <div className="container">
      <h2>Product Search</h2>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ProductList
        products={filteredProducts}
        totalCount={products.length}
      />
    </div>
  );
};

export default App;
