const questions = [
  {
    question: "What is the main purpose of software testing?",
    answers: [
      { text: "To find bugs in the software", correct: true },
      { text: "To slow down development", correct: false },
      { text: "To make developers work more", correct: false },
      { text: "To remove all developers", correct: false },
    ],
  },
  {
    question: "Which testing checks individual components of code?",
    answers: [
      { text: "Integration Testing", correct: false },
      { text: "Unit Testing", correct: true },
      { text: "System Testing", correct: false },
      { text: "Acceptance Testing", correct: false },
    ],
  },
  {
    question: "Which tool is commonly used for web automation testing?",
    answers: [
      { text: "Selenium", correct: true },
      { text: "Jira", correct: false },
      { text: "Postman", correct: false },
      { text: "Git", correct: false },
    ],
  },
  {
    question: "What does API stand for?",
    answers: [
      { text: "Application Programming Interface", correct: true },
      { text: "Advanced Programming Internet", correct: false },
      { text: "Application Process Integration", correct: false },
      { text: "Automated Program Interface", correct: false },
    ],
  },
  {
    question:
      "Which testing ensures new code does not break existing functionality?",
    answers: [
      { text: "Regression Testing", correct: true },
      { text: "Smoke Testing", correct: false },
      { text: "Performance Testing", correct: false },
      { text: "Security Testing", correct: false },
    ],
  },
  {
    question: "Which tool is commonly used for API testing?",
    answers: [
      { text: "Postman", correct: true },
      { text: "Photoshop", correct: false },
      { text: "Figma", correct: false },
      { text: "Excel", correct: false },
    ],
  },
  {
    question: "Which testing is done after build to check basic functionality?",
    answers: [
      { text: "Smoke Testing", correct: true },
      { text: "Load Testing", correct: false },
      { text: "Security Testing", correct: false },
      { text: "Usability Testing", correct: false },
    ],
  },
  {
    question: "Which bug tracking tool is commonly used in companies?",
    answers: [
      { text: "Jira", correct: true },
      { text: "Photoshop", correct: false },
      { text: "VS Code", correct: false },
      { text: "PowerPoint", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  restState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNO = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNO + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((ans) => {
    const button = document.createElement("button");
    button.innerHTML = ans.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (ans.correct) {
      button.dataset.correct = ans.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function restState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  restState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}
function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
