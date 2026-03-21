const mongoose = require("mongoose");
const Place = require("../models/Place");

mongoose.connect("mongodb+srv://traveladmin:Shrutii-05@travelconnect.j6vqzjs.mongodb.net/travelconnect?retryWrites=true&w=majority");

const places = [
  {
    name: "Goa",
    country: "India",
    description: "Famous for beaches and nightlife 🌊",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Beaches", "Nightlife"]
  },
  {
    name: "Manali",
    country: "India",
    description: "Snowy mountains and adventure 🏔️",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Snow", "Trekking"]
  },
  {
    name: "Jaipur",
    country: "India",
    description: "Historic forts and culture 🏰",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Forts", "History"]
  },
  {
    name: "Kerala",
    country: "India",
    description: "Backwaters and greenery 🌴",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Nature", "Backwaters"]
  },
  {
    name: "Mumbai",
    country: "India",
    description: "City of dreams 🌆",
    image: "https://images.unsplash.com/photo-1529258283598-8d6fe60b27f4?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["City Life", "Food"]
  },
  {
    name: "Delhi",
    country: "India",
    description: "Capital with rich history 🇮🇳",
    image: "https://images.unsplash.com/photo-1587135941948-670b381f08ce?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Food", "Monuments"]
  },
  {
    name: "Udaipur",
    country: "India",
    description: "Romantic city of lakes 🚤",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Lakes", "Luxury"]
  },
  {
    name: "Rishikesh",
    country: "India",
    description: "Yoga and spirituality 🧘",
    image: "https://images.unsplash.com/photo-1544008230-ac1e1fb4f4f4?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Yoga", "Adventure"]
  },
  {
    name: "Leh Ladakh",
    country: "India",
    description: "High-altitude adventure 🏍️",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Biking", "Mountains"]
  },
  {
    name: "Darjeeling",
    country: "India",
    description: "Tea gardens and hills 🍃",
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=1200&q=80",
    popularFor: ["Tea", "Hills"]
  }
];

async function seedPlaces() {
  try {
    await Place.deleteMany();
    await Place.insertMany(places);

    console.log("10 Places inserted 🌍✨");
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
}

seedPlaces();