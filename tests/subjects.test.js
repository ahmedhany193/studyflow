import test from 'node:test';
import assert from 'node:assert/strict';
import {subjectName} from '../js/subjects.js';

const rows=[{id:1,name:'CS'}];
test('case insensitive duplicate',()=>assert.throws(()=>subjectName(' cs ',rows)));
test('rename same subject',()=>assert.equal(subjectName(' Cs ',rows,1),'Cs'));
test('invalid lengths',()=>{for(const s of [' ','x'.repeat(41)])assert.throws(()=>subjectName(s,rows))});
