const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const User = require("../models/User");
const Hotel = require("../models/Hotel");

mongoose.connect("mongodb+srv://traveladmin:Shrutii-05@travelconnect.j6vqzjs.mongodb.net/travelconnect?retryWrites=true&w=majority");

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

async function seedBookings() {
  try {
    await Booking.deleteMany();

    const users = await User.find();
    const hotels = await Hotel.find();

    const bookings = [];

    for (let i = 0; i < 10; i++) {
      const user = users[i % users.length];
      const hotel = hotels[i % hotels.length];

      const checkIn = randomDate(new Date(2026, 3, 1), new Date(2026, 3, 10));
      const checkOut = new Date(checkIn);
      checkOut.setDate(checkOut.getDate() + (1 + Math.floor(Math.random() * 3)));

      const totalPrice =
        hotel.pricePerNight *
        ((checkOut - checkIn) / (1000 * 60 * 60 * 24));

      bookings.push({
        user: user._id,
        hotel: hotel._id,
        checkIn,
        checkOut,
        totalPrice,
        status: "confirmed"
      });
    }

    await Booking.insertMany(bookings);

    console.log("10 Bookings inserted ✈️🏨");
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
}

seedBookings();