import { validateTask } from './validation.js';
export function setupForm(run, save) {
document.getElementById('taskForm').onsubmit = event => {
  event.preventDefault();
  run(async()=>{
    const result = validateTask(Object.fromEntries(new FormData(event.target)));
    if (!result.ok) throw Error(result.error);
    const row = {...result.value,id:crypto.randomUUID(),completed:false};
    await save(connection=>connection.insert([row]));
    event.target.reset();
    return 'Assignment saved.';
  });
};
}
