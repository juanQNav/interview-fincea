import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("the Spanish static shell exposes the practice regions and stylesheet", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.match(html, /<html lang="es">/);
  assert.match(html, /href="css\/styles\.css"/);
  assert.match(html, /href="css\/responsive\.css"/);
  assert.match(html, /id="module-grid"/);
  assert.match(html, /id="flashcard"/);
  assert.match(html, /id="module-select"/);
  assert.match(html, /id="shuffle-toggle"/);
  assert.match(html, /id="global-progress"/);
  assert.match(html, /id="answer"/);
});
