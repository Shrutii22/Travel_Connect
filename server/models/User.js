const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  bio: {
    type: String,
    default: ""
  },

  location: {
    type: String,
    default: ""
  },

  travelInterests: {
    type: [String],
    default: []
  },

  profilePicture: {
    type: String,
    default: ""
  },

  connections: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }]

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);