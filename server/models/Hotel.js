const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  place: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Place",
    required: true
  },

  description: {
    type: String
  },

  pricePerNight: {
    type: Number
  },

  rating: {
    type: Number,
    default: 0
  },

  images: [
    {
      type: String
    }
  ],

  amenities: [
    {
      type: String
    }
  ],

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Hotel", hotelSchema);