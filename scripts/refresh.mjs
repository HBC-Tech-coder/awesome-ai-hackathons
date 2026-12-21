import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rename, writeFile, readFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, join } from 'node:path';
import { snapshot, calendar, csv, site } from './events.mjs';
import { page } from './readme.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const required=['catalog.json','data/feed.json'];
async function request(name) {
  assert(required.includes(name));
  const response=await fetch(site+name,{signal:AbortSignal.timeout(25000),redirect:'error',headers:{'accept':'application/json'}});
  assert(response.ok && response.headers.get('content-type')?.startsWith('application/json'),'Invalid event feed response');
  const parts=[]; let size=0;
  for await (const chunk of response.body){
    size+=chunk.byteLength;assert(size<=4*1024*1024,'Unexpected feed size');
    parts.push(chunk);
  }
  return JSON.parse(Buffer.concat(parts).toString('utf8').replace(/^\uFEFF/,''));
}
// Keep the checked listings available between the GitHub and web releases.
// Once published, the web catalog owns all subsequent edits and removals.
export function includeVerified(local,feed,edition){
  if(!edition || local.verifiedEdition>=edition.date)return local;
  assert(/^\d{4}-\d{2}-\d{2}$/.test(edition.date) && edition.items.length);
  const published=new Map(local.items.map(e=>[e.id,e]));
  const live=new Set([...published.keys(),...feed.items.map(e=>e.id)]);
  const translations={...local.en};
  for(const row of edition.items){
    const old=published.get(row.id);
    if(old && (!row.replaces || old.verifiedOn>=edition.date))continue;
    published.set(row.id,{...row,summary:'',directLink:!live.has(row.id)});
    delete translations[row.id];
  }
  return {...local,items:[...published.values()],en:translations};
}
export function generate(local,feed,now,edition){
  const events=snapshot(includeVerified(local,feed,edition),feed,now);
  const asOf=new Date(now).toISOString().slice(0,16)+':00Z';
  const feedUpdatedAt=new Date(feed.updatedAt).toISOString();
  const data={asOf,feedUpdatedAt,events};
  return new Map([
    ['README.md',page(data)],['README.en.md',page(data,true)],
    ['data/events.json',JSON.stringify(data,null,2)+'\n'],
    ['data/events.csv',csv(events)],['data/events.ics',calendar(events,data.asOf)]
  ]);
}
export async function refresh(directory=root,get=request,now=Date.now(),edition){
  const [local,feed]=await Promise.all(required.map(get));
  if(edition===undefined && get===request){
    edition=JSON.parse(await readFile(join(directory,'data/verified-20261221.json'),'utf8'));
  }
  const files=generate(local,feed,now,edition);
  const current=JSON.parse(files.get('data/events.json'));
  const prior=await readFile(join(directory,'data/events.json'),'utf8').catch(err=>{if(err.code!=='ENOENT')throw err});
  if(prior){
    const old=JSON.parse(prior);
    assert(current.feedUpdatedAt>=old.feedUpdatedAt,'Feed timestamp moved backwards');
    assert(current.events.length>=old.events.length*0.6,'Large drop in event count. Review the upstream lists.');
  }
  await mkdir(join(directory,'data'),{recursive:true});
  const stage=await mkdtemp(join(directory,'.snapshot-'));
  try{
    await mkdir(join(stage,'data'));
    for(const [file,contents] of files)await writeFile(join(stage,file),contents,'utf8');
    for(const file of files.keys())await rename(join(stage,file),join(directory,file));
  } finally {await rm(stage,{recursive:true,force:true})}
  console.log(current.events.length+' events · '+current.asOf);
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1]))await refresh();
