import { useNavigate } from "react-router-dom";

function Orders() {
  const navigate = useNavigate();

  const orders = [
    {
      id: "1001",
      product: "Organic Milk",
      quantity: "2 Litres",
      status: "Delivered ✅",
    },
    {
      id: "1002",
      product: "Fresh Paneer",
      quantity: "500 gm",
      status: "Processing ⏳",
    },
    {
      id: "1003",
      product: "Desi Butter",
      quantity: "1 Kg",
      status: "Out For Delivery 🚚",
    },
  ];

  return (
    <div className="orders-page">

      <h1> My Orders</h1>

      <div className="orders-grid">

        {orders.map((order) => (
          <div
            className="order-card"
            key={order.id}
          >

            <h3>
              Order #{order.id}
            </h3>

            <p>
              Product:
              {order.product}
            </p>

            <p>
              Quantity:
              {order.quantity}
            </p>

            <span>
              {order.status}
            </span>

          </div>
        ))}

      </div>

      <button
        className="back-btn"
        onClick={() =>
          navigate("/dashboard")
        }
      >
        Back To Dashboard
      </button>

    </div>
  );
}

export default Orders;