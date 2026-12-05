import test from 'node:test';import assert from 'node:assert/strict';import {resourceTypes,filterResources} from '../src/equipment641Model.mjs';
test('cobertura de diez categorías sin estados inventados',()=>{assert.equal(resourceTypes.length,10);assert.equal(new Set(resourceTypes.map(r=>r.name)).size,10);assert.ok(resourceTypes.every(r=>!('status' in r)))});
test('filtros de fuente y búsqueda',()=>{assert.equal(filterResources('pipetas','Metrología').length,1);assert.equal(filterResources('pipetas','SGC').length,0);assert.equal(filterResources().length,10)});
