const express = require("express");
const cors = require("cors");
const studentRoutes = require("./routes/studentRoutes");
const organizerRoutes = require("./routes/organizerRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/students", studentRoutes);
app.use("/api/organizers", organizerRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Sports Week API running" });
});

module.exports = app;
