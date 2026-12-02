export function sortByDeadline(tasks) {
  return [...tasks].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}

export function statusLabel(task) {
  return task.completed ? "Completed" : "Pending";
}
