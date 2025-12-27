const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { authenticateOrganizer } = require("../middleware/authenticateOrganizer");

//login
router.post("/login", async (req, res) => {
  try {
    const { email } = req.body;
    const result = await pool.query(
      "SELECT * FROM organizers WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Organizer not found" });
    }

    const org = result.rows[0];
    res.status(200).json({ message: "Login successful", organizer: org });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

//event creation
router.post("/create-event", async (req, res) => {
  try {
    const { name, sportType, venue, amountPerMatch, createdBy } = req.body;

    const result = await pool.query(
      `INSERT INTO events (name, sport_type, venue, amount_per_match, created_by)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [name, sportType, venue, amountPerMatch, createdBy]
    );

    res.status(201).json({ message: "Event created", event: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all teams for an event
// Get all teams for an event
router.get("/event-teams/:eventId", authenticateOrganizer, async (req, res) => {
  try {
    const { eventId } = req.params;

    // Get all teams for this event with students
    const teamResult = await pool.query(
      `SELECT t.id as team_id, t.faculty, t.semester,
              json_agg(json_build_object('id', s.id, 'name', s.name, 'rollNumber', s.roll_number)) as students
       FROM teams t
       LEFT JOIN registrations r ON t.id = r.team_id
       LEFT JOIN students s ON r.student_id = s.id
       WHERE t.event_id = $1
       GROUP BY t.id, t.faculty, t.semester
       ORDER BY t.faculty, t.semester`,
      [eventId]
    );

    res.status(200).json({ teams: teamResult.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// Generate tournament bracket for an event
router.post("/generate-bracket/:eventId", async (req, res) => {
  try {
    const { eventId } = req.params;

    // Get all team IDs for the event
    const teamsResult = await pool.query(
      "SELECT id FROM teams WHERE event_id = $1 ORDER BY id",
      [eventId]
    );

    const teamIds = teamsResult.rows.map(row => row.id);
    if (teamIds.length < 2) {
      return res.status(400).json({ message: "Not enough teams to create bracket" });
    }

    // Simple single elimination: pair first with second, third with fourth, etc.
    const matches = [];
    for (let i = 0; i < teamIds.length; i += 2) {
      const teamA = teamIds[i];
      const teamB = teamIds[i + 1] || null; // bye if odd number
      const match = await pool.query(
        "INSERT INTO matches (event_id, team_a, team_b, round) VALUES ($1, $2, $3, 1) RETURNING *",
        [eventId, teamA, teamB]
      );
      matches.push(match.rows[0]);
    }

    res.status(201).json({ message: "Bracket generated", matches });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/team-money/:teamId", async (req, res) => {
  try {
    const { teamId } = req.params;

    // Get all matches where the team played
    const result = await pool.query(
      `SELECT m.*, e.amount_per_match
       FROM matches m
       JOIN events e ON m.event_id = e.id
       WHERE m.team_a = $1 OR m.team_b = $1`,
      [teamId]
    );

    const matchesPlayed = result.rows.length;
    let totalMoney = 0;

    result.rows.forEach(match => {
      totalMoney += match.amount_per_match;
    });

    res.status(200).json({
      teamId,
      matchesPlayed,
      totalMoney
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/events", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, sport_type AS sportType, venue, amount_per_match AS amountPerMatch
       FROM events ORDER BY id`
    );

    res.status(200).json({ events: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});



module.exports = router;
