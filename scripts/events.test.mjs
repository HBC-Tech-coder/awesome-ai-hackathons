import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, rm, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {snapshot,link,csvCell,calendar,state} from './events.mjs';
import {refresh} from './refresh.mjs';
const now=Date.parse('2026-12-14T00:00:00Z');
const event={id:'demo-id',type:'hackathon',mode:'online',title:'Example',url:'https://example.org/event',deadline:'2026-12-18',start:'2026-12-27',summary:'Excluded'};
const local={items:[event]};
const feed={items:[event],sources:['hc','gtm','cal'].map(id=>({id,status:'ok'})),updatedAt:new Date(now).toISOString()};
test('duplicate removal and public fields',()=>{
  const result=snapshot(local,feed,now);
  assert.equal(result.length,1);
  assert.equal(result[0].status,'open');
  assert(!('summary' in result[0]));
});
test('URL and text validation',()=>{
  for(const s of ['http://example.org','https://example.org/?token=hidden','https://localhost/','https://127.0.0.1','https://usr@example.org']) assert.throws(()=>link(s));
  assert.throws(()=>snapshot({items:[{...event,title:'test@example.org'}]},feed,now));
});
test('timezone boundaries',()=>{
  const e={...event,deadline:'2026-12-14',timezone:'Asia/Shanghai'};
  assert.equal(state(e,now),'check');
  assert.equal(state({...e,deadlineAt:'2026-12-14T00:00:00Z'},now),'closed');
  assert.equal(state({...e,deadlineAt:'2026-12-14T00:00:01Z'},now),'open');
});
test('CSV formula and quote escaping',()=>{
  for(const s of ['  =1','+1','-2','@1','\tH'])assert(csvCell(s).startsWith("\"'"));
  assert.equal(csvCell('a"b'),'"a""b"');
});
test('ICS all-day, exact instants and UTF-8 line folding',()=>{
  const e={...event,title:'秋日'.repeat(80),deadlineAt:'2026-12-18T16:00:00.000Z'};
  const s=calendar([e],new Date(now).toISOString());
  assert.match(s,/DTSTART:20261218T160000Z/);
  assert.match(s,/DTSTART;VALUE=DATE:20261227/);
  assert(s.split('\r\n').every(v=>Buffer.byteLength(v)<=75));
  assert(s.replaceAll('\r\n ','').includes(e.title));
});
test('bad upstream preserves last snapshot',async()=>{
  const dir=await mkdtemp(join(fileURLToPath(new URL('../',import.meta.url)),'.test-'));
  try{
    await refresh(dir,s=>s==='catalog.json'?local:feed,now);
    const read=()=>readFile(join(dir,'data/events.json'),'utf8');
    const original=await read();
    await assert.rejects(refresh(dir,s=>s==='catalog.json'?local:{...feed,sources:[]},now));
    await assert.rejects(refresh(dir,s=>s==='catalog.json'?local:{...feed,updatedAt:new Date(now-1000).toISOString()},now));
    assert.equal(await read(),original);
  }finally{await rm(dir,{recursive:true,force:true})}
});
