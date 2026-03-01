// const pool = require('../db');
// async function getTransfersByHospital(hospitalId) {
//   const res = await pool.query(
//     `SELECT transfer_id AS id, s.name AS from_hospital, d.name AS to_hospital,
//             t.blood_type, t.component_id AS component, t.quantity, t.date
//      FROM Transfer AS t
//      JOIN Hospital AS s ON t.from_hospital_id = s.hospital_id
//      JOIN Hospital AS d ON t.to_hospital_id = d.hospital_id
//      WHERE t.from_hospital_id = $1 OR t.to_hospital_id = $1;`,
//     [hospitalId]
//   );
//   return res.rows;
// }
// module.exports = { getTransfersByHospital };

const pool = require("../db");

async function getTransfersByHospital(hospitalId) {
const res = await pool.query(
  `SELECT 
     t.transfer_id AS id, 
     s.name AS from_hospital, 
     d.name AS to_hospital,
     t.blood_type, 
     t.component_transferred AS component, 
     t.quantity_transferred AS quantity, 
     t.transfer_date AS date
   FROM transfer AS t
   JOIN hospital AS s ON t.from_hospital_id = s.hospital_id
   JOIN hospital AS d ON t.to_hospital_id = d.hospital_id
   WHERE t.from_hospital_id = $1 OR t.to_hospital_id = $1;`,
  [hospitalId]
);

  return res.rows;
}

module.exports = { getTransfersByHospital };
