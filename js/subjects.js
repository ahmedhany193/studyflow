export function subjectName(value,existing,except=null) {
  const name=value.trim();
  if (!name||name.length>40) throw Error('Use 1–40 characters.');
  if (existing.some(s=>s.id!==except&&s.name.toLowerCase()===name.toLowerCase())) throw Error('Subject already exists.');
  return name;
}
export function subjects(ctx) {
  const {form,action,run,save}=ctx;
  const input=form.elements.namedItem('subject');
  const choices=document.createElement('datalist');
  choices.id='subjectChoices';
  input.setAttribute('list',choices.id);
  input.after(choices);
  const box=document.createElement('div');
  form.after(document.createElement('hr'),action('+ Subject',()=>{
    const raw=prompt('New subject');
    if (raw!==null) run(()=>save(c=>c.subjectCreate(subjectName(raw,ctx.subjects))).then(()=> 'Subject added.'));
  }),box);
  ctx.refresh.push(()=>{
    choices.replaceChildren();
    box.replaceChildren();
    for (const s of ctx.subjects) {
      choices.append(new Option(s.name,s.name));
      const line=document.createElement('p');
      line.textContent=s.name;
      line.append(action('Rename',()=>{
        const raw=prompt('Rename subject',s.name);
        if(raw!==null) run(async()=>{
          const name=subjectName(raw,ctx.subjects,s.id);
          await save(c=>c.subjectRename(s.id,name));
          if(input.value.toLowerCase()===s.name.toLowerCase()) input.value=name;
          return 'Subject renamed.';
        });
      }),action('Remove',()=>{
        if(confirm('Remove '+s.name+'?')) run(async()=>{
          if(ctx.tasks.some(t=>t.subject===s.name)) throw Error('This subject is in use.');
          await save(c=>c.subjectDelete(s.id));
          if(input.value===s.name) input.value='';
          return 'Subject removed.';
        });
      }));
      box.append(line);
    }
  });
}
