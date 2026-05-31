import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Settings() {

  const navigate = useNavigate();

  const [darkMode, setDarkMode] =
    useState(false);

  const [notifications, setNotifications] =
    useState(true);

  const [name, setName] =
    useState("");

  const [phone, setPhone] =
    useState("");

  const [address, setAddress] =
    useState("");

  const [photo, setPhoto] =
    useState("");

  useEffect(() => {

    const user =
      JSON.parse(
        localStorage.getItem("userInfo")
      );

    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
    }

    const savedAddress =
      localStorage.getItem("address");

    if (savedAddress) {
      setAddress(savedAddress);
    }

    const savedPhoto =
      localStorage.getItem(
        "profilePhoto"
      );

    if (savedPhoto) {
      setPhoto(savedPhoto);
    }

    const savedDark =
      localStorage.getItem(
        "darkMode"
      ) === "true";

    setDarkMode(savedDark);

    document.body.classList.toggle(
      "dark-theme",
      savedDark
    );

  }, []);

  const saveProfile = () => {

    const user =
      JSON.parse(
        localStorage.getItem(
          "userInfo"
        )
      ) || {};

    const updatedUser = {
      ...user,
      name,
      phone
    };

    localStorage.setItem(
      "userInfo",
      JSON.stringify(updatedUser)
    );

    localStorage.setItem(
      "address",
      address
    );

    alert(
      "Settings Saved Successfully ✅"
    );
  };

  const toggleDarkMode = () => {

    const value = !darkMode;

    setDarkMode(value);

    localStorage.setItem(
      "darkMode",
      value
    );

    document.body.classList.toggle(
      "dark-theme",
      value
    );
  };

  const uploadPhoto = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onload = () => {

      setPhoto(reader.result);

      localStorage.setItem(
        "profilePhoto",
        reader.result
      );

    };

    reader.readAsDataURL(file);
  };

  const logout = () => {

    localStorage.removeItem(
      "userInfo"
    );

    navigate("/login");
  };

  return (
    <div className="settings-page">

      <div className="settings-hero">

        <h1>
          ⚙️ Account Settings
        </h1>

      </div>

      <div className="settings-grid">

        {/* PROFILE */}

        <div className="settings-card">

          <h2>
            👤 Profile
          </h2>

          <div className="profile-preview">

            {photo ? (
              <img
                src={photo}
                alt="profile"
              />
            ) : (
              <div className="avatar">
                👤
              </div>
            )}

          </div>

          <input
            type="file"
            accept="image/*"
            onChange={uploadPhoto}
          />

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
          />

        </div>

        {/* ADDRESS */}

        <div className="settings-card">

          <h2>
            📍 Delivery Address
          </h2>

          <textarea
            rows="5"
            value={address}
            onChange={(e) =>
              setAddress(
                e.target.value
              )
            }
          />

        </div>

        {/* PREFERENCES */}

        <div className="settings-card">

          <h2>
            🌙 Preferences
          </h2>

          <div className="setting-row">

            <span>
              Dark Mode
            </span>

            <input
              type="checkbox"
              checked={darkMode}
              onChange={
                toggleDarkMode
              }
            />

          </div>

          <div className="setting-row">

            <span>
              Notifications
            </span>

            <input
              type="checkbox"
              checked={
                notifications
              }
              onChange={() =>
                setNotifications(
                  !notifications
                )
              }
            />

          </div>

        </div>

        {/* SECURITY */}

        <div className="settings-card">

          <h2>
            🔒 Security
          </h2>

          <button>
            Change Password
          </button>

          <button
            className="save-btn"
            onClick={saveProfile}
          >
            Save Settings
          </button>

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Settings;