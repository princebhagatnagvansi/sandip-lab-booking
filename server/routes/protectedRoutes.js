const express = require("express");

const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get(
  "/admin",
  verifyToken,
  authorizeRoles("admin"),
  (req, res) => {

    res.json({
      message: "Welcome Admin to Sandip University Lab System"
    });

  }
);

module.exports = router;