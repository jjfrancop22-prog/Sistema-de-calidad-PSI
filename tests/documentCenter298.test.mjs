import test from 'node:test';import assert from 'node:assert/strict';import {documentState,filterDocuments} from '../src/documentCenter298.mjs';
const items=[{code:'MC1',title:'Evaluación',version:'02',approvalVersion:'01',approvalStatus:'APPROVED',requirementIds:['6.2'],type:'FORMATO',fileStored:true},{code:'EXT',title:'RUC',version:'01',type:'EXTERNO',requirementIds:['5.1']}];
test('approval belongs to current edition',()=>{assert.equal(documentState(items[0]),'REGISTERED');assert.equal(documentState({...items[0],approvalVersion:'02'}),'APPROVED')});
test('search ignores accents and chapter matches descendants',()=>assert.deepEqual(filterDocuments(items,{search:'evaluacion',chapter:'6'}),[items[0]]));
test('external and missing PDF filters',()=>assert.deepEqual(filterDocuments(items,{tab:'external',filter:'missing'}),[items[1]]));
