import {validateTask} from './validation.js';
import {note} from './notes.js';
import {priorityValue} from './priority.js';

export function backup(data) {
  const fail=()=>{throw Error('Invalid StudyFlow backup. No data replaced.');};
  if(data?.version!==1||!Array.isArray(data.subjects)||!Array.isArray(data.tasks)) fail();
  const names=new Set(),ids=new Set(),exact=new Set();
  for(const name of data.subjects){
    if(typeof name!=='string'||name.trim()!==name||!name||name.length>40||names.has(name.toLowerCase())) fail();
    names.add(name.toLowerCase());
    exact.add(name);
  }
  const tasks=data.tasks.map(t=>{
    if(!t||['title','subject','dueDate','notes','priority','id'].some(k=>typeof t[k]!=='string')||
      !t.id.trim()||t.id.length>128||ids.has(t.id)||!exact.has(t.subject)||typeof t.completed!=='boolean') fail();
    const result=validateTask(t);
    if(!result.ok) fail();
    ids.add(t.id);
    return {...result.value,id:t.id,completed:t.completed,priority:priorityValue(t.priority),notes:note(t.notes)};
  });
  return {version:1,subjects:[...exact],tasks};
}
export async function restore(data,ask,commit) {
  const valid=backup(data);
  if(!ask(valid)) return false;
  await commit(valid);
  return true;
}
export function transfer(ctx) {
  const file=document.createElement('input');
  file.type='file';
  file.accept='.json';
  file.style.display='none';
  document.getElementById('migrate').after(file,ctx.action('Export JSON',()=>ctx.run(async()=>{
    if(!ctx.ready) throw Error('Reload the planner first.');
    const data=backup({version:1,subjects:ctx.subjects.map(s=>s.name),tasks:ctx.tasks});
    const a=document.createElement('a');
    a.download='StudyFlow.json';
    a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1500);
    return 'Keep your backup private.';
  })),ctx.action('Import JSON',()=>file.click()));
  file.onchange=()=>ctx.run(async()=>{
    const chosen=file.files[0];
    file.value='';
    if(!chosen) return '';
    if(!ctx.ready) throw Error('Reload the planner first.');
    const user=document.getElementById('account').textContent;
    const data=JSON.parse(await chosen.text());
    if(!user||user!==document.getElementById('account').textContent) throw Error('Account changed.');
    const ok=await restore(data,d=>confirm('Replace ALL subjects and tasks for '+user+' with '+d.subjects.length+' subjects and '+d.tasks.length+' tasks? Export a backup first.'),
      payload=>ctx.save(c=>c.rpc('restore_planner',{payload})));
    if(ok) {ctx.form.reset();ctx.clear.forEach(clear=>clear());ctx.draw();}
    return ok?'Backup restored.':'Cancelled.';
  });
}
