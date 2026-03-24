const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const bookingController = require("../controllers/bookingController");

// Book Equipment
router.post("/book", authMiddleware, bookingController.bookEquipment);

// My Bookings
router.get("/my-bookings", authMiddleware, bookingController.getMyBookings);

// Return Equipment
router.put("/return/:id", authMiddleware, bookingController.returnEquipment);

// Admin Approve Booking
router.put(
  "/approve/:id",
  authMiddleware,
  roleMiddleware("admin"),
  bookingController.approveBooking
);

// Admin Reject Booking
router.put(
  "/reject/:id",
  authMiddleware,
  roleMiddleware("admin"),
  bookingController.rejectBooking
);

// Admin Get All Bookings
router.get(
  "/all",
  authMiddleware,
  roleMiddleware("admin"),
  bookingController.getAllBookings
);

module.exports = router;