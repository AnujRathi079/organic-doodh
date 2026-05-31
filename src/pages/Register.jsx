import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = async (e) => {


    e.preventDefault();

    try {

      await axios.post(
        "https://organic-doodh-api.onrender.com/api/auth/register",
        {
          name,
          email,
          password,
        }
      );

      alert("Registration Successful");

      navigate("/login");

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );

    }


  };

  return (


    <div className="register-page">

      <div className="register-left">

        <img
          src="https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1200"
          alt="Organic Dairy"
        />

      </div>

      <div className="register-right">

        <div className="register-card">

          <h1>🥛 Join Organic Doodh</h1>

          <p>
            Pure Organic Dairy Products
            Delivered Fresh From Farm To Doorstep.
          </p>

          <form onSubmit={submitHandler}>

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button type="submit">
              Create Account
            </button>

          </form>

          <p className="register-link">

            Already have an account?

            <Link to="/login">
              Login Here
            </Link>

          </p>

        </div>

      </div>

    </div>


  );
}

export default Register;
