require('dotenv').config();
const { Pool } = require('pg');

// Automatically picks up from .env like PGHOST, PGUSER, etc.
const pool = new Pool();

pool.connect()
  .then(() => console.log('✅ Connected to PostgreSQL database!'))
  .catch(err => console.error('❌ Database connection error:', err.message));

module.exports = pool;
