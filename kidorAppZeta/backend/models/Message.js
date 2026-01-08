const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  roomId: { type: String, required: true },
  text: { type: String, required: true },
  from: { type: String, required: true }, // userId
  to: { type: String, required: true },   // userId
}, { timestamps: true });

module.exports = mongoose.model("Message", MessageSchema);
