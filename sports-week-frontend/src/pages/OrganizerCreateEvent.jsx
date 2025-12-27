import React, { useState } from "react";
import api from "../services/api";

const OrganizerCreateEvent = () => {
  const [name, setName] = useState("");
  const [sportType, setSportType] = useState("");
  const [venue, setVenue] = useState("");
  const [amountPerMatch, setAmountPerMatch] = useState("");
  const [message, setMessage] = useState("");

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("organizerToken");

      const res = await api.post(
        "/organizers/create-event",
        { name, sportType, venue, amountPerMatch },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage(`Event created! ID: ${res.data.event.id}`);
    } catch (err) {
      setMessage(err.response?.data?.message || "Event creation failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Event</h2>
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Event Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Sport Type"
          value={sportType}
          onChange={(e) => setSportType(e.target.value)}
        />
        <input
          type="text"
          placeholder="Venue"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount per Match"
          value={amountPerMatch}
          onChange={(e) => setAmountPerMatch(e.target.value)}
        />
        <button type="submit">Create Event</button>
      </form>
      <p>{message}</p>
    </div>
  );
};

export default OrganizerCreateEvent;
