import {levels} from './priority.js';
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
export function summary(tasks,date=new Date()) {
  const start=date.getDate()-(date.getDay()+1)%7;
  const today=iso(date);
  const days=Array.from({length:7},(_,i)=>iso(new Date(date.getFullYear(),date.getMonth(),start+i)));
  const week=tasks.filter(t=>days.includes(t.dueDate));
  const done=week.filter(t=>t.completed).length;
  const pending=tasks.filter(t=>!t.completed);
  const upcoming=pending.filter(t=>t.dueDate>=today).sort((a,b)=>
    a.dueDate.localeCompare(b.dueDate)||levels.indexOf(a.priority)-levels.indexOf(b.priority));
  return {days,done,total:week.length,percent:week.length?Math.round(done*100/week.length):0,
    daily:days.map(d=>week.filter(t=>t.dueDate===d).length),
    overdue:pending.length-upcoming.length,upcoming};
}
export function weekly(ctx) {
  const box=document.createElement('section');
  box.className='panel';
  box.style.cssText='margin-bottom:18px;overflow-wrap:anywhere';
  document.querySelector('.stats').after(box);
  function refresh(){
    const w=summary(ctx.tasks);
    box.replaceChildren();
    const put=(tag,text)=>{
      const el=document.createElement(tag); el.textContent=text;box.append(el);return el;
    };
    put('h2','This week · '+w.days[0]+' – '+w.days[6]);
    put('p',w.done+' / '+w.total+' completed ('+w.percent+'%) · '+w.overdue+' overdue overall');
    const bar=put('progress','');
    bar.max=100;bar.value=w.percent;bar.style.width='100%';bar.setAttribute('aria-label','Week completed');
    const row=put('p','');
    row.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
    w.daily.forEach((n,i)=>{
      const span=document.createElement('span');
      span.className='badge done';
      span.textContent=['Sat','Sun','Mon','Tue','Wed','Thu','Fri'][i]+' '+n;
      row.append(span);
    });
    put('strong','Upcoming');
    for(const task of w.upcoming.slice(0,5)) put('p',task.dueDate+' · '+task.priority+' · '+task.title);
    if(!w.upcoming.length) put('p','No upcoming tasks.');
  }
  ctx.refresh.push(refresh);
  setInterval(refresh,60000);
}
