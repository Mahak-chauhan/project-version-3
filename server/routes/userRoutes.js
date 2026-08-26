const express = require("express");

const router = express.Router();

const {
    updateUserSkills,
    getUserSkills
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");

router.put("/skills", protect, updateUserSkills);

router.get("/skills", protect, getUserSkills);

module.exports = router;