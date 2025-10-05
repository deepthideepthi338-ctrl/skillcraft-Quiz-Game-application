const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const setupContainer = document.getElementById("setup-container");
const quizContainer = document.getElementById("quiz-container");
const questionEl = document.getElementById("question");
const answerBtns = document.getElementById("answer-buttons");

let currentQuestion = 0;

// Example questions (you can replace with API or your own list)
const questions = [
  {
    question: "What is 2 + 2?",
    answers: ["3", "4", "5"],
    correct: "4"
  },
  {
    question: "What is the capital of France?",
    answers: ["London", "Berlin", "Paris"],
    correct: "Paris"
  },
  {
    question: "Which language runs in the browser?",
    answers: ["Python", "JavaScript", "C++"],
    correct: "JavaScript"
  }
];

// Event listeners
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", restartQuiz);

// Start Quiz
function startQuiz() {
  setupContainer.style.display = "none";
  quizContainer.style.display = "block";
  restartBtn.style.display = "none";
  currentQuestion = 0;
  showQuestion();
}

// Show a question
function showQuestion() {
  nextBtn.style.display = "none"; // hide Next until answered
  let q = questions[currentQuestion];
  questionEl.innerText = q.question;

  // Clear previous answers
  answerBtns.innerHTML = "";

  // Add answer buttons
  q.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.innerText = answer;
    btn.classList.add("btn");
    btn.addEventListener("click", () => selectAnswer(answer, q.correct));
    answerBtns.appendChild(btn);
  });
}

// When user selects an answer
function selectAnswer(answer, correct) {
  if (answer === correct) {
    alert("✅ Correct!");
  } else {
    alert("❌ Wrong!");
  }

  // Show Next or Restart
  if (currentQuestion < questions.length - 1) {
    nextBtn.style.display = "inline-block";
  } else {
    restartBtn.style.display = "inline-block";
  }
}

// Next Question
function nextQuestion() {
  currentQuestion++;
  showQuestion();
}

// Restart Quiz
function restartQuiz() {
  setupContainer.style.display = "block";
  quizContainer.style.display = "none";
}