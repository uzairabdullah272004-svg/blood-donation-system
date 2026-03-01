const pool = require('../db');

// Create Hospital with branch_id
const createHospital = async (name, branch_id, contact, email, bloodbank_presence) => {
  const result = await pool.query(
    `INSERT INTO Hospital (name, branch_id, contact, email, bloodbank_presence) 
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [name, branch_id, contact, email, bloodbank_presence]
  );
  return result.rows[0];
};

// Find hospital by contact (you can also extend it to find by email + branch + name)
const findHospitalByContact = async (contact) => {
  const result = await pool.query(
    'SELECT * FROM Hospital WHERE contact = $1',
    [contact]
  );
  return result.rows[0];
};

// Get hospital by id along with branch name (JOIN with Branch table)
const getHospitalById = async (id) => {
  const result = await pool.query(
    `SELECT h.*, b.name as branch_name 
     FROM Hospital h 
     JOIN Branch b ON h.branch_id = b.branch_id 
     WHERE h.hospital_id = $1`,
    [id]
  );
  return result.rows[0];
};

// Find hospital by login credentials
const findHospitalByLogin = async (name, branch_id, email) => {
  const result = await pool.query(
    `SELECT h.*, b.name as branch_name 
     FROM Hospital h 
     JOIN Branch b ON h.branch_id = b.branch_id 
     WHERE h.name = $1 AND h.branch_id = $2 AND h.email = $3`,
    [name, branch_id, email]
  );
  return result.rows[0];
};

const findHospitalByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM Hospital WHERE email = $1`,
    [email]
  );
  return result.rows[0];
};

module.exports = {
  createHospital,
  findHospitalByContact,
  getHospitalById,
  findHospitalByLogin,
  findHospitalByEmail
};
