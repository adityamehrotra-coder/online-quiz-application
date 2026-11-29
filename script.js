const questionBank = {
    easy: [
        {
            question: "What does HTML stand for?",
            options: [
                "Hyper Text Markup Language",
                "High Text Machine Language",
                "Hyper Tool Multi Language",
                "Home Text Markup Language"
            ],
            answer: "Hyper Text Markup Language"
        },
        {
            question: "Which language is used to style a webpage?",
            options: ["HTML", "CSS", "JavaScript", "Python"],
            answer: "CSS"
        },
        {
            question: "Which tag creates a link in HTML?",
            options: ["<p>", "<h1>", "<a>", "<br>"],
            answer: "<a>"
        },
        {
            question: "Which symbol represents an ID in CSS?",
            options: [".", "#", "*", "&"],
            answer: "#"
        },
        {
            question: "Which tag inserts an image?",
            options: ["<image>", "<pic>", "<img>", "<src>"],
            answer: "<img>"
        }
    ],

    medium: [
        {
            question: "Which keyword declares a variable in JavaScript?",
            options: ["int", "var", "define", "print"],
            answer: "var"
        },
        {
            question: "Which operator checks strict equality?",
            options: ["=", "==", "===", "!="],
            answer: "==="
        },
        {
            question: "Which method selects an element by its ID?",
            options: [
                "getElementById()",
                "getClass()",
                "selectId()",
                "findElement()"
            ],
            answer: "getElementById()"
        },
        {
            question: "Which CSS property rounds element corners?",
            options: [
                "border-style",
                "border-radius",
                "corner-size",
                "round-border"
            ],
            answer: "border-radius"
        },
        {
            question: "Which loop executes while a condition is true?",
            options: ["for", "while", "switch", "break"],
            answer: "while"
        }
    ],

    hard: [
        {
            question: "What does DOM stand for?",
            options: [
                "Document Object Model",
                "Data Object Method",
                "Digital Ordinance Model",
                "Document Orientation Method"
            ],
            answer: "Document Object Model"
        },
        {
            question: "Which method converts JSON text into a JavaScript object?",
            options: [
                "JSON.stringify()",
                "JSON.parse()",
                "JSON.convert()",
                "JSON.object()"
            ],
            answer: "JSON.parse()"
        },
        {
            question: "Which array method creates a new array by transforming elements?",
            options: ["push()", "pop()", "map()", "join()"],
            answer: "map()"
        },
        {
            question: "What does CSS Flexbox help create?",
            options: [
                "Database connections",
                "Flexible layouts",
                "JavaScript functions",
                "HTML forms only"
            ],
            answer: "Flexible layouts"
        },
        {
            question: "Which keyword prevents reassignment of a variable?",
            options: ["let", "var", "const", "static"],
            answer: "const"
        }
    ]
};

// Quiz Settings
const TIME_LIMIT = 60;

let questions = [];
let selectedDifficulty = "";
let currentQuestion = 0;
let userAnswers = [];
let timeLeft = TIME_LIMIT;
let timerInterval;

// Get HTML Elements
const welcomeElement = document.getElementById("welcome");
const quizElement = document.getElementById("quiz");
const resultElement = document.getElementById("result");

const startButton = document.getElementById("start-btn");
const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");
const restartButton = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const timerElement = document.getElementById("timer");
const progressElement = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const scoreElement = document.getElementById("score");
const reviewElement = document.getElementById("review");
const difficultyResult = document.getElementById("difficulty-result");

// Difficulty Selection
const difficultyButtons =
    document.querySelectorAll(".difficulty-btn");

difficultyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        difficultyButtons.forEach(function(btn) {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

        selectedDifficulty = button.dataset.level;

        startButton.disabled = false;
    });
});

// Select Random Questions
function selectRandomQuestions() {

    let shuffledQuestions = [
        ...questionBank[selectedDifficulty]
    ];

    for (let i = shuffledQuestions.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        let temp = shuffledQuestions[i];

        shuffledQuestions[i] = shuffledQuestions[j];

        shuffledQuestions[j] = temp;
    }

    questions = shuffledQuestions.slice(0, 5);
}

// Start Test
startButton.addEventListener("click", function() {

    if (selectedDifficulty === "") {
        return;
    }

    welcomeElement.classList.add("hidden");
    resultElement.classList.add("hidden");
    quizElement.classList.remove("hidden");

    currentQuestion = 0;
    userAnswers = [];
    timeLeft = TIME_LIMIT;

    selectRandomQuestions();

    showQuestion();
    startTimer();
});

// Update Progress
function updateProgress() {

    progressElement.textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    let progress =
        ((currentQuestion + 1) / questions.length) * 100;

    progressFill.style.width = progress + "%";
}

// Display Question
function showQuestion() {

    let q = questions[currentQuestion];

    questionElement.textContent =
        (currentQuestion + 1) + ". " + q.question;

    optionsElement.innerHTML = "";

    q.options.forEach(function(option) {

        let button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        if (userAnswers[currentQuestion] === option) {
            button.classList.add("selected");
        }

        button.addEventListener("click", function() {

            userAnswers[currentQuestion] = option;

            showQuestion();
        });

        optionsElement.appendChild(button);
    });

    previousButton.disabled = currentQuestion === 0;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Submit Test"
            : "Next";

    updateProgress();
}

// Start Timer
function startTimer() {

    timerElement.textContent =
        "Time Left: " + timeLeft + "s";

    timerInterval = setInterval(function() {

        timeLeft--;

        timerElement.textContent =
            "Time Left: " + timeLeft + "s";

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            showResult();
        }

    }, 1000);
}

// Next Button
nextButton.addEventListener("click", function() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        showResult();
    }
});

// Previous Button
previousButton.addEventListener("click", function() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();
    }
});
// Show Result and Answer Review
function showResult() {
    clearInterval(timerInterval);
    let score = 0;
    reviewElement.innerHTML = "";
    questions.forEach(function(q, index) {
        let selectedAnswer = userAnswers[index];
        let isCorrect = selectedAnswer === q.answer;
        if (isCorrect) {
            score++;
        }
        let reviewItem = document.createElement("div");
        reviewItem.classList.add("review-item");
        let questionText = document.createElement("h3");
        questionText.textContent =
            (index + 1) + ". " + q.question;
        let status = document.createElement("p");
        status.classList.add(isCorrect ? "correct" : "wrong");
        status.textContent =
            isCorrect ? "Correct!" : "Incorrect!";
        let yourAnswer = document.createElement("p");
        yourAnswer.textContent =
            "Your answer: " +
            (selectedAnswer || "Not answered");
        let correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            "Correct answer: " + q.answer;
        reviewItem.appendChild(questionText);
        reviewItem.appendChild(status);
        reviewItem.appendChild(yourAnswer);
        reviewItem.appendChild(correctAnswer);

        reviewElement.appendChild(reviewItem);
    });
    let percentage = (score / questions.length) * 100;

    difficultyResult.textContent =
        "Difficulty: " +
        selectedDifficulty.toUpperCase();

    scoreElement.textContent =
        "Your Score: " + score + " / " +
        questions.length + " (" + percentage + "%)";

    quizElement.classList.add("hidden");

    resultElement.classList.remove("hidden");
}
// Restart - Return to Welcome Page
restartButton.addEventListener("click", function() {

    clearInterval(timerInterval);

    resultElement.classList.add("hidden");

    welcomeElement.classList.remove("hidden");

    selectedDifficulty = "";

    startButton.disabled = true;

    difficultyButtons.forEach(function(button) {
        button.classList.remove("selected");
    });
});
