const STATS_API = "http://localhost:5000/api/attempts/stats";
const ATTEMPTS_API = "http://localhost:5000/api/attempts";

window.addEventListener("load", () => {

    loadUserProfile();
    loadDashboard();

});


/* =========================================
   USER PROFILE
========================================= */

function loadUserProfile() {

    const userData = localStorage.getItem("user");

    if (!userData) {
        return;
    }

    try {

        const user = JSON.parse(userData);

        const name = user.name || "User";
        const email = user.email || "No email";

        const userName =
            document.getElementById("userName");

        if (userName) {
            userName.textContent = name;
        }

        const userEmail =
            document.getElementById("userEmail");

        if (userEmail) {
            userEmail.textContent = email;
        }

        const welcomeName =
            document.getElementById("welcomeName");

        if (welcomeName) {
            welcomeName.textContent = name;
        }

        const userAvatar =
            document.getElementById("userAvatar");

        if (userAvatar) {

            const initials = name
                .split(" ")
                .filter(word => word.length > 0)
                .map(word => word[0])
                .join("")
                .substring(0, 2)
                .toUpperCase();

            userAvatar.textContent =
                initials || "U";
        }

    } catch (error) {

        console.error(
            "User profile error:",
            error
        );

    }
}


/* =========================================
   DASHBOARD
========================================= */

async function loadDashboard() {

    await loadStats();

    await loadRecentAttempts();

}


/* =========================================
   STATS
========================================= */

async function loadStats() {

    try {

        const token =
            localStorage.getItem("token");

        if (!token) {

            window.location.href =
                "login.html";

            return;
        }


        const response =
            await fetch(
                STATS_API,
                {
                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            );


        if (response.status === 401) {

            handleUnauthorized();

            return;
        }


        if (!response.ok) {

            throw new Error(
                "Failed to load dashboard statistics"
            );

        }


        const stats =
            await response.json();


        document.getElementById(
            "quizzesTaken"
        ).textContent =
            stats.quizzesTaken;


        document.getElementById(
            "averageScore"
        ).textContent =
            `${stats.averageScore}%`;


        document.getElementById(
            "overallScore"
        ).textContent =
            `${stats.averageScore}%`;


        document.getElementById(
            "totalTime"
        ).textContent =
            formatTotalTime(
                stats.totalTime
            );


        document.getElementById(
            "badgesEarned"
        ).textContent =
            calculateBadges(
                stats.averageScore,
                stats.quizzesTaken
            );

    } catch (error) {

        console.error(
            "Dashboard stats error:",
            error
        );

    }

}


/* =========================================
   RECENT ATTEMPTS
========================================= */

async function loadRecentAttempts() {

    try {

        const token =
            localStorage.getItem("token");

        if (!token) {

            window.location.href =
                "login.html";

            return;
        }


        const response =
            await fetch(
                ATTEMPTS_API,
                {
                    headers: {
                        "Authorization":
                            `Bearer ${token}`
                    }
                }
            );


        if (response.status === 401) {

            handleUnauthorized();

            return;
        }


        if (!response.ok) {

            throw new Error(
                "Failed to load quiz history"
            );

        }


        const attempts =
            await response.json();


        displayRecentActivity(
            attempts
        );


        updateSkillCards(
            attempts
        );

    } catch (error) {

        console.error(
            "Quiz history error:",
            error
        );

    }

}


/* =========================================
   UNAUTHORIZED
========================================= */

function handleUnauthorized() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    alert(
        "Your session has expired. Please login again."
    );

    window.location.href =
        "login.html";
}


/* =========================================
   RECENT ACTIVITY
========================================= */

function displayRecentActivity(attempts) {

    const timeline =
        document.getElementById(
            "activityTimeline"
        );

    if (!timeline) {
        return;
    }

    timeline.innerHTML = "";


    if (attempts.length === 0) {

        timeline.innerHTML = `
            <div class="activity-item">
                <div>
                    <div class="activity-title">
                        No quiz attempts yet
                    </div>

                    <div class="activity-meta">
                        Take your first quiz to start tracking your progress.
                    </div>
                </div>
            </div>
        `;

        return;
    }


    attempts
        .slice(0, 5)
        .forEach((attempt) => {

            const item =
                document.createElement("div");

            item.className =
                "activity-item";

            item.innerHTML = `
                <div class="activity-dot ${getCategoryClass(attempt.category)}"></div>

                <div>
                    <div class="activity-title">
                        Completed ${attempt.category} Quiz
                    </div>

                    <div class="activity-meta">
                        Score: ${attempt.percent}% • ${formatDate(attempt.createdAt)}
                    </div>
                </div>
            `;

            timeline.appendChild(item);

        });

}


/* =========================================
   DYNAMIC SKILL CARDS
========================================= */

function updateSkillCards(attempts) {

    const codingScore =
        getBestScore(
            attempts,
            "coding"
        );

    const designScore =
        getBestScore(
            attempts,
            "design"
        );

    const communicationScore =
        getBestScore(
            attempts,
            "communication"
        );


    updateSkill(
        "codingProgress",
        "codingPercent",
        codingScore
    );

    updateSkill(
        "designProgress",
        "designPercent",
        designScore
    );

    updateSkill(
        "commProgress",
        "commPercent",
        communicationScore
    );

}


/* =========================================
   GET BEST SCORE
========================================= */

function getBestScore(
    attempts,
    category
) {

    const categoryAttempts =
        attempts.filter(
            (attempt) =>
                attempt.category &&
                attempt.category.toLowerCase() === category
        );


    if (categoryAttempts.length === 0) {
        return 0;
    }


    return Math.max(
        ...categoryAttempts.map(
            (attempt) =>
                attempt.percent
        )
    );

}


/* =========================================
   UPDATE SKILL
========================================= */

function updateSkill(
    progressId,
    percentId,
    score
) {

    const progressBar =
        document.getElementById(
            progressId
        );

    const percentText =
        document.getElementById(
            percentId
        );


    if (progressBar) {

        progressBar.style.width =
            `${score}%`;

    }


    if (percentText) {

        percentText.textContent =
            `${score}%`;

    }

}


/* =========================================
   DATE FORMAT
========================================= */

function formatDate(dateString) {

    const date =
        new Date(dateString);

    const now =
        new Date();

    const difference =
        Math.floor(
            (now - date) / 1000
        );


    if (difference < 60) {
        return "just now";
    }


    if (difference < 3600) {

        return `${Math.floor(
            difference / 60
        )} minutes ago`;

    }


    if (difference < 86400) {

        return `${Math.floor(
            difference / 3600
        )} hours ago`;

    }


    if (difference < 604800) {

        return `${Math.floor(
            difference / 86400
        )} days ago`;

    }


    return date.toLocaleDateString();

}


/* =========================================
   TOTAL TIME
========================================= */

function formatTotalTime(seconds) {

    if (!seconds || seconds <= 0) {
        return "0m";
    }


    const minutes =
        Math.floor(
            seconds / 60
        );


    if (minutes < 60) {

        return `${minutes}m`;

    }


    const hours =
        Math.floor(
            minutes / 60
        );


    const remainingMinutes =
        minutes % 60;


    return `${hours}h ${remainingMinutes}m`;

}


/* =========================================
   BADGES
========================================= */

function calculateBadges(
    averageScore,
    quizzesTaken
) {

    let badges = 0;


    if (quizzesTaken >= 1) {
        badges++;
    }


    if (averageScore >= 70) {
        badges++;
    }


    if (averageScore >= 90) {
        badges++;
    }


    return badges;

}


/* =========================================
   ACTIVITY CATEGORY
========================================= */

function getCategoryClass(category) {

    if (!category) {
        return "coding-dot";
    }


    const normalizedCategory =
        category.toLowerCase();


    if (
        normalizedCategory ===
        "design"
    ) {

        return "design-dot";

    }


    if (
        normalizedCategory ===
        "communication"
    ) {

        return "comm-dot";

    }


    return "coding-dot";

}