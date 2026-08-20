document.addEventListener("DOMContentLoaded", () => {

    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    const pdfInput = document.getElementById("pdfInput");
    const uploadArea = document.getElementById("uploadArea");
    const fileInfo = document.getElementById("fileInfo");
    const fileName = document.getElementById("fileName");
    const fileSize = document.getElementById("fileSize");
    const generateSection = document.getElementById("generateSection");
    const pdfLoading = document.getElementById("pdfLoading");
    const pdfResults = document.getElementById("pdfResults");

    const numEasy = document.getElementById("numEasy");
    const numMedium = document.getElementById("numMedium");
    const numHard = document.getElementById("numHard");

    const totalQuestions =
        document.getElementById("totalQuestions");

    const totalMarks =
        document.getElementById("totalMarks");

    const progressFill =
        document.getElementById("progressFill");

    const progressStatus =
        document.getElementById("progressStatus");

    const loadingText =
        document.getElementById("loadingText");

    const easyList =
        document.getElementById("easyList");

    const mediumList =
        document.getElementById("mediumList");

    const hardList =
        document.getElementById("hardList");

    const fullPaper =
        document.getElementById("fullPaper");

    let selectedFile = null;
    let pdfText = "";
    let currentFileName = "";

    let generatedQuestions = {
        easy: [],
        medium: [],
        hard: []
    };

    let detectedSkills = [];

    const roadmapSkills = {

        javascript: {
            name: "JavaScript",
            keywords: [
                "javascript",
                "js",
                "ecmascript",
                "es6",
                "dom",
                "async await",
                "promises"
            ]
        },

        react: {
            name: "React",
            keywords: [
                "react",
                "reactjs",
                "jsx",
                "hooks",
                "usestate",
                "useeffect",
                "components"
            ]
        },

        nodejs: {
            name: "Node.js",
            keywords: [
                "node.js",
                "nodejs",
                "node js",
                "express",
                "express.js",
                "npm",
                "backend"
            ]
        },

        mongodb: {
            name: "MongoDB",
            keywords: [
                "mongodb",
                "mongo db",
                "mongoose",
                "nosql"
            ]
        },

        html: {
            name: "HTML",
            keywords: [
                "html",
                "html5",
                "hypertext markup language"
            ]
        },

        css: {
            name: "CSS",
            keywords: [
                "css",
                "css3",
                "flexbox",
                "grid",
                "responsive design"
            ]
        },

        python: {
            name: "Python",
            keywords: [
                "python",
                "django",
                "flask",
                "pandas",
                "numpy"
            ]
        },

        java: {
            name: "Java",
            keywords: [
                "java",
                "spring boot",
                "spring",
                "jvm",
                "jre",
                "jdk"
            ]
        },

        cpp: {
            name: "C++",
            keywords: [
                "c++",
                "cpp",
                "stl",
                "vector",
                "pointer"
            ]
        },

        sql: {
            name: "SQL",
            keywords: [
                "sql",
                "mysql",
                "postgresql",
                "database",
                "queries",
                "joins"
            ]
        },

        git: {
            name: "Git",
            keywords: [
                "git",
                "github",
                "gitlab",
                "version control",
                "repository",
                "commit",
                "branch"
            ]
        },

        dsa: {
            name: "DSA",
            keywords: [
                "data structures",
                "algorithms",
                "array",
                "linked list",
                "stack",
                "queue",
                "tree",
                "graph",
                "binary search",
                "sorting",
                "dynamic programming"
            ]
        },

        machinelearning: {
            name: "Machine Learning",
            keywords: [
                "machine learning",
                "supervised learning",
                "unsupervised learning",
                "regression",
                "classification",
                "scikit-learn"
            ]
        },

        ai: {
            name: "Artificial Intelligence",
            keywords: [
                "artificial intelligence",
                "deep learning",
                "neural network",
                "nlp",
                "computer vision"
            ]
        }
    };

    function updateTotals() {

        const easy =
            Math.max(
                0,
                parseInt(numEasy?.value) || 0
            );

        const medium =
            Math.max(
                0,
                parseInt(numMedium?.value) || 0
            );

        const hard =
            Math.max(
                0,
                parseInt(numHard?.value) || 0
            );

        if (totalQuestions) {
            totalQuestions.textContent =
                easy + medium + hard;
        }

        if (totalMarks) {
            totalMarks.textContent =
                easy * 2 +
                medium * 5 +
                hard * 10;
        }
    }

    numEasy?.addEventListener(
        "input",
        updateTotals
    );

    numMedium?.addEventListener(
        "input",
        updateTotals
    );

    numHard?.addEventListener(
        "input",
        updateTotals
    );

    updateTotals();

    pdfInput?.addEventListener(
        "change",
        event => {

            const file =
                event.target.files?.[0];

            if (file) {
                handlePdfFile(file);
            }
        }
    );

    uploadArea?.addEventListener(
        "dragover",
        event => {

            event.preventDefault();

            uploadArea.classList.add(
                "drag-over"
            );
        }
    );

    uploadArea?.addEventListener(
        "dragleave",
        () => {

            uploadArea.classList.remove(
                "drag-over"
            );
        }
    );

    uploadArea?.addEventListener(
        "drop",
        event => {

            event.preventDefault();

            uploadArea.classList.remove(
                "drag-over"
            );

            const file =
                event.dataTransfer.files?.[0];

            if (file) {
                handlePdfFile(file);
            }
        }
    );

    function handlePdfFile(file) {

        if (
            file.type !== "application/pdf" &&
            !file.name
                .toLowerCase()
                .endsWith(".pdf")
        ) {

            alert(
                "Please upload a PDF file."
            );

            return;
        }

        selectedFile = file;

        currentFileName =
            file.name
                .replace(
                    /\.pdf$/i,
                    ""
                )
                .replace(
                    /[^a-z0-9-_]+/gi,
                    "_"
                );

        if (fileName) {
            fileName.textContent =
                file.name;
        }

        if (fileSize) {
            fileSize.textContent =
                formatFileSize(file.size);
        }

        if (uploadArea) {
            uploadArea.style.display =
                "none";
        }

        if (fileInfo) {
            fileInfo.style.display =
                "flex";
        }

        if (generateSection) {
            generateSection.style.display =
                "block";
        }

        if (pdfResults) {
            pdfResults.style.display =
                "none";
        }

        pdfText = "";
        detectedSkills = [];
    }

    function formatFileSize(bytes) {

        if (!bytes) {
            return "0 KB";
        }

        const units = [
            "Bytes",
            "KB",
            "MB",
            "GB"
        ];

        const index =
            Math.min(
                Math.floor(
                    Math.log(bytes) /
                    Math.log(1024)
                ),
                units.length - 1
            );

        return (
            parseFloat(
                (
                    bytes /
                    Math.pow(
                        1024,
                        index
                    )
                ).toFixed(2)
            ) +
            " " +
            units[index]
        );
    }

    async function processPdfFile(file) {

        try {

            if (pdfLoading) {
                pdfLoading.style.display =
                    "block";
            }

            if (generateSection) {
                generateSection.style.display =
                    "none";
            }

            setLoading(
                5,
                "Reading PDF file..."
            );

            const arrayBuffer =
                await file.arrayBuffer();

            const pdf =
                await pdfjsLib
                    .getDocument({
                        data: arrayBuffer
                    })
                    .promise;

            pdfText = "";

            for (
                let pageNumber = 1;
                pageNumber <= pdf.numPages;
                pageNumber++
            ) {

                const page =
                    await pdf.getPage(
                        pageNumber
                    );

                const content =
                    await page.getTextContent();

                let pageText =
                    content.items
                        .map(
                            item =>
                                item.str || ""
                        )
                        .join(" ")
                        .replace(
                            /\s+/g,
                            " "
                        )
                        .trim();

                if (pageText.length < 20) {

                    if (
                        typeof Tesseract ===
                        "undefined"
                    ) {

                        throw new Error(
                            "This PDF is scanned. OCR could not be loaded. Please check your internet connection."
                        );
                    }

                    setLoading(
                        15,
                        `Scanning page ${pageNumber}/${pdf.numPages}...`
                    );

                    const viewport =
                        page.getViewport({
                            scale: 2
                        });

                    const canvas =
                        document.createElement(
                            "canvas"
                        );

                    const context =
                        canvas.getContext(
                            "2d"
                        );

                    canvas.width =
                        viewport.width;

                    canvas.height =
                        viewport.height;

                    await page.render({
                        canvasContext:
                            context,
                        viewport:
                            viewport
                    }).promise;

                    const result =
                        await Tesseract.recognize(
                            canvas,
                            "eng",
                            {
                                logger:
                                    message => {

                                        if (
                                            message.status ===
                                            "recognizing text"
                                        ) {

                                            const ocrProgress =
                                                Math.round(
                                                    message.progress *
                                                    50
                                                );

                                            setLoading(
                                                15 +
                                                ocrProgress,
                                                `Reading scanned page ${pageNumber}/${pdf.numPages}...`
                                            );
                                        }
                                    }
                            }
                        );

                    pageText =
                        result.data.text
                            .replace(
                                /\s+/g,
                                " "
                            )
                            .trim();
                }

                pdfText +=
                    pageText + "\n";

                const progress =
                    20 +
                    Math.round(
                        (
                            pageNumber /
                            pdf.numPages
                        ) * 70
                    );

                setLoading(
                    progress,
                    `Processing page ${pageNumber}/${pdf.numPages}...`
                );
            }

            pdfText =
                cleanText(pdfText);

            if (!pdfText) {

                throw new Error(
                    "Could not extract readable text from this PDF."
                );
            }

            detectedSkills =
                detectSkills(pdfText);

            saveDetectedSkills();

            setLoading(
                100,
                "PDF analyzed successfully."
            );

            await wait(500);

            if (pdfLoading) {
                pdfLoading.style.display =
                    "none";
            }

            if (generateSection) {
                generateSection.style.display =
                    "block";
            }

        } catch (error) {

            console.error(
                "PDF processing error:",
                error
            );

            if (pdfLoading) {
                pdfLoading.style.display =
                    "none";
            }

            if (generateSection) {
                generateSection.style.display =
                    "block";
            }

            alert(
                error.message ||
                "Unable to process PDF."
            );
        }
    }

    function cleanText(text) {

        return text
            .replace(
                /\u00a0/g,
                " "
            )
            .replace(
                /\s+/g,
                " "
            )
            .trim();
    }

    function setLoading(
        percent,
        status
    ) {

        if (progressFill) {
            progressFill.style.width =
                `${percent}%`;
        }

        if (progressStatus) {
            progressStatus.textContent =
                status;
        }

        if (loadingText) {
            loadingText.textContent =
                percent >= 90
                    ? "Almost finished..."
                    : "Processing PDF...";
        }
    }

    function wait(ms) {

        return new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    ms
                )
        );
    }

    function detectSkills(text) {

        const normalizedText =
            ` ${text
                .toLowerCase()
                .replace(
                    /[^a-z0-9+#.\s-]/g,
                    " "
                )
                .replace(
                    /\s+/g,
                    " "
                )} `;

        const found = [];

        Object.entries(
            roadmapSkills
        ).forEach(
            ([key, skill]) => {

                const matched =
                    skill.keywords.some(
                        keyword => {

                            const normalizedKeyword =
                                keyword
                                    .toLowerCase()
                                    .trim();

                            return normalizedText
                                .includes(
                                    ` ${normalizedKeyword} `
                                );
                        }
                    );

                if (matched) {

                    found.push({
                        key,
                        name: skill.name
                    });
                }
            }
        );

        return found;
    }

    function saveDetectedSkills() {

        localStorage.setItem(
            "detectedSkills",
            JSON.stringify(
                detectedSkills
            )
        );
    }

    function getRecommendedSkills(
        skills
    ) {

        const recommendations = [];

        const hasSkill = name => {

            return skills.some(
                skill =>
                    skill.name.toLowerCase() ===
                    name.toLowerCase()
            );
        };

        if (hasSkill("JavaScript")) {

            if (!hasSkill("React")) {

                recommendations.push({
                    name: "React",
                    reason:
                        "React helps you build modern frontend applications with JavaScript."
                });
            }

            recommendations.push({
                name: "TypeScript",
                reason:
                    "TypeScript improves JavaScript applications with type safety."
            });
        }

        if (hasSkill("React")) {

            if (!hasSkill("Node.js")) {

                recommendations.push({
                    name: "Node.js",
                    reason:
                        "Node.js helps you build backend APIs for React applications."
                });
            }

            if (!hasSkill("TypeScript")) {

                recommendations.push({
                    name: "TypeScript",
                    reason:
                        "TypeScript improves type safety in React applications."
                });
            }
        }

        if (hasSkill("Node.js")) {

            if (!hasSkill("MongoDB")) {

                recommendations.push({
                    name: "MongoDB",
                    reason:
                        "MongoDB works well with Node.js applications."
                });
            }

            if (!hasSkill("SQL")) {

                recommendations.push({
                    name: "SQL",
                    reason:
                        "SQL helps you work with relational databases."
                });
            }
        }

        if (hasSkill("HTML")) {

            if (!hasSkill("CSS")) {

                recommendations.push({
                    name: "CSS",
                    reason:
                        "CSS is required for styling HTML pages."
                });
            }

            if (!hasSkill("JavaScript")) {

                recommendations.push({
                    name: "JavaScript",
                    reason:
                        "JavaScript adds interaction and dynamic behavior to web pages."
                });
            }
        }

        if (hasSkill("CSS")) {

            if (!hasSkill("JavaScript")) {

                recommendations.push({
                    name: "JavaScript",
                    reason:
                        "JavaScript adds logic and interactivity to frontend applications."
                });
            }
        }

        if (hasSkill("Python")) {

            if (!hasSkill("Machine Learning")) {

                recommendations.push({
                    name: "Machine Learning",
                    reason:
                        "Python provides a strong foundation for machine learning."
                });
            }
        }

        if (hasSkill("DSA")) {

            if (!hasSkill("Java")) {

                recommendations.push({
                    name: "Java",
                    reason:
                        "Java is widely used for implementing data structures and algorithms."
                });
            }

            if (!hasSkill("C++")) {

                recommendations.push({
                    name: "C++",
                    reason:
                        "C++ provides powerful STL tools for DSA."
                });
            }
        }

        const unique = [];

        recommendations.forEach(
            item => {

                if (
                    !unique.some(
                        existing =>
                            existing.name
                                .toLowerCase() ===
                            item.name
                                .toLowerCase()
                    )
                ) {

                    unique.push(item);
                }
            }
        );

        return unique.slice(0, 6);
    }

    window.generateQuestions =
        async function () {

            if (!selectedFile) {

                alert(
                    "Please upload a PDF first."
                );

                return;
            }

            if (!pdfText) {

                await processPdfFile(
                    selectedFile
                );

                if (!pdfText) {
                    return;
                }
            }

            const easy =
                Math.min(
                    15,
                    Math.max(
                        0,
                        parseInt(
                            numEasy?.value
                        ) || 0
                    )
                );

            const medium =
                Math.min(
                    15,
                    Math.max(
                        0,
                        parseInt(
                            numMedium?.value
                        ) || 0
                    )
                );

            const hard =
                Math.min(
                    10,
                    Math.max(
                        0,
                        parseInt(
                            numHard?.value
                        ) || 0
                    )
                );

            if (
                easy +
                medium +
                hard === 0
            ) {

                alert(
                    "Please select at least one question."
                );

                return;
            }

            try {

                if (generateSection) {
                    generateSection.style.display =
                        "none";
                }

                if (pdfLoading) {
                    pdfLoading.style.display =
                        "block";
                }

                setLoading(
                    92,
                    "Generating questions..."
                );

                const sentences =
                    extractMeaningfulSentences(
                        pdfText
                    );

                if (!sentences.length) {

                    throw new Error(
                        "Not enough readable content was found."
                    );
                }

                generatedQuestions =
                    generateQuestionsRuleBased(
                        sentences,
                        easy,
                        medium,
                        hard
                    );

                setLoading(
                    100,
                    "Question paper generated!"
                );

                await wait(400);

                displayQuestions();

            } catch (error) {

                console.error(
                    error
                );

                if (pdfLoading) {
                    pdfLoading.style.display =
                        "none";
                }

                if (generateSection) {
                    generateSection.style.display =
                        "block";
                }

                alert(
                    error.message ||
                    "Unable to generate questions."
                );
            }
        };

    function extractMeaningfulSentences(
        text
    ) {

        const raw =
            text
                .replace(
                    /\s+/g,
                    " "
                )
                .split(
                    /(?<=[.!?])\s+/
                );

        const results = [];
        const seen = new Set();

        raw.forEach(
            sentence => {

                sentence =
                    sentence
                        .trim()
                        .replace(
                            /^[•●▪◦\-–—\d.)]+\s*/,
                            ""
                        );

                if (
                    sentence.length < 35 ||
                    sentence.length > 350
                ) {
                    return;
                }

                const words =
                    sentence.split(/\s+/);

                if (words.length < 7) {
                    return;
                }

                const normalized =
                    sentence
                        .toLowerCase()
                        .replace(
                            /[^a-z0-9\s]/g,
                            ""
                        );

                if (
                    seen.has(normalized)
                ) {
                    return;
                }

                seen.add(normalized);

                results.push(sentence);
            }
        );

        return results;
    }

    function generateQuestionsRuleBased(
        sentences,
        easyCount,
        mediumCount,
        hardCount
    ) {

        const easy = [];
        const medium = [];
        const hard = [];

        sentences.forEach(
            sentence => {

                const keywords =
                    extractKeywords(
                        sentence
                    );

                const answer =
                    keywords[0] ||
                    chooseAnswerWord(
                        sentence
                    );

                if (!answer) {
                    return;
                }

                easy.push({

                    question:
                        createFillBlankQuestion(
                            sentence,
                            answer
                        ),

                    answer,

                    context:
                        sentence,

                    marks: 2,

                    type:
                        "Recall / Fill in the Blank"
                });

                if (
                    keywords.length >= 2
                ) {

                    easy.push({

                        question:
                            `What is meant by "${keywords[0]}" according to the provided material?`,

                        answer:
                            sentence,

                        context:
                            sentence,

                        marks: 2,

                        type:
                            "Definition / Recall"
                    });
                }

                medium.push({

                    question:
                        `Explain the concept described in the following material: "${shorten(
                            sentence,
                            150
                        )}"`,

                    answer:
                        sentence,

                    context:
                        sentence,

                    marks: 5,

                    type:
                        "Explanation"
                });

                if (
                    keywords.length >= 2
                ) {

                    medium.push({

                        question:
                            `How are "${keywords[0]}" and "${keywords[1]}" related according to the provided material?`,

                        answer:
                            sentence,

                        context:
                            sentence,

                        marks: 5,

                        type:
                            "Application / Relationship"
                    });
                }

                hard.push({

                    question:
                        `Analyze the idea presented in this material and explain its significance: "${shorten(
                            sentence,
                            180
                        )}"`,

                    answer:
                        sentence,

                    context:
                        sentence,

                    marks: 10,

                    type:
                        "Analysis / Evaluation"
                });

                if (
                    keywords.length >= 2
                ) {

                    hard.push({

                        question:
                            `Compare the roles or importance of "${keywords[0]}" and "${keywords[1]}" using the information in the PDF.`,

                        answer:
                            sentence,

                        context:
                            sentence,

                        marks: 10,

                        type:
                            "Comparison / Critical Thinking"
                    });
                }
            }
        );

        return {

            easy:
                takeQuestions(
                    removeDuplicateQuestions(
                        easy
                    ),
                    easyCount
                ),

            medium:
                takeQuestions(
                    removeDuplicateQuestions(
                        medium
                    ),
                    mediumCount
                ),

            hard:
                takeQuestions(
                    removeDuplicateQuestions(
                        hard
                    ),
                    hardCount
                )
        };
    }

    function createFillBlankQuestion(
        sentence,
        answer
    ) {

        const escaped =
            escapeRegExp(answer);

        const replaced =
            sentence.replace(
                new RegExp(
                    `\\b${escaped}\\b`,
                    "i"
                ),
                "________"
            );

        if (
            replaced !== sentence
        ) {

            return (
                `Fill in the blank: ${replaced}`
            );
        }

        return (
            `According to the PDF, what is an important term mentioned in this statement: "${shorten(
                sentence,
                140
            )}"?`
        );
    }

    function extractKeywords(
        sentence
    ) {

        const stopWords =
            new Set([
                "about",
                "after",
                "again",
                "against",
                "also",
                "because",
                "before",
                "being",
                "between",
                "could",
                "does",
                "doing",
                "during",
                "each",
                "from",
                "further",
                "have",
                "having",
                "into",
                "more",
                "most",
                "other",
                "over",
                "same",
                "some",
                "such",
                "than",
                "that",
                "their",
                "there",
                "these",
                "they",
                "this",
                "those",
                "through",
                "under",
                "very",
                "what",
                "when",
                "where",
                "which",
                "while",
                "with",
                "would",
                "your",
                "the",
                "and",
                "for",
                "are",
                "was",
                "were",
                "has",
                "had",
                "not",
                "but",
                "can",
                "may",
                "will",
                "shall",
                "you",
                "our",
                "its",
                "his",
                "her",
                "who",
                "how",
                "why",
                "all",
                "any",
                "one",
                "two",
                "use",
                "used",
                "using"
            ]);

        const words =
            sentence
                .replace(
                    /[^a-zA-Z0-9\s-]/g,
                    " "
                )
                .split(/\s+/)
                .filter(Boolean);

        const result = [];

        words.forEach(
            word => {

                if (
                    word.length < 5 ||
                    stopWords.has(
                        word.toLowerCase()
                    )
                ) {
                    return;
                }

                const exists =
                    result.some(
                        item =>
                            item.toLowerCase() ===
                            word.toLowerCase()
                    );

                if (!exists) {
                    result.push(word);
                }
            }
        );

        return result.slice(0, 5);
    }

    function chooseAnswerWord(
        sentence
    ) {

        const words =
            sentence
                .replace(
                    /[^a-zA-Z0-9\s-]/g,
                    " "
                )
                .split(/\s+/)
                .filter(
                    word =>
                        word.length >= 5
                );

        return words[0] || "";
    }

    function takeQuestions(
        questions,
        count
    ) {

        return questions
            .slice(0, count)
            .map(
                question => ({
                    ...question
                })
            );
    }

    function removeDuplicateQuestions(
        questions
    ) {

        const seen = new Set();

        return questions.filter(
            question => {

                const key =
                    question.question
                        .toLowerCase()
                        .trim();

                if (seen.has(key)) {
                    return false;
                }

                seen.add(key);

                return true;
            }
        );
    }

    function shorten(
        text,
        maxLength
    ) {

        if (
            text.length <=
            maxLength
        ) {
            return text;
        }

        return (
            text
                .substring(
                    0,
                    maxLength
                )
                .trim() +
            "..."
        );
    }

    function escapeRegExp(
        value
    ) {

        return value.replace(
            /[.*+?^${}()|[\]\\]/g,
            "\\$&"
        );
    }

    function displayQuestions() {

        if (pdfLoading) {
            pdfLoading.style.display =
                "none";
        }

        if (pdfResults) {
            pdfResults.style.display =
                "block";
        }

        renderQuestionList(
            easyList,
            generatedQuestions.easy
        );

        renderQuestionList(
            mediumList,
            generatedQuestions.medium
        );

        renderQuestionList(
            hardList,
            generatedQuestions.hard
        );

        generateFullPaper();

        displayDetectedSkills();

        showTab("easy");

        pdfResults?.scrollIntoView({
            behavior: "smooth"
        });
    }

    function renderQuestionList(
        container,
        questions
    ) {

        if (!container) {
            return;
        }

        container.innerHTML = "";

        if (!questions.length) {

            container.innerHTML = `
                <div class="empty-state">
                    <h3>No questions generated</h3>
                    <p>
                        Try uploading a PDF with more readable content.
                    </p>
                </div>
            `;

            return;
        }

        questions.forEach(
            (question, index) => {

                const card =
                    document.createElement(
                        "div"
                    );

                card.className =
                    "question-card";

                card.innerHTML = `

                    <div class="question-header">

                        <span class="question-num">
                            Q${index + 1}
                        </span>

                        <span class="marks">
                            ${question.marks} marks
                        </span>

                    </div>

                    <h4 class="question-text">
                        ${escapeHtml(
                            question.question
                        )}
                    </h4>

                    <p class="question-type">
                        Type:
                        ${escapeHtml(
                            question.type
                        )}
                    </p>

                    <div class="context-box">

                        <strong>
                            Answer / Reference:
                        </strong>

                        ${escapeHtml(
                            question.answer
                        )}

                    </div>

                    <div class="context-box">

                        <strong>
                            Source Context:
                        </strong>

                        ${escapeHtml(
                            question.context
                        )}

                    </div>
                `;

                container.appendChild(
                    card
                );
            }
        );
    }

    function escapeHtml(value) {

        const div =
            document.createElement(
                "div"
            );

        div.textContent =
            value || "";

        return div.innerHTML;
    }

    function displayDetectedSkills() {

        let section =
            document.getElementById(
                "detectedSkillsSection"
            );

        if (!section) {

            section =
                document.createElement(
                    "section"
                );

            section.id =
                "detectedSkillsSection";

            section.className =
                "detected-skills-section";

            pdfResults?.prepend(
                section
            );
        }

        const recommendedSkills =
            getRecommendedSkills(
                detectedSkills
            );

        if (
            detectedSkills.length === 0
        ) {

            section.innerHTML = `

                <div class="skills-header">

                    <h2>
                        🎯 Skills Detected From Your PDF
                    </h2>

                    <p>
                        No roadmap skills were detected.
                    </p>

                </div>
            `;

            return;
        }

        let skillsHtml = "";

        detectedSkills.forEach(
            skill => {

                skillsHtml += `

                    <div class="detected-skill-chip">

                        <span>
                            ✓
                        </span>

                        ${escapeHtml(
                            skill.name
                        )}

                    </div>
                `;
            }
        );

        let roadmapHtml = "";

        detectedSkills.forEach(
            skill => {

                roadmapHtml += `

                    <div class="roadmap-recommendation">

                        <div>

                            <h3>
                                ${escapeHtml(
                                    skill.name
                                )}
                            </h3>

                            <p>
                                Follow the ${escapeHtml(
                                    skill.name
                                )} roadmap to improve this skill.
                            </p>

                        </div>

                        <button
                            class="start-roadmap-btn"
                            onclick="openRoadmap('${skill.key}')"
                        >
                            Start Roadmap
                        </button>

                    </div>
                `;
            }
        );

        let recommendationsHtml = "";

        if (
            recommendedSkills.length === 0
        ) {

            recommendationsHtml = `

                <div class="no-recommendations">

                    🎉 Great job!

                    <p>
                        Your detected skills already cover
                        the available recommendations.
                    </p>

                </div>
            `;

        } else {

            recommendedSkills.forEach(
                skill => {

                    recommendationsHtml += `

                        <div class="skill-gap-card">

                            <div>

                                <h3>
                                    ${escapeHtml(
                                        skill.name
                                    )}
                                </h3>

                                <p>
                                    ${escapeHtml(
                                        skill.reason
                                    )}
                                </p>

                            </div>

                            <button
                                class="start-roadmap-btn"
                                onclick="openRecommendedRoadmap('${skill.name}')"
                            >
                                Start Learning
                            </button>

                        </div>
                    `;
                }
            );
        }

        section.innerHTML = `

            <div class="skills-header">

                <h2>
                    🎯 Skills Detected From Your PDF
                </h2>

                <p>
                    SkillSync found these skills in your document.
                </p>

            </div>

            <div class="detected-skills">

                ${skillsHtml}

            </div>

            <div class="roadmap-header">

                <h2>
                    🗺️ Recommended Roadmaps
                </h2>

                <p>
                    Continue learning with your detected skills.
                </p>

            </div>

            <div class="roadmap-recommendations">

                ${roadmapHtml}

            </div>

            <div class="skill-gap-section">

                <div class="roadmap-header">

                    <h2>
                        🚀 Recommended Next Skills
                    </h2>

                    <p>
                        Based on the skills found in your PDF,
                        these are useful skills to learn next.
                    </p>

                </div>

                <div class="skill-gap-list">

                    ${recommendationsHtml}

                </div>

            </div>
        `;
    }

    window.openRoadmap =
        function(skillKey) {

            const skill =
                roadmapSkills[
                    skillKey
                ];

            if (!skill) {
                return;
            }

            localStorage.setItem(
                "selectedRoadmapSkill",
                skillKey
            );

            localStorage.setItem(
                "selectedRoadmapSkillName",
                skill.name
            );

            window.location.href =
                `roadmap.html?skill=${encodeURIComponent(
                    skillKey
                )}`;
        };

    window.openRecommendedRoadmap =
        function(skillName) {

            const skillKey =
                Object.keys(
                    roadmapSkills
                ).find(
                    key =>
                        roadmapSkills[key]
                            .name
                            .toLowerCase() ===
                        skillName.toLowerCase()
                );

            if (!skillKey) {

                alert(
                    `${skillName} roadmap is coming soon.`
                );

                return;
            }

            localStorage.setItem(
                "selectedRoadmapSkill",
                skillKey
            );

            localStorage.setItem(
                "selectedRoadmapSkillName",
                skillName
            );

            window.location.href =
                `roadmap.html?skill=${encodeURIComponent(
                    skillKey
                )}`;
        };

    function generateFullPaper() {

        let paper =
            "============================================================\n";

        paper +=
            "SKILLSYNC - GENERATED QUESTION PAPER\n";

        paper +=
            "============================================================\n\n";

        paper +=
            `Source: ${
                currentFileName ||
                "Uploaded PDF"
            }\n\n`;

        if (detectedSkills.length) {

            paper +=
                "DETECTED SKILLS\n";

            paper +=
                "------------------------------------------------------------\n";

            detectedSkills.forEach(
                skill => {

                    paper +=
                        `✓ ${skill.name}\n`;
                }
            );

            paper += "\n";
        }

        const sections = [

            {
                title:
                    "EASY QUESTIONS",

                questions:
                    generatedQuestions.easy
            },

            {
                title:
                    "MEDIUM QUESTIONS",

                questions:
                    generatedQuestions.medium
            },

            {
                title:
                    "HARD QUESTIONS",

                questions:
                    generatedQuestions.hard
            }
        ];

        let totalMarks = 0;

        sections.forEach(
            section => {

                if (
                    !section.questions.length
                ) {
                    return;
                }

                paper +=
                    "============================================================\n";

                paper +=
                    `${section.title}\n`;

                paper +=
                    "============================================================\n\n";

                section.questions.forEach(
                    (question, index) => {

                        paper +=
                            `Q${index + 1}. ${question.question}\n`;

                        paper +=
                            `Marks: ${question.marks}\n`;

                        paper +=
                            `Type: ${question.type}\n`;

                        paper +=
                            `Answer: ${question.answer}\n`;

                        paper +=
                            `Reference: ${question.context}\n\n`;

                        totalMarks +=
                            question.marks;
                    }
                );
            }
        );

        paper +=
            `Total Marks: ${totalMarks}\n`;

        if (fullPaper) {
            fullPaper.value =
                paper;
        }
    }

    window.showTab =
        function(tab) {

            const tabs = [
                "easy",
                "medium",
                "hard",
                "full"
            ];

            tabs.forEach(
                name => {

                    const element =
                        document.getElementById(
                            `${name}-questions`
                        );

                    if (element) {

                        element.style.display =
                            name === tab
                                ? "block"
                                : "none";
                    }
                }
            );

            document
                .querySelectorAll(
                    ".questions-tabs .tab-btn"
                )
                .forEach(
                    button => {

                        button.classList.remove(
                            "active"
                        );
                    }
                );

            const index = {
                easy: 0,
                medium: 1,
                hard: 2,
                full: 3
            };

            const buttons =
                document.querySelectorAll(
                    ".questions-tabs .tab-btn"
                );

            if (
                buttons[index[tab]]
            ) {

                buttons[
                    index[tab]
                ].classList.add(
                    "active"
                );
            }
        };

    window.downloadPaper =
        function() {

            if (
                !fullPaper ||
                !fullPaper.value
            ) {

                alert(
                    "Generate the question paper first."
                );

                return;
            }

            const blob =
                new Blob(
                    [
                        fullPaper.value
                    ],
                    {
                        type:
                            "text/plain"
                    }
                );

            const url =
                URL.createObjectURL(
                    blob
                );

            const link =
                document.createElement(
                    "a"
                );

            link.href =
                url;

            link.download =
                `question_paper_${
                    currentFileName ||
                    "skillsync"
                }.txt`;

            document.body.appendChild(
                link
            );

            link.click();

            document.body.removeChild(
                link
            );

            URL.revokeObjectURL(
                url
            );
        };

    window.resetPdfAnalyzer =
        function() {

            selectedFile = null;
            pdfText = "";
            currentFileName = "";
            detectedSkills = [];

            generatedQuestions = {
                easy: [],
                medium: [],
                hard: []
            };

            localStorage.removeItem(
                "detectedSkills"
            );

            if (pdfInput) {
                pdfInput.value = "";
            }

            if (pdfResults) {
                pdfResults.style.display =
                    "none";
            }

            if (generateSection) {
                generateSection.style.display =
                    "none";
            }

            if (fileInfo) {
                fileInfo.style.display =
                    "none";
            }

            if (uploadArea) {
                uploadArea.style.display =
                    "block";
            }

            if (pdfLoading) {
                pdfLoading.style.display =
                    "none";
            }

            if (easyList) {
                easyList.innerHTML = "";
            }

            if (mediumList) {
                mediumList.innerHTML = "";
            }

            if (hardList) {
                hardList.innerHTML = "";
            }

            if (fullPaper) {
                fullPaper.value = "";
            }

            if (progressFill) {
                progressFill.style.width =
                    "0%";
            }

            if (progressStatus) {
                progressStatus.textContent =
                    "Please wait while we analyze your document";
            }

            updateTotals();

            showTab("easy");
        };

    if (pdfResults) {
        pdfResults.style.display =
            "none";
    }

    if (pdfLoading) {
        pdfLoading.style.display =
            "none";
    }

});