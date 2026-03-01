const { getAllBranches } = require('../models/branchModel'); 

const getBranches = async (req, res) => {
  try {
    const branches = await getAllBranches();
    res.status(200).json(branches);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch branches' });
  }
};

module.exports = { getBranches };