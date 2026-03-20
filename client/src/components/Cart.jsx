import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    totalPrice,
    increaseQty,
    decreaseQty,
  } = useCart();

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid gray",
              margin: "10px",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{item.name}</h3>

            <p>Price: ₹{item.price}</p>

            <div style={{ marginBottom: "10px" }}>
              <button onClick={() => decreaseQty(item.id)}>-</button>

              <span style={{ margin: "0 10px" }}>
                {item.quantity}
              </span>

              <button onClick={() => increaseQty(item.id)}>+</button>
            </div>

            <p>Subtotal: ₹{item.price * item.quantity}</p>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))
      )}

      <h2>Total: ₹{totalPrice}</h2>

      {/* ✅ FIXED Checkout Button */}
      <Link to="/checkout">
        <button style={{ marginTop: "20px" }}>
          Proceed to Checkout
        </button>
      </Link>
    </div>
  );
};

export default Cart;