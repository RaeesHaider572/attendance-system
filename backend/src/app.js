const express = require("express");
const cors = require("cors");
require("dotenv").config();

const attendanceRoutes = require("./routes/attendance");
require("./cron/syncJob");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/attendance", attendanceRoutes);

app.get("/", (req, res) => {
  res.send("Attendance API running...");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});