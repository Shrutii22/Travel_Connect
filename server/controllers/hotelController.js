const Hotel = require("../models/Hotel");

exports.getHotels = async (req, res) => {

  try {

    const hotels = await Hotel.find().populate("place", "name country");

    res.json(hotels);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

};
exports.getHotelById = async (req, res) => {

  try {

    const hotel = await Hotel.findById(req.params.id)
      .populate("place", "name country description");

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    res.json(hotel);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

};
exports.getHotelsByPlace = async (req, res) => {

  try {

    const hotels = await Hotel.find({
      place: req.params.placeId
    }).populate("place", "name");

    res.json(hotels);

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

};
exports.getHotels = async (req, res) => {
  try {

    const { place, page = 1, limit = 5, sort = "pricePerNight" } = req.query;

    const filter = place ? { place } : {};

    const hotels = await Hotel.find(filter)
      .populate("place")
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json(hotels);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getHotelById = async (req, res) => {
  try {

    const hotel = await Hotel.findById(req.params.id)
      .populate("place");

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    res.json(hotel);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.checkAvailability = async (req, res) => {
  try {

    const { checkIn, checkOut } = req.query;

    const existingBooking = await Booking.findOne({
      hotel: req.params.id,
      checkIn: { $lt: checkOut },
      checkOut: { $gt: checkIn }
    });

    if (existingBooking) {
      return res.json({ available: false });
    }

    res.json({ available: true });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};