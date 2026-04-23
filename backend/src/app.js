const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth.routes");
const sessionRoutes = require("./routes/session.routes");


const app = express();

// Middleware
app.use(cors());

// Stripe webhook needs raw body - must come BEFORE express.json()


app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/sessions", sessionRoutes);


const adminRoutes = require("./routes/admin.routes");
app.use("/api/admin", adminRoutes);

// Basic error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "An internal server error occurred" });
});

module.exports = app;
