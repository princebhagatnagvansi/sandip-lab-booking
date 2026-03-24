const Booking = require("../models/Booking");
const Equipment = require("../models/Equipment");


// Book Equipment
exports.bookEquipment = async (req, res) => {

  try {

    const { equipmentId } = req.body;

    const equipment = await Equipment.findById(equipmentId);

    if (!equipment) {
      return res.status(404).json({ message: "Equipment not found" });
    }

    if (equipment.availableQuantity <= 0) {
      return res.status(400).json({ message: "Equipment not available" });
    }

    const booking = new Booking({
      user: req.user.id,
      equipment: equipmentId,
      status: "pending"
    });

    await booking.save();

    equipment.availableQuantity -= 1;
    await equipment.save();

    res.json({
      message: "Equipment booked successfully",
      booking
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

// Return Equipment
exports.returnEquipment = async (req, res) => {

  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  booking.status = "returned";
  booking.returnDate = new Date();

  await booking.save();

  const equipment = await Equipment.findById(booking.equipment);

  equipment.availableQuantity += 1;

  await equipment.save();

  res.json({
    message: "Equipment returned successfully"
  });

};

// Approve Booking (Admin)
exports.approveBooking = async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id).populate("equipment");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status !== "pending") {
      return res.status(400).json({ message: "Booking already processed" });
    }

    const equipment = booking.equipment;

    if (equipment.availableQuantity <= 0) {
      return res.status(400).json({ message: "Equipment not available" });
    }

    equipment.availableQuantity -= 1;
    booking.status = "approved";

    await equipment.save();
    await booking.save();

    res.json({ message: "Booking approved", booking });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Reject Booking (Admin)
exports.rejectBooking = async (req, res) => {

  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = "rejected";

    await booking.save();

    res.json({
      message: "Booking rejected",
      booking
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

// Get All Bookings (Admin)
exports.getAllBookings = async (req, res) => {

  try {

    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("equipment");

    res.json(bookings);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.dashboardStats = async (req, res) => {

  try {

    const totalBookings = await Booking.countDocuments();
    const pendingBookings = await Booking.countDocuments({ status: "pending" });
    const approvedBookings = await Booking.countDocuments({ status: "approved" });

    const totalEquipment = await Equipment.countDocuments();

    res.json({
      totalBookings,
      pendingBookings,
      approvedBookings,
      totalEquipment
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};

exports.getMyBookings = async (req, res) => {

  try {

    const bookings = await Booking.find({ user: req.user.id })
      .populate("equipment");

    res.json(bookings);

  } catch (error) {

    res.status(500).json({ error: error.message });

  }

};
