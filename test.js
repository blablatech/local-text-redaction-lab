'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({});vm.runInContext(script.slice(0,script.indexOf('// UI START')),ctx);
const run=expr=>JSON.parse(JSON.stringify(vm.runInContext(expr,ctx)));

const opts='{email:true,phone:true,ip:true,assignment:true,custom:"CASE-241"}';
let result=run('redactText("Email a@example.test; IP 192.0.2.1; API_KEY=example-secret; +1 (202) 555-0110; CASE-241",'+opts+')');
assert.equal(result.total,5);for(const s of ['example-secret','a@example.test','192.0.2.1','555-0110','CASE-241'])assert.ok(!result.output.includes(s));
assert.equal(run('redactText("invalid 999.0.0.1",'+opts+').hits.IPv4'),0);
assert.equal(run('redactText("abc abc",{custom:"abc"}).total'),2);
assert.equal(run('redactText("abc",{custom:""}).output'),'abc');
assert.throws(()=>run('redactText("a".repeat(500001),{custom:""})'));

console.log('All tests passed.');
