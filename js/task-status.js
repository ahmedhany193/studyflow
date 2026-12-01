import { toggleTask } from "./storage.js";

export function setupTaskStatus(onDataChanged) {
  const list = document.querySelector("#taskList");
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-task-id]");
    if (!button) return;
    const updated = toggleTask(button.dataset.taskId);
    if (updated) onDataChanged();
  });
}
