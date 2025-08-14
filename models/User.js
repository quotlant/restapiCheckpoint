//importing mongoose
const mongoose = require("mongoose");

//defining the schema for User
//creates sschema aka blueprint for the User data
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, //meaning cannot be empty
  },
  email: {
    type: String,
    required: true,
    unique: true, //ensures no two users can have the same email aka no duplicates
  },

  age: {
    type: Number,
    required: true,
  },
});
//creating an expiorting the user model
module.exports = mongoose.model("User", userSchema);
// This will create a collection named 'users' in the database
// based on the userSchema defined above.
// The model can be used to interact with the 'users' collection in MongoDB.
// Example usage:
// const User = require('./models/User');
// const newUser = new User({ name: 'John Doe', email: '
