export function note(value='') {
  if (typeof value!=='string'||value.length>1000) throw Error('Notes must be at most 1,000 characters.');
  return value;
}
export function notes(ctx) {
  const input=document.createElement('textarea');
  input.rows=3;
  input.maxLength=1000;
  input.style.cssText='display:block;width:100%;font:inherit;margin-top:8px';
  ctx.field('notes','Notes (optional)',input);
  ctx.extra.push(fields=>({notes:note(fields.notes)}));
  ctx.cards.push((card,t)=>{
    if (!t.notes) return;
    const p=document.createElement('p');
    p.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere';
    p.textContent=t.notes;
    card.append(p);
  });
}
