const express = require("express");
const router = express.Router();
const db = require("./../db"); // or wherever you connect to PostgreSQL

// GET /api/user-info?donorid=2
router.get("/user-info", async (req, res) => {
  const { donorid } = req.query;
  if (!donorid) {
    return res.status(400).json({ error: "Missing donorid in query" });
  }

  try {
    const result = await db.query("SELECT * FROM Donor WHERE donorid = $1", [
      donorid,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Donor not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching donor info:", err.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
