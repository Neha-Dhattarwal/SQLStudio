const mongoose = require("mongoose");

const attemptSchema = new mongoose.Schema({
  user: { type: String, required: true }, // username or email
  sql: { type: String, required: true },  // query user ran
  success: { type: Boolean, required: true }, // was query successful
  timestamp: { type: Date, default: Date.now } // when attempt happened
});

module.exports = mongoose.model("Attempt", attemptSchema);
