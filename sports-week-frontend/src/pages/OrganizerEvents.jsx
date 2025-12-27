import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const OrganizerEvents = () => {
  const [events, setEvents] = useState([]);
  const navigate = useNavigate();

 useEffect(() => {
  const fetchEvents = async () => {
    try {
      const token = localStorage.getItem("organizerToken");
      const res = await api.get("/students/events", { // use student endpoint
        headers: {
          Authorization: `Bearer ${token}`, // optional, if needed
        },
      });
      setEvents(res.data.events);
    } catch (err) {
      console.error(err);
    }
  };

  fetchEvents();
}, []);


  const handleEventClick = (eventId) => {
    navigate(`/organizers/event-teams/${eventId}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Organizer Events</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {events.map((event) => (
          <div
            key={event.id}
            onClick={() => handleEventClick(event.id)}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              cursor: "pointer",
              width: "200px",
            }}
          >
            <h3>{event.name}</h3>
            <p>Venue: {event.venue}</p>
            <p>Amount per match: {event.amountPerMatch}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganizerEvents;
