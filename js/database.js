import { validateTask } from './validation.js';

export function parseLegacy(raw) {
  const rows = JSON.parse(raw ?? '[]');
  if (!Array.isArray(rows)) throw Error('Invalid Phase 1 data.');
  return rows.map(row => {
    if (!row || ['id','title','subject','dueDate'].some(k => typeof row[k] !== 'string') ||
        !row.id.trim() || row.id.length > 128 || typeof row.completed !== 'boolean')
      throw Error('Invalid Phase 1 record. No changes sent.');
    const checked = validateTask(row);
    if (!checked.ok) throw Error(checked.error);
    return { ...checked.value, id: row.id, completed: row.completed };
  });
}

async function checked(query) {
  const { data, error } = await query;
  if (error) throw Error(error.message);
  return data;
}

export function database(client, owner) {
  const mine = () => client.from('assignments');
  return {
    rpc(name,args) { return checked(client.rpc(name,args)); },
    async subjects() {
      const rows=[];
      for(let offset=0;;offset+=200) {
        const page=await checked(client.from('subjects').select('id,name')
          .eq('owner_id',owner).order('name').range(offset,offset+199));
        rows.push(...page);
        if(page.length<200) return rows;
      }
    },
    subjectCreate(name) { return checked(client.from('subjects').insert({name}).select('id').single()); },
    subjectRename(id,name) { return checked(client.from('subjects').update({name}).eq('owner_id',owner).eq('id',id).select('id').single()); },
    subjectDelete(id) { return checked(client.from('subjects').delete().eq('owner_id',owner).eq('id',id).select('id').single()); },
    async list() {
      const rows = [];
      for (let start=0; ; start+=200) {
        const page = await checked(mine().select('id,title,due_date,completed,notes,priority,subjects(name)')
          .eq('owner_id',owner).order('id').range(start,start+199));
        rows.push(...page);
        if (page.length < 200) break;
      }
      return rows.map(({subjects,due_date,...row}) =>
        ({...row,subject:subjects.name,dueDate:due_date}));
    },
    insert(items) {
      return checked(client.rpc('add_study_tasks',{items}));
    },
    update(id, fields) {
      const allowed = ['title','subject_id','due_date','completed','notes','priority'];
      if (Object.keys(fields).some(k=>!allowed.includes(k))) throw Error('Unsupported field');
      return checked(mine().update(fields).eq('owner_id',owner).eq('id',id).select('id').single());
    },
    remove(id) {
      return checked(mine().delete().eq('owner_id',owner).eq('id',id).select('id').single());
    }
  };
}
