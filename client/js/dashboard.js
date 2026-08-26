const STATS_API =
    "http://localhost:5000/api/attempts/stats";

const ATTEMPTS_API =
    "http://localhost:5000/api/attempts";

const USER_SKILLS_API =
    "http://localhost:5000/api/users/skills";


// ==========================================
// PAGE LOAD
// ==========================================

window.addEventListener(
    "load",
    () => {

        loadUserProfile();

        loadDashboard();

    }
);


// ==========================================
// LOAD DASHBOARD
// ==========================================

async function loadDashboard() {

    await loadStats();

    await loadRecentAttempts();

    await loadUserSkills();

}


// ==========================================
// USER PROFILE
// ==========================================

function loadUserProfile() {

    const userData =
        localStorage.getItem(
            "user"
        );


    if (!userData) {

        return;

    }


    try {

        const user =
            JSON.parse(
                userData
            );


        const name =
            user.name ||
            "User";


        const email =
            user.email ||
            "No email";


        const userName =
            document.getElementById(
                "userName"
            );


        if (userName) {

            userName.textContent =
                name;

        }


        const userEmail =
            document.getElementById(
                "userEmail"
            );


        if (userEmail) {

            userEmail.textContent =
                email;

        }


        const welcomeName =
            document.getElementById(
                "welcomeName"
            );


        if (welcomeName) {

            welcomeName.textContent =
                name;

        }


        const userAvatar =
            document.getElementById(
                "userAvatar"
            );


        if (userAvatar) {

            const initials =
                name
                    .split(" ")
                    .filter(
                        word =>
                            word.length > 0
                    )
                    .map(
                        word =>
                            word[0]
                    )
                    .join("")
                    .substring(
                        0,
                        2
                    )
                    .toUpperCase();


            userAvatar.textContent =
                initials ||
                "U";

        }


    } catch (error) {

        console.error(
            "User profile error:",
            error
        );

    }

}


// ==========================================
// STATS
// ==========================================

async function loadStats() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );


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


        if (
            response.status ===
            401
        ) {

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


        const quizzesTaken =
            document.getElementById(
                "quizzesTaken"
            );


        if (quizzesTaken) {

            quizzesTaken.textContent =
                stats.quizzesTaken;

        }


        const averageScore =
            document.getElementById(
                "averageScore"
            );


        if (averageScore) {

            averageScore.textContent =
                `${stats.averageScore}%`;

        }


        const overallScore =
            document.getElementById(
                "overallScore"
            );


        if (overallScore) {

            overallScore.textContent =
                `${stats.averageScore}%`;

        }


        const totalTime =
            document.getElementById(
                "totalTime"
            );


        if (totalTime) {

            totalTime.textContent =
                formatTotalTime(
                    stats.totalTime
                );

        }


        const badgesEarned =
            document.getElementById(
                "badgesEarned"
            );


        if (badgesEarned) {

            badgesEarned.textContent =
                calculateBadges(
                    stats.averageScore,
                    stats.quizzesTaken
                );

        }


    } catch (error) {

        console.error(
            "Dashboard stats error:",
            error
        );

    }

}


// ==========================================
// RECENT ATTEMPTS
// ==========================================

async function loadRecentAttempts() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );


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


        if (
            response.status ===
            401
        ) {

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


// ==========================================
// SAVED USER SKILLS
// ==========================================

async function loadUserSkills() {

    try {

        const token =
            localStorage.getItem(
                "token"
            );


        if (!token) {

            window.location.href =
                "login.html";

            return;

        }


        const response =
            await fetch(
                USER_SKILLS_API,
                {

                    method:
                        "GET",

                    headers: {

                        "Authorization":
                            `Bearer ${token}`

                    }

                }
            );


        if (
            response.status ===
            401
        ) {

            handleUnauthorized();

            return;

        }


        if (!response.ok) {

            throw new Error(
                "Failed to load saved skills"
            );

        }


        const data =
            await response.json();


        const skills =
            Array.isArray(
                data.skills
            )
                ? data.skills
                : [];


        displaySavedSkills(
            skills
        );


    } catch (error) {

        console.error(
            "Saved skills error:",
            error
        );

    }

}


// ==========================================
// DISPLAY SAVED SKILLS
// ==========================================

function displaySavedSkills(
    skills
) {

    let section =
        document.getElementById(
            "savedSkillsSection"
        );


    if (!section) {

        section =
            document.createElement(
                "div"
            );


        section.id =
            "savedSkillsSection";


        section.className =
            "saved-skills-section";


        const skillCards =
            document.querySelector(
                ".skill-cards-grid"
            );


        if (skillCards) {

            skillCards.parentNode.insertBefore(
                section,
                skillCards
            );

        } else {

            const dashboardContent =
                document.querySelector(
                    ".dashboard-content"
                );


            if (dashboardContent) {

                dashboardContent.appendChild(
                    section
                );

            }

        }

    }


    if (
        !Array.isArray(
            skills
        )
    ) {

        skills = [];

    }


    // ==========================================
    // NO SKILLS
    // ==========================================

    if (
        !skills.length
    ) {

        section.innerHTML = `

            <div class="saved-skills-header">

                <div>

                    <h2 class="card-title">
                        Your Skill Progress
                    </h2>

                    <p>
                        Upload a PDF to detect your skills.
                    </p>

                </div>

            </div>


            <div class="saved-skills-empty">

                <span>
                    📄
                </span>

                <div>

                    <strong>
                        No skills detected yet
                    </strong>

                    <p>
                        Analyze your resume or PDF
                        to build your skill profile.
                    </p>

                </div>

                <a href="pdf-analyzer.html">
                    Analyze PDF
                </a>

            </div>

        `;

        return;

    }


    // ==========================================
    // NORMALIZE SKILLS
    // ==========================================

    const normalizedSkills =
        skills.map(
            skill => {

                const skillName =
                    typeof skill ===
                    "string"

                        ? skill

                        : skill.name;


                const progress =
                    typeof skill ===
                    "object"

                        ? Math.min(
                            100,
                            Math.max(
                                0,
                                Number(
                                    skill.progress
                                ) || 0
                            )
                        )

                        : 0;


                return {

                    name:
                        skillName ||
                        "Unknown Skill",

                    progress:
                        progress

                };

            }
        );


    // ==========================================
    // STRONGEST SKILL
    // ==========================================

    const strongestSkill =
        [...normalizedSkills]
            .sort(
                (
                    a,
                    b
                ) =>
                    b.progress -
                    a.progress
            )[0];


    // ==========================================
    // WEAKEST SKILL
    // ==========================================

    const weakestSkill =
        [...normalizedSkills]
            .sort(
                (
                    a,
                    b
                ) =>
                    a.progress -
                    b.progress
            )[0];


    // ==========================================
    // COUNTS
    // ==========================================

    const strongCount =
        normalizedSkills.filter(
            skill =>
                skill.progress >=
                80
        ).length;


    const improvingCount =
        normalizedSkills.filter(
            skill =>
                skill.progress >= 50 &&
                skill.progress < 80
        ).length;


    const practiceCount =
        normalizedSkills.filter(
            skill =>
                skill.progress < 50
        ).length;


    // ==========================================
    // SKILL CARDS
    // ==========================================

    const skillCards =
        normalizedSkills.map(
            skill => {

                const level =
                    getSkillLevel(
                        skill.progress
                    );


                const statusClass =
                    getSkillStatusClass(
                        skill.progress
                    );


                const recommendation =
                    getSkillRecommendation(
                        skill.name,
                        skill.progress
                    );


                return `

                    <div
                        class="saved-skill-item ${statusClass}"
                    >

                        <div class="saved-skill-top">

                            <div class="saved-skill-icon">
                                ${getSkillIcon(
                                    skill.progress
                                )}
                            </div>


                            <div class="saved-skill-info">

                                <strong>
                                    ${escapeHtml(
                                        skill.name
                                    )}
                                </strong>

                                <span>
                                    ${level}
                                </span>

                            </div>


                            <strong class="skill-percent">

                                ${skill.progress}%

                            </strong>

                        </div>


                        <div class="skill-progress-container">

                            <div
                                class="skill-progress-bar"
                                style="width: ${skill.progress}%"
                            ></div>

                        </div>


                        <div class="skill-progress-footer">

                            <span>
                                Skill Progress
                            </span>

                            <span>
                                ${skill.progress}/100
                            </span>

                        </div>


                        <div class="skill-recommendation">

                            <strong>
                                ${recommendation.title}
                            </strong>

                            <p>
                                ${recommendation.text}
                            </p>

                        </div>

                    </div>

                `;

            }
        ).join("");


    // ==========================================
    // DASHBOARD HTML
    // ==========================================

    section.innerHTML = `

        <div class="saved-skills-header">

            <div>

                <h2 class="card-title">
                    Your Skill Progress
                </h2>

                <p>
                    Your progress is updated from
                    your quiz performance.
                </p>

            </div>


            <a
                href="pdf-analyzer.html"
                class="analyze-again-link"
            >
                Analyze Another PDF →
            </a>

        </div>


        <div class="skill-summary">

            <div class="skill-summary-card">

                <strong>
                    🟢 ${strongCount}
                </strong>

                <span>
                    Strong Skills
                </span>

            </div>


            <div class="skill-summary-card">

                <strong>
                    🟡 ${improvingCount}
                </strong>

                <span>
                    Improving
                </span>

            </div>


            <div class="skill-summary-card">

                <strong>
                    🔴 ${practiceCount}
                </strong>

                <span>
                    Needs Practice
                </span>

            </div>

        </div>


        <div class="skill-insight">

            <h3>
                Smart Skill Insight
            </h3>


            <p>
                Your strongest skill is
                <strong>
                    ${escapeHtml(
                        strongestSkill.name
                    )}
                </strong>
                with
                <strong>
                    ${strongestSkill.progress}%
                </strong>
                progress.
            </p>


            <p>
                Focus more on
                <strong>
                    ${escapeHtml(
                        weakestSkill.name
                    )}
                </strong>
                which currently has
                <strong>
                    ${weakestSkill.progress}%
                </strong>
                progress.
            </p>

        </div>


        <div class="saved-skills-grid">

            ${skillCards}

        </div>

    `;

}


// ==========================================
// SKILL LEVEL
// ==========================================

function getSkillLevel(
    progress
) {

    if (
        progress >= 80
    ) {

        return "Advanced";

    }


    if (
        progress >= 50
    ) {

        return "Intermediate";

    }


    return "Beginner";

}


// ==========================================
// SKILL STATUS
// ==========================================

function getSkillStatusClass(
    progress
) {

    if (
        progress >= 80
    ) {

        return "skill-strong";

    }


    if (
        progress >= 50
    ) {

        return "skill-improving";

    }


    return "skill-needs-practice";

}


// ==========================================
// SKILL ICON
// ==========================================

function getSkillIcon(
    progress
) {

    if (
        progress >= 80
    ) {

        return "✓";

    }


    if (
        progress >= 50
    ) {

        return "↗";

    }


    return "!";
}


// ==========================================
// SKILL RECOMMENDATION
// ==========================================

function getSkillRecommendation(
    skillName,
    progress
) {

    if (
        progress >= 80
    ) {

        return {

            title:
                "Strong Performance",

            text:
                `Great work! Keep practicing ${skillName} to maintain this level.`

        };

    }


    if (
        progress >= 50
    ) {

        return {

            title:
                "Keep Improving",

            text:
                `You have a good foundation in ${skillName}. Take another quiz to improve your score.`

        };

    }


    return {

        title:
            "Needs Practice",

        text:
            `Practice more ${skillName} questions and take another quiz to improve your progress.`

    };

}


// ==========================================
// HTML ESCAPE
// ==========================================

function escapeHtml(
    value
) {

    const div =
        document.createElement(
            "div"
        );


    div.textContent =
        value || "";


    return div.innerHTML;

}


// ==========================================
// UNAUTHORIZED
// ==========================================

function handleUnauthorized() {

    localStorage.removeItem(
        "token"
    );

    localStorage.removeItem(
        "user"
    );

    localStorage.removeItem(
        "isLoggedIn"
    );

    localStorage.removeItem(
        "userEmail"
    );


    alert(
        "Your session has expired. Please login again."
    );


    window.location.href =
        "login.html";

}


// ==========================================
// RECENT ACTIVITY
// ==========================================

function displayRecentActivity(
    attempts
) {

    const timeline =
        document.getElementById(
            "activityTimeline"
        );


    if (!timeline) {

        return;

    }


    timeline.innerHTML =
        "";


    if (
        attempts.length ===
        0
    ) {

        timeline.innerHTML = `

            <div class="activity-item">

                <div>

                    <div class="activity-title">

                        No quiz attempts yet

                    </div>


                    <div class="activity-meta">

                        Take your first quiz to start
                        tracking your progress.

                    </div>

                </div>

            </div>

        `;

        return;

    }


    attempts
        .slice(
            0,
            5
        )
        .forEach(
            attempt => {

                const item =
                    document.createElement(
                        "div"
                    );


                item.className =
                    "activity-item";


                item.innerHTML = `

                    <div
                        class="activity-dot ${getCategoryClass(
                            attempt.category
                        )}"
                    ></div>


                    <div>

                        <div class="activity-title">

                            Completed
                            ${escapeHtml(
                                attempt.category ||
                                "General"
                            )}
                            Quiz

                        </div>


                        <div class="activity-meta">

                            Score:
                            ${attempt.percent}%

                            •

                            ${formatDate(
                                attempt.createdAt
                            )}

                        </div>

                    </div>

                `;


                timeline.appendChild(
                    item
                );

            }
        );

}


// ==========================================
// DYNAMIC SKILL CARDS
// ==========================================

function updateSkillCards(
    attempts
) {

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


// ==========================================
// GET BEST SCORE
// ==========================================

function getBestScore(
    attempts,
    category
) {

    const categoryAttempts =
        attempts.filter(
            attempt =>
                attempt.category &&
                attempt.category
                    .toLowerCase() ===
                category
        );


    if (
        categoryAttempts.length ===
        0
    ) {

        return 0;

    }


    return Math.max(
        ...categoryAttempts.map(
            attempt =>
                attempt.percent
        )
    );

}


// ==========================================
// UPDATE SKILL
// ==========================================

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


// ==========================================
// DATE FORMAT
// ==========================================

function formatDate(
    dateString
) {

    const date =
        new Date(
            dateString
        );


    const now =
        new Date();


    const difference =
        Math.floor(
            (
                now -
                date
            ) /
            1000
        );


    if (
        difference < 60
    ) {

        return "just now";

    }


    if (
        difference < 3600
    ) {

        return `${Math.floor(
            difference / 60
        )} minutes ago`;

    }


    if (
        difference < 86400
    ) {

        return `${Math.floor(
            difference / 3600
        )} hours ago`;

    }


    if (
        difference < 604800
    ) {

        return `${Math.floor(
            difference / 86400
        )} days ago`;

    }


    return date.toLocaleDateString();

}


// ==========================================
// TOTAL TIME
// ==========================================

function formatTotalTime(
    seconds
) {

    if (
        !seconds ||
        seconds <= 0
    ) {

        return "0m";

    }


    const minutes =
        Math.floor(
            seconds / 60
        );


    if (
        minutes < 60
    ) {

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


// ==========================================
// BADGES
// ==========================================

function calculateBadges(
    averageScore,
    quizzesTaken
) {

    let badges = 0;


    if (
        quizzesTaken >= 1
    ) {

        badges++;

    }


    if (
        averageScore >= 70
    ) {

        badges++;

    }


    if (
        averageScore >= 90
    ) {

        badges++;

    }


    return badges;

}


// ==========================================
// ACTIVITY CATEGORY
// ==========================================

function getCategoryClass(
    category
) {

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