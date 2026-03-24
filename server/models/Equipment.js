const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  lab: {
    type: String,
    required: true
  },

  totalQuantity: {
    type: Number,
    required: true
  },

  availableQuantity: {
    type: Number,
    required: true
  },

  description: {
    type: String
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Equipment", equipmentSchema);