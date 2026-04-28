const express = require("express");
const router = express.Router();
const pool = require("../config/db");

router.get("/", async (req, res) => {
  const [rows] = await pool.query(
    "SELECT * FROM attendance_logs ORDER BY timestamp DESC LIMIT 100"
  );
  res.json(rows);
});

module.exports = router;