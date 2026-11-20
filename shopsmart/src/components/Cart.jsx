import { useCart } from "../context/CartContext";

function Cart({ onBack }) {
  const { items, increase, decrease, removeItem, total } = useCart();

  return (
    <div className="cart">
      <button onClick={onBack}>← Back to shop</button>
      <h2>Your Cart</h2>

      {items.length === 0 && <p className="message">Cart is empty</p>}

      {items.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />
          <div className="cart-info">
            <h4>{item.title}</h4>
            <p>${item.price}</p>
          </div>
          <div className="quantity">
            <button onClick={() => decrease(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increase(item.id)}>+</button>
          </div>
          <p>${(item.price * item.quantity).toFixed(2)}</p>
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}

      {items.length > 0 && <h3 className="total">Total: ${total.toFixed(2)}</h3>}
    </div>
  );
}

export default Cart;
