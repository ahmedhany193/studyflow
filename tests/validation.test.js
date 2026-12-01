import test from "node:test";
import assert from "node:assert/strict";
import { validateTask } from "../js/validation.js";

test("accepts a valid assignment", () => {
  const result = validateTask({
    title: "  Software report  ",
    subject: "CSCI313", dueDate: "2026-11-28"
  });
  assert.equal(result.ok, true);
  assert.equal(result.value.title, "Software report");
});

test("rejects an empty title", () => {
  const result = validateTask({
    title: "", subject: "CSCI313", dueDate: "2026-11-28"
  });
  assert.equal(result.ok, false);
});

test("rejects an impossible date", () => {
  const result = validateTask({
    title: "Report", subject: "CSCI313", dueDate: "2026-02-30"
  });
  assert.equal(result.ok, false);
});
