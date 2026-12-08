import test from "node:test";
import assert from "node:assert/strict";
import { modules } from "../js/data/modules.js";
import {
  adjacentQuestion,
  getQuestionsForModule,
  shuffleQuestions,
} from "../js/practice.js";

test("module selection returns its 25 questions or the complete bank", () => {
  assert.equal(getQuestionsForModule(modules, "all").length, 200);
  assert.deepEqual(
    getQuestionsForModule(modules, 4).map(({ id }) => id),
    Array.from({ length: 25 }, (_, index) => index + 76),
  );
  assert.deepEqual(getQuestionsForModule(modules, 99), []);
});

test("question navigation respects order and boundaries", () => {
  const questions = getQuestionsForModule(modules, 4);
  assert.equal(adjacentQuestion(questions, 76, -1), null);
  assert.equal(adjacentQuestion(questions, 76, 1).id, 77);
  assert.equal(adjacentQuestion(questions, 100, 1), null);
});

test("shuffle returns a new order without changing its source", () => {
  const original = [1, 2, 3, 4];
  const shuffled = shuffleQuestions(original, () => 0);
  const noOpRandom = shuffleQuestions(original, () => 0.999999);

  assert.deepEqual(original, [1, 2, 3, 4]);
  assert.deepEqual(shuffled, [2, 3, 4, 1]);
  assert.notDeepEqual(noOpRandom, original);
});
