// const pool = require("../db");
// async function createTransfer(req, res) {
//   try {
//     const {
//       request_id,
//       donor_hospital_id,
//       recipient_hospital_id,
//       blood_type,
//       component_transferred,
//       quantity_transferred,
//     } = req.body;

//     // 1️⃣ Insert into Transfer table
//     const result = await pool.query(
//       `INSERT INTO Transfer
//         (request_id, donor_hospital_id, recipient_hospital_id, blood_type, component_transferred, quantity_transferred, transfer_date)
//         VALUES ($1, $2, $3, $4, $5, $6, NOW())
//         RETURNING *`,
//       [
//         request_id,
//         donor_hospital_id,
//         recipient_hospital_id,
//         blood_type,
//         component_transferred,
//         quantity_transferred,
//       ]
//     );

//     // 2️⃣ Update request status to 'Fulfilled'
//     await pool.query(
//       `UPDATE Recipient_Request SET status = 'Fulfilled' WHERE request_id = $1`,
//       [request_id]
//     );

//     // 3️⃣ YAHAN par inventory update call lagana hai:

//     const inventoryController = require("./inventoryController");
//     await inventoryController.updateInventoryAfterTransfer(
//       donor_hospital_id,
//       blood_type,
//       component_transferred,
//       quantity_transferred
//     );

//     // 4️⃣ Response
//     res.status(201).json({ success: true, data: result.rows[0] });
//   } catch (error) {
//     handleServerError(res, error, "createTransfer");
//   }
// }
// module.exports = {
//   createTransfer,
// };

const pool = require("../db");
// const { updateInventoryAfterTransfer } = require("../models/inventoryModel");  // import model function directly

async function createTransfer(req, res) {
  try {
    const {
      request_id,
      from_hospital_id,
      to_hospital_id,
      blood_type,
      component_transferred,
      quantity_transferred,
    } = req.body;

    // 1️⃣ Insert into Transfer table
    const result = await pool.query(
      `INSERT INTO transfer 
        (request_id, from_hospital_id, to_hospital_id, blood_type, component_transferred, quantity_transferred, transfer_date)
        VALUES ($1, $2, $3, $4, $5, $6, NOW())
        RETURNING *`,
      [
        request_id,
        from_hospital_id,
        to_hospital_id,
        blood_type,
        component_transferred,
        quantity_transferred,
      ]
    );

    // 2️⃣ Update request status to 'Fulfilled'
    await pool.query(
      `UPDATE recipient_request SET status = 'Fulfilled' WHERE request_id = $1`,
      [request_id]
    );

    // 3️⃣ Optional: Call inventory update here if needed
    const inventoryController = require("../models/inventoryModel");
    await inventoryController.updateInventoryAfterTransfer(
      from_hospital_id,
      blood_type,
      component_transferred,
      quantity_transferred
    );

    // 4️⃣ Response
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error("createTransfer Error:", error); // log for debugging
    res.status(500).json({
      success: false,
      message: error.message, // 👈 this reveals the real
    });
  }
}

module.exports = { createTransfer };
