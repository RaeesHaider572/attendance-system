const cron = require("node-cron");
const pool = require("../config/db");
const { fetchLogs } = require("../services/zkService");

cron.schedule("*/1 * * * *", async () => {
  console.log("⏳ Syncing attendance...");

  const [devices] = await pool.query("SELECT * FROM devices");

  for (let device of devices) {
    const logs = await fetchLogs(device);

    for (let log of logs) {
      try {
        await pool.query(
          `INSERT IGNORE INTO attendance_logs 
           (employee_id, device_id, timestamp)
           VALUES (?, ?, ?)`,
          [log.deviceUserId, device.id, log.recordTime]
        );
      } catch (err) {
        console.log("Insert error:", err.message);
      }
    }
  }

  console.log("✅ Sync completed");
});