const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const employeeRoute = require("./routes/employeeRoute");
const loginRoute = require("./routes/loginRoute");

const app = express();

// Middleware PEHLE
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

// Routes BAAD me
app.use("/api/login", loginRoute);
app.use("/api/employees", employeeRoute);

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});