const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Use auth routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

//Use seed routes
const seedRoute = require("./routes/seed");
app.use("/api", seedRoute);

//Use quiz routes

const quizRoutes = require("./routes/quiz");
app.use("/api/quiz", quizRoutes);
 
// Test route
app.get("/", (req, res) => {
  res.send("Quiz API is running 🎉");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(" MongoDB connected");
    app.listen(process.env.PORT, () =>
      console.log(` Server running on port ${process.env.PORT}`)
    );
  })
  .catch((err) => console.error(" MongoDB error:", err));
