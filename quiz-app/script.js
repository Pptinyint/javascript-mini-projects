// Quiz App
// 5 JavaScript questions. Pick one option, press Next, see your score at the end.

// The questions. "answer" is the index of the correct option (0 to 3).
const questions = [
  {
    question: "Which keyword is used to make a variable in JavaScript?",
    options: ["var", "int", "string", "float"],
    answer: 0
  },
  {
    question: "What does typeof [] return in JavaScript?",
    options: ["array", "object", "list", "undefined"],
    answer: 1
  },
  {
    question: "Which method adds an item to the end of an array?",
    options: ["shift()", "pop()", "push()", "slice()"],
    answer: 2
  },
  {
    question: "What is the result of 2 + '2' in JavaScript?",
    options: ["4", "22", "NaN", "Error"],
    answer: 1
  },
  {
    question: "Which of these is used to store data in the browser?",
    options: ["localStorage", "console.log", "document", "window.alert"],
    answer: 0
  }
];

// Get the elements from the page
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("optionsBox");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const scoreText = document.getElementById("scoreText");
const messageText = document.getElementById("messageText");
const restartBtn = document.getElementById("restartBtn");

// current: which question is on the screen
// score: how many correct answers
// picked: the option index the user picked, or null
let current = 0;
let score = 0;
let picked = null;

// Show one question on the screen
function showQuestion() {
  const q = questions[current];
  picked = null;
  nextBtn.disabled = true;

  progressText.textContent = "Question " + (current + 1) + " of " + questions.length;
  progressFill.style.width = ((current / questions.length) * 100) + "%";
  questionText.textContent = q.question;

  optionsBox.innerHTML = "";
  q.options.forEach(function (option, index) {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.type = "button";
    btn.textContent = option;
    btn.addEventListener("click", function () {
      pickOption(index);
    });
    optionsBox.appendChild(btn);
  });
}

// The user picked an option
function pickOption(index) {
  if (picked !== null) {
    return; // Already picked, wait for Next
  }
  picked = index;
  const q = questions[current];
  const buttons = optionsBox.querySelectorAll(".option");

  // Mark the correct answer green and a wrong pick red
  buttons.forEach(function (btn, i) {
    btn.disabled = true;
    if (i === q.answer) {
      btn.classList.add("correct");
    } else if (i === picked) {
      btn.classList.add("wrong");
    }
  });

  if (picked === q.answer) {
    score = score + 1;
  }
  nextBtn.disabled = false;
  nextBtn.textContent = current === questions.length - 1 ? "See Result" : "Next";
}

// Next button: show the next question, or the result at the end
nextBtn.addEventListener("click", function () {
  current = current + 1;
  if (current < questions.length) {
    nextBtn.textContent = "Next";
    showQuestion();
  } else {
    showResult();
  }
});

// Show the final score
function showResult() {
  quizBox.hidden = true;
  resultBox.hidden = false;
  scoreText.textContent = score + " / " + questions.length;
  if (score === questions.length) {
    messageText.textContent = "Perfect! You know your JavaScript basics.";
  } else if (score >= 3) {
    messageText.textContent = "Good job! A little more practice and you will get full marks.";
  } else {
    messageText.textContent = "Keep learning. Try the quiz again and watch your score grow.";
  }
}

// Play Again button: start the quiz from the first question
restartBtn.addEventListener("click", function () {
  current = 0;
  score = 0;
  nextBtn.textContent = "Next";
  resultBox.hidden = true;
  quizBox.hidden = false;
  showQuestion();
});

showQuestion();
