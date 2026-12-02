import test from "node:test";
import assert from "node:assert/strict";
import { calculateStats } from "../js/dashboard.js";

test("counts total, completed and pending tasks", () => {
  const stats = calculateStats([
    { completed: true }, { completed: false },
    { completed: false }
  ]);
  assert.deepEqual(stats, { total: 3, completed: 1, pending: 2 });
});

test("shows zero when there are no tasks", () => {
  assert.deepEqual(calculateStats([]), {
    total: 0, completed: 0, pending: 0
  });
});
