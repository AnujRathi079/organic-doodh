import { useState } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const removeItem = (id) => {
    const updated = cartItems.filter(
      (item) => item.id !== id
    );

    setCartItems(updated);

    localStorage.setItem(
      "cart",
      JSON.stringify(updated)
    );
  };

  const total = cartItems.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <h1>🛒 My Cart</h1>

      {cartItems.length === 0 ? (
        <h3>Your Cart Is Empty</h3>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              className="cart-card"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.name}
              />

              <div>
                <h3>{item.name}</h3>
                <p>Qty: {item.quantity}</p>
                <p>₹{item.price}</p>
              </div>

              <button
                onClick={() =>
                  removeItem(item.id)
                }
              >
                Remove
              </button>
            </div>
          ))}

          <h2>Total ₹{total}</h2>
        </>
      )}
    </div>
  );
}

export default Cart;