import test from 'node:test';
import assert from 'node:assert/strict';
import {backup,restore} from '../js/data-transfer.js';

const t={id:'a',title:'Lab',notes:'Read',priority:'High',subject:'CS',completed:true,dueDate:'2027-01-02'};
const data={version:1,subjects:['CS'],tasks:[t]};
test('round trip strips ownership',()=>assert.deepEqual(backup({...data,tasks:[{...t,owner_id:'fake'}]}),data));
test('invalid backups',()=>{for(const patch of [{version:2},{subjects:[]},{tasks:[t,t]},{tasks:[{...t,completed:1}]}])assert.throws(()=>backup({...data,...patch}))});
test('cancel invokes no write',async()=>assert.equal(await restore(data,()=>false,()=>assert.fail()),false));
test('failed restore propagates',async()=>assert.rejects(restore(data,()=>true,async()=>{throw Error('offline')}),/offline/));
