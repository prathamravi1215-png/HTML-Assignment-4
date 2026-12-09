// Console Quiz Game - Web Dev I, Lab Assignment 4
// Run: open browser console (F12), paste this code, press Enter.

// Array of question objects (question, answer, hint)
const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi", hint: "It is in the north of India." },
  { question: "Which language runs inside the web browser?", answer: "javascript", hint: "It starts with J." },
  { question: "What does CSS stand for?", answer: "cascading style sheets", hint: "Think: Cascading ___ ___." },
  { question: "Which HTML tag is used for the largest heading?", answer: "h1", hint: "It is a letter followed by a number." },
  { question: "What is 5 + 7 * 2 ?", answer: "19", hint: "Multiplication comes first." },
  { question: "Which symbol starts a single-line comment in JavaScript?", answer: "//", hint: "Two slashes." }
];

// Function that runs the whole quiz
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];
    const userInput = prompt("Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + current.question);

    if (userInput === null) {            // user pressed Cancel
      alert("Quiz stopped.");
      return;
    }

    const userAnswer = userInput.toLowerCase().trim();   // normalize input

    if (userAnswer === current.answer) {
      score++;
      alert("Correct! Your score: " + score);
    } else {
      alert("Wrong! The correct answer is: " + current.answer + "\nHint: " + current.hint);
    }
  }

  // Final score + message based on score
  let message;
  if (score === quizQuestions.length) message = "Excellent!";
  else if (score >= quizQuestions.length / 2) message = "Good job!";
  else message = "Keep practicing!";
  alert("Quiz finished!\nFinal score: " + score + " / " + quizQuestions.length + "\n" + message);

  // High score saved in local storage
  const best = Number(localStorage.getItem("quizHighScore")) || 0;
  if (score > best) {
    localStorage.setItem("quizHighScore", score);
    alert("New high score: " + score);
  } else {
    alert("High score: " + best);
  }

  // Restart option
  if (confirm("Do you want to play again?")) runQuiz();
}

runQuiz();