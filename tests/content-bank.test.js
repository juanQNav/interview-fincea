import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { modules } from "../js/data/modules.js";

test("the first content slice contains its two complete modules", () => {
  assert.equal(modules.length, 2);
  const questions = modules.flatMap((module) => module.questions);
  assert.equal(questions.length, 50);
  assert.deepEqual(
    questions.map(({ id }) => id),
    Array.from({ length: 50 }, (_, index) => index + 1),
  );
  assert.deepEqual(
    modules.map(({ firstQuestion, lastQuestion }) => [firstQuestion, lastQuestion]),
    [[1, 25], [26, 50]],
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
  assert.equal(diagrams.size, 3);

  for (const filename of diagrams) {
    const source = await readFile(
      new URL(`../assets/diagrams/${filename}`, import.meta.url),
      "utf8",
    );
    assert.match(source, /<svg\b/);
    assert.doesNotMatch(source, /<script\b|<foreignObject\b/i);
  }
});
