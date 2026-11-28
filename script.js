const questions = [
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
        question: "Which language makes a webpage interactive?",
        options: ["HTML", "CSS", "JavaScript", "C++"],
        answer: "JavaScript"
    },
    {
        question: "Which HTML tag is used to create a link?",
        options: ["<p>", "<h1>", "<a>", "<br>"],
        answer: "<a>"
    },
    {
        question: "Which symbol is used for an ID in CSS?",
        options: [".", "#", "*", "&"],
        answer: "#"
    }
];

let currentQuestion = 0;
let userAnswers = [];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const previousButton = document.getElementById("previous-btn");
const nextButton = document.getElementById("next-btn");
const quizElement = document.getElementById("quiz");
const resultElement = document.getElementById("result");
const scoreElement = document.getElementById("score");
const restartButton = document.getElementById("restart-btn");

function showQuestion() {
    let q = questions[currentQuestion];

    questionElement.textContent = (currentQuestion + 1) + ". " + q.question;
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";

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
        currentQuestion === questions.length - 1 ? "Submit Quiz" : "Next";
}

nextButton.addEventListener("click", function() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

previousButton.addEventListener("click", function() {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});

function showResult() {
    let score = 0;

    questions.forEach(function(q, index) {
        if (userAnswers[index] === q.answer) {
            score++;
        }
    });

    quizElement.classList.add("hidden");
    resultElement.classList.remove("hidden");
    scoreElement.textContent =
        "You scored " + score + " out of " + questions.length;
}

restartButton.addEventListener("click", function() {
    currentQuestion = 0;
    userAnswers = [];

    resultElement.classList.add("hidden");
    quizElement.classList.remove("hidden");

    showQuestion();
});

showQuestion();