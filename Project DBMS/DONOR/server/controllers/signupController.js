const pool = require('../db');
const bcrypt = require('bcrypt');

exports.signupUser = async (req, res) => {
  console.log('Received signup request');

  const {
    name,
    age,
    cnic,
    email,
    phone,
    password,
    gender,
    bloodType,
    weight,
    donationType
  } = req.body;

  // Basic validations
  if (!name || !age || !cnic || !email || !phone || !password || !gender || !bloodType || !weight || !donationType) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Validate blood group
  if (!['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].includes(bloodType)) {
    return res.status(400).json({ message: 'Invalid blood group' });
  }

  // Validate age (17 to 65)
  if (age < 17 || age > 65) {
    return res.status(400).json({ message: 'Age must be between 17 and 65' });
  }

  // Validate weight (>= 50)
  if (weight < 50) {
    return res.status(400).json({ message: 'Weight must be at least 50kg' });
  }

  try {
    // Check if email or CNIC already exists in donor table
    const existingDonor = await pool.query(
      'SELECT * FROM donor WHERE email = $1 OR cnic = $2',
      [email, cnic]
    );
    if (existingDonor.rows.length > 0) {
      return res.status(400).json({ message: 'Email or CNIC already registered' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into donor table
    const insertQuery = `
      INSERT INTO donor
      (name, age, cnic, email, phoneno, gender, password, bloodgroup, weight, donationtype, approved)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, 'pending')
      RETURNING donorid
    `;

    const result = await pool.query(insertQuery, [
      name,
      age,
      cnic,
      email,
      phone,
      gender,
      hashedPassword,
      bloodType,
      weight,
      donationType
    ]);

    res.status(201).json({ message: 'Signup successful. Awaiting admin approval.', donorId: result.rows[0].donorid });
  } catch (err) {
    console.error('Signup error:', err.message);
    res.status(500).json({ message: 'Server error during signup' });
  }
};
