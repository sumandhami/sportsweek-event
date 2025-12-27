import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const StudentLogin = () => {
  const [rollNumber, setRollNumber] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await api.post("/students/login", { rollNumber });

    // Store token in localStorage for authenticated requests
    localStorage.setItem("studentToken", res.data.token);

    // Optionally store student info
    localStorage.setItem("studentInfo", JSON.stringify(res.data.student));

    // Navigate to events page
    navigate("/students/events");
  } catch (err) {
    setMessage(err.response?.data?.message || "Login failed");
  }
};


  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Roll Number"
          value={rollNumber}
          onChange={(e) => setRollNumber(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>

      <p>{message}</p>
    </div>
  );
};

export default StudentLogin;
