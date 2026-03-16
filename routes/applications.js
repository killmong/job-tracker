const express = require("express");
const router = express.Router();
const Application = require("../models/Application"); // Adjust path based on your folder structure

// POST: Save a new job or project application (Called by content.js/background.js)
router.post("/", async (req, res) => {
  try {
    const newApplication = new Application(req.body);
    const savedApplication = await newApplication.save();

    res.status(201).json({
      success: true,
      data: savedApplication,
    });
  } catch (error) {
    console.error("Error saving application:", error);
    res.status(400).json({
      success: false,
      message: "Failed to save application data",
      error: error.message,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    // Sorts by newest first
    const applications = await Application.find().sort({ appliedDate: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error retrieving applications",
    });
  }
});

// PATCH: Update an application's status (e.g., 'Applied' -> 'Interviewing')
router.patch("/:id", async (req, res) => {
  try {
    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }, // Returns the updated document and checks schema rules
    );

    if (!updatedApplication) {
      return res
        .status(404)
        .json({ success: false, message: "Application not found" });
    }

    res.status(200).json({
      success: true,
      data: updatedApplication,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
