
import { test } from "node:test";
import assert from "node:assert";
import { questions } from "../questions.js";

// Test 1: Check total number of questions
test("Quiz should contain 10 questions", () => {
  assert.strictEqual(questions.length, 10);
});

// Test 2: Every question should have four options
test("Every question should have four options", () => {
  questions.forEach((question) => {
    assert.strictEqual(question.answers.length, 4);
  });
});

// Test 3: Every question should have question text
test("Every question should have valid question text", () => {
  questions.forEach((question) => {
    assert.ok(question.question.length > 0);
  });
});

// Test 4: Every question should have exactly one correct answer
test("Every question should have exactly one correct answer", () => {
  questions.forEach((question) => {
    const correctAnswers = question.answers.filter(
      (answer) => answer.correct === true
    );

    assert.strictEqual(correctAnswers.length, 1);
  });
});

// Test 5: Every answer should contain text
test("Every answer should contain valid text", () => {
  questions.forEach((question) => {
    question.answers.forEach((answer) => {
      assert.ok(answer.text.length > 0);
    });
  });
});
