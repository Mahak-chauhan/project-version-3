const Quiz = require("../models/Quiz");


// ==========================================
// GET QUIZ QUESTIONS
// ==========================================

const getQuizQuestions = async (req, res) => {

    try {

        const domain =
            (
                req.query.category ||
                ""
            ).toLowerCase();


        let categories = [];


        // ==========================================
        // CODING
        // ==========================================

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


        // ==========================================
        // DESIGN
        // ==========================================

        if (domain === "design") {

            categories = [
                "Design"
            ];

        }


        // ==========================================
        // COMMUNICATION
        // ==========================================

        if (domain === "communication") {

            categories = [
                "Communication"
            ];

        }


        // ==========================================
        // FILTER
        // ==========================================

        const filter =
            categories.length > 0

                ? {
                    category: {
                        $in: categories
                    }
                }

                : {};


        // ==========================================
        // GET RANDOM QUESTIONS
        // ==========================================

        const quizzes =
            await Quiz.aggregate([

                {
                    $match:
                        filter
                },

                {
                    $sample: {
                        size: 10
                    }
                }

            ]);


        res.status(200).json(
            quizzes
        );


    } catch (error) {

        console.error(
            "Get quiz questions error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};


// ==========================================
// ADD QUIZ QUESTION
// ==========================================

const addQuizQuestion = async (req, res) => {

    try {

        const {
            question,
            options,
            answer,
            category,
            skill
        } = req.body;


        // ==========================================
        // VALIDATION
        // ==========================================

        if (
            !question ||
            !Array.isArray(options) ||
            options.length === 0 ||
            answer === undefined ||
            !category ||
            !skill
        ) {

            return res.status(400).json({

                message:
                    "Question, options, answer, category and skill are required"

            });

        }


        // ==========================================
        // CREATE QUESTION
        // ==========================================

        const quiz =
            await Quiz.create({

                question,

                options,

                answer,

                category,

                skill

            });


        res.status(201).json({

            message:
                "Question Added Successfully",

            quiz

        });


    } catch (error) {

        console.error(
            "Add quiz question error:",
            error
        );


        res.status(500).json({

            message:
                error.message

        });

    }

};


module.exports = {

    getQuizQuestions,

    addQuizQuestion

};