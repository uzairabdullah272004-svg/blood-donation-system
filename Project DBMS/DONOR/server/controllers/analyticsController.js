const pool = require("../db");

// 1️⃣ Inventory by blood type & component for each branch
exports.branchInventory = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT br.branch_id, br.name AS branch, a.blood_group,
             a.donation_type AS component, SUM(a.volume_ml) AS total_volume
      FROM appointments a
      JOIN hospital h ON a.hospital = h.name
      JOIN branch br ON h.branch_id = br.branch_id
      WHERE a.approved = 'approved'
      GROUP BY br.branch_id, br.name, a.blood_group, a.donation_type
      ORDER BY br.branch_id;
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Inventory fetch failed" });
  }
};

// 2️⃣ Total hospitals per branch (count)
exports.branchHospitals = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT br.branch_id, br.name AS branch, COUNT(h.hospital_id) AS hospital_count
      FROM branch br
      LEFT JOIN hospital h ON h.branch_id = br.branch_id
      GROUP BY br.branch_id, br.name;
    `);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Branch hospital fetch failed" });
  }
};

// 3️⃣ Donor distribution: age and weight histogram buckets
exports.donorDistribution = async (req, res) => {
  try {
    const ages = await pool.query(`
      SELECT
        CASE
          WHEN age < 20 THEN '<20'
          WHEN age BETWEEN 20 AND 29 THEN '20–29'
          WHEN age BETWEEN 30 AND 39 THEN '30–39'
          WHEN age BETWEEN 40 AND 49 THEN '40–49'
          WHEN age >= 50 THEN '50+'
        END AS age_range,
        COUNT(*) AS count
      FROM donor
      GROUP BY age_range
      ORDER BY age_range;
    `);
    const weights = await pool.query(`
      SELECT
        CASE
          WHEN weight < 60 THEN '<60kg'
          WHEN weight BETWEEN 60 AND 69 THEN '60–69kg'
          WHEN weight BETWEEN 70 AND 79 THEN '70–79kg'
          WHEN weight >= 80 THEN '80+kg'
        END AS weight_range,
        COUNT(*) AS count
      FROM donor
      GROUP BY weight_range
      ORDER BY weight_range;
    `);
    res.json({
      age: ages.rows,
      weight: weights.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Donor distribution fetch failed" });
  }
};
