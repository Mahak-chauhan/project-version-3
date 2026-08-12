const QuizAttempt = require("../models/QuizAttempt");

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

        const attempt = await QuizAttempt.create({
            score,
            total,
            percent,
            time,
            category,
            review
        });

        res.status(201).json({
            message: "Quiz attempt saved successfully",
            attempt
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getQuizAttempts = async (req, res) => {
    try {
        const attempts = await QuizAttempt
            .find()
            .sort({ createdAt: -1 });

        res.status(200).json(attempts);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const getQuizStats = async (req, res) => {
    try {
        const attempts = await QuizAttempt.find();

        if (attempts.length === 0) {
            return res.status(200).json({
                quizzesTaken: 0,
                highestScore: 0,
                averageScore: 0,
                totalQuestions: 0,
                totalTime: 0
            });
        }

        const quizzesTaken = attempts.length;

        const highestScore = Math.max(
            ...attempts.map(attempt => attempt.percent)
        );

        const averageScore = Math.round(
            attempts.reduce(
                (total, attempt) => total + attempt.percent,
                0
            ) / quizzesTaken
        );

        const totalQuestions = attempts.reduce(
            (total, attempt) => total + attempt.total,
            0
        );

        const totalTime = attempts.reduce(
            (total, attempt) => total + attempt.time,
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
            message: error.message
        });
    }
};
module.exports = {
    saveQuizAttempt,
    getQuizAttempts,
    getQuizStats
};