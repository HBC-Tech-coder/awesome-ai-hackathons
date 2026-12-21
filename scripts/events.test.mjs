import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, rm, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {snapshot,link,csvCell,calendar,state} from './events.mjs';
import {refresh,includeVerified} from './refresh.mjs';
const now=Date.parse('2026-12-14T00:00:00Z');
const event={id:'demo-id',type:'hackathon',mode:'online',title:'Example',url:'https://example.org/event',deadline:'2026-12-18',start:'2026-12-27',summary:'Excluded'};
const local={items:[event]};
const feed={items:[event],sources:['hc','gtm','cal'].map(id=>({id,status:'ok'})),updatedAt:new Date(now).toISOString()};
test('reviewed listings persist on refresh and yield to a published edition',()=>{
  const extra={...event,id:'new-item',title:'New',url:'https://example.org/second'};
  const batch={date:'2026-12-21',items:[extra,{...event,replaces:true,deadline:''}]};
  const staged=includeVerified(local,feed,batch);
  const result=snapshot(staged,feed,now);
  assert.equal(result.length,2);
  assert.equal(result.find(e=>e.id===extra.id).calendar,extra.url);
  assert.equal(result.find(e=>e.id===event.id).status,'check');
  assert.equal(snapshot(includeVerified(staged,feed,batch),feed,now).length,2);
  const live={...local,verifiedEdition:batch.date};
  assert.equal(includeVerified(live,feed,batch),live);
  const newer={items:[{...event,verifiedOn:'2026-12-22'}]};
  assert.equal(includeVerified(newer,feed,batch).items[0].deadline,event.deadline);
});
test('duplicate removal and public fields',()=>{
  const result=snapshot(local,feed,now);
  assert.equal(result.length,1);
  assert.equal(result[0].status,'open');
  assert(!('summary' in result[0]));
});
test('verified batch has unique IDs, valid times, public links and no submission cutoffs in registration fields',async()=>{
  const batch=JSON.parse(await readFile(new URL('../data/verified-20261221.json',import.meta.url),'utf8'));
  const records=snapshot(includeVerified(local,feed,batch),feed,now);
  assert.equal(records.length,batch.items.length+1);
  assert.equal(records.find(e=>e.id==='build-on-sglang-hackathon-2027').deadlineAt,'2027-01-04T16:00:00.000Z');
  assert.equal(records.find(e=>e.id==='rokid-spatial-joy-2026').deadline,'');
  assert.equal(records.find(e=>e.id==='gtm-737e0e335e74cc').deadline,'');
  for(const id of ['iris-5-sign-speak-hackathon-2026','gtm-e2e23c21471f55']){
    const event=records.find(e=>e.id===id);
    const cutoff=Date.parse(event.deadlineAt);
    assert.equal(state(event,cutoff-1),'open');
    assert.equal(state(event,cutoff),'closed');
  }
  assert(records.every(e=>e.titleEn && (!e.end || !e.start || e.start<=e.end)));
  assert(records.every(e=>!e.url.includes('hack123.henryht.sh')));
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
