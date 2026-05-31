import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();


    setLoading(true);

    try {
      const { data } = await axios.post(
        "https://organic-doodh-api.onrender.com/api/auth/login"   
        ,{
        email,
        password,
      }
      );

      localStorage.setItem(
        "userInfo",
        JSON.stringify(data)
      );

      navigate("/dashboard");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Invalid Credentials"
      );
    }

    setLoading(false);


  };

  return (<div className="login-page">


    {/* LEFT SIDE */}

    <div className="login-left">

      <img
        src="https://images.unsplash.com/photo-1563636619-e9143da7973b?w=1200"
        alt="Organic Dairy"
      />

    </div>

    {/* RIGHT SIDE */}

    <div className="login-right">

      <div className="login-card">

        <h1>🥛 Organic Doodh</h1>

        <p>
          Login to your account
        </p>

        <form onSubmit={submitHandler}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

          <button type="submit">

            {loading
              ? "Logging In..."
              : "Login"}

          </button>

        </form>

        <p className="register-link">

          New User?{" "}

          <Link to="/register">
            Register Here
          </Link>

        </p>

      </div>

    </div>

  </div>

  );
}

export default Login;
