const express = require("express");
const router = express.Router();
const Feedback = require("../../models/Feedback");

// @route   POST /api/feedbacks
// @desc    Add a new feedback
// @access  Public
router.post("/", async (req, res) => {
  try {
    const { rating, feedbackText } = req.body;

    if (!rating || !feedbackText) {
      return res.status(400).json({ message: "Rating and feedback text are required" });
    }

    const newFeedback = new Feedback({ rating, feedbackText });
    await newFeedback.save();
    res.status(201).json({ message: "Feedback submitted successfully", feedback: newFeedback });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// @route   GET /api/feedbacks
// @desc    Get all feedbacks
// @access  Public
router.get("/", async (req, res) => {
  try {
    const feedbacks = await Feedback.find();
    res.status(200).json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
