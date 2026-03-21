const mongoose = require("mongoose");
const Connection = require("../models/Connection");
const User = require("../models/User");

mongoose.connect("mongodb+srv://traveladmin:Shrutii-05@travelconnect.j6vqzjs.mongodb.net/travelconnect?retryWrites=true&w=majority");

async function seedConnections() {
  try {
    await Connection.deleteMany();

    const users = await User.find();

    const connections = [];

    for (let i = 0; i < 10; i++) {
      const sender = users[i % users.length];
      const receiver = users[(i + 1) % users.length];

      connections.push({
        sender: sender._id,
        receiver: receiver._id,
        status: i % 2 === 0 ? "accepted" : "pending"
      });
    }

    await Connection.insertMany(connections);

    console.log("10 Connections inserted 🤝🔥");
    mongoose.connection.close();
  } catch (err) {
    console.log(err);
  }
}

seedConnections();