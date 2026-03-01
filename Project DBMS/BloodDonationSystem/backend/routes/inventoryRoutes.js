const express = require("express");
const router = express.Router();

const {
  fetchInventory,
  updateInventory,
} = require("../controllers/inventoryController");

router.get("/", fetchInventory);

router.post("/update-after-transfer", updateInventory);

module.exports = router;
