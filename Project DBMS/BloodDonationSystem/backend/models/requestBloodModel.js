const pool = require("../db");

async function createRequest(
  rec_hospital_id,
  blood_type,
  component_needed,
  quantity_required
) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // Check inventory for matching row
    const inventoryResult = await client.query(
      `SELECT * FROM inventory
       WHERE hospital_id = $1
         AND blood_type = $2
         AND component_type = $3
         AND available_units >= $4
       FOR UPDATE`, // lock row for safe update
      [rec_hospital_id, blood_type, component_needed, quantity_required]
    );

    if (inventoryResult.rowCount === 0) {
      throw new Error("Not enough inventory to fulfill the request");
    }

    const currentQty = inventoryResult.rows[0].quantity;
    const newQty = currentQty - quantity_required;

    // Deduct from inventory
    await client.query(
      `UPDATE inventory
       SET available_units = $1
       WHERE hospital_id = $2 AND blood_type = $3 AND component_type = $4`,
      [newQty, rec_hospital_id, blood_type, component_needed]
    );

    // Insert approved request
    const requestResult = await client.query(
      `INSERT INTO Recipient_Request 
         (rec_hospital_id, blood_type, component_needed, quantity_required, request_date, status)
       VALUES ($1, $2, $3, $4, NOW(), 'approved')
       RETURNING *`,
      [rec_hospital_id, blood_type, component_needed, quantity_required]
    );

    await client.query("COMMIT");
    return requestResult.rows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("❌ Request failed:", err.message);
    return false;
  } finally {
    client.release();
  }
}

async function getRequestsByHospital(hospital_id) {
  const result = await pool.query(
    `SELECT * FROM Recipient_Request WHERE rec_hospital_id = $1`,
    [hospital_id]
  );
  return result.rows;
}

module.exports = {
  createRequest,
  getRequestsByHospital,
};
