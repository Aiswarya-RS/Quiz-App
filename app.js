import { questions } from "./questions.js";

// HTML Elements
const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionNumber = document.getElementById("questionNumber");
const scoreNumber = document.getElementById("scoreNumber");
const nextButton = document.getElementById("next");

let currentQuestionIndex = 0;
let score = 0;

// Start the quiz
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  questionNumber.style.display = "block";
  scoreNumber.style.display = "block";

  nextButton.innerText = "Next";

  optionsElement.innerHTML = `
    <p class="optionItems" id="option-1"></p>
    <p class="optionItems" id="option-2"></p>
    <p class="optionItems" id="option-3"></p>
    <p class="optionItems" id="option-4"></p>
  `;

  showQuestion();
}

// Show current question
function showQuestion() {
  resetState();

  const currentQuestion = questions[currentQuestionIndex];

  questionElement.innerText = `${currentQuestionIndex + 1}. ${
    currentQuestion.question
  }`;

  questionNumber.innerText = `Question: ${currentQuestionIndex + 1} / ${
    questions.length
  }`;

  scoreNumber.innerText = `Score: ${score} / ${questions.length}`;

  currentQuestion.answers.forEach((answer, index) => {
    const option = document.getElementById(`option-${index + 1}`);

    option.innerText = answer.text;

    option.classList.remove("correct", "wrong");

    option.onclick = () => selectAnswer(option, answer.correct);
  });
}

// Reset styles
function resetState() {
  nextButton.style.display = "none";

  const optionItems = document.querySelectorAll(".optionItems");

  optionItems.forEach((option) => {
    option.classList.remove("correct", "wrong");
    option.style.pointerEvents = "auto";
  });
}

// Select answer
function selectAnswer(optionElement, isCorrect) {
  const optionItems = document.querySelectorAll(".optionItems");

  optionItems.forEach((option) => {
    option.style.pointerEvents = "none";
  });

  if (isCorrect) {
    optionElement.classList.add("correct");
    score++;
  } else {
    optionElement.classList.add("wrong");

    const correctOption = questions[currentQuestionIndex].answers.findIndex(
      (answer) => answer.correct
    );

    document
      .getElementById(`option-${correctOption + 1}`)
      .classList.add("correct");
  }

  scoreNumber.innerText = `Score: ${score} / ${questions.length}`;

  nextButton.style.display = "block";
}

// Next button functionality
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Show final result
function showResult() {
  resetState();

  questionElement.innerText = "Quiz Completed! 🎉";

  optionsElement.innerHTML = `
    <h2>Your Score: ${score}/${questions.length}</h2>
    <button id="restart">Try Again</button>
  `;

  questionNumber.style.display = "none";
  scoreNumber.style.display = "none";
  nextButton.style.display = "none";

  // Restart button functionality
  const restartButton = document.getElementById("restart");

  restartButton.addEventListener("click", startQuiz);
}

// Start quiz initially
startQuiz();
