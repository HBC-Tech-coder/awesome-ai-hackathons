import assert from "node:assert/strict";
import { isIP } from "node:net";

export const site = 'https://ourart.ai/hackathons/';
export const repository = 'https://github.com/HBC-Tech-coder/awesome-ai-hackathons';
export const subscription = 'https://raw.githubusercontent.com/HBC-Tech-coder/awesome-ai-hackathons/main/data/events.ics';

// The editorial corrections in the public calendar's merge() take precedence over raw feeds.
// Use only literal data here. No code is ever fetched from a feed.
const corrections = {
  'gtm-77931dfc794124': { deadline:'', deadlineAt:'' },
  'gtm-e75fa0974d1b83': { start:'2026-11-16' },
  'gtm-23d65212fb3cfd': { deadline:'2027-01-12', deadlineAt:'2027-01-12T19:00:00Z' },
  'gtm-e2e23c21471f55': { deadline:'2027-01-26', deadlineAt:'2027-01-26T01:00:00Z' }
};
const places = {
  '中国':'China','线上':'Online','待公布':'TBA','多地':'Multiple cities','昆明':'Kunming',
  '盐城':'Yancheng','宁波':'Ningbo','吉林省':'Jilin','张家港':'Zhangjiagang','青岛':'Qingdao',
  '成都':'Chengdu','东莞':'Dongguan','上海':'Shanghai','珠海':'Zhuhai','长沙':'Changsha',
  '北京':'Beijing','香港':'Hong Kong','东京':'Tokyo','华沙':'Warsaw','巴黎':'Paris',
  '伊塔哈里':'Itahari','森尼韦尔':'Sunnyvale','旧金山':'San Francisco','库比蒂诺':'Cupertino',
  '费城':'Philadelphia','拉合尔':'Lahore','河内':'Hanoi','旧金山湾区':'San Francisco Bay Area',
  '圣何塞':'San Jose','全球':'Worldwide','日本':'Japan','波兰':'Poland','法国':'France',
  '尼泊尔':'Nepal','美国':'US','巴基斯坦':'Pakistan','越南':'Vietnam'
};
const clean = (v,limit=260) => {
  assert(typeof v === 'string' && v.length<=limit && !/[\u0000-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069]|https?:\/\/|[\w.+-]+@[\w-]+\.|[A-Za-z]:\\/.test(v),'Unexpected text in an event');
  return v.trim();
};
export function link(v){
  assert(typeof v==='string' && /^https:\/\//.test(v) && v.length<=1500,'Expected a public HTTPS link');
  const u=new URL(v);
  assert(!u.username&&!u.password&&!u.port&&u.hostname.includes('.')&&!isIP(u.hostname)&&!u.hostname.includes(':')&&!/\.(localhost|local|internal|invalid|test|example|lan|home)$/.test(u.hostname),'Invalid public host');
  assert(!/[\s<>\\\[\]\x00-\x1f\x7f]|(?:token|secret|key|email|signature|session|password|oauth|cookie|invite|access_token)=/i.test(decodeURIComponent(v)),'Unsafe URL');
  return u.href.replace(/\(/g,'%28').replace(/\)/g,'%29').replace(/\|/g,'%7C');
}
const day = (value) => {
  if(value==null||value==='')return '';
  assert(typeof value==='string'&&/^20\d\d-\d\d-\d\d$/.test(value)&&new Date(value).toISOString().slice(0,10)===value,'Invalid date');
  return value;
};
const dayIn=(zone,time)=>new Intl.DateTimeFormat('sv-SE',{timeZone:zone,day:'2-digit',month:'2-digit',year:'numeric'}).format(time);
export function state(e,now){
  const today=dayIn(e.deadlineAt?'UTC':e.timezone,now);
  if (e.closed || (e.deadlineAt?now>=Date.parse(e.deadlineAt):e.deadline && e.deadline<today) || (e.end&&e.end<today))return 'closed';
  if(e.opens && e.opens>today)return 'later';
  if(e.unconfirmed||e.tentative||(e.deadline===today&&!e.deadlineAt))return 'check';
  return e.deadline||e.rolling ? 'open':'check';
}
export function snapshot(local,feed,now){
  assert(Array.isArray(local.items)&&Array.isArray(feed.items)&&local.items.length&&feed.items.length,'Missing calendar data');
  assert(local.items.length+feed.items.length<=2000,'Unexpected calendar size');
  assert(Array.isArray(feed.sources)&&['hc','gtm','cal'].every(id=>feed.sources.some(r=>r.id===id && r.status==='ok'))&&feed.sources.every(r=>r.status==='ok'),'One or more upstreams unavailable');
  const seen=new Set(),events=[];
  for(const rec of [...local.items,...feed.items]){
    assert(typeof rec?.id==='string' && /^[a-z0-9-]{2,100}$/.test(rec.id),'Invalid event ID');
    const v={...rec,...corrections[rec.id]};
    if(corrections[rec.id]?.deadlineAt)v.apply=rec.url;
    assert(typeof v.summary==='string'&&['hackathon','startup','opc'].includes(v.type)&&['offline','online','hybrid'].includes(v.mode),'Invalid event shape');
    const title=clean(v.title), url=link(v.url), key=url.replace(/\/$/,'')+'#'+title.toLowerCase();
    assert(title,'Missing title');
    if(seen.has(v.id)||seen.has(key))continue;
    seen.add(v.id); seen.add(key);
    const translated=local.en?.[v.id]||{};
    const city=clean(v.city||''),region=clean(v.region||'');
    const e={
      id:v.id,title,titleEn:clean(translated.titleEn||v.titleEn||title),type:v.type,
      opc:v.type==='opc'||/\bOPC\b/i.test(title),mode:v.mode,
      city,cityEn:clean(translated.cityEn||v.cityEn||places[city]||city),
      region,regionEn:clean(translated.regionEn||v.regionEn||places[region]||region),opens:day(v.opens),
      deadline:day(v.deadline),start:day(v.start),end:day(v.end),
      timezone:clean(v.timezone||'Asia/Shanghai',64),
      deadlineAt:'',rolling:v.rolling===true,tentative:v.tentative===true,
      unconfirmed:v.unconfirmed===true,closed:v.closed===true,
      url,apply:v.apply?link(v.apply):'',sourceUrl:v.sourceUrl?link(v.sourceUrl):url,
      calendar:v.directLink===true?url:site+'#event/'+v.id
    };
    if(v.deadlineAt){
      assert(e.deadline && typeof v.deadlineAt==='string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,3})?Z$/.test(v.deadlineAt),'Invalid deadline instant');
      e.deadlineAt=new Date(v.deadlineAt).toISOString();
      e.timezone='UTC';
    }else if(v.deadlineTime){
      const offset={'Asia/Shanghai':'+08:00','Asia/Tokyo':'+09:00','Europe/Paris':'+01:00'}[e.timezone];
      assert(offset&&e.deadline&&/^([01]\d|2[0-3]):[0-5]\d$/.test(v.deadlineTime),'Invalid local time');
      const instant=new Date(e.deadline+'T'+v.deadlineTime+offset);
      const localTime=new Intl.DateTimeFormat('en-GB',{timeZone:e.timezone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(instant);
      assert(localTime===v.deadlineTime,'Offset changed. Verify local rules before refresh.');
      e.deadlineAt=instant.toISOString();
    }
    e.status=state(e,now);
    events.push(e);
  }
  const ranks={open:0,later:1,check:2,closed:3};
  const sortKey=e=>[ranks[e.status],e.deadlineAt||e.deadline||'9999',e.start||'9999',e.id].join('/');
  events.sort((a,b)=>sortKey(a)<sortKey(b)?-1:1);
  return events;
}

export const csvCell=value=>{
  let s=String(value);
  if(/^[=+\-@\t\r\n＝＋－＠]/.test(s.trimStart())||/^[\t\r\n]/.test(s))s="'"+s;
  return '"'+s.replaceAll('"','""')+'"';
};
export function csv(events){
  const keys=Object.keys(events[0]);
  return '\ufeff'+[keys,...events.map(e=>keys.map(k=>e[k]))].map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';
}
export function fold(line){
  let bytes=0,s='';
  for(const ch of line){
    const len=Buffer.byteLength(ch);
    if(bytes+len>75){s+='\r\n ';bytes=1;}
    bytes+=len;s+=ch;
  }
  return s;
}
const ical = s=>String(s).replaceAll('\\','\\\\').replace(/\r?\n/g,'\\n').replace(/[;,]/g,ch=>'\\'+ch);
const compact = s=>s.replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z');
export function calendar(events,asOf){
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//OurArt//Awesome AI Hackathons//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:OurArt · Hackathons'];
  for(const e of events){
    if(e.status==='closed')continue;
    for(const [field,label]of [['deadline','报名截止 / Apply by'],['start','开赛 / Starts']]){
      if(!e[field]||(field==='start'&&e[field]<dayIn('Asia/Shanghai',Date.parse(asOf))))continue;
      const exact=field==='deadline'&&e.deadlineAt;
      const nextDay=new Date(Date.parse(e[field])+86400000).toISOString().slice(0,10);
      lines.push('BEGIN:VEVENT','UID:'+e.id+'-'+field+'@ourart.ai','DTSTAMP:'+compact(asOf),
        'SUMMARY:'+ical((e.unconfirmed||e.tentative?'[待核 / Check] ':'')+label+' · '+e.title),
        ...(exact?['DTSTART:'+compact(exact)]:['DTSTART;VALUE=DATE:'+compact(e[field]),'DTEND;VALUE=DATE:'+compact(nextDay)]),
        'DESCRIPTION:'+ical(e.calendar===e.url?e.url:e.calendar+'\n'+e.url),'URL:'+e.calendar,'TRANSP:TRANSPARENT','END:VEVENT');
    }
  }
  return [...lines,'END:VCALENDAR',''].map(fold).join('\r\n');
}
