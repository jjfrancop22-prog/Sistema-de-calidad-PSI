import test from 'node:test';import assert from 'node:assert/strict';import {governanceRows,editionStatus} from '../src/elisaGovernance.mjs';
test('general link does not assign specific authority',()=>{const r=governanceRows([['5.6.a','a','']],[],[{id:'p',name:'P'}],[{active:true,targetType:'REQUIREMENT',targetId:'5.6',personId:'p'}]);assert.deepEqual(r[0].names,[])});
test('unknown source remains unknown',()=>assert.equal(governanceRows([['5.1','a','']],[],null,null)[0].names,null));
test('impact screening is not closure',()=>assert.equal(editionStatus({id:'a',version:'1'},{},{doc_a_1:{impact:true}},[],'a__1').impact,'Requiere gestión'));
test('unknown decisions are not treated as completed or pending',()=>{const r=editionStatus({id:'a',version:'1'},{k:{decision:'DRAFT'}},{doc_a_1:{}},[],'k');assert.equal(r.diffusion,'Sin evaluación localizada');assert.equal(r.impact,'Sin evaluación localizada')});
