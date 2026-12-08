import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { modules } from "../js/data/modules.js";

test("the content bank contains all eight complete modules", () => {
  assert.equal(modules.length, 8);
  const questions = modules.flatMap((module) => module.questions);
  assert.equal(questions.length, 200);
  assert.deepEqual(
    questions.map(({ id }) => id),
    Array.from({ length: 200 }, (_, index) => index + 1),
  );
  assert.deepEqual(
    modules.map(({ firstQuestion, lastQuestion }) => [firstQuestion, lastQuestion]),
    [
      [1, 25],
      [26, 50],
      [51, 75],
      [76, 100],
      [101, 125],
      [126, 150],
      [151, 175],
      [176, 200],
    ],
  );
  assert.ok(
    modules.every(({ id, questions: cards }) =>
      cards.every(
        (question) =>
          question.moduleId === id &&
          question.prompt.trim() &&
          question.pitch.trim() &&
          question.explanation.trim(),
      ),
    ),
  );
});

test("referenced diagrams are readable passive SVG assets", async () => {
  const diagrams = new Set(
    modules.flatMap((module) =>
      module.questions
        .filter((question) => question.diagram)
        .map((question) => question.diagram[0]),
    ),
  );
  assert.equal(diagrams.size, 7);

  for (const filename of diagrams) {
    const source = await readFile(
      new URL(`../assets/diagrams/${filename}`, import.meta.url),
      "utf8",
    );
    assert.match(source, /<svg\b/);
    assert.doesNotMatch(source, /<script\b|<foreignObject\b/i);
  }
});
