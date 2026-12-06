import {test} from 'node:test';import assert from 'node:assert/strict';import {detectGaps,nextGapStatus} from '../src/gap641.mjs';
const m={id:'m',name:'pH'},r={groups:{EI:{mode:'required',ids:['a']}}};
test('unqueried source does not imply missing equipment',()=>assert.equal(detectGaps(m,r,{}).some(x=>x.group==='EI'),false));
test('queried missing equipment is flagged',()=>assert.equal(detectGaps(m,r,{EI:[]}).find(x=>x.group==='EI').issue,'No localizado'));
test('no matrix no inferred gaps',()=>assert.deepEqual(detectGaps(m,null,{}),[]));
test('closure requires verification stage',()=>assert.deepEqual(nextGapStatus('EN_GESTION'),['POR_VERIFICAR']));
