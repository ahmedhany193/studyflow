import test from 'node:test';
import assert from 'node:assert/strict';
import {parseLegacy} from '../js/database.js';
import {buildTask} from '../js/edit-delete.js';
import {matches} from '../js/search.js';
import {accepts} from '../js/filters.js';
import {summary} from '../js/weekly-dashboard.js';
import {backup} from '../js/data-transfer.js';
import {calculateStats} from '../js/dashboard.js';
import {validateTask} from '../js/validation.js';
test('migration to edit to backup to weekly summary',()=>{
 const [old]=parseLegacy(JSON.stringify([{id:'t',title:'Lab',subject:'CS',dueDate:'2027-01-02',completed:true}]));
 const edited=buildTask(old,old.id,{notes:'Read',priority:'Low'});
 const {tasks}=backup({version:1,subjects:['CS'],tasks:[{...edited,completed:old.completed}]});
 assert.ok(matches(tasks[0],'READ') && accepts(tasks[0],{status:'Completed'}));
 assert.equal(calculateStats(tasks).completed,1);
 assert.equal(summary(tasks,new Date(2027,0,2)).percent,100);
});
test('length boundaries and leap dates',()=>{
 for(const [key,max] of [['title',80],['subject',40]])for(const n of [0,1,max,max+1])
   assert.equal(validateTask({title:'a',subject:'b',dueDate:'2028-02-29',[key]:'x'.repeat(n)}).ok,n>0&&n<=max);
});
