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

const jsonRedaction=run('redactText(JSON.stringify({api_key:"demo with spaces",password:"demo-2",name:"Example"}),{assignment:true,custom:""})');
assert.equal(jsonRedaction.hits.Credentials,2);
assert.equal(JSON.parse(jsonRedaction.output).api_key,'[REDACTED_CREDENTIAL]');
assert.equal(JSON.parse(jsonRedaction.output).name,'Example');
const bearer=run('redactText("Authorization: Bearer synthetic-token\\nExample",{assignment:true,custom:""})');
assert.equal(bearer.hits.Credentials,1);
assert.ok(!bearer.output.includes('synthetic-token'));
assert.equal(run('redactText("Authorization: Bearer demo",{assignment:false,custom:""}).output'),'Authorization: Bearer demo');
const maskAssignment=text=>run('redactText('+JSON.stringify(text)+',{assignment:true,custom:""})');
for(const input of [
  String.raw`password="synthetic \"quoted\" tail"; note=public`,
  String.raw`password='synthetic \'quoted\' tail'; note=public`,
  String.raw`password="synthetic ending in \\"; note=public`,
  'password=""; note=public',
  'password="synthetic, value"; note=public',
]){
  const masked=maskAssignment(input);
  assert.equal(masked.output,'password=[REDACTED_CREDENTIAL]; note=public');
  assert.equal(masked.hits.Credentials,1);
}
const unterminated=maskAssignment('password="synthetic unfinished value\nnote=public');
assert.equal(unterminated.output,'password=[REDACTED_CREDENTIAL]\nnote=public');
assert.equal(unterminated.hits.Credentials,1);
assert.equal(maskAssignment('password=demo; api_key=example, note=public').output,'password=[REDACTED_CREDENTIAL]; api_key=[REDACTED_CREDENTIAL], note=public');
const escapedJson=maskAssignment(JSON.stringify({password:'synthetic "quoted" tail',note:'public'}));
assert.deepEqual(JSON.parse(escapedJson.output),{password:'[REDACTED_CREDENTIAL]',note:'public'});
console.log('All tests passed.');
