import React, { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const StudentEvents = () => {
  const [events, setEvents] = useState([]);
  const [registeredEventIds, setRegisteredEventIds] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const resEvents = await api.get("/students/events");
        setEvents(resEvents.data.events);

        const token = localStorage.getItem("token");
        const resRegs = await api.get("/students/my-registrations", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRegisteredEventIds(resRegs.data.registeredEventIds);
      } catch (err) {
        console.error(err);
        setMessage("Failed to load events or registrations");
      }
    };

    fetchEvents();
  }, []);

  const handleJoin = async (eventId) => {
    try {
      const token = localStorage.getItem("token");
      await api.post(
        "/students/register-team",
        { eventId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRegisteredEventIds([...registeredEventIds, eventId]);
      setMessage("Successfully joined the team!");
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Failed to join team");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear JWT
    navigate("/");      // redirect to login
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Header with logout */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>Available Events</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {message && <p>{message}</p>}

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {events.map((event) => {
          const alreadyJoined = registeredEventIds.includes(event.id);
          return (
            <div
              key={event.id}
              style={{
                border: "1px solid #ccc",
                padding: "20px",
                borderRadius: "8px",
                width: "200px",
                cursor: alreadyJoined ? "not-allowed" : "pointer",
                opacity: alreadyJoined ? 0.6 : 1,
              }}
            >
              <h3>{event.name}</h3>
              <p>Venue: {event.venue}</p>
              <p>Amount per match: {event.amountPerMatch}</p>
              <button
                onClick={() => handleJoin(event.id)}
                disabled={alreadyJoined}
              >
                {alreadyJoined ? "Already Joined" : "Join Team"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentEvents;
