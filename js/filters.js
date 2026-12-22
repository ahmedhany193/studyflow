import {levels} from './priority.js';
export function accepts(t,f) {
  return (!f.status || (t.completed?'Completed':'Pending')===f.status) &&
    ['priority','dueDate','subject'].every(k=>!f[k]||t[k]===f[k]);
}
export function filters(ctx) {
  const row=document.createElement('div');
  row.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:10px 0';
  ctx.tools.append(row);
  const items={};
  for(const [key,label,values] of [
    ['status','All statuses',['Pending','Completed']],['subject','All subjects',[]],
    ['priority','All priorities',levels],['dueDate','Exact deadline',null]]) {
    const el=document.createElement(values?'select':'input');
    if(values) el.append(new Option(label,''),...values.map(v=>new Option(v,v)));
    else el.type='date';
    el.setAttribute('aria-label',label);
    el.style.cssText='padding:7px;min-width:0;max-width:100%;width:auto';
    el.oninput=ctx.draw;
    row.append(el);
    items[key]=el;
  }
  ctx.refresh.push(()=>{
    const old=items.subject.value;
    items.subject.replaceChildren(new Option('All subjects',''),...ctx.subjects.map(s=>new Option(s.name,s.name)));
    if(ctx.subjects.some(s=>s.name===old)) items.subject.value=old;
  });
  function reset(){ctx.query.value='';for(const el of Object.values(items)) el.value='';}
  ctx.clear.push(reset);
  row.append(ctx.action('Reset',()=>{reset();ctx.draw();}));
  ctx.filters.push(t=>accepts(t,Object.fromEntries(Object.entries(items).map(([k,v])=>[k,v.value]))));
}
