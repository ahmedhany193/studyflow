import { getTasks } from './storage.js';
export function setupTaskStatus(run, save) {
document.getElementById('taskList').onclick = event => {
  const id = event.target.closest('button[data-task-id]')?.dataset.taskId;
  if (!id) return;
  run(async()=>{
    const task = getTasks().find(t=>t.id===id);
    await save(connection=>connection.update(id,{completed:!task.completed}));
  });
};
}
