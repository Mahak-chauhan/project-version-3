const express = require("express");

const router = express.Router();

const {
    updateUserProfile,
    changePassword,
    updateUserSkills,
    getUserSkills
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");


// ==========================================
// UPDATE PROFILE
// ==========================================

router.put(
    "/profile",
    protect,
    updateUserProfile
);


// ==========================================
// CHANGE PASSWORD
// ==========================================

router.put(
    "/change-password",
    protect,
    changePassword
);


// ==========================================
// SKILLS
// ==========================================

router.put(
    "/skills",
    protect,
    updateUserSkills
);


router.get(
    "/skills",
    protect,
    getUserSkills
);


module.exports = router;