const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  age: Number,
  gender: String,
  city: String,
  education: String,
  profession: String,
  interests: String
});

module.exports = mongoose.model("Profile", ProfileSchema);