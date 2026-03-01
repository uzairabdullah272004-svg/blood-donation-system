const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const hospitalModel = require("../models/hospitalModel");
const { handleServerError } = require("../utils/errorHandler");

const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS);

const signupHospital = async (req, res) => {
  console.log("Signup body:", req.body); // 👈 debug line
  try {
    const { name, email, branch_id, contact, bloodbank_presence } = req.body;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email format" });
    }

    const existingHospital = await hospitalModel.findHospitalByEmail(email);
    if (existingHospital) {
      return res
        .status(409)
        .json({ success: false, message: "Email already in use" });
    }

    const newHospital = await hospitalModel.createHospital(
      name,
      branch_id,
      contact,
      email,
      bloodbank_presence
    );

    res.status(201).json({
      success: true,
      message: "Hospital registered successfully",
      hospital: newHospital,
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

const loginHospital = async (req, res) => {
  try {
    const { name, location, email } = req.body;

    // Check if hospital exists
    const hospital = await hospitalModel.findHospitalByLogin(
      name,
      location,
      email
    );
    if (!hospital) {
      return res
        .status(404)
        .json({ success: false, message: "Hospital not found" });
    }

    // Create JWT token
    const token = jwt.sign(
      // { hospitalId: hospital.id, branch: hospital.branch },
      { hospitalId: hospital.hospital_id, branch: hospital.branch_name },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      hospital: {
        hospital_id: hospital.hospital_id,
        name: hospital.name,
        email: hospital.email,
        branch: hospital.branch,
      },
    });
  } catch (error) {
    handleServerError(res, error, "loginHospital");
  }
};

module.exports = {
  signupHospital,
  loginHospital,
};
