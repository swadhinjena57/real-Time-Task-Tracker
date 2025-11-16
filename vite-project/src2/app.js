const express = require("express");
const cors = require("cors");

// route modules
const authRoutes = require("./routes/authRoutes.js");
const taskRoutes = require("./routes/taskRoutes.js");

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/", authRoutes);
app.use("/tasks", taskRoutes);

module.exports = app;