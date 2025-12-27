import { useNavigate } from "react-router-dom";

const OrganizerDashboard = () => {
  const navigate = useNavigate();

  const handleViewEvents = () => {
    navigate("/organizers/events"); // page to see event cards
  };

  const handleCreateEvent = () => {
    navigate("/organizers/create-event"); // page to create a new event
  };

  const handleLogout = () => {
    localStorage.removeItem("organizerToken"); // clear token
    navigate("/"); // back to login
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Organizer Dashboard</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <button onClick={handleViewEvents}>Events</button>
        <button onClick={handleCreateEvent}>Create Event</button>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
