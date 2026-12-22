import test from 'node:test';
import assert from 'node:assert/strict';
import {note} from '../js/notes.js';

test('empty and length boundary',()=>{assert.equal(note(),'');assert.equal(note('x'.repeat(1000)).length,1000)});
test('reject long notes',()=>assert.throws(()=>note('x'.repeat(1001))));
test('preserve literal markup',()=>assert.equal(note('<b>x</b>'),'<b>x</b>'));
