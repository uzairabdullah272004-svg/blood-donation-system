// const express = require("express");
// const router = express.Router();
// const transferModel = require("../models/transferModel");
// const transferController = require("../controllers/transferController");

// // GET all transfers for a hospital
// router.get("/", async (req, res) => {
//   const data = await transferModel.getTransfersByHospital(
//     req.query.hospital_id
//   );
//   res.json(data);
// });

// // ✅ POST a new transfer
// router.post("/", transferController.createTransfer);

// module.exports = router;



const express = require("express");
const router = express.Router();
const transferModel = require("../models/transferModel");
const transferController = require("../controllers/transferController");

// GET transfers by hospital
router.get("/", async (req, res) => {
  try {
    const data = await transferModel.getTransfersByHospital(req.query.hospital_id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Server error while fetching transfers." });
  }
});

// POST new transfer
router.post("/", transferController.createTransfer);

module.exports = router;
