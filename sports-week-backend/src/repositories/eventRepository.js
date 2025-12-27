const pool = require("../config/db");
const Event = require("../models/Event");

const getAllEvents = async () => {
  const result = await pool.query("SELECT * FROM events");
  return result.rows.map(
    (e) => new Event(e.id, e.name, e.sport_type, e.venue, e.amount_per_match)
  );
};

module.exports = {
  getAllEvents
};
