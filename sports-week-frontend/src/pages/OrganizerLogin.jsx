import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const OrganizerLogin = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/organizers/login", { email });

      // store token in local storage
      localStorage.setItem("organizerToken", res.data.token);

      // navigate to dashboard instead of events
      navigate("/organizers/dashboard");
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Organizer Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
      <p>{message}</p>
    </div>
  );
};

export default OrganizerLogin;
