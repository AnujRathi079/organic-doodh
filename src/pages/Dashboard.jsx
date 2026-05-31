
import { Navigate, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  if (!userInfo) {
    return <Navigate to="/login" />;
  }
  const logoutHandler = () => {

    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {

      localStorage.removeItem("userInfo");

      localStorage.removeItem("subscription");

      localStorage.removeItem("notifications");

      navigate("/");

    }

  };

  return (
    <div className="dashboard">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div>

          <div className="sidebar-logo">

            <img
              src="/images/Logo2.jpeg"
              alt="Organic Doodh"
              className="sidebar-logo-img"
            />

            <div>
              <h2>Organic Doodh</h2>
              <p>Pure. Fresh. Honest.</p>
            </div>

          </div>

          <ul>

            <li
              className="active"
              onClick={() => navigate("/dashboard")}
            >
              🏠 Dashboard
            </li>

            <li
              onClick={() => navigate("/products")}
            >
              📦 Products
            </li>

            <li
              onClick={() => navigate("/orders")}
            >
              🛒 Orders
            </li>

            <li
              onClick={() => navigate("/subscription")}
            >
              💳 Subscription
            </li>

            <li
              onClick={() => navigate("/notifications")}
            >
              🔔 Notifications
            </li>

            <li
              onClick={() => navigate("/track-order")}
            >
              🚚 Track Order
            </li>

            <li
              onClick={() =>
                navigate("/profile")
              }
            >
              👤 Profile
            </li>

            <li
              onClick={() =>
                navigate("/settings")
              }
            >
              ⚙️ Settings
            </li>
          </ul>

        </div>

        <button
          className="logout-btn"
          onClick={logoutHandler}
        >
          🚪 Logout
        </button>

      </aside>

      {/* MAIN CONTENT */}

      <main className="dashboard-content">

        {/* TOPBAR */}

        <div className="topbar">

          <input
            type="text"
            placeholder="Search Products..."
          />

          <div className="topbar-right">

            <div className="notification">
              🔔
              <span>3</span>
            </div>

            <div className="user-box">
              👤 {userInfo.name}
            </div>

          </div>

        </div>

        {/* WELCOME BANNER */}

        <div className="welcome-banner">

          <div>

            <h1>
              Welcome Back,
              {userInfo.name} 👋
            </h1>

            <p>
              Your Fresh Milk Delivery
              Is Scheduled For Tomorrow
              Morning 🚚
            </p>

          </div>

          <button>
            Manage Subscription
          </button>

        </div>

        {/* STATS */}

        <div className="stats">

          <div className="stat-card">
            <h3>📦 Orders</h3>
            <p>12</p>
          </div>

          <div className="stat-card">
            <h3>🥛 Milk</h3>
            <p>2 Litres</p>
          </div>

          <div className="stat-card">
            <h3>💰 Savings</h3>
            <p>₹1200</p>
          </div>

          <div className="stat-card">
            <h3>💳 Plan</h3>
            <p>Premium</p>
          </div>

        </div>

        {/* PRODUCTS */}

        <h2 className="section-title">
          Featured Products
        </h2>

        <div className="product-preview">

          <div className="product-box">

            <img
              src="https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800"
              alt="Milk"
            />

            <h4>Organic Milk</h4>

          </div>

          <div className="product-box">

            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800"
              alt="Paneer"
            />

            <h4>Fresh Paneer</h4>

          </div>

          <div className="product-box">

            <img
              src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800"
              alt="Butter"
            />

            <h4>Desi Butter</h4>

          </div>

          <div className="product-box">

            <img
              src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800"
              alt="Curd"
            />

            <h4>Fresh Curd</h4>

          </div>

        </div>

        {/* RECENT ORDERS */}

        <h2 className="section-title">
          Recent Orders
        </h2>

        <div className="orders-grid">

          <div className="order-card">
            <h4>🥛 Organic Milk</h4>
            <p>2 Litres</p>
            <span>✅ Delivered</span>
          </div>

          <div className="order-card">
            <h4>🧀 Paneer</h4>
            <p>500 gm</p>
            <span>⏳ Processing</span>
          </div>

          <div className="order-card">
            <h4>🧈 Butter</h4>
            <p>1 Kg</p>
            <span>🚚 On The Way</span>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
