const express = require('express');
const router = express.Router();
const bloodTestController = require('../controllers/bloodTestController');

router.post('/bloodtest', bloodTestController.saveBloodTestResults);
router.get('/bloodtest/:appointmentid', bloodTestController.getBloodTestByAppointment);
router.get('/can-donate/:appointmentid', bloodTestController.canDonateCheck);
router.get('/all-bloodtests', bloodTestController.getAllBloodTests);
router.post('/bloodtest/approve', bloodTestController.approveBloodTest);
router.get('/my-bloodtests', bloodTestController.getMyBloodTests);

module.exports = router;
