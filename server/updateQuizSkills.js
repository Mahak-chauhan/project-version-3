const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Quiz = require("./models/Quiz");

dotenv.config();

const updateQuizSkills = async () => {

    try {

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log(
            "MongoDB connected"
        );


        const quizzes =
            await Quiz.find();


        let updated = 0;


        for (const quiz of quizzes) {

            let skill = null;


            const category =
                (quiz.category || "")
                    .trim()
                    .toLowerCase();


            if (
                category ===
                "java"
            ) {

                skill = "Java";

            }

            else if (
                category ===
                "javascript"
            ) {

                skill = "JavaScript";

            }

            else if (
                category ===
                "dbms"
            ) {

                skill = "DBMS";

            }

            else if (
                category ===
                "operating system"
            ) {

                skill = "Operating System";

            }

            else if (
                category ===
                "computer networks"
            ) {

                skill =
                    "Computer Networks";

            }

            else if (
                category ===
                "html/css"
            ) {

                skill =
                    "HTML/CSS";

            }

            else if (
                category ===
                "design"
            ) {

                skill = "Design";

            }

            else if (
                category ===
                "communication"
            ) {

                skill =
                    "Communication";

            }


            if (skill) {

                quiz.skill =
                    skill;

                await quiz.save();

                updated++;

            }

        }


        console.log(
            `Updated ${updated} quiz questions.`
        );


        process.exit(0);


    } catch (error) {

        console.error(
            "Migration error:",
            error
        );

        process.exit(1);

    }

};


updateQuizSkills();