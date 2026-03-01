const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');

// Autofill donor info by email
router.get('/appointment-info', appointmentController.getAppointmentInfo);

// Book new appointment
router.post('/appointments', appointmentController.bookAppointment);

// Get donation history for donor by email
router.get('/donation-history', appointmentController.getDonationHistory);

// Save blood test result for an appointment
router.post('/bloodtest', appointmentController.saveBloodTest);

// Get donor ID by email
router.get('/donorid', appointmentController.getDonorId);

// List appointments needing blood tests (appointments without a blood test yet)
router.get('/appointments-needing-bloodtests', appointmentController.getAppointmentsNeedingTests);

module.exports = router;
