import { site, subscription } from './events.mjs';

const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('|','&#124;').replace(/[\[\]*_~\x60\\!]/g,c=>'\\'+c);
const statuses=['open','later','check','closed'];
export function page(snapshot,en=false){
  const t=(a,b)=>en?b:a;
  const rows=snapshot.events;
  const labels={
    open:t('报名期内','Within registration dates'),later:t('尚未开始报名','Registration starts later'),
    check:t('请核对报名时间','Check dates with the organiser'),closed:t('已截止或已结束','Closed or finished'),
    hackathon:t('黑客松','Hackathon'),startup:t('创业赛','Startup'),opc:'OPC',
    online:t('线上','Online'),offline:t('线下','In person'),hybrid:t('混合','Hybrid')
  };
  const date=e=>e.deadlineAt?e.deadlineAt.slice(0,16).replace('T',' ')+' UTC':e.deadline||(e.rolling?t('滚动','Rolling'):'—');
  const a=(text,url)=>'['+text+']('+url+')';
  const main=en?site+'?lang=en':site;
  const filter=query=>main+(en?'&':'?')+query;
  const line=e=>{
    const link=en && e.calendar!==e.url?main+'#event/'+e.id:e.calendar;
    const loc=t(e.city,e.cityEn),region=t(e.region,e.regionEn);
    const info=[labels[e.type],e.opc&&e.type!=='opc'?'OPC':'',labels[e.mode],...(e.mode==='online'?[]:[loc,region])].filter(Boolean).map(escape);
    const links=[a(t('公告','Listing'),e.url)];
    if(e.status!=='closed'&&e.apply){
      if(e.apply===e.url)links[0]=a(t('公告与报名','Listing & application'),e.url);
      else links.push(a(t('报名','Apply'),e.apply));
    }
    if(e.sourceUrl!==e.url && e.sourceUrl!==e.apply)links.push(a(t('来源','Source'),e.sourceUrl));
    return '| '+[a(escape(t(e.title,e.titleEn)),link),info.join(' · '),date(e),e.start||'—',links.join(' · ')].join(' | ')+' |';
  };
  const lines=[
    '# Awesome AI Hackathons · 黑客松日历','',
    t('[English](README.en.md)','[简体中文](README.md)')+' · '+a(t('打开互动日历','Interactive calendar'),main)+' · '+a(t('报名期内','Open dates'),filter('period=open'))+' · '+a(t('七天内截止','Due in 7 days'),filter('period=week'))+' · '+a('OPC',filter('kind=opc'))+' · '+a(t('创业比赛','Startup contests'),filter('kind=startup')),'',
    t('从国内外黑客松、创业比赛和一人公司（OPC）活动里挑一场。点赛事名看日历详情或主办方原页。想研究往届赛题，可以直接翻到已截止或已结束的活动。','Find hackathons, startup contests and solo founder events (OPC) in China and around the world. Select a title to open the calendar or original listing. Browse closed events for previous challenges.'),'',
    '**'+rows.length+t(' 场活动',' events')+' · '+rows.filter(x=>x.status==='open').length+t(' 场在报名期',' within registration dates')+' · '+rows.filter(x=>x.mode==='online').length+t(' 场线上',' online')+'**　'+ t('快照 ','Snapshot ')+snapshot.asOf.slice(0,16).replace('T',' ')+' UTC','',
    '[JSON](data/events.json) · [CSV](data/events.csv) · '+a(t('下载日历','Download calendar'),'data/events.ics')+' · '+a(t('订阅地址','Calendar subscription URL'),subscription)+' · '+a(t('推荐赛事或纠错','Suggest or correct an event'),'CONTRIBUTING.md'),'',
    t('将订阅地址粘贴到日历应用的“通过网址订阅”。有具体时刻的截止时间按 UTC 保存，日历应用可换算到当地时间。只公布日期的项目为全天提醒。报名截止与作品交件截止分开，缺失的报名日期显示为 —。截止当天没有具体时间的场次列入待核对。报名资格、名额与最终日期请以主办方为准。','Paste the subscription URL into a calendar app. Exact registration cutoffs use UTC and convert to your local time. Date-only reminders span the calendar day. A dash indicates an unknown date. Submission deadlines do not substitute for registration dates. On a date-only cutoff day, verify the time. Confirm eligibility, capacity and final dates with the organiser.'),'',
    '## '+t('用一个 Skill 准备报名','Prepare with one Skill'),'',
    t('安装 [CoSpark Creator](https://ourart.ai/market/start.html) 0.9.0 或后续兼容版，或把 [官网 AI 说明](https://ourart.ai/llms.txt) 交给你的 AI。游戏发布、产品展示、AIstory 制作与黑客松填表共用一份 Skill。可直接这样说。','Install [CoSpark Creator](https://ourart.ai/market/start.html) 0.9.0 or a compatible later version, or give your AI the [official instructions](https://ourart.ai/llms.txt). The same Skill covers game publishing, product showcases, AIstory and form assistance. Try this request.'),'',
    '> '+t('找本月还在报名的线上黑客松，核对我的项目是否符合条件。用我选定的公开作品链接和报名资料预填我指定的表单，留给我检查和提交。','Find online hackathons accepting entries this month. Check eligibility for my project. Use my chosen public project URL and profile to prefill the form I select. Leave final review and submission to me.'),'',
    '~~~sh','python .agents/skills/cospark-creator/scripts/hackathon.py list --open','python .agents/skills/cospark-creator/scripts/hackathon.py show '+(rows.find(e=>e.status==='open')||rows[0]).id,'~~~','',
    t('在安装 Skill 的项目里运行。先准备仓库外的私有目录，补全报名人和项目资料，再用选定赛事的 ID 预览。','Run these commands in the project with the Skill installed. Create a private folder outside the repository, complete your profile and project files and use the selected event ID for the preview.'),'',
    '~~~sh',
    'python .agents/skills/cospark-creator/scripts/hackathon.py init --out ../private/person.json',
    'python .agents/skills/cospark-creator/scripts/hackathon.py fill '+(rows.find(e=>e.status==='open'&&e.apply)||rows[0]).id+' --profile ../private/person.json --project ../private/project.json --fields name email project summary',
    '~~~','',
    t('填表命令默认预览。指定 --execute 并核对目标后才写入表单，提交由报名人完成。个人资料请保存在仓库外，勿在 Issue、PR 或评论粘贴报名信息。','The fill command previews by default. Only use --execute after checking the target. Review and submit the form yourself. Keep profiles outside the repository and personal information out of issues, pull requests and comments.'),''
  ];
  for(const status of statuses){
    const list=rows.filter(e=>e.status===status);
    if(!list.length)continue;
    lines.push('## '+labels[status]+' · '+list.length,'',t('| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |','| Event | Format & location | Registration cutoff | Starts | Links |'),'| --- | --- | --- | --- | --- |',...list.map(line),'');
  }
  lines.push('## '+t('数据与刷新','Data and refresh'),'',
    t('我们从[黑123](https://hack123.henryht.sh/team)发现活动，回到赛事官网、主办方公告和报名页核对。可查阅[本批核对的公开字段](data/verified-20261221.json)。未公布报名日期的场次留空，部分往期活动按主办方公布的作品提交期列出。','[Hack123](https://hack123.henryht.sh/team) provided leads for this [batch of public event facts](data/verified-20261221.json). We checked event sites, announcements and registration pages. Missing registration dates remain blank. Some archived events use the submission window as their event dates.'),'',
    t('数据来自 OurArt 的[编辑目录](https://ourart.ai/hackathons/catalog.json)及[公开聚合源](https://ourart.ai/hackathons/data/feed.json)。聚合源包括 [Hack Club](https://hackathons.hackclub.com/)、[GTM Hackathons](https://gtmhackathons.com/) 与 [Hackalendar](https://hackalendar.com/)。项目只收录公开赛事事实和链接。赛事名称与资料归各主办方所有。','The OurArt [curated directory](https://ourart.ai/hackathons/catalog.json) and [public feed](https://ourart.ai/hackathons/data/feed.json) include [Hack Club](https://hackathons.hackclub.com/), [GTM Hackathons](https://gtmhackathons.com/) and [Hackalendar](https://hackalendar.com/). Only public event facts and links are indexed. Event materials belong to their respective owners.'),'',
    t('GitHub Actions 计划每六小时同步一次。数据源失败或校验未通过时保留最近一次成功快照。用 Node.js 24 在仓库根目录运行以下命令即可复现。第二个命令会联网更新目录。','A GitHub Actions workflow is scheduled every six hours. Failed sources or invalid input leave the last good snapshot in place. Run the following with Node.js 24 at the repository root. The second command fetches current data.'),'',
    '~~~sh','node --test scripts/events.test.mjs','node scripts/refresh.mjs','~~~','');
  return lines.join('\n');
}
