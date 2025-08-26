/* Load Environment Variables */
require("dotenv").config();

/* Imports */
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("./models/User"); // your Mongoose schema

/* Environment Variables */
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

/* MongoDB Connection */
const mongoURI = "mongodb+srv://fernandeswilmab:qY0byZ30NlUeS8d4@cluster0.vse7xbu.mongodb.net/";
mongoose.connect(mongoURI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch(err => console.error("MongoDB connection error:", err));

/* Express Setup */
const app = express();
app.use(cors());
app.use(express.json());

/* ------------------- REGISTER ------------------- */
app.post("/api/register", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const newUser = new User({
      firstName,
      lastName,
      email,
      phone,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

/* ------------------- LOGIN ------------------- */
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

   // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1h" }
    );
    // Send token + user info (firstName + lastName) to frontend
    res.json({ 
    message: "Login successful", 
    token, 
    user: { 
        id: user._id, 
        firstName: user.firstName, 
        lastName: user.lastName 
    } 
    });
  }
   catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

/* ------------------- AUTH MIDDLEWARE ------------------- */
function auth(req, res, next) {
  const token = req.header("Authorization"); // frontend should send: Authorization: <token>
  if (!token) return res.status(401).json({ message: "Access denied" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(400).json({ message: "Invalid token" });
  }
}

/* ------------------- PROTECTED ROUTE ------------------- */
app.get("/profile", auth, (req, res) => {
  res.json({ message: "Welcome to your profile", user: req.user });
});

/* ------------------- ROOT ------------------- */
app.get("/", (req, res) => {
  res.send("Backend server is running!");
});

/* Start Server */
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
