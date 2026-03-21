const mongoose = require("mongoose");
require("dotenv").config();

const Place = require("./models/Place");

const MONGO_URI = process.env.MONGO_URI;

// 🌍 FULL FIXED IMAGES MAP
const placeImages = {
  Goa: "https://images.unsplash.com/photo-1589308078054-832fd7b1e63d",
  Manali: "https://images.unsplash.com/photo-1609948543911-3e4c5b8f7ff7",
  Jaipur: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
  Kerala: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  Mumbai: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91c",

  Delhi: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
  Udaipur: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09b",
  Rishikesh: "https://images.unsplash.com/photo-1605640840605-14ac1855827b",
  "Leh Ladakh": "https://images.unsplash.com/photo-1587474260584-136574528ed5",
  Darjeeling: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
};

const fixPlaces = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected 🔌");

    const places = await Place.find();

    for (let place of places) {
      if (placeImages[place.name]) {
        place.image = placeImages[place.name];
        await place.save();
      }
    }

    console.log("All Places Fixed 🌍✨");
    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

fixPlaces();