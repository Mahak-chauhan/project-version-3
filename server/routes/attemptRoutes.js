const express = require("express");

const router = express.Router();

const {
    saveQuizAttempt,
    getQuizAttempts,
    getQuizStats
} = require("../controllers/attemptController");

const protect = require("../middleware/authMiddleware");


// Save quiz attempt
router.post("/", protect, saveQuizAttempt);


// Get logged-in user's attempts
router.get("/", protect, getQuizAttempts);


// Get logged-in user's statistics
router.get("/stats", protect, getQuizStats);


module.exports = router;