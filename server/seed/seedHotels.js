const mongoose = require("mongoose");
const Hotel = require("../models/Hotel");
const Place = require("../models/Place");

mongoose.connect("mongodb+srv://traveladmin:Shrutii-05@travelconnect.j6vqzjs.mongodb.net/travelconnect?retryWrites=true&w=majority");

async function seedHotels() {
  try {
    await Hotel.deleteMany();

    const places = await Place.find();

    const hotels = [];

    for (let i = 0; i < 10; i++) {
      const hotelImages = [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80"
      ];

      hotels.push({
        name: `Hotel ${i + 1}`,
        place: places[i]._id,
        description: "Comfortable stay with great amenities",
        pricePerNight: 2000 + i * 300,
        rating: (3 + Math.random() * 2).toFixed(1),
        images: [hotelImages[i]],
        amenities: ["WiFi", "AC", "Breakfast"]
      });
    }

    await Hotel.insertMany(hotels);

    console.log("10 Hotels inserted 🏨🔥");
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
}

seedHotels();