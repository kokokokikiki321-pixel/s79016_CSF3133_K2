// Each question contains the question, answer options, and correct answer index.
const questions = [
  {
    question: "Which language is used to structure a web page?",
    options: ["CSS", "HTML", "JavaScript", "Python"],
    answer: 1
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<p>"],
    answer: 1
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets"
    ],
    answer: 2
  },
  {
    question: "Which language adds interactivity to a web page?",
    options: ["JavaScript", "HTML", "SQL", "XML"],
    answer: 0
  },
  {
    question: "Which symbol is used for an ID selector in CSS?",
    options: [".", "#", "*", "&"],
    answer: 1
  },
  {
    question: "Which method displays a message in the browser console?",
    options: ["console.log()", "print()", "display()", "write.console()"],
    answer: 0
  },
  {
    question: "Which HTML element is used for the largest heading?",
    options: ["<heading>", "<h6>", "<h1>", "<head>"],
    answer: 2
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-style", "background", "text-size", "color"],
    answer: 3
  },
  {
    question: "Which keyword declares a variable that can be reassigned in JavaScript?",
    options: ["const", "let", "static", "define"],
    answer: 1
  },
  {
    question: "Which HTML attribute provides alternative text for an image?",
    options: ["title", "src", "alt", "href"],
    answer: 2
  }
];

const QUESTION_TIME = 15;

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = QUESTION_TIME;
let timerInterval = null;
let answerSubmitted = false;

const questionCount = document.getElementById("question-count");
const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");
const questionElement = document.getElementById("question");
const answerOptions = document.getElementById("answer-options");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const scoreText = document.getElementById("score-text");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");

// Randomly rearrange the questions using the Fisher-Yates shuffle.
function shuffleQuestions() {
  quizQuestions = [...questions];

  for (let i = quizQuestions.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [quizQuestions[i], quizQuestions[randomIndex]] =
      [quizQuestions[randomIndex], quizQuestions[i]];
  }
}

// Start or restart the countdown for the current question.
function startTimer() {
  clearInterval(timerInterval);
  timeLeft = QUESTION_TIME;
  timerDisplay.textContent = timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (!answerSubmitted) {
        checkAnswer(null);
      }
    }
  }, 1000);
}

// Display the current question and its answer options.
function displayQuestion() {
  answerSubmitted = false;
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.disabled = true;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  questionCount.textContent =
    `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
  progressBar.style.width =
    `${(currentQuestionIndex / quizQuestions.length) * 100}%`;
  questionElement.textContent = currentQuestion.question;
  answerOptions.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = option;
    button.addEventListener("click", () => checkAnswer(index));
    answerOptions.appendChild(button);
  });

  nextButton.textContent =
    currentQuestionIndex === quizQuestions.length - 1
      ? "Finish Quiz"
      : "Next Question";

  startTimer();
}

// Check the selected answer, show feedback, and update the score.
function checkAnswer(selectedIndex) {
  if (answerSubmitted) return;

  answerSubmitted = true;
  clearInterval(timerInterval);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const optionButtons = answerOptions.querySelectorAll(".answer-option");

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.answer) {
      button.classList.add("correct");
    } else if (index === selectedIndex) {
      button.classList.add("incorrect");
    }
  });

  if (selectedIndex === currentQuestion.answer) {
    score++;
    feedback.textContent = "Correct! Well done.";
    feedback.classList.add("correct-text");
  } else if (selectedIndex === null) {
    feedback.textContent =
      `Time is up! Correct answer: ${currentQuestion.options[currentQuestion.answer]}`;
    feedback.classList.add("incorrect-text");
  } else {
    feedback.textContent =
      `Incorrect. Correct answer: ${currentQuestion.options[currentQuestion.answer]}`;
    feedback.classList.add("incorrect-text");
  }

  nextButton.disabled = false;
}

// Move to the next question or show the final result.
function nextQuestion() {
  if (!answerSubmitted) return;

  currentQuestionIndex++;

  if (currentQuestionIndex < quizQuestions.length) {
    displayQuestion();
  } else {
    showResult();
  }
}

// Display the user's final score.
function showResult() {
  clearInterval(timerInterval);
  quizSection.hidden = true;
  resultSection.hidden = false;

  scoreText.textContent = `${score} / ${quizQuestions.length}`;

  if (score === quizQuestions.length) {
    resultMessage.textContent = "Excellent! You answered every question correctly.";
  } else if (score >= quizQuestions.length / 2) {
    resultMessage.textContent = "Good job! Keep practising to improve your score.";
  } else {
    resultMessage.textContent = "Keep learning and try the quiz again!";
  }

  progressBar.style.width = "100%";
}

// Start the quiz by shuffling questions and displaying the first one.
function startQuiz() {
  clearInterval(timerInterval);
  score = 0;
  currentQuestionIndex = 0;
  shuffleQuestions();
  resultSection.hidden = true;
  quizSection.hidden = false;
  displayQuestion();
}

nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", startQuiz);

startQuiz();
