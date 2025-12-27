import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

const OrganizerEventTeams = () => {
  const { eventId } = useParams();
  const [teams, setTeams] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const token = localStorage.getItem("organizerToken");
        const res = await api.get(`/organizers/event-teams/${eventId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTeams(res.data.teams);
      } catch (err) {
        console.error(err);
        setMessage(err.response?.data?.message || "Failed to fetch teams");
      }
    };

    fetchTeams();
  }, [eventId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Teams for Event {eventId}</h2>
      {message && <p>{message}</p>}
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {teams.map((team) => (
          <div
            key={team.team_id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>Faculty: {team.faculty}, Semester: {team.semester}</h3>
            <p>Members:</p>
            <ul>
              {team.students.map((student) => (
                <li key={student.id}>
                  {student.name} ({student.rollNumber})
                </li>
              ))}
            </ul>
            <button
              onClick={() =>
                navigate(`/organizers/team-money/${team.team_id}`)
              }
              style={{ marginTop: "10px" }}
            >
              Check Total Money
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrganizerEventTeams;
