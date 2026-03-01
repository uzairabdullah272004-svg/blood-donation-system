const express = require("express");
const cors = require("cors");
const path = require("path");

// Route imports
const signupRouter = require("./routes/signUp");
const loginRouter = require("./routes/login");
const appointmentRouter = require("./routes/appointment");
const bloodTestRouter = require("./routes/bloodTest");
const adminRouter = require("./routes/admin");
const hospitalRoutes = require("./routes/hospitalRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const userRoutes = require("./routes/donorRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api", signupRouter);
app.use("/api", loginRouter);
app.use("/api", appointmentRouter); // e.g., /api/appointments/book
app.use("/api", bloodTestRouter); // e.g., /api/bloodtests/:id
app.use("/api", adminRouter); // e.g., /api/admin/approve
app.use("/api/hospitals", hospitalRoutes); //  /api/hospitals
app.use("/api", userRoutes); // /api for getting donor id from params
app.use("/api/analytics", analyticsRoutes);

// Serve static files from client folder
app.use(express.static(path.join(__dirname, "../client")));

// Default route
app.get("/", (req, res) => {
  const filePath = path.join(__dirname, "../client/signup.html");
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error("Error sending signup.html:", err.message);
      res.status(500).send("Error loading signup page");
    }
  });
});

// Fallback route for /signup
app.get("/signup", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/signup.html"));
});

// Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
