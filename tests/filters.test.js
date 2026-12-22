import test from 'node:test';
import assert from 'node:assert/strict';
import {accepts} from '../js/filters.js';

import {matches} from '../js/search.js';
const t={subject:'CS',title:'Lab',priority:'High',completed:false,dueDate:'2027-01-01'};
test('matches all criteria',()=>assert.ok(matches(t,'ab')&&accepts(t,{subject:'CS',status:'Pending',priority:'High',dueDate:t.dueDate})));
test('any mismatch excludes task',()=>{for(const f of [{subject:'D'},{priority:'Low'},{status:'Completed'},{dueDate:'2027-01-02'}]) assert.equal(accepts(t,f),false)});
test('reset',()=>assert.ok(accepts(t,{})));
