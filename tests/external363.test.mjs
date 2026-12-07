import {test} from 'node:test';import assert from 'node:assert/strict';import {validity,criterionHint} from '../src/external642.mjs';
test('vigencia Ecuador',()=>{const now=Date.parse('2026-12-07T02:00:00Z');assert.equal(validity({end:'2026-12-06'},now),'Vencimiento inmediato');assert.equal(validity({end:'2026-12-05'},now),'Vencido');assert.equal(validity({end:'2026-12-13'},now),'Próximo a vencer');assert.equal(validity({status:'RESTRINGIDO'},now),'Restringido')});
test('sugerencias por recurso',()=>assert.notEqual(criterionHint('Software','calibration'),criterionHint('EI','calibration')));
