const Quiz = require("../models/Quiz");

// Get All Quiz Questions
const getQuizQuestions = async (req, res) => {
    try {
        const domain = req.query.category;

        let categories = [];

        if (domain === "coding") {
            categories = [
                "Java",
                "JavaScript",
                "DBMS",
                "Operating System",
                "Computer Networks",
                "HTML/CSS"
            ];
        }

        if (domain === "design") {
            categories = [
                "Design"
            ];
        }

        if (domain === "communication") {
            categories = [
                "Communication"
            ];
        }

        const filter = categories.length > 0
            ? {
                category: {
                    $in: categories
                }
            }
            : {};

        const quizzes = await Quiz.aggregate([
            {
                $match: filter
            },
            {
                $sample: {
                    size: 10
                }
            }
        ]);

        res.status(200).json(quizzes);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
const addQuizQuestion = async (req, res) => {

    try {

        const quiz = await Quiz.create(req.body);

        res.status(201).json({
            message: "Question Added Successfully",
            quiz
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    getQuizQuestions,
    addQuizQuestion
};