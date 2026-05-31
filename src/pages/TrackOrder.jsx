import { useState } from "react";

function TrackOrder() {

  const [status] = useState(3);

  const steps = [
    "Order Placed",
    "Processing",
    "Out For Delivery",
    "Delivered"
  ];

  return (
    <div className="track-order-page">

      <h1>📦 Track Your Order</h1>

      <div className="timeline">

        {steps.map((step, index) => (
          <div
            key={index}
            className={`step ${
              index <= status
                ? "active"
                : ""
            }`}
          >
            <div className="circle">
              {index + 1}
            </div>

            <p>{step}</p>
          </div>
        ))}

      </div>

    </div>
  );
}

export default TrackOrder;