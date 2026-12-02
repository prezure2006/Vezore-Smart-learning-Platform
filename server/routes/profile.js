const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/user.model.js"); // Models are conventionally capitalized

router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Optional: Validate ObjectId before querying to avoid CastError
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID format",
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found in the database",
      });
    }

    return res.status(200).json({
      success: true,
      name: user.name,
    });
  } catch (error) {
    console.error("Error fetching user:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

module.exports = router;
