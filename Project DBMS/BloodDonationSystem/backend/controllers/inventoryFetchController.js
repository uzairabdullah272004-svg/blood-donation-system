const pool = require("../db");

// 🔍 Check blood availability in local inventory AND deduct if available
exports.checkAvailability = async (req, res) => {
  const { hospital_id, blood_type, component, units } = req.query;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT available_units
       FROM inventory
       WHERE hospital_id = $1 AND blood_type = $2 AND component_type = $3
       FOR UPDATE`, // lock row during transaction
      [hospital_id, blood_type, component]
    );

    if (
      result.rowCount === 0 ||
      parseInt(result.rows[0].available_units) < parseInt(units)
    ) {
      await client.query("ROLLBACK");
      return res.json({ available: false });
    }

    // 🩸 Deduct the units
    await client.query(
      `UPDATE inventory
       SET available_units = available_units - $1,
           last_updated = NOW()
       WHERE hospital_id = $2 AND blood_type = $3 AND component_type = $4`,
      [units, hospital_id, blood_type, component]
    );

    await client.query("COMMIT");
    res.json({ available: true });
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("💥 Error checking + deducting inventory:", err);
    res.status(500).json({ error: "Inventory check failed" });
  } finally {
    client.release();
  }
};
