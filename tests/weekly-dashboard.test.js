import test from 'node:test';
import assert from 'node:assert/strict';
import {summary} from '../js/weekly-dashboard.js';

const date=new Date(2027,0,1);
test('Friday across year and empty week',()=>{const w=summary([],date);assert.deepEqual([w.days[0],w.days[6],w.percent],['2026-12-26','2027-01-01',0])});
test('Saturday starts week',()=>assert.equal(summary([],new Date(2027,0,2)).days[0],'2027-01-02'));
test('exclude completed and today from overdue, sort ties',()=>{
 const w=summary([{dueDate:'2026-12-31'},{dueDate:'2026-12-31',completed:true},{dueDate:'2027-01-01',priority:'Low'},{dueDate:'2027-01-01',priority:'High'}],date);
 assert.deepEqual([w.overdue,w.daily[5],w.percent,w.upcoming[0].priority],[1,2,25,'High']);
});
