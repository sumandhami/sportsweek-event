import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

const OrganizerTeamMoney = () => {
  const { teamId } = useParams();
  const [teamInfo, setTeamInfo] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchTeamMoney = async () => {
      try {
        const token = localStorage.getItem("organizerToken");
        const res = await api.get(`/organizers/team-money/${teamId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTeamInfo(res.data);
      } catch (err) {
        console.error(err);
        setMessage(err.response?.data?.message || "Failed to fetch team money");
      }
    };

    fetchTeamMoney();
  }, [teamId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Team Money Details</h2>
      {message && <p>{message}</p>}
      {teamInfo && (
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "10px",
            padding: "20px",
            width: "300px",
            backgroundColor: "#f9f9f9",
          }}
        >
          <p><strong>Team ID:</strong> {teamInfo.teamId}</p>
          <p><strong>Matches Played:</strong> {teamInfo.matchesPlayed}</p>
          <p><strong>Total Fee Collected:</strong> ${teamInfo.totalMoney}</p>
        </div>
      )}
    </div>
  );
};

export default OrganizerTeamMoney;
