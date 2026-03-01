const pool = require('../db');
const bcrypt = require('bcrypt');

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Query the donor table by email
    const userRes = await pool.query('SELECT * FROM donor WHERE email = $1', [email]);

    if (userRes.rows.length !== 1) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const user = userRes.rows[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Check approval status
    if (user.approved === 'pending') {
      return res.status(403).json({ success: false, message: 'Your registration is pending admin approval.' });
    }

    if (user.approved === 'rejected') {
      return res.status(403).json({ success: false, message: 'Your registration was rejected. Please contact support.' });
    }

    // Return success response
    res.json({
      success: true,
      message: 'Login successful',
      user: {
        donorid: user.donorid,
        name: user.name,
        email: user.email,
        bloodgroup: user.bloodgroup,
        role: 'Donor'  // you don’t have a role column, so I’m defaulting to Donor here
      }
    });

  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};
