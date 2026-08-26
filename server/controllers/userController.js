const User = require("../models/User");

const updateUserSkills = async (req, res) => {
    try {

        const { skills } = req.body;

        if (!Array.isArray(skills)) {
            return res.status(400).json({
                message: "Skills must be an array"
            });
        }

        const formattedSkills = skills.map(skill => {

            if (typeof skill === "string") {
                return {
                    name: skill,
                    progress: 0
                };
            }

            return {
                name: skill.name,
                progress:
                    typeof skill.progress === "number"
                        ? skill.progress
                        : 0
            };
        });

        const user =
            await User.findByIdAndUpdate(
                req.user.id,
                {
                    skills: formattedSkills
                },
                {
                    new: true,
                    runValidators: true
                }
            ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Skills updated successfully",
            skills: user.skills
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


const getUserSkills = async (req, res) => {

    try {

        const user =
            await User.findById(
                req.user.id
            ).select("skills");

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });
        }

        const skills =
            (user.skills || []).map(skill => {

                if (typeof skill === "string") {

                    return {
                        name: skill,
                        progress: 0
                    };
                }

                return {
                    name: skill.name,
                    progress:
                        skill.progress || 0
                };
            });

        res.status(200).json({
            skills: skills
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    updateUserSkills,
    getUserSkills
};