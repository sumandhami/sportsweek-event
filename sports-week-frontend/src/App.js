import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/Homepage";
import StudentLogin from "./pages/StudentLogin";
import OrganizerLogin from "./pages/OrganizerLogin";
import StudentEvents from "./pages/StudentEvents";
import OrganizerEvents from "./pages/OrganizerEvents";
import OrganizerEventTeams from "./pages/OrganizerEventTeams";
import OrganizerTeamMoney from "./pages/OrganizerTeamMoney";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import OrganizerCreateEvent from "./pages/OrganizerCreateEvent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/students/login" element={<StudentLogin />} />
        <Route path="/organizer/login" element={<OrganizerLogin />} />
        <Route path="/students/events" element={<StudentEvents />} />
        <Route path="/organizers/events" element={<OrganizerEvents />} />
        <Route
          path="/organizers/event-teams/:eventId"
          element={<OrganizerEventTeams />}
        />
        <Route
          path="/organizers/team-money/:teamId"
          element={<OrganizerTeamMoney />}
        />
        <Route path="/organizers/dashboard" element={<OrganizerDashboard />} />
        <Route
          path="/organizers/create-event"
          element={<OrganizerCreateEvent />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
