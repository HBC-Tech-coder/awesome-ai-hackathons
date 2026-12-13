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
export function generate(local,feed,now){
  const events=snapshot(local,feed,now);
  const asOf=new Date(now).toISOString().slice(0,16)+':00Z';
  const feedUpdatedAt=new Date(feed.updatedAt).toISOString();
  const data={asOf,feedUpdatedAt,events};
  return new Map([
    ['README.md',page(data)],['README.en.md',page(data,true)],
    ['data/events.json',JSON.stringify(data,null,2)+'\n'],
    ['data/events.csv',csv(events)],['data/events.ics',calendar(events,data.asOf)]
  ]);
}
export async function refresh(directory=root,get=request,now=Date.now()){
  const [local,feed]=await Promise.all(required.map(get));
  const files=generate(local,feed,now);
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
