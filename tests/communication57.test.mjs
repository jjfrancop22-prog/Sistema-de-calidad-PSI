import test from 'node:test';import assert from 'node:assert/strict';import {communicationStatus} from '../src/communication57.mjs';
const d={id:'a',version:'2'}, base={diff:{k:{decision:'REQUIRED'}},changes:{doc_a_2:{impact:true}},acts:[],partial:{diff:false,changes:false,acts:false}};
test('pending and impact independent',()=>assert.deepEqual(communicationStatus(d,base,'k'),{diffusion:'Pendiente',impact:'Requiere gestión'}));
test('partial act source does not imply pending',()=>assert.equal(communicationStatus(d,{...base,partial:{...base.partial,acts:true}},'k').diffusion,'Sin verificar'));
test('sent only matches edition',()=>assert.equal(communicationStatus(d,{...base,acts:[{documentId:'a',documentVersion:'2',status:'SENT'}]},'k').diffusion,'Difundido'));
