import React, { useState } from "react";
import api from "../services/api";

const OrganizerGenerateBracket = () => {
  const [eventId, setEventId] = useState(1); // test event ID
  const [message, setMessage] = useState("");
  const [matches, setMatches] = useState([]);

  const handleGenerate = async () => {
    try {
      const res = await api.post(`/organizers/generate-bracket/${eventId}`);
      setMessage(res.data.message);
      setMatches(res.data.matches);
    } catch (err) {
      setMessage(err.response?.data?.message || "Bracket generation failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Generate Bracket for Event {eventId}</h2>
      <button onClick={handleGenerate}>Generate Bracket</button>
      <p>{message}</p>
      <ul>
        {matches.map(match => (
          <li key={match.id}>
            Team A: {match.team_a} vs Team B: {match.team_b || "Bye"} (Round {match.round})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrganizerGenerateBracket;
