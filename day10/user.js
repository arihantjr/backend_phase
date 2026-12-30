const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const schema = new Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
    trim: true,
    minlength: [3, "Username must be at least 3 characters"],
    maxlength: [30, "Username must be at most 30 characters"],
    validate: {
      validator: function (value) {
        return /^[a-zA-Z0-9_]+$/.test(value);
      },
      message: "Username can only contain letters, numbers, and underscores",
    },
  },
  age: {
    type: Number,
    required: [true, "Age is required"],
    min: [18, "Age must be at least 18"],
    max: [100, "Age must be at most 100"],
    validate: {
      validator: Number.isInteger,
      message: "Age must be a whole number",
    },
  },
  city: {
    type: String,
    required: [true, "City is required"],
    trim: true,
    validate: {
      validator: function (value) {
        return /^[a-zA-Z\s]+$/.test(value);
      },
      message: "City can only contain letters and spaces",
    },
  },
  position: {
    type: String,
    required: [true, "Position is required"],
    trim: true,
    enum: {
      values: ["intern", "junior", "mid", "senior", "lead"],
      message: "{VALUE} is not a valid position",
    },
  },
});

module.exports = mongoose.model("User", schema);