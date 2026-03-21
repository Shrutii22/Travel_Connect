const mongoose = require("mongoose");
const User = require("../models/User");

mongoose.connect("mongodb+srv://traveladmin:Shrutii-05@travelconnect.j6vqzjs.mongodb.net/travelconnect?retryWrites=true&w=majority");

const users = [
  { name: "Rahul Sharma", email: "rahul1@example.com", password: "123456", location: "Pune", travelInterests: ["Mountains", "Trekking"] },
  { name: "Priya Mehta", email: "priya1@example.com", password: "123456", location: "Mumbai", travelInterests: ["Beaches", "Relaxation"] },
  { name: "Amit Verma", email: "amit1@example.com", password: "123456", location: "Delhi", travelInterests: ["City Tours"] },
  { name: "Sneha Patil", email: "sneha@example.com", password: "123456", location: "Pune", travelInterests: ["Nature", "Camping"] },
  { name: "Arjun Reddy", email: "arjun@example.com", password: "123456", location: "Hyderabad", travelInterests: ["Food", "Road Trips"] },
  { name: "Neha Kapoor", email: "neha@example.com", password: "123456", location: "Chandigarh", travelInterests: ["Mountains"] },
  { name: "Karan Malhotra", email: "karan@example.com", password: "123456", location: "Delhi", travelInterests: ["Luxury Travel"] },
  { name: "Pooja Singh", email: "pooja@example.com", password: "123456", location: "Lucknow", travelInterests: ["Cultural Trips"] },
  { name: "Rohit Jain", email: "rohit@example.com", password: "123456", location: "Jaipur", travelInterests: ["History", "Fort Visits"] },
  { name: "Anjali Desai", email: "anjali@example.com", password: "123456", location: "Ahmedabad", travelInterests: ["Shopping", "Food"] }
];

async function seedUsers() {
  try {
    await User.deleteMany();

    const createdUsers = await User.insertMany(users);

    // 🤝 Create random connections
    createdUsers[0].connections.push(createdUsers[1]._id, createdUsers[2]._id);
    createdUsers[1].connections.push(createdUsers[3]._id);
    createdUsers[2].connections.push(createdUsers[4]._id);
    createdUsers[3].connections.push(createdUsers[5]._id);
    createdUsers[4].connections.push(createdUsers[6]._id);

    for (let user of createdUsers) {
      await user.save();
    }

    console.log("10 Users + Connections inserted 🚀");
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
}

seedUsers();