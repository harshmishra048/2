import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="glow"></div>

        <h2>Welcome Back 👋</h2>
        <p>You are successfully logged in.</p>

        <button onClick={handleLogout}>Logout</button>
      </div>

      <style>
        {`
          .dashboard-container {
            min-height: 97vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #0f172a, #1e293b, #020617);
            font-family: "Poppins", sans-serif;
            overflow: hidden;
          }

          .dashboard-card {
            position: relative;
            width: 420px;
            padding: 45px 35px;
            text-align: center;
            border-radius: 28px;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(18px);
            box-shadow:
              0 25px 60px rgba(0, 0, 0, 0.45),
              inset 0 1px 1px rgba(255, 255, 255, 0.25);
            border: 1px solid rgba(255, 255, 255, 0.2);
            transform-style: preserve-3d;
            animation: floatCard 4s ease-in-out infinite;
          }

          .dashboard-card h2 {
            font-size: 34px;
            color: #ffffff;
            margin-bottom: 12px;
            letter-spacing: 0.5px;
          }

          .dashboard-card p {
            color: #cbd5e1;
            font-size: 17px;
            margin-bottom: 30px;
          }

          .dashboard-card button {
            padding: 13px 36px;
            border: none;
            border-radius: 50px;
            background: linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899);
            color: white;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            box-shadow: 0 12px 30px rgba(139, 92, 246, 0.45);
            transition: all 0.3s ease;
          }

          .dashboard-card button:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: 0 18px 40px rgba(236, 72, 153, 0.55);
          }

          .glow {
            position: absolute;
            width: 160px;
            height: 160px;
            background: #8b5cf6;
            filter: blur(90px);
            border-radius: 50%;
            top: -40px;
            right: -40px;
            opacity: 0.8;
            z-index: -1;
          }

          @keyframes floatCard {
            0%, 100% {
              transform: translateY(0px) rotateX(0deg) rotateY(0deg);
            }
            50% {
              transform: translateY(-18px) rotateX(3deg) rotateY(-3deg);
            }
          }

          @media (max-width: 500px) {
            .dashboard-card {
              width: 90%;
              padding: 35px 25px;
            }

            .dashboard-card h2 {
              font-size: 28px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Dashboard;
