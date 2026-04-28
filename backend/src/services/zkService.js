const ZKLib = require("zklib-js");

async function fetchLogs(device) {
  const zk = new ZKLib(device.ip, device.port, 10000, 4000);

  try {
    await zk.createSocket();
    const logs = await zk.getAttendances();
    await zk.disconnect();

    return logs.data || [];
  } catch (err) {
    console.error("ZKTeco Error:", err.message);
    return [];
  }
}

module.exports = { fetchLogs };