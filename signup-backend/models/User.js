const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minlength: 2,
    match: /^[A-Za-z]{2,}(?:[ '-][A-Za-z]+)*$/
  },
  lastName: {
    type: String,
    required: true,
    minlength: 2,
    match: /^[A-Za-z]{2,}(?:[ '-][A-Za-z]+)*$/
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: /^[^ ]+@[^ ]+\.[a-z]{2,3}$/
  },
  phone: {
    type: String,
    required: true,
    match: /^[0-9]{10}$/
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
