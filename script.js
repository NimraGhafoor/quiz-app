const questions = [
  { question: "What is the capital of France?", options: ["Madrid", "Paris", "Berlin", "Rome"], answer: "Paris" },
  { question: "Which language runs in a web browser?", options: ["Java", "Python", "C", "JavaScript"], answer: "JavaScript" },
  { question: "What is the square root of 64?", options: ["6", "7", "8", "9"], answer: "8" },
  { question: "Which HTML tag is used to define an internal style sheet?", options: ["<script>", "<style>", "<css>", "<link>"], answer: "<style>" },
  { question: "Who is the founder of Microsoft?", options: ["Bill Gates", "Steve Jobs", "Mark Zuckerberg", "Elon Musk"], answer: "Bill Gates" },
  { question: "Which company owns Android?", options: ["Apple", "Google", "Microsoft", "Amazon"], answer: "Google" }
];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let timer;
let timeLeft = 60;

const startPage = document.getElementById("start-page");
const quizPage = document.getElementById("quiz-page");
const resultPage = document.getElementById("result-page");

const startBtn = document.getElementById("start-btn");
const usernameInput = document.getElementById("username");
const displayName = document.getElementById("display-name");
const timerDisplay = document.getElementById("timer");

const questionText = document.getElementById("question-text");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");

const resultMessage = document.getElementById("result-message");
const resultsSummary = document.getElementById("results-summary");
const scoreDisplay = document.getElementById("score-display");

usernameInput.addEventListener("input", () => {
  startBtn.disabled = usernameInput.value.trim() === "";
});

startBtn.addEventListener("click", () => {
  startPage.classList.add("hidden");
  quizPage.classList.remove("hidden");
  displayName.textContent = usernameInput.value;
  loadQuestion();
  startTimer();
});

function loadQuestion() {
  const q = questions[currentQuestion];
  questionText.textContent = q.question;
  optionsDiv.innerHTML = "";
  q.options.forEach(option => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.textContent = option;
    div.addEventListener("click", () => {
      document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
      div.classList.add("selected");
    });
    optionsDiv.appendChild(div);
  });
}

nextBtn.addEventListener("click", () => {
  const selected = document.querySelector(".option.selected");
  if (!selected) return;

  const answer = selected.textContent;
  userAnswers.push({ selected: answer, correct: questions[currentQuestion].answer });

  if (answer === questions[currentQuestion].answer) score++;

  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    endQuiz();
  }
});

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = `00:${timeLeft < 10 ? "0" : ""}${timeLeft}`;
    if (timeLeft <= 0) endQuiz();
  }, 1000);
}

function endQuiz() {
  clearInterval(timer);
  quizPage.classList.add("hidden");
  resultPage.classList.remove("hidden");

  let feedback = score >= 5 ? "🎉 Congratulations!" : score >= 3 ? "🙂 Good try!" : "😐 Keep practicing!";
  resultMessage.textContent = feedback;
  scoreDisplay.textContent = `Your Score: ${score}/${questions.length}`;

  resultsSummary.innerHTML = userAnswers.map((ans, index) => {
    const isCorrect = ans.selected === ans.correct;
    return `<p>Question ${index + 1}: ${isCorrect ? "Correct" : "Wrong"} - ${isCorrect ? "1/1" : "0/1"}</p>`;
  }).join("");
}

document.getElementById("retake-btn").addEventListener("click", () => {
  resetQuiz();
  quizPage.classList.remove("hidden");
  loadQuestion();
  startTimer();
});

document.getElementById("home-btn").addEventListener("click", () => {
  resetQuiz();
  startPage.classList.remove("hidden");
});

function resetQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = [];
  timeLeft = 60;
  resultPage.classList.add("hidden");
  quizPage.classList.add("hidden");
  document.querySelectorAll(".option").forEach(opt => opt.classList.remove("selected"));
}
