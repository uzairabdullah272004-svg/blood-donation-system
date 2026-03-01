require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
//app.use(express.static("./../frontend"));
const path = require("path");
app.use(express.static(path.join(__dirname, "../frontend")));

// Routes
const branchRoutes = require("./routes/branchRoutes");
const hospitalRoutes = require("./routes/hospitalRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const transferRoutes = require("./routes/transferRoutes");
const requestRoutes = require("./routes/requestBloodRoutes");
const inventoryFetchRoutes = require("./routes/inventoryFetchRoutes");
// Route Prefixes
app.use("/api/branches", branchRoutes); // GET /
app.use("/api/hospitals", hospitalRoutes); // POST /signup
app.use("/api/inventory", inventoryRoutes); // GET /?hospital_id=
app.use("/api/transfers", transferRoutes); // GET /?hospital_id=
app.use("/api/requests", requestRoutes);
app.use("/api/fetchinventory", inventoryFetchRoutes);
// Test Route
app.get("/", (req, res) => {
  res.send("CrimsonCore Blood Management API is running!");
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port http://localhost:${PORT}`)
);
