const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
const connectionRoutes = require("./routes/connectionRoutes");
app.use("/api/connections", connectionRoutes);
const placeRoutes = require("./routes/placeRoutes");
app.use("/api/places", placeRoutes);
const hotelRoutes = require("./routes/hotelRoutes");
app.use("/api/hotels", hotelRoutes);
const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/bookings", bookingRoutes);
// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});
app.get("/hello", (req,res)=>{
 res.send("Hello traveller!");
});
const PORT = process.env.PORT || 5000;

console.log("MONGO URI:", process.env.MONGO_URI);

// connect database
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

})
.catch(err => console.log(err));