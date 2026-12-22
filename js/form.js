import {buildTask} from './edit-delete.js';
export function setupForm(ctx) {
  const {form,run,save}=ctx;
  form.onsubmit=event=>{
    event.preventDefault();
    run(async()=>{
      const fields=Object.fromEntries(new FormData(form));
      const extras=Object.assign({},...ctx.extra.map(fn=>fn(fields)));
      const item=buildTask(fields,ctx.editId??crypto.randomUUID(),extras);
      await save(conn=>conn.rpc('save_assignment',{item,editing:ctx.editId!==null}));
      form.reset();
      return 'Assignment saved.';
    });
  };
}
