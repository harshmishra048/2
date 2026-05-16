import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [popup, setPopup] = useState({
    show: false,
    message: "",
    type: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const showPopup = (message, type) => {
    setPopup({ show: true, message, type });

    setTimeout(() => {
      setPopup({ show: false, message: "", type: "" });
    }, 2500);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData,
      );

      showPopup(res.data.message || "Registration successful 🎉", "success");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      showPopup(
        error.response?.data?.message || "Something went wrong",
        "error",
      );
    }
  };

  return (
    <div className="register-page">
      {popup.show && (
        <div className={`popup ${popup.type}`}>{popup.message}</div>
      )}

      <div className="register-card">
        <div className="glow"></div>

        <h2>Create Account</h2>
        <p>Register and start your journey</p>

        <form onSubmit={handleSubmit}>
          <div className="input-box">
            <input
              type="text"
              name="name"
              placeholder="Enter name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box">
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-box password-box">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter password"
              onChange={handleChange}
              required
            />

            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          <button type="submit">Register</button>
        </form>

        <p className="login-text">
          Already have account? <Link to="/login">Login</Link>
        </p>
      </div>

      <style>
        {`
          .register-page {
            min-height: 97vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: radial-gradient(circle at top, #312e81, #020617 60%);
            font-family: "Poppins", sans-serif;
            overflow: hidden;
          }

          .register-card {
            position: relative;
            width: 430px;
            padding: 45px 35px;
            text-align: center;
            border-radius: 28px;
            background: rgba(255, 255, 255, 0.11);
            backdrop-filter: blur(18px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow:
              0 30px 70px rgba(0, 0, 0, 0.55),
              inset 0 1px 1px rgba(255, 255, 255, 0.25);
            animation: floatCard 4s ease-in-out infinite;
          }

          .register-card h2 {
            color: #ffffff;
            font-size: 34px;
            margin-bottom: 8px;
          }

          .register-card p {
            color: #cbd5e1;
            margin-bottom: 28px;
          }

          .input-box {
            margin-bottom: 18px;
          }

          .input-box input {
            width: 90%;
            padding: 15px 18px;
            border-radius: 14px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            outline: none;
            background: rgba(255, 255, 255, 0.12);
            color: #ffffff;
            font-size: 15px;
          }

          .input-box input::placeholder {
            color: #94a3b8;
          }

          .input-box input:focus {
            border-color: #8b5cf6;
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.45);
          }

          .password-box {
            position: relative;
          }

          .password-box span {
            position: absolute;
            right: 16px;
            top: 50%;
            transform: translateY(-50%);
            color: #c4b5fd;
            font-size: 13px;
            cursor: pointer;
            font-weight: 600;
          }

          button {
            width: 100%;
            padding: 14px;
            margin-top: 8px;
            border: none;
            border-radius: 50px;
            background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
            color: white;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 14px 35px rgba(139, 92, 246, 0.45);
            transition: all 0.3s ease;
          }

          button:hover {
            transform: translateY(-5px) scale(1.03);
            box-shadow: 0 20px 45px rgba(236, 72, 153, 0.6);
          }

          .login-text {
            margin-top: 25px;
            margin-bottom: 0 !important;
            font-size: 15px;
          }

          .login-text a {
            color: #c4b5fd;
            text-decoration: none;
            font-weight: 700;
          }

          .login-text a:hover {
            text-decoration: underline;
          }

          .glow {
            position: absolute;
            width: 170px;
            height: 170px;
            background: #8b5cf6;
            filter: blur(90px);
            border-radius: 50%;
            top: -45px;
            right: -45px;
            opacity: 0.8;
            z-index: -1;
          }

          .popup {
            position: fixed;
            top: 25px;
            right: 25px;
            padding: 14px 24px;
            border-radius: 14px;
            color: white;
            font-weight: 600;
            z-index: 999;
            animation: slideIn 0.4s ease;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.35);
          }

          .popup.success {
            background: linear-gradient(135deg, #22c55e, #16a34a);
          }

          .popup.error {
            background: linear-gradient(135deg, #ef4444, #dc2626);
          }

          @keyframes floatCard {
            0%, 100% {
              transform: translateY(0px) rotateX(0deg) rotateY(0deg);
            }
            50% {
              transform: translateY(-16px) rotateX(3deg) rotateY(-3deg);
            }
          }

          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateX(80px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @media (max-width: 500px) {
            .register-card {
              width: 90%;
              padding: 35px 25px;
            }

            .register-card h2 {
              font-size: 28px;
            }

            .popup {
              right: 15px;
              left: 15px;
              text-align: center;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Register;
