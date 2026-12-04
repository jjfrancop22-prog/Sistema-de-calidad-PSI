import test from 'node:test';
import assert from 'node:assert/strict';
import {currentPersonnelLink} from '../src/personnelSync.mjs';
const link={personId:'a',personName:'Nombre anterior',personPosition:'Cargo anterior',active:true};
const people=[{id:'a',name:'Nombre vigente',position:'Cargo vigente'}];
test('active assignment resolves current master without changing stored record',()=>{assert.equal(currentPersonnelLink(link,people).personName,'Nombre vigente');assert.equal(currentPersonnelLink(link,people).personPosition,'Cargo vigente');assert.equal(link.personName,'Nombre anterior')});
test('retired and unresolved assignments retain historical values',()=>{const retired={...link,active:false};assert.equal(currentPersonnelLink(retired,people),retired);assert.equal(currentPersonnelLink(link,[]),link)});
