const User = require("../models/User");
const bcrypt = require("bcryptjs");


// ==========================================
// UPDATE USER PROFILE
// ==========================================

const updateUserProfile = async (req, res) => {

    try {

        const {
            name
        } = req.body;


        if (
            !name ||
            !name.trim()
        ) {

            return res.status(400).json({

                message:
                    "Name is required"

            });

        }


        const user =
            await User.findByIdAndUpdate(

                req.user.id,

                {
                    name:
                        name.trim()
                },

                {
                    new: true,
                    runValidators: true
                }

            ).select("-password");


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        res.status(200).json({

            message:
                "Profile updated successfully",

            user

        });


    } catch (error) {

        console.error(
            "Update profile error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// CHANGE PASSWORD
// ==========================================

const changePassword = async (req, res) => {

    try {

        const {
            currentPassword,
            newPassword,
            confirmPassword
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !currentPassword ||
            !newPassword ||
            !confirmPassword
        ) {

            return res.status(400).json({

                message:
                    "All password fields are required"

            });

        }


        if (
            newPassword !==
            confirmPassword
        ) {

            return res.status(400).json({

                message:
                    "New passwords do not match"

            });

        }


        if (
            newPassword.length < 6
        ) {

            return res.status(400).json({

                message:
                    "New password must be at least 6 characters"

            });

        }


        // ==========================================
        // FIND USER
        // ==========================================

        const user =
            await User.findById(
                req.user.id
            );


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        // ==========================================
        // CHECK CURRENT PASSWORD
        // ==========================================

        const isPasswordCorrect =
            await bcrypt.compare(
                currentPassword,
                user.password
            );


        if (!isPasswordCorrect) {

            return res.status(400).json({

                message:
                    "Current password is incorrect"

            });

        }


        // ==========================================
        // HASH NEW PASSWORD
        // ==========================================

        const hashedPassword =
            await bcrypt.hash(
                newPassword,
                10
            );


        // ==========================================
        // SAVE NEW PASSWORD
        // ==========================================

        user.password =
            hashedPassword;


        await user.save();


        // ==========================================
        // RESPONSE
        // ==========================================

        res.status(200).json({

            message:
                "Password changed successfully"

        });


    } catch (error) {

        console.error(
            "Change password error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// UPDATE USER SKILLS
// ==========================================

const updateUserSkills = async (req, res) => {

    try {

        const {
            skills
        } = req.body;


        if (
            !Array.isArray(skills)
        ) {

            return res.status(400).json({

                message:
                    "Skills must be an array"

            });

        }


        const formattedSkills =
            skills.map(
                skill => {

                    if (
                        typeof skill ===
                        "string"
                    ) {

                        return {

                            name:
                                skill,

                            progress:
                                0

                        };

                    }


                    return {

                        name:
                            skill.name,

                        progress:
                            typeof skill.progress ===
                            "number"

                                ? skill.progress

                                : 0

                    };

                }
            );


        const user =
            await User.findByIdAndUpdate(

                req.user.id,

                {
                    skills:
                        formattedSkills
                },

                {
                    new: true,
                    runValidators: true
                }

            ).select("-password");


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        res.status(200).json({

            message:
                "Skills updated successfully",

            skills:
                user.skills

        });


    } catch (error) {

        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// GET USER SKILLS
// ==========================================

const getUserSkills = async (req, res) => {

    try {

        const user =
            await User.findById(
                req.user.id
            ).select("skills");


        if (!user) {

            return res.status(404).json({

                message:
                    "User not found"

            });

        }


        const skills =
            (
                user.skills ||
                []
            ).map(
                skill => {

                    if (
                        typeof skill ===
                        "string"
                    ) {

                        return {

                            name:
                                skill,

                            progress:
                                0

                        };

                    }


                    return {

                        name:
                            skill.name,

                        progress:
                            skill.progress ||
                            0

                    };

                }
            );


        res.status(200).json({

            skills:
                skills

        });


    } catch (error) {

        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// EXPORT
// ==========================================

module.exports = {

    updateUserProfile,

    changePassword,

    updateUserSkills,

    getUserSkills

};