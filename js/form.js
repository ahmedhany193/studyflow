import { validateTask } from "./validation.js";
import { addTask } from "./storage.js";

export function setupForm(onDataChanged) {
  const form = document.querySelector("#taskForm");
  const message = document.querySelector("#formMessage");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = {
      title: document.querySelector("#taskTitle").value,
      subject: document.querySelector("#taskSubject").value,
      dueDate: document.querySelector("#taskDate").value
    };
    const result = validateTask(data);
    if (!result.ok) {
      message.textContent = result.error;
      message.className = "message error";
      return;
    }

    const task = {
      id: String(Date.now()) + "-" + Math.random().toString(16).slice(2),
      ...result.value,
      completed: false
    };
    addTask(task);
    form.reset();
    message.textContent = "Assignment saved successfully!";
    message.className = "message success";
    onDataChanged();
  });
}
