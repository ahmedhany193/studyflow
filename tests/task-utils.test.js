import test from "node:test";
import assert from "node:assert/strict";
import { sortByDeadline, statusLabel } from "../js/task-utils.js";

test("sorts tasks by deadline without changing input", () => {
  const original = [
    { dueDate: "2026-12-08" },
    { dueDate: "2026-11-28" }
  ];
  const sorted = sortByDeadline(original);
  assert.equal(sorted[0].dueDate, "2026-11-28");
  assert.equal(original[0].dueDate, "2026-12-08");
});

test("shows correct status labels", () => {
  assert.equal(statusLabel({ completed: false }), "Pending");
  assert.equal(statusLabel({ completed: true }), "Completed");
});
