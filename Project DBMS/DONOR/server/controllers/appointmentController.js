const pool = require("../db");

// Autofill form for appointment
exports.getAppointmentInfo = async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ message: "Email required" });

  try {
    const donorRes = await pool.query("SELECT * FROM donor WHERE email = $1", [
      email,
    ]);
    if (donorRes.rows.length === 0)
      return res.status(404).json({ message: "Donor not found" });

    const donor = donorRes.rows[0];
    res.json({
      name: donor.name,
      email: donor.email,
      contact_number: donor.phoneno,
      blood_group: donor.bloodgroup,
      weight: donor.weight,
      donation_type: donor.donationtype,
      approved: donor.approved,
    });
  } catch (err) {
    console.error("Appointment info error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// Book an appointment
exports.bookAppointment = async (req, res) => {
  const {
    email,
    full_name,
    contact_number,
    blood_group,
    weight,
    appointment_date,
    hospital,
    volume_ml,
    donation_type,
  } = req.body;

  try {
    if (volume_ml < 350 || volume_ml > 500) {
      return res
        .status(400)
        .json({ message: "Donation volume must be between 350 and 500 ml." });
    }

    const donorRes = await pool.query(
      "SELECT donorid FROM donor WHERE email = $1",
      [email]
    );
    if (donorRes.rows.length === 0)
      return res.status(404).json({ message: "Donor not found" });

    const donorid = donorRes.rows[0].donorid;

    const lastDonationRes = await pool.query(
      `SELECT appointment_date FROM appointments
       WHERE donorid = $1 AND approved = 'approved'
       ORDER BY appointment_date DESC LIMIT 1`,
      [donorid]
    );

    if (lastDonationRes.rows.length > 0) {
      const lastDate = new Date(lastDonationRes.rows[0].appointment_date);
      const now = new Date(appointment_date);
      const diffDays = (now - lastDate) / (1000 * 60 * 60 * 24);
      if (diffDays < 56) {
        return res
          .status(400)
          .json({ message: "You can only donate once every 8 weeks." });
      }
    }

    await pool.query(
      `INSERT INTO appointments 
  (donorid, full_name, email, contact_number, blood_group, weight, appointment_date, hospital, donation_date, approved, volume_ml, donation_type)
   VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'pending', $10, $11)`,
      [
        donorid,
        full_name,
        email,
        contact_number,
        blood_group,
        weight,
        appointment_date,
        hospital,
        appointment_date, // for donation_date
        volume_ml,
        donation_type,
      ]
    );

    res.json({ message: "Appointment booked successfully!" });
  } catch (err) {
    console.error("Appointment booking error:", err.stack); // .stack for more context
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Donation history
exports.getDonationHistory = async (req, res) => {
  const { email } = req.query;
  try {
    const donorRes = await pool.query(
      "SELECT donorid FROM donor WHERE email = $1",
      [email]
    );
    if (donorRes.rows.length === 0) return res.json([]);

    const donorid = donorRes.rows[0].donorid;

    const result = await pool.query(
      `SELECT * FROM appointments 
       WHERE donorid = $1 AND approved = 'approved'
       ORDER BY appointment_date DESC`,
      [donorid]
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Donation history error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// Save blood test result
exports.saveBloodTest = async (req, res) => {
  const { appointmentid, donorid, testname, resultstatus, testdate, approved } =
    req.body;

  try {
    await pool.query(
      `INSERT INTO bloodtestresults (appointmentid, donorid, testname, resultstatus, testdate, approved)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [appointmentid, donorid, testname, resultstatus, testdate, approved]
    );
    res.json({ message: "Blood test result saved." });
  } catch (err) {
    console.error("Blood test save error:", err.message);
    res.status(500).json({ message: "Server error saving blood test." });
  }
};

// Get donor ID by email (or userid)
exports.getDonorId = async (req, res) => {
  const { email } = req.query;
  if (!email) return res.status(400).json({ message: "Email required" });

  try {
    const donorRes = await pool.query(
      "SELECT donorid FROM donor WHERE email = $1",
      [email]
    );
    if (donorRes.rows.length === 0)
      return res.status(404).json({ message: "Donor not found" });

    res.json({ donorid: donorRes.rows[0].donorid });
  } catch (err) {
    console.error("Get donor ID error:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// Appointments needing blood tests
exports.getAppointmentsNeedingTests = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT a.appointmentid, a.full_name, a.email, a.appointment_date, a.location, a.donorid
      FROM appointments a
      LEFT JOIN bloodtestresults b ON a.appointmentid = b.appointmentid
      WHERE b.appointmentid IS NULL
      ORDER BY a.appointment_date DESC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching appointments:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};
