const QuizAttempt = require("../models/QuizAttempt");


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
            review
        } = req.body;


        const attempt =
            await QuizAttempt.create({

                // IMPORTANT:
                // Save the logged-in user's ID
                user: req.user.id,

                score,
                total,
                percent,
                time,
                category,
                review

            });


        res.status(201).json({

            message:
                "Quiz attempt saved successfully",

            attempt

        });


    } catch (error) {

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

                // ONLY this user's attempts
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

        // ONLY this user's attempts
        const attempts =
            await QuizAttempt.find({
                user: req.user.id
            });


        if (attempts.length === 0) {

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
                    (total, attempt) =>
                        total +
                        attempt.percent,

                    0
                ) / quizzesTaken

            );


        const totalQuestions =
            attempts.reduce(

                (total, attempt) =>
                    total +
                    attempt.total,

                0

            );


        const totalTime =
            attempts.reduce(

                (total, attempt) =>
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