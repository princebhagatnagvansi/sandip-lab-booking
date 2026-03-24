const Equipment = require("../models/Equipment");
const Booking = require("../models/Booking");


// Add Equipment (Admin)
exports.addEquipment = async (req, res) => {

  try {

    const equipment = new Equipment(req.body);

    await equipment.save();

    res.status(201).json({
      message: "Equipment Added Successfully",
      equipment
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// Get All Equipment
exports.getAllEquipment = async (req, res) => {

  try {

    const equipment = await Equipment.find();

    res.json(equipment);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// Delete Equipment (Admin)
exports.deleteEquipment = async (req, res) => {

  try {

    await Equipment.findByIdAndDelete(req.params.id);

    res.json({
      message: "Equipment Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};


// Book Equipment
exports.bookEquipment = async (req, res) => {

  try {

    const { equipmentId } = req.body;

    // Check equipment exists
    const equipment = await Equipment.findById(equipmentId);

    if (!equipment) {
      return res.status(404).json({
        message: "Equipment not found"
      });
    }

    // Check if already booked
    const existingBooking = await Booking.findOne({
      user: req.user.id,
      equipment: equipmentId,
      status: "pending"
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "You already have a pending booking for this equipment"
      });
    }

    // Create booking
    const booking = new Booking({
      user: req.user.id,
      equipment: equipmentId,
      status: "pending"
    });

    await booking.save();

    res.status(201).json({
      message: "Equipment booked successfully",
      booking
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

};