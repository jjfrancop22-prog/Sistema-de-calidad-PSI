import test from 'node:test';import assert from 'node:assert/strict';import {families,controls,filterFamilies,findCareDocs} from '../src/care643Model.mjs';
test('IE15: once familias sin duplicados',()=>{assert.equal(families.length,11);assert.equal(new Set(families.map(r=>r[0])).size,11);assert.equal(controls.length,6)});
test('búsqueda y códigos documentales',()=>{assert.equal(filterFamilies('sonómetros').length,1);assert.equal(filterFamilies('inexistente').length,0);assert.equal(findCareDocs([{code:'IE/LAB-PSI/15'}],['IELABPSI15']).length,1)});
