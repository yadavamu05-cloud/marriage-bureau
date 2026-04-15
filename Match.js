const mongoose = require("mongoose");

const MatchSchema = new mongoose.Schema({
  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  status: {
    type: String,
    enum: ["pending", "matched"],
    default: "pending"
  }
});

module.exports = mongoose.model("Match", MatchSchema);