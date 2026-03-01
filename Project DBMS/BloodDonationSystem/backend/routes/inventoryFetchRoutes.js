const express = require("express");
const router = express.Router();
inventoryFetchController = require("./../controllers/inventoryFetchController");

router.get("/check", inventoryFetchController.checkAvailability);

module.exports = router;
