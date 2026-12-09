
// Questions Array
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used to style web pages?",
        options: [
            "Java",
            "CSS",
            "Python",
            "C++"
        ],
        answer: 1
    },
    {
        question: "Which language makes a webpage interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: 2
    },
    {
        question: "Which HTML tag is used for a paragraph?",
        options: [
            "<h1>",
            "<p>",
            "<div>",
            "<br>"
        ],
        answer: 1
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
            "//",
            "##",
            "<!-- -->",
            "**"
        ],
        answer: 0
    }
];

// Variables
let shuffledQuestions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timer;

// Shuffle Questions
function shuffleQuestions() {
    shuffledQuestions = [...questions];

    shuffledQuestions.sort(() => Math.random() - 0.5);
}

// Start Quiz
function startQuiz() {
    clearInterval(timer);

    currentQuestion = 0;
    score = 0;

    shuffleQuestions();

    document.getElementById("quiz-section").style.display = "block";
    document.getElementById("result-section").style.display = "none";

    displayQuestion();
}

// Display Question
function displayQuestion() {
    clearInterval(timer);

    let question = shuffledQuestions[currentQuestion];

    document.getElementById("question-number").textContent =
        "Question " + (currentQuestion + 1) + " / " + shuffledQuestions.length;

    document.getElementById("question").textContent = question.question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("next-btn").disabled = true;

    let optionsHTML = "";

    question.options.forEach((option, index) => {
        optionsHTML += `
            <button class="answer-btn" onclick="checkAnswer(${index})">
                ${option}
            </button>
        `;
    });

    document.getElementById("answer-options").innerHTML = optionsHTML;

    startTimer();
}

// Start Timer
function startTimer() {
    timeLeft = 15;

    document.getElementById("timer").textContent = timeLeft;

    timer = setInterval(function() {

        timeLeft--;

        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);

            document.getElementById("feedback").textContent =
                "Time is up!";

            document.getElementById("feedback").style.color = "red";

            disableAnswers();

            document.getElementById("next-btn").disabled = false;
        }

    }, 1000);
}

// Check Answer
function checkAnswer(selectedAnswer) {
    clearInterval(timer);

    let question = shuffledQuestions[currentQuestion];

    let buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === question.answer) {

        score++;

        document.getElementById("feedback").textContent =
            "Correct Answer! Well Done!";

        document.getElementById("feedback").style.color = "green";

        buttons[selectedAnswer].classList.add("correct");

    } else {

        document.getElementById("feedback").textContent =
            "Incorrect! The correct answer is " +
            question.options[question.answer];

        document.getElementById("feedback").style.color = "red";

        buttons[selectedAnswer].classList.add("incorrect");

        buttons[question.answer].classList.add("correct");
    }

    document.getElementById("next-btn").disabled = false;
}

// Disable Answers
function disableAnswers() {
    let buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(button => {
        button.disabled = true;
    });
}

// Next Question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < shuffledQuestions.length) {
        displayQuestion();
    } else {
        showResult();
    }
}

// Show Final Score
function showResult() {
    clearInterval(timer);

    document.getElementById("quiz-section").style.display = "none";

    document.getElementById("result-section").style.display = "block";

    document.getElementById("final-score").textContent =
        "Your Score: " + score + " / " + shuffledQuestions.length;
}

// Start the Quiz
startQuiz();
