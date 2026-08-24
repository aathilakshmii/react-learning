function ProductCard({ product, onDelete }) {

  return (
    <div className="product-card">

      <h2>{product.name}</h2>

      <p>Price: ₹{product.price}</p>

      <p>Category: {product.category}</p>

      <button
        onClick={() => onDelete(product.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default ProductCard;