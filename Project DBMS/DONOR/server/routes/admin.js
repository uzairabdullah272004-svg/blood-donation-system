const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");

router.get("/pending-donors", adminController.getPendingDonors);
router.post("/approve-donor", adminController.approveDonor);

router.get("/pending-appointments", adminController.getPendingAppointments);
router.post("/approve-appointment", adminController.approveAppointment);

router.get("/pending-bloodtests", adminController.getPendingBloodTests);
router.post("/approve-bloodtest", adminController.approveBloodTest);

module.exports = router;
