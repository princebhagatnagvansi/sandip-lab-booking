const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const equipmentController = require("../controllers/equipmentController");


// Add Equipment (Admin)
router.post(
  "/add-equipment",
  authMiddleware,
  roleMiddleware("admin"),
  equipmentController.addEquipment
);


// Get All Equipment
router.get(
  "/equipments",
  authMiddleware,
  equipmentController.getAllEquipment
);


// Delete Equipment (Admin)
router.delete(
  "/delete-equipment/:id",
  authMiddleware,
  roleMiddleware("admin"),
  equipmentController.deleteEquipment
);


// Book Equipment
router.post(
  "/book",
  authMiddleware,
  equipmentController.bookEquipment
);


module.exports = router;