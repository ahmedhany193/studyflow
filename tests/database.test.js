import test from 'node:test';
import assert from 'node:assert/strict';
import { parseLegacy, database } from '../js/database.js';
const task={id:'old',title:'Essay',subject:'CS',dueDate:'2027-01-01',completed:true};
test('migration preserves old fields and ignores supplied owner',()=>{
  assert.deepEqual(parseLegacy(JSON.stringify([{...task,owner_id:'other'}])),[task]);
});
test('missing legacy key produces an empty list',()=>assert.deepEqual(parseLegacy(null),[]));
test('one bad row rejects the whole batch',()=>{
  assert.throws(()=>parseLegacy(JSON.stringify([task,{...task,dueDate:'2026-02-30'}])));
});
test('inserts use a single RPC and return actual count',async()=>{
  const db=database({rpc(name,args){
    assert.equal(name,'add_study_tasks');
    assert.deepEqual(args.items,[task,task]);
    return {data:1};
  }},'A');
  assert.equal(await db.insert([task,task]),1);
});
test('database errors propagate to UI',async()=>{
  const db=database({rpc:()=>({error:{message:'offline'}})},'A');
  await assert.rejects(db.insert([task]),/offline/);
});
test('owner reassignment is rejected by client',()=>{
  assert.throws(()=>database({},'A').update('x',{owner_id:'B'}));
});
test('read maps SQL rows to existing assignment cards',async()=>{
  const query={
    select(){return this},eq(k,v){assert.deepEqual([k,v],['owner_id','A']);return this},
    order(){return this},range(){return {data:[{id:'old',due_date:task.dueDate,subjects:{name:'CS'}}]}}
  };
  assert.deepEqual(await database({from:()=>query},'A').list(),[{id:'old',dueDate:task.dueDate,subject:'CS'}]);
});
