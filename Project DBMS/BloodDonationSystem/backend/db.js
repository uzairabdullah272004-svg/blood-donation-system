require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Test the connection
(async () => {
  try {
    console.log("Attempting to connect to database...");
    const client = await pool.connect();
    console.log("✅ Database connection established!");

    const res = await client.query("SELECT NOW() as current_time");
    console.log("⏱️  Database time:", res.rows[0].current_time);

    client.release();
  } catch (err) {
    console.error("❌ Failed to connect to database:", err.message);
    console.error("Env:", {
      DB_HOST: process.env.DB_HOST,
      DB_PORT: process.env.DB_PORT,
      DB_USER: process.env.DB_USER,
      DB_NAME: process.env.DB_NAME,
      DB_PASSWORD: process.env.DB_PASSWORD ? "*****" : "undefined",
    });
  }
})();

module.exports = pool;

// db.js
// const { Pool } = require("pg");

// // PostgreSQL connection configuration
// const pool = new Pool({
//   user: "postgres", // your PostgreSQL username
//   host: "localhost", // database server host
//   database: "bloodbank_management", // name of the DB you created in pgAdmin
//   password: "12345", // your PostgreSQL password
//   port: 5432, // default PostgreSQL port
// });

// // Export the pool to use in other files
// module.exports = pool;

// // 🌐 Test the connection
// (async () => {
//   try {
//     console.log("📡 Attempting to connect to the database...");
//     const client = await pool.connect();
//     console.log("✅ Database connection established!");

//     const res = await client.query("SELECT NOW() as current_time");
//     console.log("⏱️  Database time:", res.rows[0].current_time);

//     client.release();
//   } catch (err) {
//     console.error("❌ Failed to connect to the database:", err.message);
//     console.error("Details:", {
//       host: pool.options.host,
//       port: pool.options.port,
//       user: pool.options.user,
//       database: pool.options.database,
//       password: pool.options.password ? "*****" : "undefined",
//     });
//   }
// })();

// module.exports = pool;
