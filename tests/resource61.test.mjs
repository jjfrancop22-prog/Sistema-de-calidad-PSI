import test from 'node:test';import assert from 'node:assert/strict';import {approvedEdition,resourceDocuments,resourceState} from '../src/resource61Model.mjs';
test('new edition preserves last approved reference',()=>{assert.equal(approvedEdition({version:'10',approvalVersion:'9',approvalStatus:'REGISTERED'}),'9');});
test('resource links use codes or explicit requirements',()=>{const docs=[{code:'MC-16',version:'10'},{code:'X',requirementIds:['6.3']},{code:'Y'}];assert.equal(resourceDocuments(docs,'6.3','MC16').length,2);assert.equal(resourceState([]),'Por vincular');});
