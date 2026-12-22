// In-memory view for the original synchronous list and dashboard renderers.
let view = [];
export function getTasks() { return [...view]; }
export function setTasks(rows) { view = [...rows]; }
