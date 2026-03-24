const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  equipment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Equipment",
    required: true
  },

  bookingDate: {
    type: Date,
    default: Date.now
  },

  returnDate: {
    type: Date
  },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected", "returned"],
    default: "pending"
  }

});

module.exports = mongoose.model("Booking", bookingSchema);