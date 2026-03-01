const express = require("express");
const router = express.Router();
const pool = require("./../db"); // adjust path as per your setup

// GET all hospitals
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT hospital_id, name FROM hospital ORDER BY name"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching hospitals:", err.message);
    res.status(500).json({ error: "Failed to fetch hospitals" });
  }
});

module.exports = router;
