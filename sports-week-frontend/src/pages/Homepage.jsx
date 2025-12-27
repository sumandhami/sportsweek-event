import { useNavigate } from "react-router-dom";
import "./HomePage.css";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="title">HCOE Sports Week 2082</h1>

      <div className="button-group">
        <button onClick={() => navigate("/students/login")}>
          Student Login
        </button>

        <button onClick={() => navigate("/organizer/login")}>
          Organizer Login
        </button>
      </div>
    </div>
  );
}

export default HomePage;
