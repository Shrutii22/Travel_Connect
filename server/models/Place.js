const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  country: {
    type: String,
    required: true
  },

  description: {
    type: String
  },

  image: {
    type: String
  },

  popularFor: [{
    type: String
  }],

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Place", placeSchema);