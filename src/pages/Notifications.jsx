import { useEffect, useState } from "react";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const savedNotifications =
      JSON.parse(localStorage.getItem("notifications")) || [];

    setNotifications(savedNotifications);
  }, []);

  const clearNotifications = () => {
    localStorage.removeItem("notifications");
    setNotifications([]);
  };

  return (
    <div className="notifications-page">
      <h1>🔔 Notifications</h1>

      {notifications.length > 0 && (
        <button
          className="clear-btn"
          onClick={clearNotifications}
        >
          Clear All
        </button>
      )}

      {notifications.length === 0 ? (
        <div className="empty-notifications">
          <h3>No Notifications Yet</h3>
          <p>Your latest updates will appear here.</p>
        </div>
      ) : (
        <div className="notifications-list">
          {notifications.map((notification, index) => (
            <div
              key={index}
              className="notification-card"
            >
              {notification}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;