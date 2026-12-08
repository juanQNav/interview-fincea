import test from "node:test";
import assert from "node:assert/strict";
import { calculateProgress, loadRatings, saveRatings } from "../js/practice.js";

test("progress counts confidence states and leaves unanswered cards visible", () => {
  const summary = calculateProgress(
    [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }],
    { 1: "know", 2: "unclear", 3: "unknown" },
  );

  assert.deepEqual(summary, {
    total: 4,
    rated: 3,
    know: 1,
    unclear: 1,
    unknown: 1,
    unrated: 1,
    completion: 75,
  });
});

test("ratings persist locally and restore only valid question states", () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  const ratings = { 1: "know", 2: "unclear", 3: "invalid", 9: "unknown" };

  assert.equal(saveRatings(storage, ratings), true);
  assert.deepEqual(loadRatings(storage, [1, 2, 3]), { 1: "know", 2: "unclear" });
});

test("unavailable or malformed local storage fails safely", () => {
  const unavailable = {
    getItem() {
      throw new Error("storage unavailable");
    },
    setItem() {
      throw new Error("storage unavailable");
    },
  };
  const malformed = {
    getItem: () => "{invalid",
  };

  assert.deepEqual(loadRatings(unavailable, [1]), {});
  assert.deepEqual(loadRatings(malformed, [1]), {});
  assert.equal(saveRatings(unavailable, {}), false);
});
