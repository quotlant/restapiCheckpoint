//import the required modules
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

//load environment variables from .env file
dotenv.config();

//create an instance of express
//initialize the express app
const app = express();

//middleware to parse JSON bodies
// this allows us to handle JSON data in requests
app.use(express.json());

//import the user model
// this allows us to interact with the User collection in MongoDB
const User = require("./models/User");

// connect to MongoDB using mongoose
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB successfully");
  })
  .catch((err) => console.error("MongoDB connection error:", err));

//GET: Return all users
// this endpoint retrieves all users from the database
app.get("/api/users", async (req, res) => {
  try {
    const users = new User({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age,
    });
    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

//POST: Create a new user
// this endpoint adds a new user in the database
app.post("/api/users", async (req, res) => {
  try {
    const user = new User({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age,
    });
    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT: Edit a user by ID
app.put("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (req.body.name) user.name = req.body.name;
    if (req.body.email) user.email = req.body.email;
    if (req.body.age) user.age = req.body.age;

    const updatedUser = await user.save();
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE: Remove a user by ID
app.delete("/api/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.deleteOne();
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
