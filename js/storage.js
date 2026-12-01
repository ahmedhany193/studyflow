const STORAGE_KEY = "studyflow_tasks_v1";

export function getTasks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const tasks = JSON.parse(data);
    return Array.isArray(tasks) ? tasks : [];
  } catch (error) {
    console.error("Could not read saved tasks:", error);
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function addTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  saveTasks(tasks);
}

export function toggleTask(id) {
  const tasks = getTasks();
  const found = tasks.find((task) => task.id === id);
  if (!found) return false;
  found.completed = !found.completed;
  saveTasks(tasks);
  return true;
}
