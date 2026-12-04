import test from 'node:test';import assert from 'node:assert/strict';import {resolveActions} from '../src/elisaSmartActions.mjs';
test('restricted actions fail closed',()=>{assert.equal(resolveActions([{id:'x',requiresPermission:true}]).primary,null)});
test('state and primary priority',()=>{const r=resolveActions([{id:'hidden',visible:false},{id:'pdf'},{id:'save',primary:true,requiresPermission:true,allowed:true}]);assert.equal(r.primary.id,'save');assert.deepEqual(r.secondary.map(a=>a.id),['pdf'])});
test('busy disables all visible actions',()=>{const r=resolveActions([{id:'a'},{id:'b'}],{busy:true});assert.equal(r.primary.disabled,true);assert.equal(r.secondary[0].disabled,true)});
