const pool = require("../db");

// Get all pending donors
exports.getPendingDonors = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT donorid,name,email FROM donor WHERE approved = $1",
      ["pending"]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching pending donors:", err.message);
    res.status(500).json({ message: "Server error fetching pending donors." });
  }
};

// Approve or reject a donor
exports.approveDonor = async (req, res) => {
  console.log("Received body:", req.body);

  const { donorid, approved } = req.body;
  if (!["approved", "rejected"].includes(approved)) {
    return res.status(400).json({ message: "Invalid approval status." });
  }
  try {
    // Update donor approval status
    await pool.query("UPDATE donor SET approved = $1 WHERE donorid = $2", [
      approved,
      donorid,
    ]);

    res.json({ message: `Donor ${approved}.` });
  } catch (err) {
    console.error("Error updating donor approval:", err.message);
    res.status(500).json({ message: "Server error updating donor approval." });
  }
};

// Get all pending appointments
exports.getPendingAppointments = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM appointments WHERE approved = $1",
      ["pending"]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching pending appointments:", err.message);
    res.status(500).json({ message: "Server error fetching appointments." });
  }
};

// Approve or reject appointment
exports.approveAppointment = async (req, res) => {
  const { appointmentid, approved } = req.body;
  if (!["approved", "rejected"].includes(approved)) {
    return res.status(400).json({ message: "Invalid approval status." });
  }
  try {
    await pool.query(
      "UPDATE appointments SET approved = $1 WHERE appointmentid = $2",
      [approved, appointmentid]
    );
    res.json({ message: `Appointment ${approved}.` });
  } catch (err) {
    console.error("Error updating appointment:", err.message);
    res.status(500).json({ message: "Server error updating appointment." });
  }
};

// Get all pending blood tests
exports.getPendingBloodTests = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT b.*, d.name, d.email
       FROM bloodtestresults b
       JOIN donor d ON b.donorid = d.donorid
       WHERE b.approved = $1`,
      ["pending"]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching blood tests:", err.message);
    res.status(500).json({ message: "Server error fetching blood tests." });
  }
};

// Approve or reject blood test
exports.approveBloodTest = async (req, res) => {
  const { testid, approved } = req.body;
  if (!["approved", "rejected"].includes(approved)) {
    return res.status(400).json({ message: "Invalid approval status." });
  }

  try {
    // Update blood test approval status
    await pool.query(
      "UPDATE bloodtestresults SET approved = $1 WHERE testid = $2",
      [approved, testid]
    );

    // Get donorid for the test
    const donorRes = await pool.query(
      "SELECT donorid FROM bloodtestresults WHERE testid = $1",
      [testid]
    );
    if (donorRes.rows.length === 0) {
      return res.json({ message: `Test ${approved}.` });
    }
    const donorid = donorRes.rows[0].donorid;

    // Check if all tests for donor are approved
    const allTestsRes = await pool.query(
      "SELECT approved FROM bloodtestresults WHERE donorid = $1",
      [donorid]
    );
    const allApproved =
      allTestsRes.rows.length > 0 &&
      allTestsRes.rows.every((row) => row.approved === "approved");

    if (allApproved) {
      // Approve donor if all tests approved
      await pool.query("UPDATE donor SET approved = $1 WHERE donorid = $2", [
        "approved",
        donorid,
      ]);
    }

    res.json({ message: `Test ${approved}.` });
  } catch (err) {
    console.error("Error approving blood test:", err.message);
    res.status(500).json({ message: "Server error updating blood test." });
  }
};
