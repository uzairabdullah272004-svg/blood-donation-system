const pool = require("../db");

// Save blood test results
exports.saveBloodTestResults = async (req, res) => {
  const {
    appointmentid,
    donorid,
    hiv,
    hepatitis_b,
    hepatitis_c,
    syphilis,
    malaria,
    htlv,
    west_nile,
    zika,
    chagas,
    bacterial_contamination,
    red_cell_antigens,
    platelet_antibodies,
  } = req.body;

  try {
    await pool.query(
      `INSERT INTO bloodtestresults (
        appointmentid, donorid, hiv, hepatitis_b, hepatitis_c, syphilis, malaria,
        htlv, west_nile, zika, chagas, bacterial_contamination, red_cell_antigens, platelet_antibodies
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        appointmentid,
        donorid,
        hiv,
        hepatitis_b,
        hepatitis_c,
        syphilis,
        malaria,
        htlv,
        west_nile,
        zika,
        chagas,
        bacterial_contamination,
        red_cell_antigens,
        platelet_antibodies,
      ]
    );
    res.json({ message: "Blood test results saved." });
  } catch (err) {
    console.error("Error saving blood test:", err.message);
    res.status(500).json({ message: "Server error saving blood test." });
  }
};

// Get blood test by appointment
exports.getBloodTestByAppointment = async (req, res) => {
  const { appointmentid } = req.params;
  try {
    const result = await pool.query(
      "SELECT * FROM bloodtestresults WHERE appointmentid = $1",
      [appointmentid]
    );
    if (result.rows.length === 0)
      return res.status(404).json({ message: "No test results found." });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching blood test:", err.message);
    res.status(500).json({ message: "Server error fetching blood test." });
  }
};

// Check if all required tests passed
exports.canDonateCheck = async (req, res) => {
  const { appointmentid } = req.params;
  try {
    const result = await pool.query(
      "SELECT * FROM bloodtestresults WHERE appointmentid = $1",
      [appointmentid]
    );
    if (result.rows.length === 0)
      return res
        .status(404)
        .json({ canDonate: false, message: "No test results found." });

    const test = result.rows[0];
    const allPassed = [
      test.hiv,
      test.hepatitis_b,
      test.hepatitis_c,
      test.syphilis,
      test.malaria,
      test.htlv,
      test.west_nile,
      test.zika,
      test.chagas,
      test.bacterial_contamination,
      test.red_cell_antigens,
      test.platelet_antibodies === null ? true : test.platelet_antibodies,
    ].every(Boolean);

    res.json({ canDonate: allPassed });
  } catch (err) {
    console.error("Error checking can-donate:", err.message);
    res
      .status(500)
      .json({ canDonate: false, message: "Server error checking can-donate." });
  }
};

// Get all blood tests (admin view)
exports.getAllBloodTests = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT btr.*, a.appointment_date, u.name, u.email, d.bloodgroup
      FROM bloodtestresults btr
      JOIN appointments a ON btr.appointmentid = a.appointmentid
      JOIN users u ON a.userid = u.userid
      JOIN donor d ON btr.donorid = d.donorid
      ORDER BY btr.testdate DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching all blood tests:", err.message);
    res.status(500).json({ message: "Server error fetching all blood tests." });
  }
};

// Approve/reject blood test
exports.approveBloodTest = async (req, res) => {
  const { testid, approved } = req.body;
  if (!["approved", "rejected"].includes(approved)) {
    return res.status(400).json({ message: "Invalid approval status." });
  }
  try {
    await pool.query(
      "UPDATE bloodtestresults SET approved = $1 WHERE testid = $2",
      [approved, testid]
    );
    res.json({ message: `Test ${approved}.` });
  } catch (err) {
    console.error("🔥 Full stack trace of donor approval error:");
    console.error(err.stack);

    // res.status(500).json({ message: "Server error updating approval." });
  }
};

// Donor: Get blood test history
exports.getMyBloodTests = async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ message: "Email required" });

  try {
    const userRes = await pool.query(
      "SELECT userid FROM users WHERE email = $1",
      [email]
    );
    if (userRes.rows.length === 0)
      return res.status(404).json({ message: "User not found" });

    const userid = userRes.rows[0].userid;

    const result = await pool.query(
      `
      SELECT btr.*, a.appointment_date
      FROM bloodtestresults btr
      JOIN appointments a ON btr.appointmentid = a.appointmentid
      WHERE a.userid = $1
      ORDER BY btr.testdate DESC
    `,
      [userid]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching my blood tests:", err.message);
    res.status(500).json({ message: "Server error fetching my blood tests." });
  }
};
