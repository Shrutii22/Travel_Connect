const express = require("express");
const router = express.Router();

const {
  getHotels,
  getHotelById,
  getHotelsByPlace
} = require("../controllers/hotelController");

router.get("/", getHotels);

router.get("/:id", getHotelById);

router.get("/place/:placeId", getHotelsByPlace);
router.get("/:id/availability", checkAvailability);


module.exports = router;