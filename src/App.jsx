import { useState } from "react";

import ProductList from "./ProductList";
import AddProduct from "./AddProduct";
import SearchBar from "./SearchBar";

function App() {

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      category: "Electronics"
    },
    {
      id: 2,
      name: "Mobile",
      price: 20000,
      category: "Electronics"
    },
    {
      id: 3,
      name: "Shoes",
      price: 2500,
      category: "Fashion"
    }
  ]);

  const [search, setSearch] = useState("");

  // Delete Product
  function handleDelete(id) {
    setProducts(
      products.filter((product) => product.id !== id)
    );
  }

  // Add Product
  function handleAdd(newProduct) {
    setProducts([
      ...products,
      {
        ...newProduct,
        id: Date.now()
      }
    ]);
  }

  // Search Product
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">

      <h1>Product Management App</h1>

      <p>Total Products: {products.length}</p>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <AddProduct
        onAdd={handleAdd}
      />

      <ProductList
        products={filteredProducts}
        onDelete={handleDelete}
      />

    </div>
  );
}

export default App;