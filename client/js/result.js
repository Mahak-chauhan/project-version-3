const result = JSON.parse(localStorage.getItem("quizResult"));

if (!result) {
    window.location.href = "quiz.html";
}

const scorePercent = document.getElementById("scorePercent");
const score = document.getElementById("score");
const accuracy = document.getElementById("accuracy");
const timeTaken = document.getElementById("timeTaken");
const performanceMessage = document.getElementById("performanceMessage");
const answersContainer = document.getElementById("answersContainer");

scorePercent.innerText = result.percent + "%";
score.innerText = `${result.score} / ${result.total}`;
accuracy.innerText = result.percent + "%";

const minutes = Math.floor(result.time / 60);
const seconds = result.time % 60;

timeTaken.innerText =
`${minutes}:${seconds.toString().padStart(2,"0")}`;

if(result.percent >= 90){

    performanceMessage.innerText =
    "🏆 Placement Ready";

}
else if(result.percent >= 80){

    performanceMessage.innerText =
    "🥇 Excellent Performance";

}
else if(result.percent >= 60){

    performanceMessage.innerText =
    "🥈 Good Job";

}
else if(result.percent >= 40){

    performanceMessage.innerText =
    "📘 Keep Practicing";

}
else{

    performanceMessage.innerText =
    "🔥 Don't Give Up";

}

result.review.forEach((item,index)=>{

    const card=document.createElement("div");

    card.className="answer-item";

    card.innerHTML=`

        <h3>
            Question ${index+1}
        </h3>

        <p>
            ${item.question}
        </p>

        <br>

        <p class="${item.correct ? "correct":"wrong"}">

            ${item.correct ? "✅ Correct":"❌ Wrong"}

        </p>

        <div class="answer-box user-answer">

            <strong>Your Answer</strong>

            <br>

            ${item.userAnswer}

        </div>

        ${
            !item.correct ?

            `

            <div class="answer-box correct-answer">

                <strong>Correct Answer</strong>

                <br>

                ${item.correctAnswer}

            </div>

            `

            :

            ""

        }

        <div class="answer-box explanation">

            <strong>Explanation</strong>

            <br>

            ${item.explanation}

        </div>

    `;

    answersContainer.appendChild(card);

});

document.getElementById("retryBtn").onclick=()=>{

    window.location.href="quiz.html";

}

document.getElementById("dashboardBtn").onclick=()=>{

    window.location.href="dashboard.html";

}