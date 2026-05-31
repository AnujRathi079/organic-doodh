import { useState } from "react";

function Subscription() {

  const plans = [
    {
      id: 1,
      title: "Daily Milk",
      price: "₹999/month",
      quantity: "1 Litre Daily"
    },
    {
      id: 2,
      title: "Family Pack",
      price: "₹1999/month",
      quantity: "2 Litre Daily"
    },
    {
      id: 3,
      title: "Premium Pack",
      price: "₹2999/month",
      quantity: "3 Litre Daily"
    }
  ];

  const [selected, setSelected] =
    useState(null);

  const subscribe = (plan) => {

    localStorage.setItem(
      "subscription",
      JSON.stringify(plan)
    );

    alert(
      `${plan.title} Subscription Activated 🎉`
    );

    setSelected(plan.id);
  };

  return (
    <div className="subscription-page">

      <h1>
         Choose Your Subscription
      </h1>

      <div className="subscription-grid">

        {plans.map((plan) => (

          <div
            key={plan.id}
            className={`subscription-card ${
              selected === plan.id
                ? "active-plan"
                : ""
            }`}
          >

            <h2>{plan.title}</h2>

            <h3>{plan.price}</h3>

            <p>{plan.quantity}</p>

            <button
              onClick={() =>
                subscribe(plan)
              }
            >
              Subscribe
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Subscription;