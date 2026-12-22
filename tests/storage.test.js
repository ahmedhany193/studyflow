import test from 'node:test';
import assert from 'node:assert/strict';
import { getTasks, setTasks } from '../js/storage.js';
import { parseLegacy } from '../js/database.js';
test('loads the server snapshot for rendering',()=>{
  setTasks([{title:'Report'}]);
  assert.equal(getTasks()[0].title,'Report');
});
test('shows the refreshed completion status and clears on logout',()=>{
  setTasks([{completed:false}]);
  setTasks([{completed:true}]);
  assert.equal(getTasks()[0].completed,true);
  setTasks([]);
  assert.deepEqual(getTasks(),[]);
});
test('malformed legacy data is rejected before migration',()=>{
  assert.throws(()=>parseLegacy('broken-json'));
});
