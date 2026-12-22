export const levels=['High','Medium','Low'];
export function priorityValue(v='Medium') {
  if(!levels.includes(v)) throw Error('Invalid priority.');
  return v;
}
export function priority(ctx) {
  const select=document.createElement('select');
  for(const v of levels) select.add(new Option(v,v,v==='Medium',v==='Medium'));
  select.style.cssText='display:block;padding:9px;width:100%;margin-top:8px';
  ctx.field('priority','Priority',select);
  ctx.extra.push(f=>({priority:priorityValue(f.priority)}));
  ctx.cards.push((card,t)=>{
    const span=document.createElement('span');
    span.textContent=priorityValue(t.priority)+' priority';
    span.className='badge';
    span.style.background={High:'#ffe0dc',Medium:'#fff0d0',Low:'#def5e8'}[t.priority];
    card.prepend(span);
  });
}
