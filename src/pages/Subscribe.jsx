import { useState } from "react";

function Subscribe() {

const [email, setEmail] = useState("");

const handleSubscribe = (e) => {
e.preventDefault();

alert(
  `Thank you for subscribing, ${email}!`
);

setEmail("");


};

return ( <div className="subscribe-page">


  <div className="subscribe-overlay">

    <div className="subscribe-card">

      <h1> Stay Fresh With Organic Doodh</h1>

      <p>
        Subscribe to receive exclusive
        offers, fresh dairy updates,
        discounts, and farm news.
      </p>

      <form onSubmit={handleSubscribe}>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <button type="submit">
          Subscribe Now
        </button>

      </form>

      <div className="benefits">

        <div className="benefit-card">
          🚚 Daily Delivery Updates
        </div>

        <div className="benefit-card">
          🎁 Exclusive Discounts
        </div>

        <div className="benefit-card">
           Fresh Product Alerts
        </div>

      </div>

    </div>

  </div>

</div>


);
}

export default Subscribe;
