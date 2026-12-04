import test from 'node:test';import assert from 'node:assert/strict';import {personnelGroups,filterWorkspace} from '../src/elisaWorkspace.mjs';
test('workspace routes unique',()=>{const rows=personnelGroups.flatMap(g=>g.items);assert.equal(new Set(rows.map(r=>r.slice(0,2).join(':'))).size,rows.length)});
test('search by code and accent-insensitive words',()=>{assert.equal(filterWorkspace(personnelGroups,'mc1505')[0].items[0][1],'');assert.equal(filterWorkspace(personnelGroups,'evaluacion tecnica')[0].items[0][1],'technical');assert.equal(filterWorkspace(personnelGroups,'zzzz').length,0)});
