const pool = require("../config/db");
const Student = require("../models/Student");

const findStudentByRollNumber = async (rollNumber) => {
  const result = await pool.query(
    "SELECT * FROM students WHERE roll_number = $1",
    [rollNumber]
  );

  if (result.rows.length === 0) return null;

  const s = result.rows[0];
  return new Student(s.id, s.name, s.faculty, s.semester, s.roll_number);
};

module.exports = {
  findStudentByRollNumber
};
