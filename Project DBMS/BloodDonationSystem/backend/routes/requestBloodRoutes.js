

const express = require("express");
const router = express.Router();
const requestController = require("../controllers/requestBloodController");

// POST /api/requests/ - create a new blood request
router.post("/", requestController.createBloodRequest);

// GET /api/requests/?hospital_id=... - get all requests for a hospital
router.get("/", requestController.getAllRequests);

module.exports = router;
