

const {
  getInventoryByHospital,
  updateInventoryAfterTransfer,
} = require("../models/inventoryModel");

async function fetchInventory(req, res) {
  try {
    const hospitalId = req.query.hospital_id;
    if (!hospitalId) {
      return res.status(400).json({ error: "hospital_id is required" });
    }

    const inventory = await getInventoryByHospital(hospitalId);
    res.json({ inventory });
  } catch (err) {
    console.error("Inventory Error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

async function updateInventory(req, res) {
  try {
    const { hospital_id, blood_type, component_type, quantity } = req.body;
    if (!hospital_id || !blood_type || !component_type || !quantity) {
      return res.status(400).json({ error: "All fields are required" });
    }

    await updateInventoryAfterTransfer(
      hospital_id,
      blood_type,
      component_type,
      quantity
    );

    res.json({ success: true, message: "Inventory updated successfully" });
  } catch (err) {
    console.error("Update Inventory Error:", err.message);
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  fetchInventory,
  updateInventory,
};
