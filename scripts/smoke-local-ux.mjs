/**
 * Smoke: desk search + error notebook (local UX, no backend).
 */
import assert from "node:assert/strict";
import { deskFileMatchesQuery, filterDeskFilesByQuery, deskSearchSnippet } from "../src/lib/desk-search.ts";
import { isWeakLastGrade, listWeakCards, WEAK_GRADE_MAX } from "../src/lib/error-notebook.ts";

const files = [
  { id: "1", name: "N5-grammar.md", kind: "note", tag: "Note", notes: "", content: "て form practice" },
  { id: "2", name: "lecture.pdf", kind: "pdf", tag: "PDF", notes: "week 3 listening", content: "" },
  { id: "3", name: "song.mp3", kind: "audio", tag: "Audio", notes: "", content: "" },
];

assert.equal(filterDeskFilesByQuery(files, "").length, 3);
assert.equal(filterDeskFilesByQuery(files, "grammar").length, 1);
assert.equal(filterDeskFilesByQuery(files, "listening").length, 1);
assert.equal(filterDeskFilesByQuery(files, "て form").length, 1);
assert.equal(deskFileMatchesQuery(files[2], "xyz"), false);
assert.ok(deskSearchSnippet(files[1], "listening")?.includes("listening"));
assert.equal(deskSearchSnippet(files[0], "grammar"), null); // name hit → no snippet

assert.equal(isWeakLastGrade(1), true);
assert.equal(isWeakLastGrade(2), true);
assert.equal(isWeakLastGrade(3), false);
assert.equal(isWeakLastGrade(undefined), false);
assert.equal(WEAK_GRADE_MAX, 2);

const weak = listWeakCards(
  [
    { sourceId: "a", track: "jp", word: "猫", meanings: ["cat"], lastGrade: 1, card: {} },
    { sourceId: "b", track: "jp", word: "犬", meanings: ["dog"], lastGrade: 3, card: {} },
    { sourceId: "c", track: "jp", word: "鳥", meanings: ["bird"], lastGrade: 2, card: {} },
  ],
  "jp",
);
assert.equal(weak.length, 2);
assert.equal(weak[0].word, "猫");
assert.equal(weak[1].word, "鳥");

console.log("smoke-local-ux: all ok");
