const express = require("express");
const router = express.Router();
const {
  signupHospital,
  loginHospital,
} = require("../controllers/hospitalController");

router.post("/signup", signupHospital); // POST /api/hospitals/signup

router.post("/login-hospital", loginHospital); // ADD THIS

module.exports = router;
