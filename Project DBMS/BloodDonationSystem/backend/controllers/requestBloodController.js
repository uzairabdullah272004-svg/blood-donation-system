const requestModel = require("../models/requestBloodModel");
const { handleServerError } = require("../utils/errorHandler");

async function createBloodRequest(req, res) {
  try {
    console.log("Received request body:", req.body);
    const { rec_hospital_id, blood_type, component_needed, quantity_required } =
      req.body;

    // if (!rec_hospital_id || !blood_type || !component_needed || !quantity_required) {
    //   return res.status(400).json({ error: "All fields are required" });
    // }
    if (
      rec_hospital_id === undefined ||
      blood_type === undefined ||
      component_needed === undefined ||
      quantity_required === undefined
    ) {
      return res
        .status(400)
        .json({ success: false, error: "All fields are required" });
    }

    const newRequest = await requestModel.createRequest(
      rec_hospital_id,
      blood_type,
      component_needed,
      quantity_required
    );

    res.status(201).json({ success: true, data: newRequest });
  } catch (error) {
    // handleServerError(res, error, 'createBloodRequest');
    console.error("Error in createBloodRequest:", error);

    // Then return server error response
    res.status(500).json({ success: false, error: "Server error" });
  }
}

async function getAllRequests(req, res) {
  try {
    const hospitalId = req.query.hospital_id;
    if (!hospitalId) {
      return res
        .status(400)
        .json({ error: "hospital_id query param is required" });
    }
    const requests = await requestModel.getRequestsByHospital(hospitalId);
    res.json({ success: true, data: requests });
  } catch (error) {
    handleServerError(res, error, "getAllRequests");
  }
}

module.exports = {
  createBloodRequest,
  getAllRequests,
};
