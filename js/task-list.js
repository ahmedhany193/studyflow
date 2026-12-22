import { getTasks } from "./storage.js";
import { sortByDeadline, statusLabel } from "./task-utils.js";

export function renderTaskList(rows=getTasks(),decorators=[]) {
  const list = document.querySelector("#taskList");
  list.replaceChildren();
  const tasks = sortByDeadline(rows);

  if (tasks.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty";
    empty.textContent = "No assignments yet. Add your first one!";
    list.append(empty);
    return;
  }

  for (const task of tasks) {
    const card = document.createElement("article");
    card.className = "task-card";
    const title = document.createElement("h3");
    title.textContent = task.title;
    const meta = document.createElement("p");
    meta.textContent = `${task.subject}  |  Due: ${task.dueDate}`;
    const badge = document.createElement("span");
    badge.className = task.completed ? "badge done" : "badge";
    badge.textContent = statusLabel(task);
    const button = document.createElement("button");
    button.className = "toggle";
    button.dataset.taskId = task.id;
    button.textContent = task.completed ? "Reopen" : "Mark Completed";
    card.append(title, meta, badge, button);
    for (const decorate of decorators) decorate(card,task);
    list.append(card);
  }
}

