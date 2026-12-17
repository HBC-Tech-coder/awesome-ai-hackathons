# Awesome AI Hackathons · 黑客松日历

[English](README.en.md) · [打开互动日历](https://ourart.ai/hackathons/) · [报名期内](https://ourart.ai/hackathons/?period=open) · [七天内截止](https://ourart.ai/hackathons/?period=week) · [OPC](https://ourart.ai/hackathons/?kind=opc) · [创业比赛](https://ourart.ai/hackathons/?kind=startup)

从国内外黑客松、创业比赛和一人公司（OPC）活动里挑一场。点赛事名看日历详情，点报名链接核对主办方要求。部分赛事欢迎 AI 项目，也有面向更广泛开发者的活动。

**47 场活动 · 15 场在报名期 · 18 场线上**　快照 2026-12-17 19:24 UTC

[JSON](data/events.json) · [CSV](data/events.csv) · [下载日历](data/events.ics) · [订阅地址](https://raw.githubusercontent.com/HBC-Tech-coder/awesome-ai-hackathons/main/data/events.ics) · [推荐赛事或纠错](CONTRIBUTING.md)

将订阅地址粘贴到日历应用的“通过网址订阅”。有具体时刻的截止时间按 UTC 保存，日历应用可换算到当地时间。只公布日期的项目为全天提醒。报名截止与作品交件截止分开，缺失的报名日期显示为 —。截止当天没有具体时间的场次列入待核对。报名资格、名额与最终日期请以主办方为准。

## 用一个 Skill 准备报名

安装 [CoSpark Creator](https://ourart.ai/market/start.html) 0.9.0 或后续兼容版，或把 [官网 AI 说明](https://ourart.ai/llms.txt) 交给你的 AI。游戏发布、产品展示、AIstory 制作与黑客松填表共用一份 Skill。可直接这样说。

> 找本月还在报名的线上黑客松，核对我的项目是否符合条件。用我选定的公开作品链接和报名资料预填我指定的表单，留给我检查和提交。

~~~sh
python .agents/skills/cospark-creator/scripts/hackathon.py list --open
python .agents/skills/cospark-creator/scripts/hackathon.py show tokyo-sushi-tech-2027
~~~

在安装 Skill 的项目里运行。先准备仓库外的私有目录，补全报名人和项目资料，再用选定赛事的 ID 预览。

~~~sh
python .agents/skills/cospark-creator/scripts/hackathon.py init --out ../private/person.json
python .agents/skills/cospark-creator/scripts/hackathon.py fill tokyo-sushi-tech-2027 --profile ../private/person.json --project ../private/project.json --fields name email project summary
~~~

填表命令默认预览。指定 --execute 并核对目标后才写入表单，提交由报名人完成。个人资料请保存在仓库外，勿在 Issue、PR 或评论粘贴报名信息。

## 报名期内 · 15

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [SusHi Tech Tokyo 2027 创业路演](https://ourart.ai/hackathons/#event/tokyo-sushi-tech-2027) | 创业赛 · 线下 · 东京 · 日本 | 2026-12-18 08:00 UTC | 2027-05-20 | [公告](https://sushitech-startup.metro.tokyo.lg.jp/en/recruiting-pitch/) · [报名](https://sushi-tech-tokyo.agorize.com/en/challenges/sushi-tech-challenge-2027) |
| [官鸥黑客松暨 OPC 年度盛典](https://ourart.ai/hackathons/#event/guanu-hack-2026) | 黑客松 · OPC · 混合 · 昆明 · 中国 | 2026-12-18 15:59 UTC | 2026-12-27 | [公告](https://hackathon.sparko.cn/) · [报名](https://hackathon.sparko.cn/register) |
| [香港 IoT 数据黑客松 2027](https://ourart.ai/hackathons/#event/hk-iot-data-27) | 黑客松 · 线下 · 香港 · 中国 | 2026-12-20 15:59 UTC | 2027-03-20 | [公告](https://ec.hkust.edu.hk/events/iot-data-hackathon-2027) · [报名](https://www.gs1hk.org/iotdatahackathon) |
| [Dark Factory Hackathon](https://ourart.ai/hackathons/#event/gtm-47c9ccccc91825) | 黑客松 · 线上 | 2026-12-21 17:00 UTC | 2026-12-14 | [公告与报名](https://starfieldlabs.ai/ai-hackathons/dark-factory-hackathon) · [来源](https://gtmhackathons.com/) |
| [Codegeist 2026: Build with context. Ship with confidence.](https://ourart.ai/hackathons/#event/gtm-737e0e335e74cc) | 黑客松 · 线上 | 2026-12-22 20:00 UTC | 2026-10-27 | [公告与报名](https://codegeist2026.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [TRAE AI 全国大学生创造力大赛](https://ourart.ai/hackathons/#event/trae-campus-2026) | 黑客松 · 混合 · 待公布 · 中国 | 2026-12-25 | — | [公告与报名](https://forum.trae.cn/t/topic/604504) |
| [逐梦吉林·智创未来创业大赛](https://ourart.ai/hackathons/#event/jilin-youth-2026) | 创业赛 · 混合 · 吉林省 · 中国 | 2026-12-31 | — | [公告与报名](https://hrss.jl.gov.cn/gg/202612/t20261207_9757888.html) |
| [CCF 算法能力大赛 · 创业赛道第二轮](https://ourart.ai/hackathons/#event/ningbo-cacc-r2) | 创业赛 · 线上 | 2026-12-31 01:00 UTC | — | [公告](https://www.ccf.org.cn/Media_list/cacc/2026-11-16/949272.shtml) · [报名](https://cacc.ccf.org.cn/#/home) |
| [AI Community Days · 应用与智能体](https://ourart.ai/hackathons/#event/aicd-app-agent-27) | 黑客松 · 线上 | 2027-01-05 22:59 UTC | 2027-01-16 | [公告与报名](https://aicommunitydays.ai/hackathon) |
| [开放引力 OPC 先锋挑战赛 · 盐城站](https://ourart.ai/hackathons/#event/yan-opc-2027) | OPC · 混合 · 盐城 · 中国 | 2027-01-08 10:00 UTC | 2027-01-23 | [公告与报名](https://opencsg.com/academy/hackathon/b71a9b25-cd68-4632-bc0b-22833e18517a) |
| [Cloud9 x JetBrains: Sky's The Limit Hackathon 2026](https://ourart.ai/hackathons/#event/gtm-23d65212fb3cfd) | 黑客松 · 线上 | 2027-01-12 19:00 UTC | 2026-11-17 | [公告与报名](https://cloud9.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [第二十届全国大学生软件创新大赛](https://ourart.ai/hackathons/#event/swcontest-20) | 黑客松 · 混合 · 东莞 · 中国 | 2027-01-15 10:00 UTC | 2027-05-22 | [公告](https://staticfile.eduplus.net/athena/richText/9ed9abcb41cc4cbda5351373a43fa9d1.pdf) · [报名](https://www.swcontest.com.cn/) |
| [第十七届全国大学生电子商务三创赛](https://ourart.ai/hackathons/#event/ecommerce-17) | 创业赛 · 混合 · 多地 · 中国 | 2027-01-20 | 2027-03-01 | [公告](https://jwc.sues.edu.cn/9a/bc/c9830a301756/page.htm) · [报名](https://www.3chuang.net/) |
| [Twilio Voice AI Hackathon](https://ourart.ai/hackathons/#event/gtm-e2e23c21471f55) | 黑客松 · 线上 | 2027-01-26 01:00 UTC | 2026-12-01 | [公告与报名](https://twilio.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [Spatial Joy 2026 · Rokid 全球开发大赛](https://ourart.ai/hackathons/#event/rokid-spatial-joy-2026) | 黑客松 · 混合 · 待公布 · 中国 | 2027-01-28 | — | [公告与报名](https://spatialjoy.rokid.com/2026) |

## 请核对报名时间 · 26

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [上海 OPC 超级个体创新创业大赛](https://ourart.ai/hackathons/#event/shanghai-opc-2027) | OPC · 混合 · 上海 · 中国 | 2027-01-10 | — | [公告](https://www.huodongxing.com/event/7890144898100) |
| [HICOOL 2027 全球创业大赛](https://ourart.ai/hackathons/#event/hicool-beijing-27) | 创业赛 · 混合 · 北京 · 中国 | 2027-03-31 | — | [公告与报名](https://www.hicool.com/web/#/match2027) |
| [ContextCon: Remember Everything](https://ourart.ai/hackathons/#event/gtm-0a431a9ee89c8c) | 黑客松 · 线上 | — | 2026-11-07 | [公告](https://www.hackerearth.com/lp/challenges/contextcon) · [来源](https://gtmhackathons.com/) |
| [Open Agentic Web Challenge](https://ourart.ai/hackathons/#event/gtm-e1f872b4de4291) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://cognizant-agenticweb.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [AI Agents for Founders Challenge — HETIC 2026](https://ourart.ai/hackathons/#event/gtm-e75fa0974d1b83) | 黑客松 · 线上 | — | 2026-11-16 | [公告](https://ai-agents-founders-hetic-26.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [Zyrelyx Global AI Hackathon](https://ourart.ai/hackathons/#event/gtm-629f8fb906985f) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://zyrelyx-global-ai-hackathon.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [AGENTRA 2K26](https://ourart.ai/hackathons/#event/gtm-f19e6c26780d94) | 黑客松 · 线上 | — | 2026-12-04 | [公告](https://agentra-2k26.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [Syntax Hacks 2026](https://ourart.ai/hackathons/#event/hc-1da5d715e2b8da) | 黑客松 · 线上 | — | 2026-12-14 | [公告](https://www.syntaxhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [AI 入企黑客松 · 永联实业专场](https://ourart.ai/hackathons/#event/suzhou-yonglian-ai) | 黑客松 · 线下 · 张家港 · 中国 | — | 2026-12-16 | [公告](https://apply.orionsheep.com/yl/) · [报名](https://apply.orionsheep.com/signup.html) |
| [HackFlows S1 · 青岛纺织谷](https://ourart.ai/hackathons/#event/hackflows-s1) | 黑客松 · 线下 · 青岛 · 中国 | — | 2026-12-18 | [公告](https://hackflows.cn/zh-CN) · [报名](https://hackflows.cn/zh-CN/apply) |
| [Codex for GTM Engineering Hackathon - Warsaw](https://ourart.ai/hackathons/#event/gtm-77931dfc794124) | 黑客松 · 线下 · 华沙 · 波兰 | — | 2026-12-19 | [公告与报名](https://luma.com/codex-gtm-warsaw) · [来源](https://gtmhackathons.com/) |
| [Cosmo Hacks](https://ourart.ai/hackathons/#event/hc-7aaad472e4f173) | 黑客松 · 线上 | — | 2026-12-19 | [公告](https://www.cosmohacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [Godawari Hacks 2.0](https://ourart.ai/hackathons/#event/hc-79e9fd17a7c2b6) | 黑客松 · 线下 · 伊塔哈里 · 尼泊尔 | — | 2026-12-26 | [公告](https://hack.godawari.edu.np/) · [来源](https://hackathons.hackclub.com/) |
| [checkpoint 1 — games for good](https://ourart.ai/hackathons/#event/hc-1e7f9be1902e21) | 黑客松 · 线上 | — | 2027-01-08 | [公告](https://checkpointhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [Generathon #5 · New Year, New You](https://ourart.ai/hackathons/#event/cal-6735f977f6c5d2) | 黑客松 · 线下 · 巴黎 · 法国 | — | 2027-01-09 | [公告](https://hackalendar.com/e/generathon-new-year-new-you-paris-2027) · [报名](https://lu.ma/rixify8p) · [来源](https://hackalendar.com/) |
| [Beyond the Prompt 2027](https://ourart.ai/hackathons/#event/fundex-prompt-27) | 黑客松 · 线上 | — | 2027-01-23 | [公告](https://www.fundexglobal.vc/hackathon/rules) · [报名](https://www.fundexglobal.vc/hackathon/register) |
| [Mango Hacks](https://ourart.ai/hackathons/#event/hc-1ff3712060659f) | 黑客松 · 线上 | — | 2027-01-23 | [公告](https://mangohacks.ecily.org/) · [来源](https://hackathons.hackclub.com/) |
| [Sentinel Hacks](https://ourart.ai/hackathons/#event/hc-ac39eac3f1b2fa) | 黑客松 · 线下 · 森尼韦尔 · 美国 | — | 2027-01-23 | [公告](https://www.sentinelhacks.tech/) · [来源](https://hackathons.hackclub.com/) |
| [Earth Hacks 2027](https://ourart.ai/hackathons/#event/hc-b34fda3401eaf4) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-23 | [公告](https://earthhacks.dev/) · [来源](https://hackathons.hackclub.com/) |
| [Hong Kong Techathon+ 第十一届](https://ourart.ai/hackathons/#event/hktechathon-11) | 黑客松 · 线下 · 香港 · 中国 | — | 2027-01-28 | [公告](https://www.hktechathon.com/) |
| [Beacon Hacks](https://ourart.ai/hackathons/#event/hc-cb4225ea5b791e) | 黑客松 · 线下 · 库比蒂诺 · 美国 | — | 2027-01-30 | [公告](https://beaconhacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [PHANTOM](https://ourart.ai/hackathons/#event/hc-595f167b4e9488) | 黑客松 · 线下 · 费城 · 美国 | — | 2027-02-12 | [公告](https://phantom.hackclub.com/) · [来源](https://hackathons.hackclub.com/) |
| [Pakistan Hardware Hack 27](https://ourart.ai/hackathons/#event/hc-de29a754043f3b) | 黑客松 · 线下 · 拉合尔 · 巴基斯坦 | — | 2027-02-27 | [公告](https://teenhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [checkpoint journeys — hanoi](https://ourart.ai/hackathons/#event/hc-22779359b3d61f) | 黑客松 · 线下 · 河内 · 越南 | — | 2027-03-20 | [公告](https://hanoi.checkpointhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [Telos Hacks](https://ourart.ai/hackathons/#event/hc-4ceaddb2cce335) | 黑客松 · 线下 · 旧金山湾区 · 美国 | — | 2027-04-17 | [公告](https://hack.telost.org/) · [来源](https://hackathons.hackclub.com/) |
| [Almaden Hacks](https://ourart.ai/hackathons/#event/hc-bc6a859acfc7bd) | 黑客松 · 线下 · 圣何塞 · 美国 | — | 2027-06-05 | [公告](https://almadenhacks.com/) · [来源](https://hackathons.hackclub.com/) |

## 已截止或已结束 · 6

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [珠海人工智能 OPC 创业大赛](https://ourart.ai/hackathons/#event/zhuhai-opc-26) | OPC · 混合 · 珠海 · 中国 | 2026-11-20 | — | [公告](https://zhrsj.zhuhai.gov.cn/ywdt/zhdt/content/post_3957423.html) |
| [全球超级个体 OPC 3.0 创新创业大赛 · 第二赛季](https://ourart.ai/hackathons/#event/gec-opc-2026-s2) | OPC · 混合 · 长沙 · 中国 | 2026-11-30 | — | [公告](https://opc.gecacademy.cn/) |
| [联通杯上海市人工智能开源教育创新大赛](https://ourart.ai/hackathons/#event/sh-ai-open-2026) | 黑客松 · 混合 · 上海 · 中国 | 2026-12-04 | — | [公告](https://b-smile.shec.edu.cn/ai-edu-competition/web/index) |
| [洄游 · 成都 AI 与空间交互黑客松](https://ourart.ai/hackathons/#event/seeed-chengdu-2027) | 黑客松 · 线下 · 成都 · 中国 | 2026-12-13 | 2027-01-09 | [公告](https://luma.com/28i962gj) |
| [千问 AI 创造大赛 · 小应用赛道](https://ourart.ai/hackathons/#event/qianwen-go-2026) | 黑客松 · 线上 | 2026-12-15 | — | [公告](https://b.qianwen.com/apps/KinRJzhzq/routes/contest?tab=coding) |
| [造化首届体素游戏创作大赛](https://ourart.ai/hackathons/#event/zaohua-voxel-2026) | 黑客松 · 线上 | 2026-12-15 15:59 UTC | — | [公告](https://zaohua.qq.com/activity/voxel-jam-2026) |

## 数据与刷新

数据来自 OurArt 的[编辑目录](https://ourart.ai/hackathons/catalog.json)及[公开聚合源](https://ourart.ai/hackathons/data/feed.json)。聚合源包括 [Hack Club](https://hackathons.hackclub.com/)、[GTM Hackathons](https://gtmhackathons.com/) 与 [Hackalendar](https://hackalendar.com/)。项目只收录公开赛事事实和链接。赛事名称与资料归各主办方所有。

GitHub Actions 计划每六小时同步一次。数据源失败或校验未通过时保留最近一次成功快照。用 Node.js 24 在仓库根目录运行以下命令即可复现。第二个命令会联网更新目录。

~~~sh
node --test scripts/events.test.mjs
node scripts/refresh.mjs
~~~
