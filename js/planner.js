import {renderTaskList} from './task-list.js';
import {install} from './features.js';

export function planner(run,save) {
  const form=document.getElementById('taskForm');
  const list=document.getElementById('taskList');
  const tools=document.createElement('div');
  list.before(tools);
  function action(text,handler) {
    const button=document.createElement('button');
    button.type='button';
    button.textContent=text;
    button.onclick=handler;
    button.className='toggle';
    return button;
  }
  function field(name,text,input) {
    const label=document.createElement('label');
    label.textContent=text;
    input.name=name;
    label.append(input);
    form.querySelector('#formMessage').before(label);
  }
  const ctx={form,list,tools,action,field,run,save,editId:null,
    cards:[],filters:[],extra:[],refresh:[],clear:[],tasks:[],subjects:[]};
  ctx.draw=()=>{
    const visible=ctx.tasks.filter(t=>ctx.filters.every(fn=>fn(t)));
    renderTaskList(visible,ctx.cards);
    if (!visible.length && ctx.tasks.length) list.firstElementChild.textContent='No matching assignments.';
  };
  ctx.render=(tasks,subjects=[])=>{
    ctx.ready=false;
    ctx.tasks=tasks;
    ctx.subjects=subjects;
    for (const fn of ctx.refresh) fn();
    ctx.draw();
  };
  install(ctx);
  return ctx;
}
