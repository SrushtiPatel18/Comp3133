const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  username: {
    type: String,
    required: true,
    minlength: 4,
    maxlength: 100
  },

  email: {
    type: String,
    required: true,
    unique: true,
    validate: value => validator.isEmail(value)
  },

  address: {
    street: { type: String, required: true },
    suite: { type: String, required: true },

    city: {
      type: String,
      required: true,
      validate: value => /^[A-Za-z\s]+$/.test(value)
    },

    zipcode: {
      type: String,
      required: true,
      validate: value => /^\d{5}-\d{4}$/.test(value)
    },

    geo: {
      lat: { type: String, required: true },
      lng: { type: String, required: true }
    }
  },

  phone: {
    type: String,
    required: true,
    validate: value => /^\d-\d{3}-\d{3}-\d{4}$/.test(value)
  },

  website: {
    type: String,
    required: true,
    validate: value =>
      validator.isURL(value, { protocols: ["http", "https"], require_protocol: true })
  },

  company: {
    name: { type: String, required: true },
    catchPhrase: { type: String, required: true },
    bs: { type: String, required: true }
  }
});

module.exports = mongoose.model("User", userSchema, "users");
