# JavaScript Console Quiz Game

**Web Dev I, Lab Assignment 4 | Pratham Ravi, B.Tech CSE**

## Description
A simple quiz game that runs entirely in the browser console. It asks questions one by one using `prompt()`, gives feedback using `alert()` and shows the final score at the end. No HTML or DOM is used.

## Features
- 6 questions stored in the `quizQuestions` array (question, answer, hint)
- `runQuiz()` function holds all the quiz logic
- `for` loop goes through each question
- Input is cleaned with `toLowerCase()` and `trim()` before checking
- `if-else` checks the answer and updates the `score` variable
- Wrong answers show the correct answer and a hint
- Final score out of total, with a score-based message
- High score saved using local storage
- Restart option at the end

## How to Run
1. Open Google Chrome and press `F12` to open Developer Tools.
2. Go to the **Console** tab.
3. Copy the full code from `quiz.js` and paste it into the console.
4. Press `Enter` and answer the prompts.

Note: if Chrome asks, type `allow pasting` and press Enter first.

## Files
- `quiz.js`: quiz code
- `README.md`: project details