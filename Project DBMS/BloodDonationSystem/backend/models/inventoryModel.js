const pool = require("../db");

async function getInventoryByHospital(hospitalId) {
  const res = await pool.query(
    `SELECT 
  a.blood_group AS blood_type,
  a.donation_type AS component_type,
  SUM(a.volume_ml) AS total_volume
FROM appointments a
WHERE a.hospital = (
  SELECT h.name 
  FROM hospital h
  WHERE hospital_id = $1
  LIMIT 1
)
AND a.approved = 'approved'
GROUP BY a.blood_group, a.donation_type
ORDER BY a.blood_group, a.donation_type;
`,
    [hospitalId]
  );

  return res.rows;
}

async function updateInventoryAfterTransfer(
  hospital_id,
  blood_type,
  component_type,
  quantity
) {
  const result = await pool.query(
    `SELECT * FROM Inventory 
     WHERE hospital_id = $1 AND blood_type = $2 AND component_type = $3`,
    [hospital_id, blood_type, component_type]
  );

  if (result.rows.length === 0) {
    throw new Error("Inventory record not found. Cannot process transfer.");
  }

  const currentQty = result.rows[0].available_units;

  if (currentQty < quantity) {
    throw new Error("Insufficient stock in inventory");
  }

  await pool.query(
    `UPDATE Inventory 
     SET available_units = available_units - $1
     WHERE hospital_id = $2 AND blood_type = $3 AND component_type = $4`,
    [quantity, hospital_id, blood_type, component_type]
  );
}

module.exports = {
  getInventoryByHospital,
  updateInventoryAfterTransfer,
};
