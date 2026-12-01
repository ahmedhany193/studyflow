import test from "node:test";
import assert from "node:assert/strict";
import { addTask, getTasks, toggleTask } from "../js/storage.js";

// A tiny fake browser localStorage for Node.js tests.
function fakeStorage() {
  const map = new Map();
  return {
    getItem: (key) => map.has(key) ? map.get(key) : null,
    setItem: (key, value) => map.set(key, String(value))
  };
}

test("saves an assignment and loads it", () => {
  globalThis.localStorage = fakeStorage();
  addTask({ id: "task-1", title: "Report", completed: false });
  assert.equal(getTasks().length, 1);
  assert.equal(getTasks()[0].title, "Report");
});

test("toggles task status and keeps it saved", () => {
  globalThis.localStorage = fakeStorage();
  addTask({ id: "task-2", title: "Lab", completed: false });
  assert.equal(toggleTask("task-2"), true);
  assert.equal(getTasks()[0].completed, true);
  assert.equal(toggleTask("missing"), false);
});

test("returns empty list if storage has invalid JSON", () => {
  globalThis.localStorage = {
    getItem: () => "broken-json", setItem: () => {}
  };
  const originalLog = console.error;
  console.error = () => {};
  try { assert.deepEqual(getTasks(), []); }
  finally { console.error = originalLog; }
});
