import { getTasks } from "./storage.js";

export function calculateStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  return { total, completed, pending: total - completed };
}

export function renderDashboard() {
  const stats = calculateStats(getTasks());
  document.querySelector("#totalCount").textContent = stats.total;
  document.querySelector("#doneCount").textContent = stats.completed;
  document.querySelector("#pendingCount").textContent = stats.pending;
}
