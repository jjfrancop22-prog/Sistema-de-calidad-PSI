import test from 'node:test';import assert from 'node:assert/strict';import {resourceTypes,filterResources} from '../src/equipment641Model.mjs';
test('cobertura de seis categorías sin estados inventados',()=>{assert.equal(resourceTypes.length,6);assert.equal(new Set(resourceTypes.map(r=>r.name)).size,6);assert.ok(resourceTypes.every(r=>!('status' in r)))});
test('filtros de fuente y búsqueda',()=>{assert.equal(filterResources('pipetas','Metrología').length,1);assert.equal(filterResources('pipetas','SGC').length,0);assert.equal(filterResources().length,6)});

test("clasificación consolidada y orden",()=>{assert.deepEqual(resourceTypes.map(r=>r.source),["Metrología","Metrología","Metrología","Planificación","SGC","Biblioteca SGC"]);assert.equal(filterResources("materiales de referencia").length,1);assert.equal(filterResources("Consumibles").length,0)});
