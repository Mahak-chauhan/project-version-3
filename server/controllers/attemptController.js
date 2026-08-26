const QuizAttempt = require("../models/QuizAttempt");
const User = require("../models/User");


// ==========================================
// SAVE QUIZ ATTEMPT
// ==========================================

const saveQuizAttempt = async (req, res) => {

    try {

        const {
            score,
            total,
            percent,
            time,
            category,
            review,
            skillScores
        } = req.body;


        const attempt =
            await QuizAttempt.create({

                user: req.user.id,

                score,
                total,
                percent,
                time,
                category,
                review

            });


        // ==========================================
        // UPDATE USER SKILL PROGRESS
        // ==========================================

        const user =
            await User.findById(
                req.user.id
            );


        if (user) {

            // ==========================================
            // NORMALIZE EXISTING SKILLS
            // ==========================================

            let skills =
                (user.skills || [])
                    .map(skill => {

                        if (
                            typeof skill ===
                            "string"
                        ) {

                            return {
                                name: skill,
                                progress: 0
                            };

                        }


                        return {

                            name:
                                skill.name,

                            progress:
                                Number(
                                    skill.progress
                                ) || 0

                        };

                    })
                    .filter(skill => {

                        if (!skill.name) {
                            return false;
                        }

                        return (
                            skill.name
                                .trim()
                                .toLowerCase() !==
                            "coding"
                        );

                    });


            // ==========================================
            // SKILL SCORE UPDATE
            // ==========================================

            if (
                skillScores &&
                typeof skillScores ===
                "object"
            ) {

                skills =
                    skills.map(skill => {

                        const skillName =
                            skill.name
                                .trim()
                                .toLowerCase();


                        const matchingSkill =
                            Object.keys(
                                skillScores
                            ).find(
                                quizSkill =>
                                    quizSkill
                                        .trim()
                                        .toLowerCase() ===
                                    skillName
                            );


                        if (
                            matchingSkill
                        ) {

                            const newScore =
                                Math.min(
                                    100,
                                    Math.max(
                                        0,
                                        Number(
                                            skillScores[
                                                matchingSkill
                                            ]
                                        ) || 0
                                    )
                                );


                            return {

                                name:
                                    skill.name,

                                progress:
                                    newScore

                            };

                        }


                        return skill;

                    });

            }


            // ==========================================
            // REMOVE "CODING" SKILL
            // ==========================================

            skills =
                skills.filter(
                    skill =>
                        skill.name
                            .trim()
                            .toLowerCase() !==
                        "coding"
                );


            // ==========================================
            // REMOVE DUPLICATE SKILLS
            // ==========================================

            const uniqueSkills = [];


            skills.forEach(skill => {

                const existingIndex =
                    uniqueSkills.findIndex(
                        existing =>
                            existing.name
                                .trim()
                                .toLowerCase() ===
                            skill.name
                                .trim()
                                .toLowerCase()
                    );


                if (
                    existingIndex ===
                    -1
                ) {

                    uniqueSkills.push(
                        skill
                    );

                } else {

                    uniqueSkills[
                        existingIndex
                    ].progress =
                        Math.max(
                            uniqueSkills[
                                existingIndex
                            ].progress,

                            skill.progress
                        );

                }

            });


            // ==========================================
            // SAVE SKILLS
            // ==========================================

            user.skills =
                uniqueSkills;


            await user.save();

        }


        res.status(201).json({

            message:
                "Quiz attempt saved successfully",

            attempt

        });


    } catch (error) {

        console.error(
            "Save quiz attempt error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// GET USER QUIZ ATTEMPTS
// ==========================================

const getQuizAttempts = async (req, res) => {

    try {

        const attempts =
            await QuizAttempt
                .find({
                    user: req.user.id
                })
                .sort({
                    createdAt: -1
                });


        res.status(200).json(
            attempts
        );


    } catch (error) {

        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// GET USER QUIZ STATS
// ==========================================

const getQuizStats = async (req, res) => {

    try {

        const attempts =
            await QuizAttempt.find({
                user: req.user.id
            });


        if (
            attempts.length ===
            0
        ) {

            return res.status(200).json({

                quizzesTaken: 0,

                highestScore: 0,

                averageScore: 0,

                totalQuestions: 0,

                totalTime: 0

            });

        }


        const quizzesTaken =
            attempts.length;


        const highestScore =
            Math.max(
                ...attempts.map(
                    attempt =>
                        attempt.percent
                )
            );


        const averageScore =
            Math.round(

                attempts.reduce(
                    (
                        total,
                        attempt
                    ) =>
                        total +
                        attempt.percent,

                    0
                ) /
                quizzesTaken

            );


        const totalQuestions =
            attempts.reduce(

                (
                    total,
                    attempt
                ) =>
                    total +
                    attempt.total,

                0

            );


        const totalTime =
            attempts.reduce(

                (
                    total,
                    attempt
                ) =>
                    total +
                    attempt.time,

                0

            );


        res.status(200).json({

            quizzesTaken,

            highestScore,

            averageScore,

            totalQuestions,

            totalTime

        });


    } catch (error) {

        res.status(500).json({

            message:
                error.message

        });

    }

};


module.exports = {

    saveQuizAttempt,

    getQuizAttempts,

    getQuizStats

};