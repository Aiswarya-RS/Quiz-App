const questions = [
  {
    question: "Which tag is used to create a hyperlink in HTML?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<hyperlink>", correct: false },
    ],
  },
  {
    question: "What is the correct HTML element for inserting a line break?",
    answers: [
      { text: "<break>", correct: false },
      { text: "<lb>", correct: false },
      { text: "<br>", correct: true },
      { text: "<newline>", correct: false },
    ],
  },
  {
    question:
      "Which attribute is used to provide an alternative text for an image?",
    answers: [
      { text: "alt", correct: true },
      { text: "src", correct: false },
      { text: "title", correct: false },
      { text: "href", correct: false },
    ],
  },
  {
    question: "Which doctype declaration is correct for HTML5?",
    answers: [
      { text: "<!DOCTYPE html5>", correct: false },
      { text: "<!DOCTYPE HTML PUBLIC>", correct: false },
      { text: "<!HTML>", correct: false },
      { text: "<!DOCTYPE html>", correct: true },
    ],
  },
  {
    question:
      "What is the correct CSS syntax to change the font size of an element?",
    answers: [
      { text: "font-size: 20px;", correct: true },
      { text: "font: size 20px;", correct: false },
      { text: "text-size: 20px;", correct: false },
      { text: "font: 20px;", correct: false },
    ],
  },
  {
    question: "Which property is used to change the background color?",
    answers: [
      { text: "background-color", correct: true },
      { text: "bgcolor", correct: false },
      { text: "color-background", correct: false },
      { text: "background", correct: false },
    ],
  },
  {
    question: 'How do you select an element with id "demo" in CSS?',
    answers: [
      { text: "#demo", correct: true },
      { text: ".demo", correct: false },
      { text: "demo", correct: false },
      { text: "*demo", correct: false },
    ],
  },
  {
    question: "Which of the following is the correct way to comment in CSS?",
    answers: [
      { text: "// comment", correct: false },
      { text: "<!-- comment -->", correct: false },
      { text: "/* comment */", correct: true },
      { text: "** comment **", correct: false },
    ],
  },
  {
    question: "Inside which HTML element do we put the JavaScript code?",
    answers: [
      { text: "<js>", correct: false },
      { text: "<script>", correct: true },
      { text: "<javascript>", correct: false },
      { text: "<code>", correct: false },
    ],
  },
  {
    question: 'How do you write "Hello World" in an alert box in JavaScript?',
    answers: [
      { text: 'msg("Hello World");', correct: false },
      { text: 'alertBox("Hello World");', correct: false },
      { text: 'alert("Hello World");', correct: true },
      { text: 'msgBox("Hello World");', correct: false },
    ],
  },
];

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
  let currentQuestion = questions[currentQuestionIndex];
  questionElement.innerText = `${currentQuestionIndex + 1}. ${
    currentQuestion.question
  }`;

  questionNumber.innerText = `Question: ${currentQuestionIndex + 1} / ${
    questions.length
  }`;

  scoreNumber.innerText = `Score: ${score} / ${questions.length}`;

  // Show options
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
    option.style.pointerEvents = "auto"; // Enable clicking again
  });
}

// Select Answer
function selectAnswer(optionElement, isCorrect) {
  const optionItems = document.querySelectorAll(".optionItems");

  optionItems.forEach((option) => {
    option.style.pointerEvents = "none"; // Disable clicking after one selection
  });

  if (isCorrect) {
    optionElement.classList.add("correct");
    score++;
  } else {
    optionElement.classList.add("wrong");
    // Highlight the correct answer
    let correctOption = [...questions[currentQuestionIndex].answers].findIndex(
      (ans) => ans.correct
    );
    document
      .getElementById(`option-${correctOption + 1}`)
      .classList.add("correct");
  }

  // Show Next button
  nextButton.style.display = "block";
}

// Handle Next button
nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

// Show Final Result
function showResult() {
  resetState();
  questionElement.innerText = `Quiz Completed! 🎉`;
  optionsElement.innerHTML = `
    <h2>Your Score: ${score}/${questions.length}</h2>
    <button onclick="startQuiz()" id="restart">Try Again</button>
  `;
  questionNumber.style.display = "none";
  scoreNumber.style.display = "none";
  nextButton.style.display = "none";
}

// Start initially
startQuiz();
