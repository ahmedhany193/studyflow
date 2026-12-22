import test from 'node:test';
import assert from 'node:assert/strict';
import {buildTask,removeIfConfirmed} from '../js/edit-delete.js';

const row={title:' X ',subject:'CS',dueDate:'2028-02-29'};
test('edit preserves ID and leaves completion to SQL',()=>assert.deepEqual(buildTask(row,'a'),{...row,title:'X',id:'a'}));
test('reject invalid edit',()=>assert.throws(()=>buildTask({...row,title:' '},'x')));
test('delete cancellation and confirmation',async()=>{
  let deleted;
  const db={remove:async id=>deleted=id};
  assert.equal(await removeIfConfirmed(db,'a',false),false);
  assert.equal(deleted,undefined);
  await removeIfConfirmed(db,'a',true);
  assert.equal(deleted,'a');
});
