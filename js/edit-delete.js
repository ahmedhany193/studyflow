import {validateTask} from './validation.js';
export function buildTask(fields,id,extras={}) {
  const result=validateTask(fields);
  if (!result.ok) throw Error(result.error);
  return {...result.value,...extras,id};
}
export async function removeIfConfirmed(connection,id,confirmed) {
  if (!confirmed) return false;
  await connection.remove(id);
  return true;
}
export function editingTools(ctx) {
  const {form,action,run,save}=ctx;
  const heading=form.previousElementSibling;
  const submit=form.querySelector('button[type=submit]');
  const cancel=action('Cancel edit',()=>form.reset());
  cancel.hidden=true;
  form.append(cancel);
  form.addEventListener('reset',()=>{
    ctx.editId=null;
    heading.textContent='Add Assignment';
    submit.textContent='Save Assignment';
    cancel.hidden=true;
  });
  ctx.cards.push((card,t)=>{
    card.append(action('Edit',()=>{
      form.reset();
      ctx.editId=t.id;
      for (const field of form.elements) {
        if (field.name && Object.hasOwn(t,field.name)) field.value=t[field.name];
      }
      heading.textContent='Edit assignment';
      submit.textContent='Update assignment';
      cancel.hidden=false;
      form.elements.namedItem('title').focus();
    }),action('Delete',()=>{
      if (!confirm('Delete '+t.title+'?')) return;
      run(async()=>{
        await save(conn=>removeIfConfirmed(conn,t.id,true));
        if (ctx.editId===t.id) form.reset();
        return 'Deleted.';
      });
    }));
  });
}
