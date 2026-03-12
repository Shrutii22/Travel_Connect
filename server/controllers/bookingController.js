const Booking = require("../models/Booking");
const Hotel = require("../models/Hotel");

exports.createBooking = async (req, res) => {
  try {

    const { hotelId, checkIn, checkOut } = req.body;

    const hotel = await Hotel.findById(hotelId);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    // Check if hotel already booked for these dates
    const existingBooking = await Booking.findOne({
      hotel: hotelId,
      $or: [
        {
          checkIn: { $lt: checkOut },
          checkOut: { $gt: checkIn }
        }
      ]
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Hotel already booked for selected dates"
      });
    }

    const days =
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);

    const totalPrice = days * hotel.pricePerNight;

    const booking = await Booking.create({
      user: req.user.id,
      hotel: hotelId,
      checkIn,
      checkOut,
      totalPrice
    });

    res.status(201).json(booking);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.getMyBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({ user: req.user.id })
      .populate("hotel");

    res.json(bookings);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.cancelBooking = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await booking.deleteOne();

    res.json({ message: "Booking cancelled" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};