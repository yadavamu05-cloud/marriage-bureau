require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

app.use(express.json());
app.use(cors());

// DB CONNECT
connectDB();

// ROUTES
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));
app.use("/api/match", require("./routes/matchRoutes"));

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Marriage Bureau API Running ❤️");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));