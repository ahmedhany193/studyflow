import test from 'node:test';
import assert from 'node:assert/strict';
import {priorityValue,levels} from '../js/priority.js';

test('default and supported levels',()=>{assert.equal(priorityValue(),'Medium'); for(const v of levels)assert.equal(priorityValue(v),v)});
test('reject invalid level',()=>assert.throws(()=>priorityValue('Urgent')));
