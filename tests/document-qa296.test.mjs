import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../src/'+n,import.meta.url),'utf8');
for(const [file,code,edition] of [['Curriculum1502','MC1502','03'],['Profiles1507','MC1507','04'],['Induction1509','MC1509','03'],['Skills1519','MC1519','02']])test(`${code}: identificación documental en impresión (inspección estática)`,()=>{const s=read(file+'.jsx');assert.ok(s.includes(`documentTrace({code:'${code}',edition:'${edition}'`));if(file!=='Curriculum1502')assert.ok(s.includes('feiReceipt('));});
test('MC1513: reserva inferior para QR y nota de aprobación',()=>{const s=read('monitor1513Pdf.js');assert.ok(s.includes('if(y-h<130)'));assert.ok(s.includes('if(y<220)'));assert.ok(s.includes('tracePdf(trace,28,30,72)'));});
