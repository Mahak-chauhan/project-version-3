const express = require("express");

const router = express.Router();

const {
    saveQuizAttempt,
    getQuizAttempts,
    getQuizStats
} = require("../controllers/attemptController");

router.post("/", saveQuizAttempt);

router.get("/", getQuizAttempts);

router.get("/stats", getQuizStats);

module.exports = router;