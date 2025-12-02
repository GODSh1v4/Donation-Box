console.log("Starting server file...");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const donationRoutes = require("./routes/donations");

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use("/api/donations", donationRoutes);

// basic test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// put your real MongoDB Atlas URL here:
const MONGO_URI="mongodb+srv://Shiv4:kDYU4kUGu3Kt3zDM@donationbox.ojypark.mongodb.net/?appName=DONATIONBOX";


// connect to MongoDB and start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.error("DB connection error:", err);
  });