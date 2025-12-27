import React, { useEffect, useState } from "react";
import api from "../services/api";

const StudentBracket = () => {
  const [eventId, setEventId] = useState(1); // use your test event ID
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const fetchBracket = async () => {
      try {
        const res = await api.get(`/students/event-bracket/${eventId}`);
        setMatches(res.data.matches);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBracket();
  }, [eventId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Event Bracket</h2>
      <ul>
        {matches.map(match => (
          <li key={match.id}>
            Team A (Faculty: {match.team_a_faculty}) vs Team B (Faculty: {match.team_b_faculty || "Bye"})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentBracket;
