import { useCart } from "../context/CartContext";

function ProductCard({ product, onView }) {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>
      <p>${product.price} | ⭐ {product.rating}</p>
      <div className="card-buttons">
        <button onClick={() => onView(product.id)}>View</button>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
