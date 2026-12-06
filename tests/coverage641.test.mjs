import {test} from 'node:test';import assert from 'node:assert/strict';import {groups,coverageState,fresh} from '../src/coverage641.mjs';
const record={groups:Object.fromEntries(groups.map(([g])=>[g,{mode:'na',ids:[],note:'Justificado'}]))};record.groups.EI={mode:'required',ids:['e'],note:''};
test('missing sources never imply availability',()=>assert.equal(coverageState(record,{}),'Por verificar'));
test('missing or blocked equipment alerts',()=>{assert.equal(coverageState(record,{EI:[]}),'Con alertas');assert.equal(coverageState(record,{EI:[{id:'e',state:'No habilitado'}]}),'Con alertas')});
test('available is only orientative',()=>assert.equal(coverageState(record,{EI:[{id:'e',state:'Disponible',issues:[]}]}),'Disponibilidad orientativa'));
test('expired source is not fresh',()=>assert.equal(fresh({readAt:new Date(0).toISOString()},'readAt',1800000),false));
test('digital active does not imply validated',()=>{const r=structuredClone(record);r.groups.software={mode:'required',ids:['s'],note:''};assert.equal(coverageState(r,{EI:[{id:'e',state:'Disponible'}],software:[{id:'s',status:'ACTIVO'}]}),'Por verificar')});
