const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());


// DATABASE CONNECTION
mongoose.connect("mongodb://127.0.0.1:27017/authDB")
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(5000, () => {
      console.log("Server Running on port 5000");
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });


// USER SCHEMA
const UserSchema = new mongoose.Schema({
  email: String,
  password: String,
});

const User = mongoose.model(
  "User",
  UserSchema
);


// REGISTER API
app.post("/register", async (req, res) => {

  const { email, password } = req.body;

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const user = new User({
    email,
    password: hashedPassword,
  });

  await user.save();

  res.json({
    message: "User Registered",
  });
});


// LOGIN API
app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user =
    await User.findOne({ email });

  if (!user) {
    return res.json({
      message: "User Not Found",
    });
  }

  const isMatch =
    await bcrypt.compare(
      password,
      user.password
    );

  if (!isMatch) {
    return res.json({
      message: "Wrong Password",
    });
  }


// JWT TOKEN
  const token = jwt.sign(
    { id: user._id },
    "secretkey"
  );

  res.json({
    token,
    email: user.email,
    message: "Login Success",
  });
});


// PROTECTED ROUTE
app.get("/profile", (req, res) => {

  const token =
    req.headers.authorization;

  if (!token) {
    return res.json({
      message: "No Token",
    });
  }

  try {

    const verified = jwt.verify(
      token,
      "secretkey"
    );

    res.json({
      message: "Protected Data",
      user: verified,
    });

  } catch {

    res.json({
      message: "Invalid Token",
    });
  }
});


// SERVER
app.listen(5000, () => {
  console.log("Server Running");
});