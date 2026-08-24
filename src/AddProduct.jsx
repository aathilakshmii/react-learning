import { useState } from "react";

function AddProduct({ onAdd }) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  function handleSubmit(e) {

    e.preventDefault();

    if (!name || !price || !category) {
      alert("Please fill all fields");
      return;
    }

    const newProduct = {
      name: name,
      price: Number(price),
      category: category
    };

    onAdd(newProduct);

    setName("");
    setPrice("");
    setCategory("");
  }

  return (
    <form
      className="add-product"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Product Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">
        Add Product
      </button>

    </form>
  );
}

export default AddProduct;