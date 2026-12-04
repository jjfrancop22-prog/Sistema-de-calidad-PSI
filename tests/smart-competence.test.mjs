import {test} from 'node:test';import assert from 'node:assert/strict';import {competenceIndicators} from '../src/smartCompetence.mjs';
test('unknown is not zero',()=>assert.equal(competenceIndicators(null)[0].value,null));
test('counts only approved current authorizations',()=>assert.equal(competenceIndicators([{code:'MC1505',records:[{status:'AUTORIZADO',approval:{sha256:'x'},validUntil:'2030-01-01'},{status:'BORRADOR',validUntil:'2030-01-01'}]}],Date.parse('2026-01-01'))[2].value,1));
