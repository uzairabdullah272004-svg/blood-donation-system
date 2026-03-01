const pool = require("../db");

const getAllBranches = async () => {
  const result = await pool.query("SELECT branch_id FROM Branch");
  return result.rows;
};

module.exports = {
  getAllBranches,
};
