const Place = require("../models/Place");

exports.getPlaces = async (req, res) => {

  try {

    const places = await Place.find();

    res.json(places);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

};
exports.getPlaceById = async (req, res) => {

  try {

    const place = await Place.findById(req.params.id);

    if (!place) {
      return res.status(404).json({ message: "Place not found" });
    }

    res.json(place);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

};