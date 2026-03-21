const express = require("express");
const router = express.Router();

const {
  getHotels,
  getHotelById,
  getHotelsByPlace,checkAvailability
} = require("../controllers/hotelController");

router.get("/", getHotels);



router.get("/place/:placeId", getHotelsByPlace);
router.get("/:id/availability", checkAvailability);
router.get("/:id", getHotelById);


module.exports = router;