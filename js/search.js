export function matches(t,q) {
  const term=q.trim().toLowerCase();
  return [t.title,t.subject,t.notes].some(v=>(v??'').toLowerCase().includes(term));
}
export function search(ctx) {
  const input=document.createElement('input');
  input.type='search';
  input.placeholder='Search titles, subjects and notes';
  input.setAttribute('aria-label','Search assignments');
  ctx.tools.append(input);
  ctx.query=input;
  ctx.filters.push(t=>matches(t,input.value));
  ctx.clear.push(()=>input.value='');
  input.oninput=ctx.draw;
}
