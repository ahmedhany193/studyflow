import test from 'node:test';
import assert from 'node:assert/strict';
import {matches} from '../js/search.js';

const t={title:'Essay',notes:'Read',subject:'Writing'};
test('case insensitive partial matches',()=>{for(const s of ['eS','ea','IT',''])assert.ok(matches(t,s))});
test('old records and no results',()=>assert.equal(matches({title:'Lab'},'essay'),false));
