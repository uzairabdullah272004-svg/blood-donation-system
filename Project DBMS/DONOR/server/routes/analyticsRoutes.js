const express = require("express");
const router = express.Router();
const analytics = require("../controllers/analyticsController");

router.get("/branch-inventory", analytics.branchInventory);

router.get("/branch-hospitals", analytics.branchHospitals);

router.get("/donor-distribution", analytics.donorDistribution);

module.exports = router;
