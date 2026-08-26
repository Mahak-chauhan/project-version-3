
const urlParams =
    new URLSearchParams(
        window.location.search
    );

const quizCategory =
    urlParams.get("category") ||
    "General";

const API_URL =
    `http://localhost:5000/api/quiz?category=${quizCategory}`;

const ATTEMPT_API =
    "http://localhost:5000/api/attempts";


console.log(
    "Quiz Category:",
    quizCategory
);


let questions = [];

let currentQuestion = 0;

let selectedAnswers = [];

let timeLeft = 900;

let timer;


const question =
    document.getElementById(
        "question"
    );

const options =
    document.getElementById(
        "options"
    );

const questionCount =
    document.getElementById(
        "questionCount"
    );

const progressBar =
    document.getElementById(
        "progressBar"
    );

const timerElement =
    document.getElementById(
        "timer"
    );

const prevBtn =
    document.getElementById(
        "prevBtn"
    );

const nextBtn =
    document.getElementById(
        "nextBtn"
    );

const submitBtn =
    document.getElementById(
        "submitBtn"
    );


window.onload = () => {

    loadQuiz();

};


async function loadQuiz() {

    try {

        const response =
            await fetch(
                API_URL
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load quiz"
            );

        }


        questions =
            await response.json();


        if (
            questions.length === 0
        ) {

            question.innerText =
                "No Questions Available";

            return;

        }


        selectedAnswers =
            new Array(
                questions.length
            ).fill(null);


        displayQuestion();

        startTimer();


    } catch (error) {

        console.error(
            "Quiz loading error:",
            error
        );

        question.innerText =
            "Unable to load quiz.";

    }

}


function displayQuestion() {

    if (
        questions.length === 0
    ) {

        question.innerText =
            "No Questions Found";

        return;

    }


    const current =
        questions[
            currentQuestion
        ];


    question.innerText =
        current.question;


    questionCount.innerText =
        `Question ${
            currentQuestion + 1
        } / ${
            questions.length
        }`;


    progressBar.style.width =
        (
            (
                currentQuestion + 1
            ) /
            questions.length
        ) *
        100 +
        "%";


    options.innerHTML =
        "";


    current.options.forEach(
        (
            option,
            index
        ) => {

            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "option";


            div.innerText =
                option;


            if (
                selectedAnswers[
                    currentQuestion
                ] === index
            ) {

                div.classList.add(
                    "selected"
                );

            }


            div.onclick = () => {

                selectedAnswers[
                    currentQuestion
                ] = index;


                displayQuestion();

            };


            options.appendChild(
                div
            );

        }
    );


    prevBtn.disabled =
        currentQuestion === 0;


    if (
        currentQuestion ===
        questions.length - 1
    ) {

        nextBtn.style.display =
            "none";

        submitBtn.style.display =
            "inline-block";

    } else {

        nextBtn.style.display =
            "inline-block";

        submitBtn.style.display =
            "none";

    }

}


nextBtn.onclick = () => {

    if (
        currentQuestion <
        questions.length - 1
    ) {

        currentQuestion++;

        displayQuestion();

    }

};


prevBtn.onclick = () => {

    if (
        currentQuestion > 0
    ) {

        currentQuestion--;

        displayQuestion();

    }

};


function startTimer() {

    timer =
        setInterval(
            () => {

                timeLeft--;


                const minutes =
                    Math.floor(
                        timeLeft / 60
                    );


                const seconds =
                    timeLeft % 60;


                timerElement.innerText =
                    `${minutes
                        .toString()
                        .padStart(
                            2,
                            "0"
                        )}:${seconds
                        .toString()
                        .padStart(
                            2,
                            "0"
                        )}`;


                if (
                    timeLeft <= 0
                ) {

                    clearInterval(
                        timer
                    );

                    submitQuiz();

                }

            },
            1000
        );

}


submitBtn.onclick = () => {

    submitQuiz();

};


async function submitQuiz() {

    clearInterval(
        timer
    );


    let score = 0;


    const review = [];


    const skillStats = {};


    questions.forEach(
        (
            quizQuestion,
            index
        ) => {

            const userIndex =
                selectedAnswers[
                    index
                ];


            const isCorrect =
                userIndex ===
                quizQuestion.answer;


            if (isCorrect) {

                score++;

            }


            const skill =
                quizQuestion.skill ||
                quizQuestion.category ||
                "General";


            if (
                !skillStats[skill]
            ) {

                skillStats[skill] = {

                    correct: 0,

                    total: 0

                };

            }


            skillStats[
                skill
            ].total++;


            if (isCorrect) {

                skillStats[
                    skill
                ].correct++;

            }


            review.push({

                question:
                    quizQuestion.question,

                userAnswer:

                    userIndex !== null
                        ? quizQuestion
                            .options[
                                userIndex
                            ]
                        : "Not Answered",

                correctAnswer:
                    quizQuestion
                        .options[
                            quizQuestion.answer
                        ],

                correct:
                    isCorrect,

                skill:
                    skill,

                explanation:
                    quizQuestion.explanation ||
                    "No explanation available."

            });

        }
    );


    const percent =
        Math.round(
            (
                score /
                questions.length
            ) *
            100
        );


    // ==========================================
    // SKILL-WISE SCORES
    // ==========================================

    const skillScores = {};


    Object.keys(
        skillStats
    ).forEach(
        skill => {

            const stats =
                skillStats[
                    skill
                ];


            skillScores[
                skill
            ] =
                Math.round(
                    (
                        stats.correct /
                        stats.total
                    ) *
                    100
                );

        }
    );


    console.log(
        "Overall Score:",
        percent
    );


    console.log(
        "Skill Scores:",
        skillScores
    );


    const result = {

        score:
            score,

        total:
            questions.length,

        percent:
            percent,

        time:
            900 -
            timeLeft,

        review:
            review,

        skillScores:
            skillScores

    };


    localStorage.setItem(
        "quizQuestions",
        JSON.stringify(
            questions
        )
    );


    localStorage.setItem(
        "quizResult",
        JSON.stringify(
            result
        )
    );


    await saveAttempt(
        result
    );

}


async function saveAttempt(
    result
) {

    try {

        const token =
            localStorage.getItem(
                "token"
            );


        if (!token) {

            alert(
                "Please login before taking a quiz."
            );

            window.location.href =
                "login.html";

            return;

        }


        const response =
            await fetch(
                ATTEMPT_API,
                {

                    method:
                        "POST",

                    headers: {

                        "Content-Type":
                            "application/json",

                        "Authorization":
                            `Bearer ${token}`

                    },

                    body:
                        JSON.stringify({

                            score:
                                result.score,

                            total:
                                result.total,

                            percent:
                                result.percent,

                            time:
                                result.time,

                            category:
                                quizCategory,

                            review:
                                result.review,

                            skillScores:
                                result.skillScores

                        })

                }
            );


        if (
            !response.ok
        ) {

            if (
                response.status ===
                401
            ) {

                alert(
                    "Your session has expired. Please login again."
                );


                localStorage.removeItem(
                    "token"
                );


                localStorage.removeItem(
                    "isLoggedIn"
                );


                window.location.href =
                    "login.html";


                return;

            }


            throw new Error(
                "Failed to save quiz attempt"
            );

        }


        const data =
            await response.json();


        console.log(
            "Quiz attempt saved:",
            data
        );


        window.location.href =
            "quiz-result.html";


    } catch (error) {

        console.error(
            "Error saving quiz attempt:",
            error
        );


        alert(
            "Quiz completed, but the result could not be saved."
        );


        window.location.href =
            "quiz-result.html";

    }

}