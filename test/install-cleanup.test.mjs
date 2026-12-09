import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { DatabaseSync } from 'node:sqlite';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import cleanup from '../src/desktop/install-cleanup.cjs';

const metadata = {name:'mypad-lifecycle-test',productName:'MyPad Lifecycle Test'};
function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(),'mypad-cleanup-test-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  return root;
}
function seed(base) {
  const app = path.join(base, metadata.productName);
  fs.mkdirSync(path.join(app,'data','files'),{recursive:true});
  const db = new DatabaseSync(path.join(app,'data','mypad.sqlite'));
  db.exec('CREATE TABLE posts (body TEXT); INSERT INTO posts VALUES (\'test-only lesson\')'); db.close();
  for(const name of ['data/files/attachment.pdf','data/files/background.png','data/session.json','migration-backups/previous.zip','Cache/item','Local State']) {
    const target=path.join(app,name); fs.mkdirSync(path.dirname(target),{recursive:true}); fs.writeFileSync(target,'isolated test data');
  }
  return app;
}
test('install cleanup removes database, media, sessions and internal backups across discovered user roots',t=>{
  const root=fixture(t), bases=['teacher/Roaming','student/Roaming','teacher/Local'].map(p=>path.join(root,p));
  const apps=bases.map(seed);
  const outside=path.join(root,'exported-backup.zip'); fs.writeFileSync(outside,'keep');
  const other=path.join(bases[0],'Other App'); fs.mkdirSync(other); fs.writeFileSync(path.join(other,'keep'),'keep');
  assert.equal(cleanup.cleanData(bases,cleanup.productNames(metadata)),3);
  apps.forEach(p=>assert.equal(fs.existsSync(p),false));
  assert.equal(fs.readFileSync(outside,'utf8'),'keep'); assert.ok(fs.existsSync(other));
  assert.equal(cleanup.cleanData(bases,cleanup.productNames(metadata)),0);
});
test('uninstall also removes legacy package cache and updater folders',t=>{
  const root=fixture(t); for(const name of cleanup.productNames(metadata)) { fs.mkdirSync(path.join(root,name)); fs.writeFileSync(path.join(root,name,'token'),'test'); }
  assert.equal(cleanup.cleanData([root],cleanup.productNames(metadata)),3);
  assert.deepEqual(fs.readdirSync(root),[]);
});
test('invalid roots or product names never delete a parent or sibling',t=>{
  const root=fixture(t); const app=seed(root);
  for(const base of ['.',path.parse(root).root]) assert.throws(()=>cleanup.cleanData([base],[metadata.productName]));
  for(const name of ['..','../outside','x/y','C:\\Users']) assert.throws(()=>cleanup.cleanData([root],[name]));
  assert.ok(fs.existsSync(app));
});
test('junctions are rejected before deleting any of the planned directories',t=>{
  const root=fixture(t), first=seed(path.join(root,'first')), outside=path.join(root,'outside');
  fs.mkdirSync(outside); fs.writeFileSync(path.join(outside,'keep'),'keep');
  const second=path.join(root,'second');fs.mkdirSync(second);
  fs.symlinkSync(outside,path.join(second,metadata.productName),'junction');
  assert.throws(()=>cleanup.cleanData([path.join(root,'first'),second],cleanup.productNames(metadata)),/連結/);
  assert.ok(fs.existsSync(first));assert.equal(fs.readFileSync(path.join(outside,'keep'),'utf8'),'keep');
});
test('links within application data never allow traversal to another folder',t=>{
  const root=fixture(t), app=seed(root), outside=path.join(root,'external');fs.mkdirSync(outside);
  fs.writeFileSync(path.join(outside,'keep'),'keep');fs.symlinkSync(outside,path.join(app,'linked'),'junction');
  assert.throws(()=>cleanup.cleanData([root],cleanup.productNames(metadata)),/連結/);
  assert.equal(fs.readFileSync(path.join(outside,'keep'),'utf8'),'keep');
});
test('a locked database is reported as a cleanup failure and can be removed after closing it', {skip:process.platform!=='win32'}, async t=>{
  const root=fixture(t), app=seed(root), file=path.join(app,'data','mypad.sqlite');
  const encoded=Buffer.from(file,'utf8').toString('base64');
  const script=`$p=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${encoded}'));$f=[IO.File]::Open($p,'Open','ReadWrite','None');[Console]::WriteLine('LOCKED');[Console]::ReadLine() | Out-Null;$f.Dispose()`;
  const proc=spawn('powershell.exe',['-NoProfile','-NonInteractive','-Command',script],{windowsHide:true,stdio:['pipe','pipe','pipe']});
  t.after(()=>{proc.stdin.end('\n');proc.kill();});
  const [ready]=await once(proc.stdout,'data'); assert.match(ready.toString(),/LOCKED/);
  assert.throws(()=>cleanup.cleanData([root],cleanup.productNames(metadata)));
  assert.ok(fs.existsSync(file));
  const exited=once(proc,'exit');proc.stdin.end('\n');await exited;
  cleanup.cleanData([root],cleanup.productNames(metadata));assert.equal(fs.existsSync(app),false);
});
