import { useState, useEffect } from "react";

function Profile() {

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [subscription, setSubscription] =
    useState(null);

  useEffect(() => {

    const userInfo =
      JSON.parse(
        localStorage.getItem("userInfo")
      );

    const plan =
      JSON.parse(
        localStorage.getItem(
          "subscription"
        )
      );

    if (userInfo) {
      setUser(userInfo);
    }

    if (plan) {
      setSubscription(plan);
    }

  }, []);

  return (
    <div className="profile-page">

      {/* HEADER */}

      <div className="profile-header">

        <div className="profile-avatar">
          👤
        </div>

        <h1>{user.name}</h1>

        <p>{user.email}</p>

        <span className="member-badge">
          ⭐ Premium Member
        </span>

      </div>

      {/* STATS */}

      <div className="stats-grid">

        <div className="stat-box">
          <h2>12</h2>
          <p>Total Orders</p>
        </div>

        <div className="stat-box">
          <h2>₹1200</h2>
          <p>Total Savings</p>
        </div>

        <div className="stat-box">
          <h2>4.9⭐</h2>
          <p>Customer Rating</p>
        </div>

      </div>

      {/* PROFILE + SUBSCRIPTION */}

      <div className="profile-grid">

        <div className="profile-card">

          <h2>👤 Personal Information</h2>

          <div className="info-row">
            <span>Name</span>
            <strong>{user.name}</strong>
          </div>

          <div className="info-row">
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>

          <div className="info-row">
            <span>Phone</span>
            <strong>
              {user.phone || "Not Added"}
            </strong>
          </div>

          <button className="edit-btn">
            Edit Profile
          </button>

        </div>

        <div className="subscription-card">

          <h2>
            🥛 Current Subscription
          </h2>

          {subscription ? (
            <>
              <h3>
                {subscription.title}
              </h3>

              <p>
                {subscription.price}
              </p>

              <p>
                {subscription.quantity}
              </p>

              <div className="delivery-box">
                🚚 Next Delivery:
                Tomorrow 6:00 AM
              </div>
            </>
          ) : (
            <p>
              No Active Subscription
            </p>
          )}

        </div>

      </div>

    </div>
  );
}

export default Profile;