const express = require("express");
const pool = require("../config/db");
const router = express.Router();
const studentRepo = require("../repositories/studentRepository");
const eventRepo = require("../repositories/eventRepository"); // <-- add this
const jwt = require("jsonwebtoken");
const { authenticateStudent } = require("../middleware/auth");

const SECRET_KEY = process.env.JWT_SECRET || "your_secret_key_here";

// Student login
router.post("/login", async (req, res) => {
  try {
    const { rollNumber } = req.body;
    const student = await studentRepo.findStudentByRollNumber(rollNumber);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Create JWT token with student info
    const token = jwt.sign(
      {
        id: student.id,
        name: student.name,
        faculty: student.faculty,
        semester: student.semester,
      },
      SECRET_KEY,
      { expiresIn: "2h" }
    );

    return res.status(200).json({ message: "Login successful", student, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all events
router.get("/events", async (req, res) => {
  try {
    const events = await eventRepo.getAllEvents();
    res.status(200).json({ events });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Register team (protected)
router.post("/register-team", authenticateStudent, async (req, res) => {
  try {
    const studentId = req.student.id;
    const { eventId } = req.body;
    const { faculty, semester } = req.student;

    // Check existing team
    let teamResult = await pool.query(
      "SELECT id FROM teams WHERE event_id = $1 AND faculty = $2 AND semester = $3",
      [eventId, faculty, semester]
    );

    let teamId;
    if (teamResult.rows.length === 0) {
      const newTeam = await pool.query(
        "INSERT INTO teams (faculty, semester, event_id) VALUES ($1, $2, $3) RETURNING id",
        [faculty, semester, eventId]
      );
      teamId = newTeam.rows[0].id;
    } else {
      teamId = teamResult.rows[0].id;
    }

    // Register student
    await pool.query(
      "INSERT INTO registrations (student_id, team_id, event_id) VALUES ($1, $2, $3)",
      [studentId, teamId, eventId]
    );

    res.status(201).json({ message: "Registration successful", teamId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get tournament bracket for an event
router.get("/event-bracket/:eventId", async (req, res) => {
  try {
    const { eventId } = req.params;

    const result = await pool.query(
      `SELECT m.id, m.team_a, m.team_b, m.winner, m.round,
              ta.faculty as team_a_faculty, tb.faculty as team_b_faculty
       FROM matches m
       LEFT JOIN teams ta ON m.team_a = ta.id
       LEFT JOIN teams tb ON m.team_b = tb.id
       WHERE m.event_id = $1
       ORDER BY m.round, m.id`,
      [eventId]
    );

    res.status(200).json({ matches: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get student's registered events
router.get("/my-registrations", authenticateStudent, async (req, res) => {
  try {
    const studentId = req.student.id;
    const result = await pool.query(
      "SELECT event_id FROM registrations WHERE student_id = $1",
      [studentId]
    );

    const registeredEventIds = result.rows.map(r => r.event_id);
    res.status(200).json({ registeredEventIds });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router; 
