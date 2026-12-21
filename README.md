# Awesome AI Hackathons · 黑客松日历

[English](README.en.md) · [打开互动日历](https://ourart.ai/hackathons/) · [报名期内](https://ourart.ai/hackathons/?period=open) · [七天内截止](https://ourart.ai/hackathons/?period=week) · [OPC](https://ourart.ai/hackathons/?kind=opc) · [创业比赛](https://ourart.ai/hackathons/?kind=startup)

从国内外黑客松、创业比赛和一人公司（OPC）活动里挑一场。点赛事名看日历详情或主办方原页。想研究往届赛题，可以直接翻到已截止或已结束的活动。

**801 场活动 · 73 场在报名期 · 300 场线上**　快照 2026-12-21 09:42 UTC

[JSON](data/events.json) · [CSV](data/events.csv) · [下载日历](data/events.ics) · [订阅地址](https://raw.githubusercontent.com/HBC-Tech-coder/awesome-ai-hackathons/main/data/events.ics) · [推荐赛事或纠错](CONTRIBUTING.md)

将订阅地址粘贴到日历应用的“通过网址订阅”。有具体时刻的截止时间按 UTC 保存，日历应用可换算到当地时间。只公布日期的项目为全天提醒。报名截止与作品交件截止分开，缺失的报名日期显示为 —。截止当天没有具体时间的场次列入待核对。报名资格、名额与最终日期请以主办方为准。

## 用一个 Skill 准备报名

安装 [CoSpark Creator](https://ourart.ai/market/start.html) 0.9.0 或后续兼容版，或把 [官网 AI 说明](https://ourart.ai/llms.txt) 交给你的 AI。游戏发布、产品展示、AIstory 制作与黑客松填表共用一份 Skill。可直接这样说。

> 找本月还在报名的线上黑客松，核对我的项目是否符合条件。用我选定的公开作品链接和报名资料预填我指定的表单，留给我检查和提交。

~~~sh
python .agents/skills/cospark-creator/scripts/hackathon.py list --open
python .agents/skills/cospark-creator/scripts/hackathon.py show gtm-47c9ccccc91825
~~~

在安装 Skill 的项目里运行。先准备仓库外的私有目录，补全报名人和项目资料，再用选定赛事的 ID 预览。

~~~sh
python .agents/skills/cospark-creator/scripts/hackathon.py init --out ../private/person.json
python .agents/skills/cospark-creator/scripts/hackathon.py fill gtm-47c9ccccc91825 --profile ../private/person.json --project ../private/project.json --fields name email project summary
~~~

填表命令默认预览。指定 --execute 并核对目标后才写入表单，提交由报名人完成。个人资料请保存在仓库外，勿在 Issue、PR 或评论粘贴报名信息。

## 报名期内 · 73

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [Dark Factory Hackathon](https://ourart.ai/hackathons/#event/gtm-47c9ccccc91825) | 黑客松 · 线上 | 2026-12-21 17:00 UTC | 2026-12-14 | [公告与报名](https://starfieldlabs.ai/ai-hackathons/dark-factory-hackathon) · [来源](https://gtmhackathons.com/) |
| [Quasar 5.0 国际黑客松](https://unstop.com/hackathons/quasar-50-36-hour-international-hackathon-vasantdada-patil-pratishthans-college-of-engineering-and-visual-art-1772406) | 黑客松 · 混合 · 孟买 · 印度 | 2026-12-21 18:29 UTC | 2027-01-23 | [公告与报名](https://unstop.com/hackathons/quasar-50-36-hour-international-hackathon-vasantdada-patil-pratishthans-college-of-engineering-and-visual-art-1772406) |
| [Robotics’ First Exam](https://roboticsfirstexam.com/) | 黑客松 · 线下 · 旧金山 · 美国 | 2026-12-22 | 2027-01-22 | [公告](https://roboticsfirstexam.com/) · [报名](https://roboticsfirstexam.com/apply) |
| [WSDM Cup 2027 智能体经验检索赛](https://wsdm2027-cup.github.io/agenticsearch/) | 黑客松 · 线上 | 2026-12-22 15:59 UTC | 2026-12-04 | [公告](https://wsdm2027-cup.github.io/agenticsearch/) · [报名](https://wsdm2027-cup.github.io/agenticsearch/#participation) |
| [BeachHack 第八季](https://www.beachhack.in/) | 黑客松 · 线下 · 查瓦卡德 · 印度 | 2026-12-25 | 2027-02-05 | [公告与报名](https://www.beachhack.in/) |
| [TRAE AI 全国大学生创造力大赛](https://ourart.ai/hackathons/#event/trae-campus-2026) | 黑客松 · 混合 · 待公布 · 中国 | 2026-12-25 | — | [公告与报名](https://forum.trae.cn/t/topic/604504) |
| [2026 秋季启元人工智能大赛](https://www.infinitensor.com/contests/autumn2026) | 黑客松 · 线上 | 2026-12-25 15:59 UTC | 2026-11-25 | [公告与报名](https://www.infinitensor.com/contests/autumn2026) |
| [Human Touch 人机协作黑客松](https://humantouch.media.mit.edu/) | 黑客松 · 线下 · 剑桥（马萨诸塞州） · 美国 | 2026-12-27 | 2027-01-14 | [公告](https://humantouch.media.mit.edu/) · [报名](https://humantouch.media.mit.edu/apply/) |
| [第8届台积电校园黑客松](https://www.tsmc.com/static/english/careers/Careerhack/index.html) | 黑客松 · 混合 · 台北 · 中国台湾 | 2026-12-27 | 2027-02-12 | [公告与报名](https://www.tsmc.com/static/english/careers/Careerhack/index.html) |
| [2026 高德空间智能开发者大赛 · 探图者计划](https://lbsai.amap.com/contests/tantuzhe) | 黑客松 · 混合 · 待公布 · 中国 | 2026-12-27 | — | [公告与报名](https://lbsai.amap.com/contests/tantuzhe) |
| [Agri-Tech Hackathon 2027](https://unstop.com/hackathons/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-k-j-somaiya-college-of-engineering-kjsce-vidyavihar-1792152) | 黑客松 · 混合 · 孟买 · 印度 | 2026-12-27 18:29 UTC | 2027-01-28 | [公告与报名](https://unstop.com/hackathons/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-k-j-somaiya-college-of-engineering-kjsce-vidyavihar-1792152) |
| [HACKNOVA 全国创新科技黑客松](https://unstop.com/hackathons/hacknova-national-level-innovation-and-technology-hackathon-bharat-academix-1863062) | 黑客松 · 线上 | 2026-12-27 18:30 UTC | 2027-01-05 | [公告与报名](https://unstop.com/hackathons/hacknova-national-level-innovation-and-technology-hackathon-bharat-academix-1863062) |
| [FrontierOR 运筹优化挑战赛](https://frontieror-challenge.com/) | 黑客松 · 线上 | 2026-12-28 04:59 UTC | 2027-01-04 | [公告](https://frontieror-challenge.com/) · [报名](https://frontieror-challenge.com/sign-up) |
| [Stellar Hacks: Full Orbit](https://www.risein.com/programs/stellar-hacks-full-orbit) | 黑客松 · 线上 | 2026-12-29 | 2026-12-14 | [公告与报名](https://www.risein.com/programs/stellar-hacks-full-orbit) |
| [Innerve 11.0](https://innerve-11.devfolio.co/) | 黑客松 · 线下 · 浦那 · 印度 | 2026-12-30 | 2027-01-29 | [公告与报名](https://innerve-11.devfolio.co/) · [来源](https://innerve-11.devfolio.co/schedule) |
| [逐梦吉林·智创未来创业大赛](https://ourart.ai/hackathons/#event/jilin-youth-2026) | 创业赛 · 混合 · 吉林省 · 中国 | 2026-12-31 | — | [公告与报名](https://hrss.jl.gov.cn/gg/202612/t20261207_9757888.html) |
| [CCF 算法能力大赛 · 创业赛道第二轮](https://ourart.ai/hackathons/#event/ningbo-cacc-r2) | 创业赛 · 线上 | 2026-12-31 01:00 UTC | — | [公告](https://www.ccf.org.cn/Media_list/cacc/2026-11-16/949272.shtml) · [报名](https://cacc.ccf.org.cn/#/home) |
| [雾客松 WAKEATHON 2027 重庆站](https://lianpu.com/event/wuke-song-wakeathon-2027) | 黑客松 · 线下 · 重庆 · 中国 | 2026-12-31 15:59 UTC | 2027-01-22 | [公告与报名](https://lianpu.com/event/wuke-song-wakeathon-2027) |
| [IRIS 5 手语 AI 黑客松](https://www.sign-speak.com/hackathon) | 黑客松 · 线上 | 2027-01-01 04:59 UTC | 2026-12-16 | [公告与报名](https://www.sign-speak.com/hackathon) · [来源](https://www.sign-speak.com/hackathon/rules) |
| [HackOut\! 2027 科技向善黑客松](https://hackout-branchout.devpost.com/) | 黑客松 · 线上 | 2027-01-01 05:00 UTC | 2027-01-01 | [公告](https://hackout-branchout.devpost.com/) |
| [Telegraph 黑客松第二季 · 第二阶段](https://anjoman.ai/dashboard/hackathon/season-2/part-2) | 黑客松 · 线上 | 2027-01-01 23:59 UTC | 2026-12-17 | [公告](https://anjoman.ai/dashboard/hackathon/season-2/part-2) · [来源](https://anjoman.ai/dashboard/hackathon) |
| [YAI 新加坡青年 AI 黑客松 26/27 赛季](https://yai.sg/) | 黑客松 · 混合 · 新加坡 · 新加坡 | 2027-01-02 15:59 UTC | 2027-01-31 | [公告](https://yai.sg/) · [报名](https://yai.sg/register/) |
| [智赋香江 AI 智能体应用大赛](https://www.cyberport.hk/file/news/hong-kong-ai-agent-challenge-agents-in-actions/) | 黑客松 · 混合 · 香港 · 中国 | 2027-01-03 | 2027-01-03 | [公告与报名](https://www.cyberport.hk/file/news/hong-kong-ai-agent-challenge-agents-in-actions/) · [来源](https://www.cyberport.hk/zh-cn/news/hong-kong-ai-agent-challenge-agents-in-actions/) |
| [Build on SGLang 线上黑客松](https://datawhalechina.github.io/zero-to-sglang/ch/hackathon/) | 黑客松 · 线上 | 2027-01-04 16:00 UTC | 2027-01-11 | [公告](https://datawhalechina.github.io/zero-to-sglang/ch/hackathon/) · [报名](https://modelscope.cn/events/451) |
| [Makeathon 9.0 学生黑客松](https://makeathon9.mlsctiet.com/) | 黑客松 · 线下 · 帕蒂亚拉 · 印度 | 2027-01-05 18:29 UTC | 2027-01-30 | [公告](https://makeathon9.mlsctiet.com/) · [报名](https://makeathon-9.devfolio.co/overview) |
| [AI Community Days · 应用与智能体](https://ourart.ai/hackathons/#event/aicd-app-agent-27) | 黑客松 · 线上 | 2027-01-05 22:59 UTC | 2027-01-16 | [公告与报名](https://aicommunitydays.ai/hackathon) |
| [PennApps XXVII](https://pennapps.com/) | 黑客松 · 线下 · 费城 · 美国 | 2027-01-06 | 2027-02-05 | [公告](https://pennapps.com/) · [报名](https://pennapps.com/login) |
| [Name That LLM · 辨认文本背后的模型](https://www.kaggle.com/competitions/name-that-llm/) | 黑客松 · 线上 | 2027-01-06 23:59 UTC | 2026-10-14 | [公告与报名](https://www.kaggle.com/competitions/name-that-llm/) · [来源](https://www.kaggle.com/competitions/name-that-llm/overview/description) |
| [百达集团金融智能体黑客松 2027](https://www.tenity.com/program/pictet-hackathon/) | 黑客松 · 线下 · 日内瓦 · 瑞士 | 2027-01-07 | 2027-03-11 | [公告](https://www.tenity.com/program/pictet-hackathon/) · [报名](https://airtable.com/appb0zwRSurqexEzT/pag5OW7okyil4sPL7/form) |
| [Kalpa 2026 深科技黑客松](https://unstop.com/hackathons/kalpa-2026-deep-tech-hackathon-kairos-creative-1829531) | 黑客松 · 线上 | 2027-01-07 18:29 UTC | 2027-01-16 | [公告与报名](https://unstop.com/hackathons/kalpa-2026-deep-tech-hackathon-kairos-creative-1829531) |
| [Callin.io AI 电话智能体黑客松 2027 年 1 月赛](https://callin.io/hackathon) | 黑客松 · 线上 | 2027-01-07 22:59 UTC | 2027-01-08 | [公告](https://callin.io/hackathon) · [报名](https://callin.io/hackathon#iscrizione) |
| [母婴与家庭健康 AI 创新挑战赛](https://www.madrona.com/ai-innovation-challenge/) | 黑客松 · 线下 · 山景城 · 美国 | 2027-01-08 | 2027-02-22 | [公告](https://www.madrona.com/ai-innovation-challenge/) · [报名](https://microsoftforstartups.eventbuilder.com/events/11f1c33a935fbac0ba964b2cab589476) |
| [开放引力 OPC 先锋挑战赛 · 盐城站](https://ourart.ai/hackathons/#event/yan-opc-2027) | OPC · 混合 · 盐城 · 中国 | 2027-01-08 10:00 UTC | 2027-01-23 | [公告与报名](https://opencsg.com/academy/hackathon/b71a9b25-cd68-4632-bc0b-22833e18517a) |
| [巴塞罗那一周开发赛](https://mainloopai.com/en/events/barcelona-build/) | 黑客松 · 混合 · 巴塞罗那 · 西班牙 | 2027-01-08 17:00 UTC | 2027-01-08 | [公告](https://mainloopai.com/en/events/barcelona-build/) · [报名](https://mainloopai.com/en/events/barcelona-build/#register) |
| [Interloop AI 黑客松 2027](https://unstop.com/hackathons/interloop-ai-hackathon-interloop-consulting-1842005) | 黑客松 · 混合 · 古尔冈 · 印度 | 2027-01-09 18:30 UTC | 2027-01-11 | [公告与报名](https://unstop.com/hackathons/interloop-ai-hackathon-interloop-consulting-1842005) |
| [TecHacks 5.0 黑客松](https://www.techacks.tech/) | 黑客松 · 线下 · 拉杰普拉 · 印度 | 2027-01-10 | 2027-01-15 | [公告](https://www.techacks.tech/) · [报名](https://techacks05.devfolio.co/) |
| [HACK 6.0](https://hack.nith.ac.in/) | 黑客松 · 线下 · 哈米尔布尔 · 印度 | 2027-01-10 | 2027-01-22 | [公告与报名](https://hack.nith.ac.in/) |
| [魔搭 AI 公开赛 2027](https://www.modelscope.cn/events/455) | 黑客松 · 线上 | 2027-01-10 10:00 UTC | — | [公告](https://www.modelscope.cn/events/455) · [报名](https://modelscope.cn/active/AIHT2027) |
| [BUILDARENA 2027 黑客松](https://luma.com/buildarena-2027) | 黑客松 · 线下 · 索尔纳 · 瑞典 | 2027-01-10 22:59 UTC | 2027-02-03 | [公告](https://luma.com/buildarena-2027) |
| [Cloud9 × JetBrains 电竞黑客松 2026](https://ourart.ai/hackathons/#event/gtm-23d65212fb3cfd) | 黑客松 · 线上 | 2027-01-12 19:00 UTC | 2026-11-17 | [公告与报名](https://cloud9.devpost.com/) |
| [Google Quantum AI 可验证量子电路编译竞赛](https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation) | 黑客松 · 线上 | 2027-01-13 | 2026-10-22 | [公告](https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation) |
| [阿里 Agent 攻防挑战赛「千行砺剑·智破天关」](https://xz.aliyun.com/agent) | 黑客松 · 线上 | 2027-01-13 04:00 UTC | 2027-01-11 | [公告](https://xz.aliyun.com/agent) |
| [HackGround India 2.0](https://www.techhybr.com/hackathon.html) | 黑客松 · 混合 · 德里国家首都辖区 · 印度 | 2027-01-15 | 2027-02-13 | [公告](https://www.techhybr.com/hackathon.html) · [报名](https://unstop.com/hackathons/hackground-india-20-techhybr-1839990) |
| [第二十届全国大学生软件创新大赛](https://ourart.ai/hackathons/#event/swcontest-20) | 黑客松 · 混合 · 东莞 · 中国 | 2027-01-15 10:00 UTC | 2027-05-22 | [公告](https://staticfile.eduplus.net/athena/richText/9ed9abcb41cc4cbda5351373a43fa9d1.pdf) · [报名](https://www.swcontest.com.cn/) |
| [AI for Human Impact 高中生黑客松](https://aiforhumanimpact.devpost.com/) | 黑客松 · 线上 | 2027-01-16 | 2027-02-06 | [公告](https://aiforhumanimpact.devpost.com/) |
| [VisionPsy 视觉智能体黑客松](https://www.eventbrite.com/e/visionpsy-hackathon-build-agents-that-see-tickets-2007330841583) | 黑客松 · 线上 | 2027-01-17 | 2027-01-11 | [公告](https://www.eventbrite.com/e/visionpsy-hackathon-build-agents-that-see-tickets-2007330841583) · [报名](https://dorahacks.io/hackathon/visionpsy/detail) |
| [OfEd 智能体工程黑客松 2027](https://unstop.com/hackathons/ofed-agent-engineering-hackathon-2026-data-evals-optimisation-build-and-measure-ai-agents-ofpeople-foundation-1840412) | 黑客松 · 线上 | 2027-01-17 18:30 UTC | 2027-01-22 | [公告与报名](https://unstop.com/hackathons/ofed-agent-engineering-hackathon-2026-data-evals-optimisation-build-and-measure-ai-agents-ofpeople-foundation-1840412) |
| [Syntax Hacks 2026](https://ourart.ai/hackathons/#event/hc-1da5d715e2b8da) | 黑客松 · 线上 | 2027-01-17 22:00 UTC | 2026-12-14 | [公告与报名](https://www.syntaxhacks.org/) |
| [HackTU 8.0 黑客松](https://hacktu-8.devfolio.co/) | 黑客松 · 线下 · 帕蒂亚拉 · 印度 | 2027-01-18 | 2027-02-06 | [公告](https://hacktu-8.devfolio.co/) |
| [Hacklytics 2027 数据科学与 AI 黑客松](https://hacklytics.io/) | 黑客松 · 线下 · 亚特兰大 · 美国 | 2027-01-20 | 2027-02-26 | [公告](https://hacklytics.io/) · [报名](https://datasciencegt.org/hackathons/hacklytics-digital-bloom) |
| [第十七届全国大学生电子商务三创赛](https://ourart.ai/hackathons/#event/ecommerce-17) | 创业赛 · 混合 · 多地 · 中国 | 2027-01-20 | 2027-03-01 | [公告](https://jwc.sues.edu.cn/9a/bc/c9830a301756/page.htm) · [报名](https://www.3chuang.net/) |
| [Bitathon 2027 数据分析挑战赛](https://unstop.com/hackathons/bitathon-2027-goa-institute-of-management-gim-goa-1842626) | 黑客松 · 混合 · 果阿 · 印度 | 2027-01-22 18:29 UTC | 2027-01-23 | [公告](https://unstop.com/hackathons/bitathon-2027-goa-institute-of-management-gim-goa-1842626) |
| [百度 S5 AI 互动内容专项赛](https://www.cdec.org.cn/articleDetail/2552) | 黑客松 · 线上 | 2027-01-25 09:00 UTC | 2026-11-20 | [公告](https://www.cdec.org.cn/articleDetail/2552) |
| [Twilio 语音 AI 黑客松](https://ourart.ai/hackathons/#event/gtm-e2e23c21471f55) | 黑客松 · 线上 | 2027-01-26 01:00 UTC | 2026-12-01 | [公告与报名](https://twilio.devpost.com/) |
| [Tindie AI 硬件创意挑战赛 2026](https://www.tindie.com/campaigns/ai-hardware-2026/) | 黑客松 · 线上 | 2027-01-31 | 2026-11-01 | [公告与报名](https://www.tindie.com/campaigns/ai-hardware-2026/) |
| [Ultimate AI Game Hackathon 游戏黑客松](https://starfieldlabs.ai/ai-hackathons/ultimate-ai-game-hackathon) | 黑客松 · 线上 | 2027-01-31 22:59 UTC | 2026-11-30 | [公告](https://starfieldlabs.ai/ai-hackathons/ultimate-ai-game-hackathon) |
| [HackSaigon 供应链创新冲刺 2027](https://hacksaigon.org/) | 黑客松 · 线上 | 2027-02-01 | 2027-02-19 | [公告与报名](https://hacksaigon.org/) |
| [Build with AI — PICO 空间开发赛](https://pico-space-program.devpost.com/) | 黑客松 · 线上 | 2027-02-01 20:00 UTC | 2026-11-18 | [公告](https://pico-space-program.devpost.com/) |
| [Tribe AI 黑客松 · 阿卡迪亚大学站](https://www.tribenetwork.ca/program/tribe-innovation-hub-ai-hackathon) | 黑客松 · 线下 · 沃尔夫维尔 · 加拿大 | 2027-02-03 | 2027-02-05 | [公告与报名](https://www.tribenetwork.ca/program/tribe-innovation-hub-ai-hackathon) |
| [嘉立创 EDA AI 驱动硬件开发工具生态热身赛](https://oshwhub.com/activities/ai-hardware-tool-ecosystem) | 黑客松 · 线上 | 2027-02-12 | 2026-12-03 | [公告与报名](https://oshwhub.com/activities/ai-hardware-tool-ecosystem) |
| [第三届 RECERQA AI 智能体开发锦标赛](https://www.craftstadium.com/hackathon/recerqa-ai-agent-tournament-2027) | 黑客松 · 线下 · 东京 · 日本 | 2027-02-12 | 2027-02-19 | [公告与报名](https://www.craftstadium.com/hackathon/recerqa-ai-agent-tournament-2027) |
| [HackRare 罕见病黑客松 2027](https://www.hackrare.org/the-hackathon) | 黑客松 · 线下 · 剑桥 · 美国 | 2027-02-14 | 2027-02-27 | [公告与报名](https://www.hackrare.org/the-hackathon) |
| [Odoo × JBIT 台拉登黑客松 2027](https://hackathon.odoo.com/event/odoo-x-jbit-dehradun-hackathon-2027-55/register) | 黑客松 · 混合 · 台拉登 · 印度 | 2027-02-14 | 2027-02-27 | [公告与报名](https://hackathon.odoo.com/event/odoo-x-jbit-dehradun-hackathon-2027-55/register) |
| [通用游戏智能体挑战赛](https://www.kaggle.com/competitions/generalist-gaming-agent) | 黑客松 · 线上 | 2027-02-22 | 2026-11-23 | [公告与报名](https://www.kaggle.com/competitions/generalist-gaming-agent) · [来源](https://generalistgaming.org/competition/) |
| [Tribe AI 黑客松 · 达尔豪斯大学站](https://www.tribenetwork.ca/program/tribe-innovation-hub-ai-hackathon-dalhousie) | 黑客松 · 线下 · 哈利法克斯 · 加拿大 | 2027-02-25 | 2027-02-27 | [公告与报名](https://www.tribenetwork.ca/program/tribe-innovation-hub-ai-hackathon-dalhousie) |
| [「数生光影」数智 AI 短剧大赛](https://gasdc.gzdex.com.cn/contest) | 黑客松 · 线上 | 2027-02-27 | 2026-11-06 | [公告与报名](https://gasdc.gzdex.com.cn/contest) · [来源](https://www.gzstv.com/a/a521a71a17114ee0b8830d3dacdc077a) |
| [微软创新杯 2027](https://imaginecup.microsoft.com/zh-cn/support/faq) | 黑客松 · 线上 | 2027-02-28 | — | [公告与报名](https://imaginecup.microsoft.com/zh-cn/support/faq) |
| [2027 移远开发者大赛](https://www.quectel.com.cn/qdc) | 黑客松 · 混合 · 多地 · 中国 | 2027-03-31 | — | [公告与报名](https://www.quectel.com.cn/qdc) · [来源](https://www.quectel.com.cn/news-and-pr/quectel-developer-competition) |
| [Agentic OS 开源贡献赛](https://competition.openatom.tech/competitionInfo/a3621254e3edc1797e6600f43fe3d07d) | 黑客松 · 线上 | 2027-09-30 | — | [公告与报名](https://competition.openatom.tech/competitionInfo/a3621254e3edc1797e6600f43fe3d07d) |
| [OpenLET 具身智能挑战赛](https://tianchi.aliyun.com/competition/entrance/532515/introduction) | 黑客松 · 混合 · 多地 | 滚动 | 2026-09-29 | [公告](https://tianchi.aliyun.com/competition/entrance/532515/introduction) · [报名](https://tianchi.aliyun.com/competition/entrance/532515/information) |
| [B 站 AI 创造公开赛 S2](https://www.bilibili.com/opus/1262431200618741810) | 黑客松 · 线上 | 滚动 | 2026-10-24 | [公告与报名](https://www.bilibili.com/opus/1262431200618741810) |
| [戴尔 × 英伟达本地 AI 黑客松 · 迈阿密站](https://luma.com/x8j5yv7s) | 黑客松 · 线下 · 迈阿密 · 美国 | 滚动 | 2027-01-10 | [公告与报名](https://luma.com/x8j5yv7s) |
| [Qupper's Forge 快跑云黑客松](https://qupper.fastrun.com.cn/) | 黑客松 · 混合 · 大连 · 中国 | 滚动 | — | [公告与报名](https://qupper.fastrun.com.cn/) |

## 尚未开始报名 · 1

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [苹果 Swift 学生挑战赛 2027](https://developer.apple.com/swift-student-challenge/) | 黑客松 · 线上 | — | 2027-02-08 | [公告与报名](https://developer.apple.com/swift-student-challenge/) |

## 请核对报名时间 · 129

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [上海 OPC 超级个体创新创业大赛](https://ourart.ai/hackathons/#event/shanghai-opc-2027) | OPC · 混合 · 上海 · 中国 | 2027-01-10 | — | [公告](https://www.huodongxing.com/event/7890144898100) |
| [马来西亚科研与工程 AI 黑客松 2027](https://pipress.xyz/events/ai-hackathon-malaysia-2027) | 黑客松 · 线下 · 吉隆坡 · 马来西亚 | 2027-01-15 | 2027-01-23 | [公告](https://pipress.xyz/events/ai-hackathon-malaysia-2027) · [来源](https://www.eventbrite.sg/e/global-innovation-hackathon-malaysia-2027-tickets-2004275433776) |
| [AWS 合作伙伴智能体与自动化黑客松](https://awspartnerautomation.devpost.com/) | 黑客松 · 线上 | 2027-01-20 | 2026-11-18 | [公告](https://awspartnerautomation.devpost.com/) |
| [HICOOL 2027 全球创业大赛](https://ourart.ai/hackathons/#event/hicool-beijing-27) | 创业赛 · 混合 · 北京 · 中国 | 2027-03-31 | — | [公告与报名](https://www.hicool.com/web/#/match2027) |
| [HackerNoon 去中心化 AI 黑客松](https://decentralizeai.tech/) | 黑客松 · 线上 | — | 2026-06-02 | [公告与报名](https://decentralizeai.tech/) |
| [知乎知学堂大模型挑战赛 · 复杂表格理解](https://tianchi.aliyun.com/competition/entrance/532510/information) | 黑客松 · 线上 | — | 2026-08-07 | [公告与报名](https://tianchi.aliyun.com/competition/entrance/532510/information) · [来源](https://tianchi.aliyun.com/competition/aillmList) |
| [“松江创世纪”首届 AI 游戏创作创业大赛](https://aiplaylab.cn/topics/songjiang-ai-genesis-2026) | 黑客松 · 混合 · 上海 · 中国 | — | 2026-09-14 | [公告](https://aiplaylab.cn/topics/songjiang-ai-genesis-2026) |
| [新加坡制造业具身 AI 挑战赛](https://nrp.gov.sg/SGEAIchallenge/) | 黑客松 · 混合 · 新加坡 · 新加坡 | — | 2026-10-01 | [公告](https://nrp.gov.sg/SGEAIchallenge/) |
| [NFL 2027 大数据碗](https://www.kaggle.com/c/nfl-big-data-bowl-2027) | 黑客松 · 线上 | — | 2026-10-06 | [公告与报名](https://www.kaggle.com/c/nfl-big-data-bowl-2027) · [来源](https://www.kaggle.com/competitions/nfl-big-data-bowl-2027/overview/timeline) |
| [迪拜 AI 智能体创作锦标赛](https://www.dubaichamberdigital.com/en/create-ai-agents) | 黑客松 · 混合 · 迪拜 · 阿联酋 | — | 2026-10-07 | [公告与报名](https://www.dubaichamberdigital.com/en/create-ai-agents) |
| [英飞凌 AI 擂台挑战赛](https://www.hackster.io/contests/infineon-boss-battle) | 黑客松 · 线上 | — | 2026-10-13 | [公告与报名](https://www.hackster.io/contests/infineon-boss-battle) · [来源](https://www.hackster.io/contests/infineon-boss-battle/rules) |
| [Chroma 创作奖第二季](https://chromaawards.com/) | 黑客松 · 线上 | — | 2026-10-19 | [公告](https://chromaawards.com/) · [报名](https://submit.chromaawards.com/) · [来源](https://chromaawards.com/faq) |
| [Google Cloud Agents for Impact 公益智能体挑战](https://cloud.google.com/resources/agents-for-impact-2026) | 黑客松 · 混合 · 多地 | — | 2026-10-20 | [公告](https://cloud.google.com/resources/agents-for-impact-2026) |
| [Codegeist 2026](https://ourart.ai/hackathons/#event/gtm-737e0e335e74cc) | 黑客松 · 线上 | — | 2026-10-27 | [公告与报名](https://codegeist2026.devpost.com/) · [来源](https://codegeist2026.devpost.com/details/dates) |
| [GenHacks](https://genhacks-open.devpost.com/) | 黑客松 · 线上 | — | 2026-11-01 | [公告与报名](https://genhacks-open.devpost.com/) |
| [ContextCon 智能体记忆挑战赛](https://ourart.ai/hackathons/#event/gtm-0a431a9ee89c8c) | 黑客松 · 线上 | — | 2026-11-07 | [公告](https://www.hackerearth.com/lp/challenges/contextcon) |
| [Open Agentic Web Challenge](https://ourart.ai/hackathons/#event/gtm-e1f872b4de4291) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://cognizant-agenticweb.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [Hackster 创客作品赛 2026](https://www.hackster.io/contests/junkdrawer26) | 黑客松 · 线上 | — | 2026-11-16 | [公告与报名](https://www.hackster.io/contests/junkdrawer26) · [来源](https://www.hackster.io/contests/junkdrawer26/rules) |
| [创意无界 AI 影视创作大赛](https://www.qixiangai.com.cn/film) | 黑客松 · 线上 | — | 2026-11-27 | [公告与报名](https://www.qixiangai.com.cn/film) |
| [YCMA 词元燃烧创作大赛](https://www.ycma-ai.com/) | 黑客松 · 线上 | — | 2026-11-29 | [公告](https://www.ycma-ai.com/) |
| [Zyrelyx Global AI Hackathon](https://ourart.ai/hackathons/#event/gtm-629f8fb906985f) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://zyrelyx-global-ai-hackathon.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [Innovate for Inclusion 2 无障碍创新黑客松](https://www.improove.tech/hackathons/innovate-for-inclusion-2) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://www.improove.tech/hackathons/innovate-for-inclusion-2) |
| [AGENTRA 2K26](https://ourart.ai/hackathons/#event/gtm-f19e6c26780d94) | 黑客松 · 线上 | — | 2026-12-04 | [公告](https://agentra-2k26.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [AWS Amplify Your Ideas 应用开发赛](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas-competition) | 黑客松 · 线上 | — | 2026-12-07 | [公告](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas-competition) |
| [HackTheFashion Global 2026](https://hackthefashion-global-26.devpost.com/) | 黑客松 · 线上 | — | 2026-12-08 | [公告与报名](https://hackthefashion-global-26.devpost.com/) · [来源](https://hackthefashion-global-26.devpost.com/details/dates) |
| [Bytex 开源交易引擎黑客松](https://dorahacks.io/hackathon/bytex-trading-engine/detail) | 黑客松 · 线上 | — | 2026-12-16 | [公告与报名](https://dorahacks.io/hackathon/bytex-trading-engine/detail) |
| [Night Shift](https://www.wemakedevs.org/hackathons/nightshift) | 黑客松 · 线上 | — | 2026-12-17 | [公告与报名](https://www.wemakedevs.org/hackathons/nightshift) |
| [HackFlows S1 · 青岛纺织谷](https://ourart.ai/hackathons/#event/hackflows-s1) | 黑客松 · 线下 · 青岛 · 中国 | — | 2026-12-18 | [公告](https://hackflows.cn/zh-CN) · [报名](https://hackflows.cn/zh-CN/apply) |
| [Nebius AI Builder 黑客松](https://nebiusaibuilderhackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-12-18 | [公告与报名](https://nebiusaibuilderhackathon.devpost.com/) · [来源](https://nebiusaibuilderhackathon.devpost.com/details/dates) |
| [Cosmo Hacks](https://ourart.ai/hackathons/#event/hc-7aaad472e4f173) | 黑客松 · 线上 | — | 2026-12-19 | [公告](https://www.cosmohacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [ForgeHacks 2026 年12月场](https://forgehacks-december-2026.devpost.com/) | 黑客松 · 线上 | — | 2026-12-20 | [公告与报名](https://forgehacks-december-2026.devpost.com/) · [来源](https://forgehacks-december-2026.devpost.com/details/dates) |
| [清迈 ETHChiangmai 与长寿健康黑客松](https://chiangmai.devfolio.co/) | 黑客松 · 线下 · 清迈 · 泰国 | — | 2026-12-26 | [公告与报名](https://chiangmai.devfolio.co/) |
| [Godawari Hacks 2.0](https://ourart.ai/hackathons/#event/hc-79e9fd17a7c2b6) | 黑客松 · 线下 · 伊塔哈里 · 尼泊尔 | — | 2026-12-26 | [公告](https://hack.godawari.edu.np/) · [来源](https://hackathons.hackclub.com/) |
| [Arduino UNO Q × Embedder 硬件挑战](https://embedder.com/uno-q-challenge) | 黑客松 · 线上 | — | 2026-12-28 | [公告](https://embedder.com/uno-q-challenge) |
| [Slapjam #4 AI 游戏创作赛](https://slapjam.ai/) | 黑客松 · 线上 | — | 2026-12-29 | [公告](https://slapjam.ai/) · [报名](https://itch.io/jam/slapjam-ai-4) |
| [MACHINE AGE 全球 AI 挑战赛](https://machineage.devpost.com/) | 黑客松 · 线上 | — | 2027-01-01 | [公告与报名](https://machineage.devpost.com/) |
| [The First 黑客松](https://lianpu.com/event/the-first-hackathon) | 黑客松 · 线下 · 南京 · 中国 | — | 2027-01-01 | [公告与报名](https://lianpu.com/event/the-first-hackathon) |
| [Tripothon S1.5 游戏创作赛 · 序章](https://itch.io/jam/tripo-game-jam-chapter-zero) | 黑客松 · 线上 | — | 2027-01-01 | [公告](https://itch.io/jam/tripo-game-jam-chapter-zero) · [报名](https://studio.tripo3d.ai/event/gamejam-2027) |
| [FROSTBYTE 2027 医疗健康 AI 黑客松](https://www.frostbytehacks.org/) | 黑客松 · 线上 | — | 2027-01-02 | [公告](https://www.frostbytehacks.org/) · [报名](https://www.frostbytehacks.org/#join) |
| [Data for Good Work 全球线上黑客松](https://globalhackathon.clickhouse.com/) | 黑客松 · 线上 | — | 2027-01-04 | [公告与报名](https://globalhackathon.clickhouse.com/) |
| [Agentic AI Hackathon 3.0](https://builder.aws.com/content/3JmucEOSZ51PQGX413wRKwij7UK/agentic-ai-hackathon-30-build-the-next-generation-of-ai-agents) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-08 | [公告](https://builder.aws.com/content/3JmucEOSZ51PQGX413wRKwij7UK/agentic-ai-hackathon-30-build-the-next-generation-of-ai-agents) · [报名](https://builder.aws.com/connect/event/8dd4d5ae-5895-3597-bd23-3afe277081f5) |
| [checkpoint 1 — games for good](https://ourart.ai/hackathons/#event/hc-1e7f9be1902e21) | 黑客松 · 线上 | — | 2027-01-08 | [公告](https://checkpointhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [MLH 全球黑客周 · 新手周](https://ghw.mlh.com/events/beginners-week2) | 黑客松 · 线上 | — | 2027-01-08 | [公告](https://ghw.mlh.com/events/beginners-week2) · [报名](https://mlh.link/ghw) |
| [United Hacks V8 学生黑客松](https://unitedhacksv8.devpost.com/) | 黑客松 · 线上 | — | 2027-01-08 | [公告](https://unitedhacksv8.devpost.com/) |
| [Generathon #5 · New Year, New You](https://ourart.ai/hackathons/#event/cal-6735f977f6c5d2) | 黑客松 · 线下 · 巴黎 · 法国 | — | 2027-01-09 | [公告](https://hackalendar.com/e/generathon-new-year-new-you-paris-2027) · [报名](https://lu.ma/rixify8p) · [来源](https://hackalendar.com/) |
| [波士顿 Claude 公共服务 AI 实验室](https://luma.com/claude-njf8) | 黑客松 · 线下 · 剑桥（马萨诸塞州） · 美国 | — | 2027-01-09 | [公告与报名](https://luma.com/claude-njf8) |
| [DeltaHacks 13](https://www.deltahacks.com/) | 黑客松 · 线下 · 待公布 · 加拿大 | — | 2027-01-09 | [公告](https://www.deltahacks.com/) · [报名](https://portal.deltahacks.com/) |
| [Grok Build 武汉黑客松](https://luma.com/spacexai-wuhan0109) | 黑客松 · 线下 · 武汉 · 中国 | — | 2027-01-09 | [公告与报名](https://luma.com/spacexai-wuhan0109) |
| [GreenMind 2.0 可持续 AI 黑客松](https://greencomputingfoundation.org/greenmind-hackathon/) | 黑客松 · 混合 · 班加罗尔 · 印度 | — | 2027-01-12 | [公告](https://greencomputingfoundation.org/greenmind-hackathon/) · [报名](https://www.f6s.com/greenmind-sustainable-ai-hackathon-2/apply) |
| [AI HACK 东京第 4 回 · 麻将 AI 黑客松](https://aihackathon.jp/) | 黑客松 · 混合 · 东京 · 日本 | — | 2027-01-15 | [公告与报名](https://aihackathon.jp/) |
| [CruzHacks 2027](https://cruzhacks.com/) | 黑客松 · 线下 · 圣克鲁兹 · 美国 | — | 2027-01-15 | [公告](https://cruzhacks.com/) |
| [Frontier Security Hackathon 2027](https://luma.com/jdrcdows) | 黑客松 · 线上 | — | 2027-01-15 | [公告](https://luma.com/jdrcdows) |
| [HackStorm 具身智能黑客松](https://www.hackstorm.ai/) | 黑客松 · 线下 · 旧金山湾区 · 美国 | — | 2027-01-15 | [公告](https://www.hackstorm.ai/) · [报名](https://luma.com/568fqhic) |
| [DragonHacks 2027 冰与火](https://dragonhacks-2027.devpost.com/) | 黑客松 · 线下 · 费城 · 美国 | — | 2027-01-16 | [公告](https://dragonhacks-2027.devpost.com/) |
| [PeakHacks 2027](https://gdg.nith.ac.in/peakhacks) | 黑客松 · 线下 · 哈米尔普尔 · 印度 | — | 2027-01-16 | [公告](https://gdg.nith.ac.in/peakhacks) · [报名](https://gdg.nith.ac.in/peakhacks#register) |
| [nwHacks 2027 温哥华黑客松](https://nwhacks.io/) | 黑客松 · 线下 · 温哥华 · 加拿大 | — | 2027-01-16 | [公告](https://nwhacks.io/) |
| [Physical AI Hack 具身智能黑客松](https://luma.com/physicalhack) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-16 | [公告](https://luma.com/physicalhack) |
| [Realms 2.0 全国 XR 黑客松](https://unstop.com/hackathons/realms-20-national-xr-hackathon-kj-somaiya-college-of-science-commerce-mumbai-maharashtra-1844916) | 黑客松 · 混合 · 孟买 · 印度 | — | 2027-01-17 | [公告与报名](https://unstop.com/hackathons/realms-20-national-xr-hackathon-kj-somaiya-college-of-science-commerce-mumbai-maharashtra-1844916) |
| [AGA Datathon 2027 数据挑战赛](https://www.agacgfm.org/event/datathon/) | 黑客松 · 混合 · 华盛顿 · 美国 | — | 2027-01-19 | [公告](https://www.agacgfm.org/event/datathon/) · [报名](https://www.agacgfm.org/event/datathon/registration/) |
| [Women in Data 2026 数据应用黑客松](https://women-in-data-2026.devpost.com/) | 黑客松 · 线上 | — | 2027-01-20 | [公告](https://women-in-data-2026.devpost.com/) · [来源](https://women-in-data-2026.devpost.com/details/dates) |
| [AI 闹奇想黑客松游戏特别赛](https://lianpu.com/event/ai-nao-qixiang-hackathon-game) | 黑客松 · 线下 · 北京 · 中国 | — | 2027-01-21 | [公告](https://lianpu.com/event/ai-nao-qixiang-hackathon-game) |
| [Elysium Precompiles 黑客松](https://taikai.network/kinetiq/hackathons/ElysiumPrecompilesHackathon) | 黑客松 · 线上 | — | 2027-01-21 | [公告与报名](https://taikai.network/kinetiq/hackathons/ElysiumPrecompilesHackathon) |
| [MongoDB × Cerebral Valley 智能体开发日](https://luma.com/el08bdgn) | 黑客松 · 线下 · 西雅图 · 美国 | — | 2027-01-21 | [公告](https://luma.com/el08bdgn) |
| [BoilerMake XIV 黑客松](https://boilermake.org/) | 黑客松 · 线下 · 西拉法叶 · 美国 | — | 2027-01-22 | [公告](https://boilermake.org/) · [报名](https://apply.boilermake.org/) |
| [Hackbridge × neXus 剑桥香港 AI 黑客松 · 香港赛区](https://nexushk.tech/university) | 黑客松 · 混合 · 广州 · 中国 | — | 2027-01-22 | [公告](https://nexushk.tech/university) · [报名](https://app.nexushk.tech/) |
| [Hoya Hacks 2027](https://hoyahacks.georgetown.domains/) | 黑客松 · 线下 · 华盛顿 · 美国 | — | 2027-01-22 | [公告](https://hoyahacks.georgetown.domains/) |
| [LNMHacks 9.0](https://www.lnmhacks.com/) | 黑客松 · 线下 · 斋浦尔 · 印度 | — | 2027-01-22 | [公告](https://www.lnmhacks.com/) · [报名](https://dorahacks.io/hackathon/lnmhacks9/detail) |
| [Foundry for Good 公益黑客松](https://venturestudio.foundryforgood.com/hackathon) | 黑客松 · 线下 · 马卡蒂 · 菲律宾 | — | 2027-01-23 | [公告](https://venturestudio.foundryforgood.com/hackathon) · [报名](https://venturestudio.foundryforgood.com/hackathon/apply) |
| [Beyond the Prompt 2027](https://ourart.ai/hackathons/#event/fundex-prompt-27) | 黑客松 · 线上 | — | 2027-01-23 | [公告](https://www.fundexglobal.vc/hackathon/rules) · [报名](https://www.fundexglobal.vc/hackathon/register) |
| [Hackbridge × neXus AI 黑客松 · 剑桥站](https://luma.com/nywthv75) | 黑客松 · 线下 · 剑桥 · 英国 | — | 2027-01-23 | [公告](https://luma.com/nywthv75) |
| [Hackville 2027 产品黑客松](https://www.hackville.io/) | 黑客松 · 线下 · 奥克维尔 · 加拿大 | — | 2027-01-23 | [公告](https://www.hackville.io/) |
| [Mango Hacks](https://ourart.ai/hackathons/#event/hc-1ff3712060659f) | 黑客松 · 线上 | — | 2027-01-23 | [公告](https://mangohacks.ecily.org/) · [来源](https://hackathons.hackclub.com/) |
| [Sentinel Hacks](https://ourart.ai/hackathons/#event/hc-ac39eac3f1b2fa) | 黑客松 · 线下 · 森尼韦尔 · 美国 | — | 2027-01-23 | [公告](https://www.sentinelhacks.tech/) · [来源](https://hackathons.hackclub.com/) |
| [Earth Hacks 2027](https://ourart.ai/hackathons/#event/hc-b34fda3401eaf4) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-23 | [公告](https://earthhacks.dev/) · [来源](https://hackathons.hackclub.com/) |
| [London Aerospace Hackathon](https://luma.com/tqnpm7ih) | 黑客松 · 线下 · 伦敦 | — | 2027-01-23 | [公告](https://luma.com/tqnpm7ih) |
| [T-Spark 大湾区青少年 AI 黑客松](https://luma.com/ym7gxt0e) | 黑客松 · 混合 · 深圳 · 中国 | — | 2027-01-23 | [公告](https://luma.com/ym7gxt0e) |
| [SearchHack 2.0 实时搜索黑客松](https://luma.com/telem-prtl) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-24 | [公告](https://luma.com/telem-prtl) |
| [DeveloperWeek 2027 黑客松](https://developerweek-2027-hackathon.devpost.com/) | 黑客松 · 混合 · 圣克拉拉 · 美国 | — | 2027-01-25 | [公告与报名](https://developerweek-2027-hackathon.devpost.com/) |
| [ShipIt 2027 大连黑客松](https://www.shipit.cn/) | 黑客松 · 线下 · 大连 · 中国 | — | 2027-01-25 | [公告](https://www.shipit.cn/) |
| [GNEC 2027 冬季黑客松](https://gnec-hackathon-2027-winter.devpost.com/) | 黑客松 · 线上 | — | 2027-01-26 | [公告与报名](https://gnec-hackathon-2027-winter.devpost.com/) |
| [Hong Kong Techathon+ 第十一届](https://ourart.ai/hackathons/#event/hktechathon-11) | 黑客松 · 线下 · 香港 · 中国 | — | 2027-01-28 | [公告](https://www.hktechathon.com/) |
| [CMBB Biotech Bridge 2027 生物技术黑客松](https://www.fau.edu/science/research/cmbb/hackathon/index.php) | 黑客松 · 线下 · 博卡拉顿 · 美国 | — | 2027-01-29 | [公告](https://www.fau.edu/science/research/cmbb/hackathon/index.php) |
| [Postman × Claude 智能体与 API 黑客松](https://luma.com/anthropic-postman-SF-hackathon) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-29 | [公告](https://luma.com/anthropic-postman-SF-hackathon) |
| [Speed Demon II 金门大奖赛](https://speeddemon.dev/2027/) | 黑客松 · 线上 | — | 2027-01-29 | [公告](https://speeddemon.dev/2027/) |
| [ASU 视频与具身智能黑客松](https://luma.com/asu-video-to-physical-ai-hackathon-jan-2027) | 黑客松 · 线下 · 坦佩 · 美国 | — | 2027-01-30 | [公告](https://luma.com/asu-video-to-physical-ai-hackathon-jan-2027) |
| [Beacon Hacks](https://ourart.ai/hackathons/#event/hc-cb4225ea5b791e) | 黑客松 · 线下 · 库比蒂诺 · 美国 | — | 2027-01-30 | [公告](https://beaconhacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [INCURSION 2027](https://www.incursion.tech/universe) | 黑客松 · 混合 · 待公布 | — | 2027-01-30 | [公告](https://www.incursion.tech/universe) |
| [NSH @RPI 2027](https://nsh-rpi-2027.devpost.com/) | 黑客松 · 线下 · 特洛伊 · 美国 | — | 2027-01-30 | [公告](https://nsh-rpi-2027.devpost.com/) |
| [VisionHacks 计算机视觉黑客松](https://www.visionhacks.com/) | 黑客松 · 线下 · 奥克维尔 · 加拿大 | — | 2027-01-30 | [公告](https://www.visionhacks.com/) |
| [HackTitan 2027](https://hacktitan.devpost.com/) | 黑客松 · 线上 | — | 2027-02-02 | [公告与报名](https://hacktitan.devpost.com/) |
| [MLH 全球黑客周 · 智能体](https://ghw.mlh.io/events/agents) | 黑客松 · 线上 | — | 2027-02-05 | [公告与报名](https://ghw.mlh.io/events/agents) |
| [哥伦比亚大学 DevFest 2027](https://columbia-devfest-2027.devpost.com/) | 黑客松 · 线下 · 纽约 · 美国 | — | 2027-02-06 | [公告](https://columbia-devfest-2027.devpost.com/) · [来源](https://devpost.com/c/artificial-intelligence) |
| [SpartaHack 12 密歇根州立大学黑客松](https://www.spartahack.com/) | 黑客松 · 线下 · 东兰辛 · 美国 | — | 2027-02-06 | [公告与报名](https://www.spartahack.com/) |
| [南洋理工大学 Beyond Binary 科技挑战赛 2027](https://ntu-beyond-binary-2027.devpost.com/) | 黑客松 · 线下 · 新加坡 · 新加坡 | — | 2027-02-09 | [公告与报名](https://ntu-beyond-binary-2027.devpost.com/) |
| [PHANTOM](https://ourart.ai/hackathons/#event/hc-595f167b4e9488) | 黑客松 · 线下 · 费城 · 美国 | — | 2027-02-12 | [公告](https://phantom.hackclub.com/) · [来源](https://hackathons.hackclub.com/) |
| [TreeHacks 2027 斯坦福大学黑客松](https://treehacks.com/) | 黑客松 · 线下 · 斯坦福 · 美国 | — | 2027-02-12 | [公告](https://treehacks.com/) · [报名](https://trunk.treehacks.com/) |
| [Hack the Web 实时网络智能体黑客松](https://luma.com/telem-9k55) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-02-19 | [公告与报名](https://luma.com/telem-9k55) |
| [INCEPTRIX 3.0](https://inceptrix.in/) | 黑客松 · 混合 · 班加罗尔 · 印度 | — | 2027-02-19 | [公告与报名](https://inceptrix.in/) |
| [HackSmart 2.0 电动出行黑客松](https://unstop.com/hackathons/hacksmart-20-geek-room-1799091) | 黑客松 · 混合 · 古尔冈 · 印度 | — | 2027-02-20 | [公告与报名](https://unstop.com/hackathons/hacksmart-20-geek-room-1799091) |
| [RebelHacks 2027](https://rebelhacks.com/) | 黑客松 · 线下 · 拉斯维加斯 · 美国 | — | 2027-02-20 | [公告与报名](https://rebelhacks.com/) |
| [ATM 多伦多智能体支付黑客松 2.0](https://atmhackathon.devpost.com/) | 黑客松 · 线下 · 多伦多 · 加拿大 | — | 2027-02-21 | [公告](https://atmhackathon.devpost.com/) · [来源](https://devpost.com/c/blockchain) |
| [ForgeHacks 2027 硬件黑客松](https://forgehacks-biztech.devpost.com/) | 黑客松 · 线下 · 温哥华 · 加拿大 | — | 2027-02-26 | [公告](https://forgehacks-biztech.devpost.com/) |
| [南洋理工大学 EEE 机器人创新黑客松 2026](https://event.ntu.edu.sg/document/a369291b-5530-4844-a22d-7530cb5d4cba) | 黑客松 · 线下 · 新加坡 · 新加坡 | — | 2027-02-26 | [公告](https://event.ntu.edu.sg/document/a369291b-5530-4844-a22d-7530cb5d4cba) |
| [杜克大学 SCAI 2027 社会创新创意赛](https://sites.duke.edu/scai/hackathon/) | 黑客松 · 线下 · 达勒姆 | — | 2027-02-27 | [公告](https://sites.duke.edu/scai/hackathon/) |
| [Hack-Nation 第八届全球 AI 黑客松](https://luma.com/9j6zoc6n) | 黑客松 · 混合 · 多地 · 全球 | — | 2027-02-27 | [公告与报名](https://luma.com/9j6zoc6n) |
| [Pakistan Hardware Hack 27](https://ourart.ai/hackathons/#event/hc-de29a754043f3b) | 黑客松 · 线下 · 拉合尔 · 巴基斯坦 | — | 2027-02-27 | [公告](https://teenhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [长三角 OPC 人工智能应用创新技能大赛](https://community.xiaohuanxiong.com/2026-winter/competition) | OPC · 混合 · 上海 · 中国 | — | 2027-02-27 | [公告](https://community.xiaohuanxiong.com/2026-winter/competition) |
| [Build Beyond 学生黑客松](https://build-beyond.devpost.com/) | 黑客松 · 线上 | — | 2027-03-01 | [公告与报名](https://build-beyond.devpost.com/) |
| [HackLab #3 柏林 AI 与机器人黑客松](https://luma.com/raz2cujk) | 黑客松 · 线下 · 柏林 · 德国 | — | 2027-03-13 | [公告与报名](https://luma.com/raz2cujk) |
| [Talentbank 科技黑客松第二期](https://www.techhackathon.com/) | 黑客松 · 线上 | — | 2027-03-15 | [公告与报名](https://www.techhackathon.com/) |
| [欧洲 AI 智能黑客松](https://events.eurodefense.tech/ai-intelligence-2027) | 黑客松 · 线下 · 贝尔格莱德 · 塞尔维亚 | — | 2027-03-19 | [公告与报名](https://events.eurodefense.tech/ai-intelligence-2027) |
| [checkpoint journeys — hanoi](https://ourart.ai/hackathons/#event/hc-22779359b3d61f) | 黑客松 · 线下 · 河内 · 越南 | — | 2027-03-20 | [公告](https://hanoi.checkpointhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [英国无人机自主挑战赛 2027](https://www.ukdac.com/) | 黑客松 · 线下 · 伦敦 · 英国 | — | 2027-04-03 | [公告](https://www.ukdac.com/) |
| [Telos Hacks](https://ourart.ai/hackathons/#event/hc-4ceaddb2cce335) | 黑客松 · 线下 · 旧金山湾区 · 美国 | — | 2027-04-17 | [公告](https://hack.telost.org/) · [来源](https://hackathons.hackclub.com/) |
| [BearHacks 2027](https://bearhacks2027.devpost.com/) | 黑客松 · 线下 · 密西沙加 · 加拿大 | — | 2027-04-23 | [公告与报名](https://bearhacks2027.devpost.com/) · [来源](https://www.bearhacks.com/) |
| [BR41N.IO 脑机接口设计黑客松 2027](https://www.gtec.at/hackathon/2027-spring-school/) | 黑客松 · 混合 · 多地 · 全球 | — | 2027-04-24 | [公告与报名](https://www.gtec.at/hackathon/2027-spring-school/) |
| [DeveloperWeek 纽约 2027 黑客松](https://developerweek-new-york-2027.devpost.com/) | 黑客松 · 混合 · 锡考克斯 · 美国 | — | 2027-05-31 | [公告与报名](https://developerweek-new-york-2027.devpost.com/) |
| [Almaden Hacks](https://ourart.ai/hackathons/#event/hc-bc6a859acfc7bd) | 黑客松 · 线下 · 圣何塞 · 美国 | — | 2027-06-05 | [公告](https://almadenhacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [DevNetwork API、云与 AI 黑客松 2027](https://devnetwork-api-hackathon-2027.devpost.com/) | 黑客松 · 混合 · 圣克拉拉 · 美国 | — | 2027-09-09 | [公告与报名](https://devnetwork-api-hackathon-2027.devpost.com/) |
| [Claude Code Impact Lab 波哥大：Human &amp; AI Flourishing](https://luma.com/claude-zqrg) | 黑客松 · 线下 · 波哥大 | — | — | [公告](https://luma.com/claude-zqrg) |
| [Claude Impact Lab 墨尔本](https://luma.com/claude-ggvx) | 黑客松 · 线下 · 墨尔本 | — | — | [公告](https://luma.com/claude-ggvx) |
| [HALO 2027 冰球数据挑战赛](https://students.dbx.community/halo) | 黑客松 · 混合 · 费城 · 美国 | — | — | [公告与报名](https://students.dbx.community/halo) |
| [EasyEDA Spark 2026 硬件创作计划](https://oshwlab.com/activities/easyeda-spark-2026) | 黑客松 · 线上 | — | — | [公告与报名](https://oshwlab.com/activities/easyeda-spark-2026) · [来源](https://jlcpcb.com/news/jlc-spark-conference-2026) |
| [Google 工程智能体挑战赛 · Physical-Engineering’s Last Exam](https://www.kaggle.com/competitions/physical-engineerings-last-exam) | 黑客松 · 线上 | — | — | [公告与报名](https://www.kaggle.com/competitions/physical-engineerings-last-exam) |
| [海光 DCU「国芯国模」黑客松](https://mp.weixin.qq.com/s/zVldBHFJGILIGTm-7tAmsg) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/zVldBHFJGILIGTm-7tAmsg) |
| [华为算法挑战赛第 40 期 · 大规模推理请求内核图在线调度](https://developer.huaweicloud.com/competition/information/1300000410/introduction) | 黑客松 · 线上 | — | — | [公告与报名](https://developer.huaweicloud.com/competition/information/1300000410/introduction) · [来源](https://developer.huaweicloud.com/tags/200128/post_1) |
| [MiniCPM 火种计划 S2 智能硬件赛道](https://openbmb.cn/docs/community/minicpm-spark-program-hardware) | 黑客松 · 线上 | — | — | [公告](https://openbmb.cn/docs/community/minicpm-spark-program-hardware) |
| [Spatial Joy 2026 · Rokid 全球开发大赛](https://ourart.ai/hackathons/#event/rokid-spatial-joy-2026) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告与报名](https://spatialjoy.rokid.com/2026) |
| [Z·Inf 2026 全国黑客松南京站](https://mp.weixin.qq.com/s/1JiR_M7D5g2Z8zaTGfgXMw) | 黑客松 · 线下 · 南京 | — | — | [公告](https://mp.weixin.qq.com/s/1JiR_M7D5g2Z8zaTGfgXMw) |

## 已截止或已结束 · 598

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [ETHChiangmai 2026 清迈黑客松](https://ethchiangmai.com/hackathon/registration) | 黑客松 · 线下 · 清迈 | 2026-01-25 16:59 UTC | 2026-01-28 | [公告](https://ethchiangmai.com/hackathon/registration) |
| [环球黑客松 AI Hackathon Tour 2026 高校联赛](https://mp.weixin.qq.com/s/7WJQCiRDo2lexSBrWh4mow) | 黑客松 · 线上 | 2026-02-10 | — | [公告](https://mp.weixin.qq.com/s/7WJQCiRDo2lexSBrWh4mow) |
| [世界银行 Small AI for Development 黑客松](https://www.worldbank.org/en/events/2026/10/19/global-ai-and-digital-summit-2026) | 黑客松 · 线上 | 2026-09-26 | 2026-10-03 | [公告](https://www.worldbank.org/en/events/2026/10/19/global-ai-and-digital-summit-2026) |
| [2026 和泰 AI 黑客松](https://ht-hackathon.tw/tw/) | 黑客松 · 混合 · 待公布 | 2026-10-14 05:00 UTC | 2026-11-07 | [公告](https://ht-hackathon.tw/tw/) |
| [HackerWrath 3.0](https://unstop.com/hackathons/hackerwrath-30-guru-nanak-dev-university-gndu-amritsar-1764531) | 黑客松 · 线下 · 阿姆利则 · 印度 | 2026-10-20 18:29 UTC | 2026-10-22 | [公告](https://unstop.com/hackathons/hackerwrath-30-guru-nanak-dev-university-gndu-amritsar-1764531) |
| [HIV Hackathon 2026](https://hivhackathon.hk/index.html) | 黑客松 · 线下 · 香港 · 中国 | 2026-10-21 | — | [公告](https://hivhackathon.hk/index.html) |
| [GOTC 少年开源 AI 黑客松](https://www.oschina.net/news/503065) | 黑客松 · 线下 · 北京 | 2026-10-31 | 2026-11-07 | [公告](https://www.oschina.net/news/503065) |
| [第四届开放原子大赛 · 开源行业解决方案创新赛](https://www.oschina.net/oa2026/) | 黑客松 · 混合 · 北京 | 2026-10-31 | 2026-11-13 | [公告](https://www.oschina.net/oa2026/) · [来源](https://events.waytoagi.com/events/e_fa883cfcd9) |
| [第四届 Cardif InsurHack 法国巴黎人寿校园黑客松](https://contest.bhuntr.com/tw/2026_cardif_insurhack/) | 黑客松 · 混合 · 台北 · 中国 | 2026-11-06 09:00 UTC | 2027-01-19 | [公告](https://contest.bhuntr.com/tw/2026_cardif_insurhack/) |
| [NITS Hacks 9.0 编程赛道](https://unstop.com/hackathons/coding-track-nits-hacks-90-national-institute-of-technology-nit-silchar-1795122) | 黑客松 · 线上 | 2026-11-10 15:00 UTC | 2026-11-10 | [公告](https://unstop.com/hackathons/coding-track-nits-hacks-90-national-institute-of-technology-nit-silchar-1795122) |
| [INFRASHIFT Hackathon 2026](https://unstop.com/hackathons/infrashift-infrasitycom-1792835) | 黑客松 · 线下 · 新德里 · 印度 | 2026-11-11 18:29 UTC | 2026-11-14 | [公告](https://unstop.com/hackathons/infrashift-infrasitycom-1792835) · [来源](https://unstop.com/hackathons/infrashift-infrasitycom-1792835/amp) |
| [The DevForge Hackathon](https://unstop.com/hackathons/the-devforge-hackathon-scaler-school-of-technology-bengaluru-karnataka-1765465) | 黑客松 · 混合 · 班加罗尔 · 印度 | 2026-11-12 18:29 UTC | 2026-11-26 | [公告](https://unstop.com/hackathons/the-devforge-hackathon-scaler-school-of-technology-bengaluru-karnataka-1765465) · [来源](https://unstop.com/competitions/1765465) |
| [PokerBots 2026](https://unstop.com/hackathons/pokerbots-synergy-26-international-institute-of-information-technology-iiit-bangalore-1762863) | 黑客松 · 线上 | 2026-11-12 18:29 UTC | — | [公告](https://unstop.com/hackathons/pokerbots-synergy-26-international-institute-of-information-technology-iiit-bangalore-1762863) |
| [Meta Earth 黑客松 Beacon](https://www.mec.me/zh-TW/hackathon/beacon) | 黑客松 · 混合 · 台北 · 中国 | 2026-11-13 | — | [公告](https://www.mec.me/zh-TW/hackathon/beacon) |
| [HackNPitch 2026](https://unstop.com/hackathons/hacknpitch-e-summit26-jadavpur-university-jadavpur-university-kolkata-1780735) | 黑客松 · 线下 · 加尔各答 · 印度 | 2026-11-14 18:29 UTC | 2026-11-20 | [公告](https://unstop.com/hackathons/hacknpitch-e-summit26-jadavpur-university-jadavpur-university-kolkata-1780735) |
| [Build @ Deerfield 医疗 AI 黑客松](https://www.outofpocket.health/build-at-deerfield) | 黑客松 · 混合 · 纽约 · 美国 | 2026-11-19 | 2026-12-12 | [公告](https://www.outofpocket.health/build-at-deerfield) |
| [珠海人工智能 OPC 创业大赛](https://ourart.ai/hackathons/#event/zhuhai-opc-26) | OPC · 混合 · 珠海 · 中国 | 2026-11-20 | — | [公告](https://zhrsj.zhuhai.gov.cn/ywdt/zhdt/content/post_3957423.html) |
| [Silicon Sprint 2026](https://unstop.com/hackathons/silicon-sprint-2026-nitk-surathkal-1814263) | 黑客松 · 线上 | 2026-11-27 10:20 UTC | 2026-11-27 | [公告](https://unstop.com/hackathons/silicon-sprint-2026-nitk-surathkal-1814263) |
| [K\! Hacks 4.0](https://unstop.com/hackathons/k-hacks-40-anna-university-au-chennai-1772496) | 黑客松 · 混合 · 金奈 · 印度 | 2026-11-27 18:29 UTC | 2026-12-17 | [公告](https://unstop.com/hackathons/k-hacks-40-anna-university-au-chennai-1772496) |
| [404 Hackathon](https://unstop.com/hackathons/404-hackathon-hax-baby-1793392) | 黑客松 · 线上 | 2026-11-27 18:30 UTC | 2026-11-29 | [公告](https://unstop.com/hackathons/404-hackathon-hax-baby-1793392) |
| [Meta Earth 黑客松 HARBOR](https://www.mec.me/en-US/hackathon/harbor) | 黑客松 · 线上 | 2026-11-29 15:59 UTC | 2026-11-16 | [公告](https://www.mec.me/en-US/hackathon/harbor) |
| [全球超级个体 OPC 3.0 创新创业大赛 · 第二赛季](https://ourart.ai/hackathons/#event/gec-opc-2026-s2) | OPC · 混合 · 长沙 · 中国 | 2026-11-30 | — | [公告](https://opc.gecacademy.cn/) |
| [NextWave 2026 AI 法创黑客松](https://aiscuclub.github.io/nextweave2026/) | 黑客松 · 混合 · 台北 · 中国 | 2026-11-30 15:59 UTC | 2026-12-27 | [公告](https://aiscuclub.github.io/nextweave2026/) · [来源](https://aiscuclub.github.io/nextweave2026/NextWave_AI%E6%B3%95%E5%89%B5%E9%BB%91%E5%AE%A2%E6%9D%BE_%E7%B0%A1%E7%AB%A0.pdf) |
| [联通杯上海市人工智能开源教育创新大赛](https://ourart.ai/hackathons/#event/sh-ai-open-2026) | 黑客松 · 混合 · 上海 · 中国 | 2026-12-04 | — | [公告](https://b-smile.shec.edu.cn/ai-edu-competition/web/index) |
| [NeuroHack 2027 计算神经科学黑客松](https://unstop.com/hackathons/neurohack-2027-iit-madras-1781449) | 黑客松 · 混合 · 金奈 · 印度 | 2026-12-04 11:30 UTC | — | [公告](https://unstop.com/hackathons/neurohack-2027-iit-madras-1781449) |
| [uOttaHack 9 渥太华黑客松](https://2027.uottahack.ca/) | 黑客松 · 线下 · 渥太华 · 加拿大 | 2026-12-05 | 2027-01-15 | [公告](https://2027.uottahack.ca/) · [来源](https://ca.linkedin.com/company/uottahack) |
| [卡内基梅隆大学联邦学习黑客松](https://guides.library.cmu.edu/hackathon) | 黑客松 · 混合 · 匹兹堡 · 美国 | 2026-12-07 | 2027-01-06 | [公告](https://guides.library.cmu.edu/hackathon) |
| [WSDM Cup 2027 社区笔记智能体赛](https://noteagents.org/) | 黑客松 · 线上 | 2026-12-11 | 2026-11-18 | [公告](https://noteagents.org/) |
| [洄游 · 成都 AI 与空间交互黑客松](https://ourart.ai/hackathons/#event/seeed-chengdu-2027) | 黑客松 · 线下 · 成都 · 中国 | 2026-12-13 | 2027-01-09 | [公告](https://luma.com/28i962gj) |
| [iQOO Builders Cup 印度站](https://iqoobuilderscup.reskilll.com/) | 黑客松 · 混合 · 班加罗尔 · 印度 | 2026-12-15 | 2026-12-09 | [公告](https://iqoobuilderscup.reskilll.com/) |
| [AECO 2027 建筑行业黑客松](https://luma.com/gpm4s6w7) | 黑客松 · 线下 · 慕尼黑 · 德国 | 2026-12-15 | 2027-01-14 | [公告](https://luma.com/gpm4s6w7) |
| [千问 AI 创造大赛 · 小应用赛道](https://ourart.ai/hackathons/#event/qianwen-go-2026) | 黑客松 · 线上 | 2026-12-15 | — | [公告](https://b.qianwen.com/apps/KinRJzhzq/routes/contest?tab=coding) |
| [HackZ’26](https://unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729) | 黑客松 · 混合 · 待公布 | 2026-12-15 04:30 UTC | 2027-01-29 | [公告](https://unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729) |
| [McHacks 14 麦吉尔大学黑客松](https://mchacks.ca/) | 黑客松 · 线下 · 蒙特利尔 · 加拿大 | 2026-12-15 04:59 UTC | 2027-01-16 | [公告](https://mchacks.ca/) |
| [CTF · Capture The Flag（Shaastra 2027）](https://unstop.com/hackathons/ctf-capture-the-flag-iit-madras-1782683) | 黑客松 · 混合 · 待公布 | 2026-12-15 13:30 UTC | — | [公告](https://unstop.com/hackathons/ctf-capture-the-flag-iit-madras-1782683) |
| [造化首届体素游戏创作大赛](https://ourart.ai/hackathons/#event/zaohua-voxel-2026) | 黑客松 · 线上 | 2026-12-15 15:59 UTC | — | [公告](https://zaohua.qq.com/activity/voxel-jam-2026) |
| [奥迪沙能源创新黑客松 2027](https://unstop.com/hackathons/odisha-energy-innovation-challenge-hackathon-2027-odisha-energy-innovation-challange-hackathon-2027-paniit-al-1836876) | 黑客松 · 混合 · 布巴内什瓦尔 · 印度 | 2026-12-15 18:29 UTC | 2026-12-16 | [公告](https://unstop.com/hackathons/odisha-energy-innovation-challenge-hackathon-2027-odisha-energy-innovation-challange-hackathon-2027-paniit-al-1836876) |
| [QNX 全球黑客松](https://qnx.devpost.com/) | 黑客松 · 线上 | 2026-12-15 19:00 UTC | 2026-11-02 | [公告](https://qnx.devpost.com/) · [来源](https://qnx.devpost.com/details/dates) |
| [嗨客大理 2026](https://hackdali.mtpark.ai/) | 黑客松 · 线下 · 大理 · 中国 | 2026-12-17 15:59 UTC | 2026-12-19 | [公告](https://hackdali.mtpark.ai/) |
| [Meta Horizon 创作者大赛 · 手机游戏开发赛](https://mhcp-game-build.devpost.com/) | 黑客松 · 线上 | 2026-12-18 | 2026-11-23 | [公告](https://mhcp-game-build.devpost.com/) · [来源](https://mhcp-game-build.devpost.com/rules) |
| [SusHi Tech Tokyo 2027 创业路演](https://ourart.ai/hackathons/#event/tokyo-sushi-tech-2027) | 创业赛 · 线下 · 东京 · 日本 | 2026-12-18 08:00 UTC | 2027-05-20 | [公告](https://sushitech-startup.metro.tokyo.lg.jp/en/recruiting-pitch/) |
| [官鸥黑客松暨 OPC 年度盛典](https://ourart.ai/hackathons/#event/guanu-hack-2026) | 黑客松 · OPC · 混合 · 昆明 · 中国 | 2026-12-18 15:59 UTC | 2026-12-27 | [公告](https://hackathon.sparko.cn/) |
| [启元星计划首届创作者大赛 · 创意征集赛](https://dev.primebot.com/contest/1) | 黑客松 · 线上 | 2026-12-19 | 2026-11-28 | [公告](https://dev.primebot.com/contest/1) |
| [IITM FedEx SMART Center 黑客松](https://unstop.com/hackathons/shaastra-fedex-hackathon-2027-iit-madras-1866058) | 黑客松 · 混合 · 金奈 · 印度 | 2026-12-19 | 2027-01-05 | [公告](https://unstop.com/hackathons/shaastra-fedex-hackathon-2027-iit-madras-1866058) · [来源](https://unstop.com/hackathons/shaastra-fedex-hackathon-2027-iit-madras-1866058/amp) |
| [PICO Space Program 2026 中国区开发者大赛](https://spaceprogram-cn.picoxr.com/#timeline) | 黑客松 · 混合 · 北京 · 中国 | 2026-12-19 01:00 UTC | 2026-12-26 | [公告](https://spaceprogram-cn.picoxr.com/#timeline) · [来源](https://developer-cn.picoxr.com/blog/pico-space-program-CN-is-now-live/) |
| [ATLAS 提示词到产品黑客松 2026](https://unstop.com/hackathons/atlas-hackathon-2026-prompt-to-product-atlas-skilltech-university-maharashtra-1820748) | 黑客松 · 混合 · 孟买 · 印度 | 2026-12-19 18:29 UTC | 2026-12-19 | [公告](https://unstop.com/hackathons/atlas-hackathon-2026-prompt-to-product-atlas-skilltech-university-maharashtra-1820748) |
| [泰国 GPF 会员体验创新黑客松 2026](https://minio.contester.life/contest/gpf-hackathon-2026) | 黑客松 · 混合 · 多地 · 泰国 | 2026-12-20 | — | [公告](https://minio.contester.life/contest/gpf-hackathon-2026) |
| [香港 IoT 数据黑客松 2027](https://ourart.ai/hackathons/#event/hk-iot-data-27) | 黑客松 · 线下 · 香港 · 中国 | 2026-12-20 15:59 UTC | 2027-03-20 | [公告](https://ec.hkust.edu.hk/events/iot-data-hackathon-2027) |
| [Serverpod Flutter Butler 应用挑战](https://serverpod.devpost.com/) | 黑客松 · 线上 | — | 2025-12-09 | [公告](https://serverpod.devpost.com/) |
| [Google Gemini 3 Hackathon](https://gemini3.devpost.com/) | 黑客松 · 线上 | — | 2025-12-17 | [公告](https://gemini3.devpost.com/) |
| [Commit To Change AI 智能体黑客松](https://www.encodeclub.com/programmes/comet-resolution-v2-hackathon) | 黑客松 · 线上 | — | 2026-01-13 | [公告](https://www.encodeclub.com/programmes/comet-resolution-v2-hackathon) |
| [Reddit Daily Games Hackathon](https://redditdailygames2026.devpost.com/) | 黑客松 · 线上 | — | 2026-01-15 | [公告](https://redditdailygames2026.devpost.com/) · [来源](https://redditdailygames2026.devpost.com/details/dates) |
| [Rebel in Paradise AI 智能体黑客松](https://mp.weixin.qq.com/s/d2Y7279fOX5BR0H-rxcsDw) | 黑客松 · 混合 · 多地 | — | 2026-01-19 | [公告](https://mp.weixin.qq.com/s/d2Y7279fOX5BR0H-rxcsDw) |
| [DevStudio 2026 by Logitech](https://devstudiologitech2026.devpost.com/) | 黑客松 · 线上 | — | 2026-01-21 | [公告](https://devstudiologitech2026.devpost.com/) · [来源](https://devstudiologitech2026.devpost.com/details/dates) |
| [Elasticsearch Agent Builder Hackathon](https://elasticsearch.devpost.com/) | 黑客松 · 线上 | — | 2026-01-22 | [公告](https://elasticsearch.devpost.com/) · [来源](https://elasticsearch.devpost.com/details/dates) |
| [DigitalOcean Gradient AI Hackathon](https://digitalocean.devpost.com/) | 黑客松 · 线上 | — | 2026-01-28 | [公告](https://digitalocean.devpost.com/) · [来源](https://digitalocean.devpost.com/details/dates) |
| [ETHGlobal HackMoney 2026](https://ethglobal.com/events/hackmoney2026) | 黑客松 · 线上 | — | 2026-01-30 | [公告](https://ethglobal.com/events/hackmoney2026) |
| [MAL.LAB Launchpad S1](https://mp.weixin.qq.com/s/sqLDwIx5NUw2SCJRNlzA2w) | 黑客松 · 线下 · 上海 | — | 2026-01-30 | [公告](https://mp.weixin.qq.com/s/sqLDwIx5NUw2SCJRNlzA2w) |
| [Amazon Nova AI Hackathon](https://amazon-nova.devpost.com/) | 黑客松 · 线上 | — | 2026-02-02 | [公告](https://amazon-nova.devpost.com/) · [来源](https://amazon-nova.devpost.com/details/dates) |
| [Chainlink Convergence 黑客松](https://mp.weixin.qq.com/s/TmxMp6XHj_WBEfLQZCaqtw) | 黑客松 · 线上 | — | 2026-02-06 | [公告](https://mp.weixin.qq.com/s/TmxMp6XHj_WBEfLQZCaqtw) |
| [Continual Learning Hackathon](https://luma.com/intercomai) | 黑客松 · 线下 · 旧金山 | — | 2026-02-06 | [公告](https://luma.com/intercomai) |
| [Granola x Google DeepMind Hackathon](https://luma.com/granola-deepmind) | 黑客松 · 线下 · 伦敦 | — | 2026-02-07 | [公告](https://luma.com/granola-deepmind) |
| [「AI 终端新物种」京东 JoyInside 首届创新大赛](https://docs.watcha.cn/post/jingdong-0326/) | 黑客松 · 混合 · 宿迁 · 中国 | — | 2026-03-26 | [公告](https://docs.watcha.cn/post/jingdong-0326/) |
| [AI Builder Challenge 2026](https://www.aibuilderchallenge.bg/) | 黑客松 · 线上 | — | 2026-04-01 | [公告](https://www.aibuilderchallenge.bg/) |
| [第八届 MindSpore 量子计算黑客松](https://micos.genomics.cn/mindspore/) | 黑客松 · 线上 | — | 2026-04-24 | [公告](https://micos.genomics.cn/mindspore/) |
| [Sea × OpenAI Codex Hackathon](https://luma.com/kv0kks2a) | 黑客松 · 线下 · 新加坡 | — | 2026-06-06 | [公告](https://luma.com/kv0kks2a) |
| [UC Berkeley AI Hackathon 2026](https://aihackberkeley.org/) | 黑客松 · 线下 · 伯克利 | — | 2026-06-20 | [公告](https://aihackberkeley.org/) |
| [Backblaze Generative Media Hackathon](https://backblaze-generative-media.devpost.com/) | 黑客松 · 线上 | — | 2026-06-22 | [公告](https://backblaze-generative-media.devpost.com/) · [来源](https://backblaze-generative-media.devpost.com/details/dates) |
| [DSH Hacks V2](https://dsh-hacks-v2.devpost.com/) | 黑客松 · 线上 | — | 2026-06-24 | [公告](https://dsh-hacks-v2.devpost.com/) · [来源](https://dsh-hacks-v2.devpost.com/details/dates) |
| [LUMA Hackathon](https://luma-hackathon-fall.devpost.com/) | 黑客松 · 线上 | — | 2026-06-26 | [公告](https://luma-hackathon-fall.devpost.com/) · [来源](https://luma-hackathon-fall.devpost.com/details/dates) |
| [Gemini AI Hackathon @ Google Japan](https://luma.com/geminitokyo) | 黑客松 · 线下 · 东京 | — | 2026-06-27 | [公告](https://luma.com/geminitokyo) |
| [CockroachDB × AWS 黑客松](https://cockroachdb-ai.devpost.com/) | 黑客松 · 线上 | — | 2026-06-30 | [公告](https://cockroachdb-ai.devpost.com/) · [来源](https://cockroachdb-ai.devpost.com/details/dates) |
| [Build with DataHub: The Agent Hackathon](https://datahub.devpost.com/) | 黑客松 · 线上 | — | 2026-07-06 | [公告](https://datahub.devpost.com/) · [来源](https://datahub.devpost.com/details/dates) |
| [Global Innovation Build Challenge V2](https://gibc-v2.devpost.com/) | 黑客松 · 线上 | — | 2026-07-11 | [公告](https://gibc-v2.devpost.com/) · [来源](https://gibc-v2.devpost.com/details/dates) |
| [AMD AI DevMaster 黑客松](https://luma.com/amd-4dhi) | 黑客松 · 线上 | — | 2026-07-15 | [公告](https://luma.com/amd-4dhi) |
| [AdventureX 2026 杭州站](https://www.adventure-x.cn/en/) | 黑客松 · 线下 · 杭州 | — | 2026-07-22 | [公告](https://www.adventure-x.cn/en/) |
| [CALL-E: Your Code Is Calling](https://call-e.devpost.com/) | 黑客松 · 线上 | — | 2026-07-23 | [公告](https://call-e.devpost.com/) · [来源](https://call-e.devpost.com/details/dates) |
| [Agentic Cinema: The Blockbuster Hackathon](https://agentic-cinema.devpost.com/) | 黑客松 · 线上 | — | 2026-07-27 | [公告](https://agentic-cinema.devpost.com/) · [来源](https://agentic-cinema.devpost.com/details/dates) |
| [2026 Unity 中国开发挑战赛](https://unity.cn/ucdc2026) | 黑客松 · 线上 | — | 2026-07-28 | [公告](https://unity.cn/ucdc2026) |
| [RevenueCat Shipaton 2026](https://revenuecat-shipaton-2026.devpost.com/) | 黑客松 · 线上 | — | 2026-07-31 | [公告](https://revenuecat-shipaton-2026.devpost.com/) · [来源](https://revenuecat-shipaton-2026.devpost.com/details/dates) |
| [Agents for Humans Hackathon](https://agentsforhumans.devpost.com/) | 黑客松 · 线上 | — | 2026-08-10 | [公告](https://agentsforhumans.devpost.com/) · [来源](https://agentsforhumans.devpost.com/details/dates) |
| [HackHarvard China Challenge 2026](https://www.hhuh.io/china) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-08-21 | [公告](https://www.hhuh.io/china) |
| [Bittensor 全球子网黑客松](https://www.hackquest.io/hackathons/Bittensor-Global-Subnet-Hackathon) | 黑客松 · 线上 | — | 2026-08-22 | [公告](https://www.hackquest.io/hackathons/Bittensor-Global-Subnet-Hackathon) |
| [CITY OS 产品型 CEO 黑客松](https://preview.aihuashen.com/cityos) | 黑客松 · 混合 · 待公布 · 中国 | — | 2026-08-24 | [公告](https://preview.aihuashen.com/cityos) |
| [The WebMCP Challenge](https://webmcp.devpost.com/) | 黑客松 · 线上 | — | 2026-08-25 | [公告](https://webmcp.devpost.com/) · [来源](https://webmcp.devpost.com/details/dates) |
| [Nebius × NVIDIA Global AI Hackathon](https://nebiusglobalaihackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-08-26 | [公告](https://nebiusglobalaihackathon.devpost.com/) · [来源](https://nebiusglobalaihackathon.devpost.com/details/dates) |
| [OpenCV AI Competition 2026](https://opencv26.devpost.com/) | 黑客松 · 线上 | — | 2026-08-26 | [公告](https://opencv26.devpost.com/) · [来源](https://opencv26.devpost.com/details/dates) |
| [VentureD Hackathon 2026](https://venturedhackathon.com/) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-08-27 | [公告](https://venturedhackathon.com/) |
| [AI 造物黑客松·福州首站](https://join.moneyai.top/) | 黑客松 · 线下 · 福州 · 中国 | — | 2026-08-28 | [公告](https://join.moneyai.top/) |
| [Build, Ship, Shape: Amazon Developer Hackathon](https://amazonappdev2026.devpost.com/) | 黑客松 · 线上 | — | 2026-08-31 | [公告](https://amazonappdev2026.devpost.com/) · [来源](https://amazonappdev2026.devpost.com/details/dates) |
| [AMD AI 联赛](https://lablab.ai/ai-hackathons/amd-lablab-ai-academy-challenge) | 黑客松 · 线上 | — | 2026-09-01 | [公告](https://lablab.ai/ai-hackathons/amd-lablab-ai-academy-challenge) · [来源](https://lablab.ai/) |
| [Monad Metropolis 全球黑客松](https://hackathon.monad.xyz/) | 黑客松 · 线上 | — | 2026-09-01 | [公告](https://hackathon.monad.xyz/) |
| [复客松·华润三九杯 AI 医疗健康黑客松](https://watcha.cn/activities/activity-2ddYVxCvcrnMdwDr) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-09-10 | [公告](https://watcha.cn/activities/activity-2ddYVxCvcrnMdwDr) |
| [Sime Darby Property 大学生黑客松 2026](https://www.simedarbyproperty.com/universityhackathon/) | 黑客松 · 混合 · 待公布 | — | 2026-09-11 | [公告](https://www.simedarbyproperty.com/universityhackathon/) |
| [CoreWeave Hacks: Agent Loops](https://wandb.ai/site/resources/events/coreweave-hacks-agent-loops-hackathon-with-weights-biases-and-agi-house/) | 黑客松 · 线下 · 旧金山 | — | 2026-09-12 | [公告](https://wandb.ai/site/resources/events/coreweave-hacks-agent-loops-hackathon-with-weights-biases-and-agi-house/) |
| [AWS CDS Agentic AI Partner Hackathon](https://aws-cds-partner.devpost.com/) | 黑客松 · 线上 | — | 2026-09-14 | [公告](https://aws-cds-partner.devpost.com/) · [来源](https://aws-cds-partner.devpost.com/details/dates) |
| [OneAquaHealth IEEE 全球黑客松 2026](https://oneaquahealth-ieee-hackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-09-14 | [公告](https://oneaquahealth-ieee-hackathon.devpost.com/) · [来源](https://oneaquahealth-ieee-hackathon.devpost.com/details/dates) |
| [2026 深圳市第一届「深小应」应急安全 AI 创意大赛](https://www.sz.gov.cn/cn/xxgk/zfxxgj/tzgg/content/post_12982521.html) | 黑客松 · 线上 | — | 2026-09-15 | [公告](https://www.sz.gov.cn/cn/xxgk/zfxxgj/tzgg/content/post_12982521.html) |
| [鲸锐 AI 创作大赛](https://jingrui-ai-competition.youku.com/) | 黑客松 · 混合 · 北京 · 中国 | — | 2026-09-17 | [公告](https://jingrui-ai-competition.youku.com/) |
| [Hack the North 2026](https://hackthenorth.com/) | 黑客松 · 线下 · 滑铁卢 | — | 2026-09-18 | [公告](https://hackthenorth.com/) |
| [MLAI Hackathon 2026](https://mlai-hackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-09-19 | [公告](https://mlai-hackathon.devpost.com/) · [来源](https://mlai-hackathon.devpost.com/details/dates) |
| [SVYCA 青年地球黑客松 2026](https://svycay4e.devpost.com/) | 黑客松 · 混合 · 斯坦福 | — | 2026-09-20 | [公告](https://svycay4e.devpost.com/) · [来源](https://svycay4e.devpost.com/details/dates) |
| [LibTV × 王者荣耀「王者无界剧场计划」AI 短片大赛](https://www.liblib.tv/activity/62) | 黑客松 · 线上 | — | 2026-09-21 | [公告](https://www.liblib.tv/activity/62) |
| [Build With AI: Basics](https://learn-ai-basics.devpost.com/) | 黑客松 · 线上 | — | 2026-09-22 | [公告](https://learn-ai-basics.devpost.com/) · [来源](https://learn-ai-basics.devpost.com/details/dates) |
| [Meta VR Start 开发者大赛 2026](https://start-developer-competition-26.devpost.com/) | 黑客松 · 线上 | — | 2026-09-24 | [公告](https://start-developer-competition-26.devpost.com/) · [来源](https://start-developer-competition-26.devpost.com/details/dates) |
| [Team1 Avalanche Builder Launchpad 线上黑客松](https://luma.com/umdyirg3) | 黑客松 · 线上 | — | 2026-09-24 | [公告](https://luma.com/umdyirg3) |
| [Jāgriti Hacks](https://jagriti-hacks1.devpost.com/) | 黑客松 · 线上 | — | 2026-09-26 | [公告](https://jagriti-hacks1.devpost.com/) · [来源](https://jagriti-hacks1.devpost.com/details/dates) |
| [EurekaDev 2026](https://eurekadev.devpost.com/) | 黑客松 · 线上 | — | 2026-09-27 | [公告](https://eurekadev.devpost.com/) · [来源](https://eurekadev.devpost.com/details/dates) |
| [Ship it Sunday #013 · Jev 主题黑客松](https://luma.com/eau9plgf) | 黑客松 · 线下 · 上海 | — | 2026-09-27 | [公告](https://luma.com/eau9plgf) |
| [Xylem 全球学生创新挑战赛 2026](https://xyleminnovationchallenge.bemyapp.com/) | 黑客松 · 线上 | — | 2026-09-28 | [公告](https://xyleminnovationchallenge.bemyapp.com/) |
| [YouCam API 黑客松](https://youcam-api-skin-ai-ecommerce.devpost.com/) | 黑客松 · 线上 | — | 2026-09-29 | [公告](https://youcam-api-skin-ai-ecommerce.devpost.com/) · [来源](https://youcam-api-skin-ai-ecommerce.devpost.com/details/dates) |
| [Multimodal AI Hackathon 2026](https://multimodal-ai-hackathon-2026-7.devpost.com/) | 黑客松 · 线上 | — | 2026-09-30 | [公告](https://multimodal-ai-hackathon-2026-7.devpost.com/) · [来源](https://multimodal-ai-hackathon-2026-7.devpost.com/details/dates) |
| [Qloo Agentic 黑客松 2026](https://qloo.devpost.com/) | 黑客松 · 线上 | — | 2026-09-30 | [公告](https://qloo.devpost.com/) · [来源](https://qloo.devpost.com/details/dates) |
| [Crypto World's Fair 黑客松 2026](https://colosseum.com/worldsfair) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://colosseum.com/worldsfair) |
| [ForgeHacks Online 2026](https://forgehacks-2026.devpost.com/) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://forgehacks-2026.devpost.com/) · [来源](https://forgehacks-2026.devpost.com/details/dates) |
| [HackFW: MADE Challenge](https://hackfw.devpost.com/) | 黑客松 · 线下 · 沃思堡 | — | 2026-10-01 | [公告](https://hackfw.devpost.com/) · [来源](https://hackfw.devpost.com/details/dates) |
| [回响·48H 青年创造营](https://mp.weixin.qq.com/s/7Qt8Omxy2c0Xjo8PCixmRA) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-10-01 | [公告](https://mp.weixin.qq.com/s/7Qt8Omxy2c0Xjo8PCixmRA) |
| [Hyperbloom October UI/UX 与网页设计黑客松](https://hyperbloom-october.devpost.com/) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://hyperbloom-october.devpost.com/) · [来源](https://hyperbloom-october.devpost.com/details/dates) |
| [Mergetober × Cognee](https://www.wemakedevs.org/hackathons/mergetober) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://www.wemakedevs.org/hackathons/mergetober) |
| [PayPal AI Hackathon 2026](https://paypalaihackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://paypalaihackathon.devpost.com/) · [来源](https://paypalaihackathon.devpost.com/details/dates) |
| [Hack-Nation 第 7 届全球 AI 黑客松](https://luma.com/z3za7zow) | 黑客松 · 混合 · 波士顿 | — | 2026-10-03 | [公告](https://luma.com/z3za7zow) |
| [MHacks 2026](https://www.mhacks.org/) | 黑客松 · 线下 · 安娜堡 | — | 2026-10-03 | [公告](https://www.mhacks.org/) |
| [The Multiplayer Coding Hackathon](https://luma.com/hacs1uig) | 黑客松 · 线下 · 旧金山 | — | 2026-10-03 | [公告](https://luma.com/hacs1uig) |
| [IEEE ClimateChain 全球黑客松](https://ieee-climatechain-hack.devpost.com/) | 黑客松 · 线上 | — | 2026-10-05 | [公告](https://ieee-climatechain-hack.devpost.com/) · [来源](https://ieee-climatechain-hack.devpost.com/details/dates) |
| [Life After Code](https://gitlab-transcend.devpost.com/) | 黑客松 · 线上 | — | 2026-10-05 | [公告](https://gitlab-transcend.devpost.com/) · [来源](https://gitlab-transcend.devpost.com/details/dates) |
| [Solana Mini Hacker House 新加坡](https://luma.com/dpdxyo2d) | 黑客松 · 线下 · 新加坡 | — | 2026-10-05 | [公告](https://luma.com/dpdxyo2d) |
| [Agents on Open Rails 黑客松](https://www.loops.house/agents-on-open-rails) | 黑客松 · 线上 | — | 2026-10-06 | [公告](https://www.loops.house/agents-on-open-rails) |
| [Hacktoberfest 开源 AI 挑战赛第 1 周](https://dev.to/devteam/join-the-hacktoberfest-open-source-ai-challenge-week-1-touch-grass-2450-in-prizes-across-17-4pom) | 黑客松 · 线上 | — | 2026-10-06 | [公告](https://dev.to/devteam/join-the-hacktoberfest-open-source-ai-challenge-week-1-touch-grass-2450-in-prizes-across-17-4pom) |
| [TOKEN2049 Origins Hackathon 2026](https://token2049.com/singapore/2049-origins) | 黑客松 · 线下 · 新加坡 | — | 2026-10-06 | [公告](https://token2049.com/singapore/2049-origins) |
| [Build an Agent 旧金山黑客松](https://luma.com/b54ojqhl) | 黑客松 · 混合 · 旧金山 | — | 2026-10-07 | [公告](https://luma.com/b54ojqhl) |
| [Caribbean AI Summit 黑客松 2026](https://caribbean-ai-summit-hackathon.devpost.com/) | 黑客松 · 线下 · 待公布 | — | 2026-10-08 | [公告](https://caribbean-ai-summit-hackathon.devpost.com/) · [来源](https://caribbean-ai-summit-hackathon.devpost.com/details/dates) |
| [Banana Hacks 2026](https://banana-hacks-1111.devpost.com/) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://banana-hacks-1111.devpost.com/) · [来源](https://banana-hacks-1111.devpost.com/details/dates) |
| [Geek Room Global AI Hackathon](https://www.geekroom.co.in/event/global-ai-hackathon) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://www.geekroom.co.in/event/global-ai-hackathon) |
| [Hacklanta '26](https://hacklanta.dev/) | 黑客松 · 线下 · 亚特兰大 | — | 2026-10-09 | [公告](https://hacklanta.dev/) |
| [Hacks for Humanity 2026](https://hacks-for-humanity-2026.devpost.com/) | 黑客松 · 线下 · 坦佩 | — | 2026-10-09 | [公告](https://hacks-for-humanity-2026.devpost.com/) · [来源](https://hacks-for-humanity-2026.devpost.com/details/dates) |
| [麦当劳程序员创意开发大赛](https://github.com/M-China/mcd-developer-innovation-challenge) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://github.com/M-China/mcd-developer-innovation-challenge) |
| [MLH 全球黑客周 · Hacktoberfest](https://ghw.mlh.com/events/open-source) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://ghw.mlh.com/events/open-source) |
| [Solar mini Hacker House 深圳站](https://luma.com/673y4m0q) | 黑客松 · 线下 · 深圳 | — | 2026-10-09 | [公告](https://luma.com/673y4m0q) |
| [EvoHacks 2026](https://evohackathon2026.devpost.com/) | 黑客松 · 线上 | — | 2026-10-10 | [公告](https://evohackathon2026.devpost.com/) · [来源](https://evohackathon2026.devpost.com/details/dates) |
| [HackUCD x Stripe](https://hackucd.devpost.com/) | 黑客松 · 线下 · 待公布 | — | 2026-10-10 | [公告](https://hackucd.devpost.com/) · [来源](https://hackucd.devpost.com/details/dates) |
| [InfiniSynapse Vibe Coding Hackathon 2026](https://infinisynapse.com/en/hackathon/2026) | 黑客松 · 线上 | — | 2026-10-10 | [公告](https://infinisynapse.com/en/hackathon/2026) |
| [PalmettoHacks 2026](https://palmettohacks.com/) | 黑客松 · 线下 · 待公布 | — | 2026-10-10 | [公告](https://palmettohacks.com/) |
| [STORY101 LAB &#124; AI Storytelling Challenge](https://luma.com/STORY101LAB) | 黑客松 · 线下 · 森尼维尔 | — | 2026-10-10 | [公告](https://luma.com/STORY101LAB) |
| [Young Worldor 一日黑客松](https://mp.weixin.qq.com/s/DwWrgI8u_oFVSnZ1lIkEJw) | 黑客松 · 线下 · 沈阳 · 中国 | — | 2026-10-11 | [公告](https://mp.weixin.qq.com/s/DwWrgI8u_oFVSnZ1lIkEJw) |
| [Black Code Collective Hacktoberfest](https://bcc-hacktoberfest.devpost.com/) | 黑客松 · 线下 · 华盛顿 | — | 2026-10-12 | [公告](https://bcc-hacktoberfest.devpost.com/) · [来源](https://bcc-hacktoberfest.devpost.com/details/dates) |
| [2026 CityGov Hackathon Challenge](https://www.citygov.com/hackathon) | 黑客松 · 线上 | — | 2026-10-12 | [公告](https://www.citygov.com/hackathon) |
| [NTU x ST Engineering Hackathon](https://ntu-x-st-engineering-hackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-10-12 | [公告](https://ntu-x-st-engineering-hackathon.devpost.com/) · [来源](https://ntu-x-st-engineering-hackathon.devpost.com/details/dates) |
| [Graph Hacks: Context for AI Agents](https://www.wemakedevs.org/hackathons/falkordb) | 黑客松 · 线上 | — | 2026-10-15 | [公告](https://www.wemakedevs.org/hackathons/falkordb) |
| [MEME.ZKWASM() 黑客松](https://build.bewater.pro/en/campaigns/wK6i-MEMEZKWASM-Hackathon) | 黑客松 · 混合 · 曼谷 | — | 2026-10-15 | [公告](https://build.bewater.pro/en/campaigns/wK6i-MEMEZKWASM-Hackathon) |
| [MineArena 1.0](https://minearena-1-0.devpost.com/) | 黑客松 · 线上 | — | 2026-10-15 | [公告](https://minearena-1-0.devpost.com/) · [来源](https://minearena-1-0.devpost.com/details/dates) |
| [Black Forest Hackathon 2026 · Smart Automation](https://www.blackforesthackathon.de/smartxautomation-2026/) | 黑客松 · 线下 · 奥芬堡 | — | 2026-10-16 | [公告](https://www.blackforesthackathon.de/smartxautomation-2026/) |
| [Daytona HackSprint × Arize AI](https://luma.com/hacksprint-nyc) | 黑客松 · 线下 · 纽约 | — | 2026-10-16 | [公告](https://luma.com/hacksprint-nyc) |
| [Dual-Use 黑客松](https://partiful.com/e/KIbFeMFfXAYA0RI0UjUR) | 黑客松 · 线下 · 洛杉矶 | — | 2026-10-16 | [公告](https://partiful.com/e/KIbFeMFfXAYA0RI0UjUR) |
| [HackHarvard 2026](https://hackharvard.io/) | 黑客松 · 线下 · 剑桥 | — | 2026-10-16 | [公告](https://hackharvard.io/) |
| [HackWithAditya 2026](https://hackwithaditya.devpost.com/) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://hackwithaditya.devpost.com/) · [来源](https://hackwithaditya.devpost.com/details/dates) |
| [Neighborhood Hacks 2026](https://neighborhood-hacks-2026.devpost.com/) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://neighborhood-hacks-2026.devpost.com/) · [来源](https://neighborhood-hacks-2026.devpost.com/details/dates) |
| [QHack 2026 量子编程锦标赛](https://qhack.ai/) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://qhack.ai/) |
| [SwampHacks XII](https://swamphacks-xii.devpost.com/) | 黑客松 · 线下 · 盖恩斯维尔 | — | 2026-10-16 | [公告](https://swamphacks-xii.devpost.com/) · [来源](https://swamphacks-xii.devpost.com/details/dates) |
| [X Layer × TapeOut Accelerate 黑客松](https://web3.okx.com/xlayer/build-x-series) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://web3.okx.com/xlayer/build-x-series) |
| [Blank Page: Find Your First Yes](https://blankpage.devpost.com/) | 黑客松 · 线下 · 剑桥 | — | 2026-10-17 | [公告](https://blankpage.devpost.com/) · [来源](https://blankpage.devpost.com/details/dates) |
| [BNB Builder Hack: Kuala Lumpur](https://luma.com/ldp3i5kn) | 黑客松 · 线下 · 吉隆坡 | — | 2026-10-17 | [公告](https://luma.com/ldp3i5kn) |
| [CreateOS × Stripe「Build Agents That Run Code」黑客松](https://createos.sh/hackathon) | 黑客松 · 线上 | — | 2026-10-17 | [公告](https://createos.sh/hackathon) |
| [DubHacks 2026](https://dh26.dubhacks.co/) | 黑客松 · 线下 · 西雅图 | — | 2026-10-17 | [公告](https://dh26.dubhacks.co/) |
| [HERHACK 2026](https://herhack.devpost.com/) | 黑客松 · 线上 | — | 2026-10-17 | [公告](https://herhack.devpost.com/) · [来源](https://herhack.devpost.com/details/dates) |
| [HuskyHack 2026](https://huskyhack2026.devpost.com/) | 黑客松 · 线下 · 塔科马 | — | 2026-10-17 | [公告](https://huskyhack2026.devpost.com/) · [来源](https://huskyhack2026.devpost.com/details/dates) |
| [IBM Z Datathon 2026](https://www.starhacks.org/ibm-z-datathon-2026) | 黑客松 · 混合 · 待公布 | — | 2026-10-17 | [公告](https://www.starhacks.org/ibm-z-datathon-2026) |
| [LA Hacks AI Hackathon 2026](https://ai.lahacks.com/) | 黑客松 · 线下 · 洛杉矶 | — | 2026-10-17 | [公告](https://ai.lahacks.com/) |
| [Monad Blitz V3 上海](https://luma.com/2a2bc5hy) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-10-17 | [公告](https://luma.com/2a2bc5hy) |
| [The Recursive Agents Hackathon](https://cerebralvalley.ai/e/crusoe-recursive-agents-hackathon) | 黑客松 · 线下 · 旧金山 | — | 2026-10-17 | [公告](https://cerebralvalley.ai/e/crusoe-recursive-agents-hackathon) |
| [Technica 2026](https://gotechnica.org/) | 黑客松 · 混合 · 大学公园 | — | 2026-10-17 | [公告](https://gotechnica.org/) |
| [Appwrite Databases 黑客松](https://hackathon.appwrite.io/) | 黑客松 · 线上 | — | 2026-10-19 | [公告](https://hackathon.appwrite.io/) |
| [群核科技 Aholo 全球 3D AI 黑客松](https://www.aholo.ai/hackathon) | 黑客松 · 线上 | — | 2026-10-19 | [公告](https://www.aholo.ai/hackathon) |
| [SDC Hackathon 2026](https://sdchack.my/) | 黑客松 · 混合 · 雪邦 | — | 2026-10-19 | [公告](https://sdchack.my/) |
| [「单人成军·智创高新」首届 OPC 创新应用挑战赛](https://www.opczone.cn/events/dan-ren-cheng-jun-zhi-chuang-gao-xin-shou-jie-opc-chuang-xin) | OPC · 混合 · 天津 · 中国 | — | 2026-10-19 | [公告](https://www.opczone.cn/events/dan-ren-cheng-jun-zhi-chuang-gao-xin-shou-jie-opc-chuang-xin) |
| [AI Startup Challenge Hackathon](https://luma.com/0oww46mm) | 黑客松 · 线下 · 旧金山 | — | 2026-10-20 | [公告](https://luma.com/0oww46mm) |
| [Arbiter Hacks V1](https://arbiter-hacks-v1.devpost.com/) | 黑客松 · 线上 | — | 2026-10-20 | [公告](https://arbiter-hacks-v1.devpost.com/) · [来源](https://arbiter-hacks-v1.devpost.com/details/dates) |
| [中国独立游戏节 · 零代码 AI 游戏创作大赛](https://www.lzhu.cn/activity/2026/china-good-game/index.html) | 黑客松 · 线上 | — | 2026-10-20 | [公告](https://www.lzhu.cn/activity/2026/china-good-game/index.html) |
| [Total Recall 黑客松](https://tatum.io/hackathon/total-recall) | 黑客松 · 线上 | — | 2026-10-20 | [公告](https://tatum.io/hackathon/total-recall) |
| [Emmy Hackathon 2026](https://riftstack.ai/hackathon) | 黑客松 · 线上 | — | 2026-10-21 | [公告](https://riftstack.ai/hackathon) |
| [山海坞·大湾区 72 小时 AI × 硬件创客松](https://luma.com/47rm8enp) | 黑客松 · 线下 · 深圳 · 中国 | — | 2026-10-21 | [公告](https://luma.com/47rm8enp) |
| [Open Agent Hackathon 2026](https://hackathon.genai.works/event/open-agent-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-22 | [公告](https://hackathon.genai.works/event/open-agent-hackathon-2026) |
| [亚马逊 Amazon Ring Appstore 挑战赛 2026](https://blog.ring.com/products-innovation/ring-appstore-challenge-2026/) | 黑客松 · 混合 · 霍桑 | — | 2026-10-22 | [公告](https://blog.ring.com/products-innovation/ring-appstore-challenge-2026/) |
| [UGREEN Hackathon 2026 on AI NAS](https://ugreenhackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-10-22 | [公告](https://ugreenhackathon.devpost.com/) · [来源](https://ugreenhackathon.devpost.com/details/dates) |
| [AI Collusion Research Sprint](https://apartresearch.com/sprints/ai-collusion-research-sprint-2026-10-23-to-2026-10-25) | 黑客松 · 混合 · 多地 | — | 2026-10-23 | [公告](https://apartresearch.com/sprints/ai-collusion-research-sprint-2026-10-23-to-2026-10-25) |
| [Codex x TwitchCon Hackathon](https://twitchcon-codex.devpost.com/) | 黑客松 · 线上 | — | 2026-10-23 | [公告](https://twitchcon-codex.devpost.com/) · [来源](https://twitchcon-codex.devpost.com/details/dates) |
| [Gator Hack V · AI Days 2026](https://gatorhack2026.devpost.com/) | 黑客松 · 线上 | — | 2026-10-23 | [公告](https://gatorhack2026.devpost.com/) · [来源](https://gatorhack2026.devpost.com/details/dates) |
| [HarborHack 2026](https://harborhack-2026.devpost.com/) | 黑客松 · 线下 · 查尔斯顿 | — | 2026-10-23 | [公告](https://harborhack-2026.devpost.com/) · [来源](https://harborhack-2026.devpost.com/details/dates) |
| [Ambition for Korea 2026](https://bloomworld.ai/community/en/ambition/) | 黑客松 · 线下 · 首尔 | — | 2026-10-24 | [公告](https://bloomworld.ai/community/en/ambition/) |
| [Decode &amp; Detect: The XRPL AI Hack](https://luma.com/71nckopa) | 黑客松 · 线下 · 伦敦 | — | 2026-10-24 | [公告](https://luma.com/71nckopa) |
| [DS+X Hackathon 2026](https://ds-x-hackathon-2026.devpost.com/) | 黑客松 · 线下 · 波士顿 | — | 2026-10-24 | [公告](https://ds-x-hackathon-2026.devpost.com/) · [来源](https://ds-x-hackathon-2026.devpost.com/details/dates) |
| [ETH Shenzhen 2026 黑客松](https://luma.com/7ggxnhbh) | 黑客松 · 线下 · 深圳 · 中国 | — | 2026-10-24 | [公告](https://luma.com/7ggxnhbh) |
| [Hack for Social Impact 2026](https://luma.com/59t8euck) | 黑客松 · 线下 · 旧金山 | — | 2026-10-24 | [公告](https://luma.com/59t8euck) |
| [HackPSU 2026 秋季黑客松](https://hackpsu-fall-2026.devpost.com/) | 黑客松 · 线下 · State College | — | 2026-10-24 | [公告](https://hackpsu-fall-2026.devpost.com/) · [来源](https://hackpsu-fall-2026.devpost.com/details/dates) |
| [Local Align #3 — AI × GTM 增长黑客松](https://luma.com/bo69pa9j) | 黑客松 · 线下 · 圣克拉拉 | — | 2026-10-24 | [公告](https://luma.com/bo69pa9j) |
| [OxHack 2026](https://26.oxhack.net/) | 黑客松 · 线下 · 牛津 | — | 2026-10-24 | [公告](https://26.oxhack.net/) |
| [AI &amp; Fintech XRPL Hackathon 纽约](https://luma.com/xrpl-hackathon-nyc) | 黑客松 · 线下 · 纽约 | — | 2026-10-24 | [公告](https://luma.com/xrpl-hackathon-nyc) |
| [Gemini 4 Argon SF Hackathon](https://cerebralvalley.ai/e/gemini-4-argon-sf) | 黑客松 · 线下 · 旧金山 | — | 2026-10-25 | [公告](https://cerebralvalley.ai/e/gemini-4-argon-sf) |
| [HackMeridian 2026](https://www.hackmeridian.com/) | 黑客松 · 线下 · 里斯本 | — | 2026-10-25 | [公告](https://www.hackmeridian.com/) |
| [APU 云创新黑客松 2026](https://apu-cloud-innovation-hackathon.gdgocapu.com/) | 黑客松 · 线下 · 吉隆坡 | — | 2026-10-26 | [公告](https://apu-cloud-innovation-hackathon.gdgocapu.com/) |
| [Dakar Bitcoin Hack by BTrust](https://dakar-bitcoin-hack-2026.devpost.com/) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://dakar-bitcoin-hack-2026.devpost.com/) · [来源](https://dakar-bitcoin-hack-2026.devpost.com/details/dates) |
| [DataNova 2026 Global Data-thon](https://datanova-2026-global-data-thon.devpost.com/) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://datanova-2026-global-data-thon.devpost.com/) · [来源](https://datanova-2026-global-data-thon.devpost.com/details/dates) |
| [Google Mumbai Data Challenge](https://zindi.world/competitions/google-mumbai-data-challenge) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://zindi.world/competitions/google-mumbai-data-challenge) |
| [Meta Global AI Developer Hackathon](https://dev.meta.ai/events/global-hackathon) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://dev.meta.ai/events/global-hackathon) |
| [Symfony AI &amp; MCP 黑客松](https://symfony.com/hackathon) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://symfony.com/hackathon) |
| [Agent-Native 黑客松](https://www.builder.io/hackathon) | 黑客松 · 线上 | — | 2026-10-27 | [公告](https://www.builder.io/hackathon) |
| [Hacker House Goa 2026](https://hacker-house-goa-2026.devfolio.co/) | 黑客松 · 线下 · 果阿 | — | 2026-10-28 | [公告](https://hacker-house-goa-2026.devfolio.co/) |
| [ODSC × Nebius 黑客松](https://hackathon.odsc.ai/event) | 黑客松 · 线上 | — | 2026-10-28 | [公告](https://hackathon.odsc.ai/event) |
| [NextGen Hackathon 2026](https://www.t-hub.co/nextgen-hackathon-aic-t-hub-x-shetty-institute-of-technology) | 黑客松 · 线下 · 卡拉布拉吉 | — | 2026-10-29 | [公告](https://www.t-hub.co/nextgen-hackathon-aic-t-hub-x-shetty-institute-of-technology) |
| [Kiroween 万圣节黑客松](https://kiroween.devpost.com/) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://kiroween.devpost.com/) · [来源](https://kiroween.devpost.com/details/dates) |
| [micro1 Eval Hackathon](https://www.hackerrank.com/event/micro1-eval-hackathon) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://www.hackerrank.com/event/micro1-eval-hackathon) |
| [Speed Demon 2026](https://speeddemon.dev/) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://speeddemon.dev/) |
| [STEMergent Hacks 2026](https://stemergent-hacks.devpost.com/) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://stemergent-hacks.devpost.com/) · [来源](https://stemergent-hacks.devpost.com/details/dates) |
| [TUM Blockchain &amp; AI Hackathon](https://tum.devfolio.co/) | 黑客松 · 线下 · 慕尼黑 | — | 2026-10-30 | [公告](https://tum.devfolio.co/) |
| [VibeHacks #06：Vibe Coding for 3D 游戏世界](https://vibecafe.ai/hacks/6) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://vibecafe.ai/hacks/6) |
| [hackCBS 9.0](https://hackcbs.tech/) | 黑客松 · 线下 · 新德里 | — | 2026-10-31 | [公告](https://hackcbs.tech/) |
| [Make-A-Ton 9.0](https://www.makeaton.in/) | 黑客松 · 混合 · 待公布 | — | 2026-10-31 | [公告](https://www.makeaton.in/) |
| [STRANGER BUILDS 万圣节黑客松](https://luma.com/strangerbuilds) | 黑客松 · 混合 · 旧金山 | — | 2026-10-31 | [公告](https://luma.com/strangerbuilds) |
| [LarpHacks](https://larphacks.devpost.com/) | 黑客松 · 线下 · 多伦多 | — | 2026-11-01 | [公告](https://larphacks.devpost.com/) · [来源](https://larphacks.devpost.com/details/dates) |
| [Lexsi AI Safety and Alignment Hackathon](https://hackathon.lexsi.ai/) | 黑客松 · 线上 | — | 2026-11-01 | [公告](https://hackathon.lexsi.ai/) |
| [NEAR HACKATHON 2026](https://nearhackathon.com/) | 黑客松 · 线上 | — | 2026-11-01 | [公告](https://nearhackathon.com/) |
| [Redhawk Builds 2026](https://redhawk-builds-2026.devpost.com/) | 黑客松 · 线下 · 牛津 | — | 2026-11-01 | [公告](https://redhawk-builds-2026.devpost.com/) · [来源](https://redhawk-builds-2026.devpost.com/details/dates) |
| [AI Builders Challenge 北美版 2026](https://aibuilderschallenge-na.bemyapp.com/) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://aibuilderschallenge-na.bemyapp.com/) |
| [首届 AI × 音乐视觉黑客松](https://events.waytoagi.com/events/e_6c03ce7c53) | 黑客松 · 混合 · 北京 · 中国 | — | 2026-11-02 | [公告](https://events.waytoagi.com/events/e_6c03ce7c53) |
| [AWS MSP AI Hackathon](https://aws-agentic-msp.devpost.com/) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://aws-agentic-msp.devpost.com/) · [来源](https://aws-agentic-msp.devpost.com/details/dates) |
| [Built with Claude: Japan 2026](https://cerebralvalley.ai/e/built-with-claude-japan2026) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://cerebralvalley.ai/e/built-with-claude-japan2026) |
| [Concordium Trusted Agents Hackathon](https://www.concordium.com/article/concordium-trusted-agents-hackathon-encode-club) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://www.concordium.com/article/concordium-trusted-agents-hackathon-encode-club) |
| [EthnoHack 2026](https://ethnohack2026.devpost.com/) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://ethnohack2026.devpost.com/) |
| [Fireworks: Deploy Buildathon](https://luma.com/fireworks-8kmc) | 黑客松 · 线下 · 旧金山 | — | 2026-11-02 | [公告](https://luma.com/fireworks-8kmc) |
| [HackCamp 2026](https://hackcamp.nwplus.io/) | 黑客松 · 线下 · 温哥华 | — | 2026-11-02 | [公告](https://hackcamp.nwplus.io/) |
| [Machine-Checked Devcon Week](https://invisible.garden/machine-checked-devcon) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://invisible.garden/machine-checked-devcon) |
| [MAKE ME MONEY 黑客松 2026](https://shipyard.london/hackathon) | 黑客松 · 混合 · 伦敦 | — | 2026-11-02 | [公告](https://shipyard.london/hackathon) |
| [Build with Cloudflare Stockholm](https://fieldmarketing.www.cloudflare.com/buildwithcloudflarestockholm?i=) | 黑客松 · 线下 · 斯德哥尔摩 | — | 2026-11-03 | [公告](https://fieldmarketing.www.cloudflare.com/buildwithcloudflarestockholm?i=) |
| [Dabao Open Hardware Hackathon](https://luma.com/qivci0a6) | 黑客松 · 混合 · 孟买 | — | 2026-11-03 | [公告](https://luma.com/qivci0a6) |
| [AI Agents for Founders Challenge](https://ai-agents-founders-hetic-26.devpost.com/) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://ai-agents-founders-hetic-26.devpost.com/) · [来源](https://ai-agents-founders-hetic-26.devpost.com/details/dates) |
| [AI for Medicine 全球学生线上黑客松](https://ai-for-medicine.devpost.com/) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://ai-for-medicine.devpost.com/) · [来源](https://ai-for-medicine.devpost.com/details/dates) |
| [Flip the Switch Hackathon](https://wemakedevs.org/hackathons/switch) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://wemakedevs.org/hackathons/switch) |
| [Build Before Q-Day：QoreChain Developer Fest](https://build.qorechain.io/) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://build.qorechain.io/) |
| [Supabase × Sodabase × BuilderBase 纽约黑客松](https://luma.com/supabase-soda-nyc) | 黑客松 · 线下 · 纽约 | — | 2026-11-04 | [公告](https://luma.com/supabase-soda-nyc) |
| [AI OpenBuild](https://ai-openbuild.devpost.com/) | 黑客松 · 线上 | — | 2026-11-05 | [公告](https://ai-openbuild.devpost.com/) · [来源](https://ai-openbuild.devpost.com/details/dates) |
| [DevFest GDGoC Japan Hackathon 2026](https://df-hack26.gdgs.jp/en) | 黑客松 · 混合 · 东京 | — | 2026-11-05 | [公告](https://df-hack26.gdgs.jp/en) |
| [ETHGlobal Mumbai 2026](https://ethglobal.com/events/mumbai) | 黑客松 · 线下 · 孟买 | — | 2026-11-05 | [公告](https://ethglobal.com/events/mumbai) |
| [Hack the Audience 创作者黑客松](https://extriver.com/event1/) | 黑客松 · 线上 | — | 2026-11-05 | [公告](https://extriver.com/event1/) |
| [Health Hackathon 3.0](https://health-hack-3.devpost.com/) | 黑客松 · 线下 · 待公布 | — | 2026-11-05 | [公告](https://health-hack-3.devpost.com/) · [来源](https://health-hack-3.devpost.com/details/dates) |
| [Reactive Omni Buildathon](https://blog.reactive.network/reactive-omni-buildathon-thirty-days-to-find-out-what-one-second-buys/) | 黑客松 · 线上 | — | 2026-11-05 | [公告](https://blog.reactive.network/reactive-omni-buildathon-thirty-days-to-find-out-what-one-second-buys/) |
| [India Runs on Voice](https://hackos.scaler.com/wispr/) | 黑客松 · 混合 · 班加罗尔 | — | 2026-11-05 | [公告](https://hackos.scaler.com/wispr/) |
| [Assay-A-Thon](https://immunos.bio/assay-a-thon/) | 黑客松 · 线下 · 伦敦 | — | 2026-11-06 | [公告](https://immunos.bio/assay-a-thon/) |
| [Build with Gemini](https://hack2skill.com/event/buildwithgemini/) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://hack2skill.com/event/buildwithgemini/) |
| [Capital Hacks 5.0 黑客松](https://www.capitalhacks.ai/) | 黑客松 · 线下 · 萨克拉门托 | — | 2026-11-06 | [公告](https://www.capitalhacks.ai/) |
| [Founding.dev 设计黑客松 2026](https://www.founding.dev/hackathon/design) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://www.founding.dev/hackathon/design) |
| [Hack the Feed 创作者工具黑客松](https://luma.com/92iq2a12) | 黑客松 · 线下 · 旧金山 | — | 2026-11-06 | [公告](https://luma.com/92iq2a12) |
| [Intermountain Quantum Competition](https://iqc.devpost.com/) | 黑客松 · 线下 · 普罗沃 | — | 2026-11-06 | [公告](https://iqc.devpost.com/) · [来源](https://iqc.devpost.com/details/dates) |
| [Junction China 2026 北京站](https://hackjunction.cn/) | 黑客松 · 线下 · 北京 | — | 2026-11-06 | [公告](https://hackjunction.cn/) |
| [MIT Energy &amp; Climate Hack 2026](https://luma.com/y097td45) | 黑客松 · 线下 · 剑桥 | — | 2026-11-06 | [公告](https://luma.com/y097td45) |
| [MLH 全球黑客周 · Builders Week](https://ghw.mlh.com/events/builders-week) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://ghw.mlh.com/events/builders-week) |
| [MLH × Solana Hackathon](https://events.mlh.com/events/15200-solana-hackathon) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://events.mlh.com/events/15200-solana-hackathon) |
| [Nucleate Pittsburgh BioHack 2026](https://luma.com/bzhycis6) | 黑客松 · 线下 · 匹兹堡 | — | 2026-11-06 | [公告](https://luma.com/bzhycis6) |
| [Since AI Hackathon 2026](https://sinceai.ai/hackathon) | 黑客松 · 线下 · 图尔库 | — | 2026-11-06 | [公告](https://sinceai.ai/hackathon) |
| [Social Good Hackathon: Maximizing Potential @ West Valley College](https://luma.com/squblihc) | 黑客松 · 线下 · 萨拉托加（加利福尼亚州） | — | 2026-11-06 | [公告](https://luma.com/squblihc) |
| [Swarm Alignment Hackathon](https://www.aialignmentfoundation.org/hackathons/swarm-alignment-2026) | 黑客松 · 混合 · 洛杉矶 | — | 2026-11-06 | [公告](https://www.aialignmentfoundation.org/hackathons/swarm-alignment-2026) |
| [AIE Code Summit 2026 Hackathon](https://cerebralvalley.ai/e/aie-code-2026-hackathon) | 黑客松 · 线下 · 旧金山 | — | 2026-11-07 | [公告](https://cerebralvalley.ai/e/aie-code-2026-hackathon) |
| [AWS x A10 Hack 2026](https://a10-x-aws-hack-26.devpost.com/) | 黑客松 · 线下 · 圣克拉拉 | — | 2026-11-07 | [公告](https://a10-x-aws-hack-26.devpost.com/) · [来源](https://a10-x-aws-hack-26.devpost.com/details/dates) |
| [Claude Code Hackathon — Close the Books](https://luma.com/claude-kggz) | 黑客松 · 线下 · 马德里 | — | 2026-11-07 | [公告](https://luma.com/claude-kggz) |
| [CommuniHacks 2026](https://communihacks.ca/) | 黑客松 · 线下 · 基奇纳 | — | 2026-11-07 | [公告](https://communihacks.ca/) |
| [DevDay Exchange 社区黑客松·墨西哥城](https://luma.com/f755f0k6) | 黑客松 · 线下 · 墨西哥城 | — | 2026-11-07 | [公告](https://luma.com/f755f0k6) |
| [DevDay Exchange 社区黑客松·大阪](https://luma.com/uu2f2pby) | 黑客松 · 线下 · 大阪 | — | 2026-11-07 | [公告](https://luma.com/uu2f2pby) |
| [Google DevFest Florida Hackathon 2026](https://www.eventbrite.com/e/devfest-florida-hackathon-11726-11826-tickets-1998655551557) | 黑客松 · 线下 · 待公布 | — | 2026-11-07 | [公告](https://www.eventbrite.com/e/devfest-florida-hackathon-11726-11826-tickets-1998655551557) |
| [H Company × 42AI Computer Use Agents Hackathon](https://luma.com/hz9db5u9) | 黑客松 · 线下 · 巴黎 | — | 2026-11-07 | [公告](https://luma.com/hz9db5u9) |
| [Hack the Change 2026](https://hack-the-change-2026.devpost.com/) | 黑客松 · 线下 · 卡尔加里 | — | 2026-11-07 | [公告](https://hack-the-change-2026.devpost.com/) · [来源](https://hack-the-change-2026.devpost.com/details/dates) |
| [Hack the Feed 巴黎站](https://luma.com/h7aqkkw4) | 黑客松 · 线下 · 巴黎 | — | 2026-11-07 | [公告](https://luma.com/h7aqkkw4) |
| [HackRPI 2026：In the Clouds](https://hackrpi.com/) | 黑客松 · 线下 · 特洛伊 | — | 2026-11-07 | [公告](https://hackrpi.com/) |
| [HackUTD 2026: Zero Day](https://zeroday.hackutd.co/) | 黑客松 · 线下 · 达拉斯 | — | 2026-11-07 | [公告](https://zeroday.hackutd.co/) |
| [LOCALHOST NYC 主权 AI 黑客松](https://luma.com/cognee-m0ow) | 黑客松 · 线下 · 纽约 | — | 2026-11-07 | [公告](https://luma.com/cognee-m0ow) |
| [MakerMods Physical AI Hackathon](https://luma.com/pah) | 黑客松 · 线下 · 旧金山 | — | 2026-11-07 | [公告](https://luma.com/pah) |
| [MakeUC 2026](https://makeuc.io/) | 黑客松 · 混合 · 辛辛那提 | — | 2026-11-07 | [公告](https://makeuc.io/) |
| [DevDay Exchange Community Hack Day：台中](https://luma.com/8al1pfmi) | 黑客松 · 线下 · 台中 · 中国 | — | 2026-11-07 | [公告](https://luma.com/8al1pfmi) |
| [DevDay Exchange Community Hackathon: Miami](https://luma.com/codexmiami) | 黑客松 · 线下 · 迈阿密 | — | 2026-11-07 | [公告](https://luma.com/codexmiami) |
| [Oxford Neurotech Hackathon 2026](https://luma.com/ceww7ooe) | 黑客松 · 线下 · 牛津 | — | 2026-11-07 | [公告](https://luma.com/ceww7ooe) |
| [Sheridan Datathon 2026](https://sheridandatathon2026.devpost.com/) | 黑客松 · 线下 · 密西沙加 | — | 2026-11-07 | [公告](https://sheridandatathon2026.devpost.com/) · [来源](https://sheridandatathon2026.devpost.com/details/dates) |
| [SLAY HACKS 2026](https://slayy-hacks.devpost.com/) | 黑客松 · 线上 | — | 2026-11-07 | [公告](https://slayy-hacks.devpost.com/) |
| [2026 臺北秋季程式設計節·城市冒險任務黑客松](https://codefest.taipei/) | 黑客松 · 线下 · 待公布 · 中国 | — | 2026-11-07 | [公告](https://codefest.taipei/) |
| [TAMU Datathon 2026](https://tamudatathon.com/) | 黑客松 · 线下 · 大学城 | — | 2026-11-07 | [公告](https://tamudatathon.com/) |
| [AgentVerse 2026](https://agentverse.devfolio.co/) | 黑客松 · 线下 · 伦敦 | — | 2026-11-07 | [公告](https://agentverse.devfolio.co/) |
| [迈阿密大学 AI Hackathon Weekend 2026](https://idsc.miami.edu/ai-hackathon-2026/) | 黑客松 · 线下 · 迈阿密 | — | 2026-11-07 | [公告](https://idsc.miami.edu/ai-hackathon-2026/) |
| [IceHacks 2026](https://icehacks.devpost.com/) | 黑客松 · 线上 | — | 2026-11-08 | [公告](https://icehacks.devpost.com/) · [来源](https://icehacks.devpost.com/details/dates) |
| [SDxSDSU 语音 Agent 黑客松](https://luma.com/uan97kyo) | 黑客松 · 线下 · 圣迭戈 | — | 2026-11-08 | [公告](https://luma.com/uan97kyo) |
| [Cloud Native Hackathon](https://luma.com/cnh) | 黑客松 · 线下 · 盐湖城 | — | 2026-11-09 | [公告](https://luma.com/cnh) |
| [Build Day: OpenRouter × Meta](https://luma.com/openro-lu9g) | 黑客松 · 线下 · 旧金山 | — | 2026-11-09 | [公告](https://luma.com/openro-lu9g) |
| [绿联首届黑客松挑战赛 · AI NAS「Skills 生态共创计划」](https://hackathon.ugnas.com/) | 黑客松 · 线上 | — | 2026-11-09 | [公告](https://hackathon.ugnas.com/) |
| [UzHack 乌兹别克斯坦—马来西亚科技桥黑客松](https://uzhack.uz/en) | 黑客松 · 混合 · 待公布 | — | 2026-11-09 | [公告](https://uzhack.uz/en) |
| [VIVERSE 沉浸式世界黑客松 2026](https://www.viverse.com/events/hackathon) | 黑客松 · 线上 | — | 2026-11-09 | [公告](https://www.viverse.com/events/hackathon) |
| [Agents Need Solid Ground：Archil 4 小时 Agent 黑客松](https://luma.com/t9hsthtk) | 黑客松 · 线下 · 旧金山 | — | 2026-11-10 | [公告](https://luma.com/t9hsthtk) |
| [Deck the Pixels 节日设计挑战赛](https://deckthepixels.devpost.com/) | 黑客松 · 线上 | — | 2026-11-10 | [公告](https://deckthepixels.devpost.com/) · [来源](https://deckthepixels.devpost.com/details/dates) |
| [Learn AR with SPECS 第二轮](https://learn-specs.devpost.com/) | 黑客松 · 线上 | — | 2026-11-10 | [公告](https://learn-specs.devpost.com/) · [来源](https://learn-specs.devpost.com/details/dates) |
| [AgentX Hackathon 2026](https://hack4hack.com/hackathons/agentx-hackathon-2026-hooc) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://hack4hack.com/hackathons/agentx-hackathon-2026-hooc) |
| [c0mpiled-18：YC Startup School 黑客松·台北站](https://luma.com/compiled-poy7) | 黑客松 · 线下 · 台北 · 中国 | — | 2026-11-11 | [公告](https://luma.com/compiled-poy7) |
| [#BuildHybridAI 2026](https://firebasehybridaihackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://firebasehybridaihackathon.devpost.com/) · [来源](https://firebasehybridaihackathon.devpost.com/details/dates) |
| [Reddit「每日游戏」线上黑客松](https://redditgameofday2026.devpost.com/) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://redditgameofday2026.devpost.com/) · [来源](https://redditgameofday2026.devpost.com/details/dates) |
| [Relate by Neo4j 黑客松](https://relate.devpost.com/) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://relate.devpost.com/) · [来源](https://relate.devpost.com/details/dates) |
| [Snowflake × b.telligent AI Hackathon](https://www.btelligent.com/en/events/snowflake-x-btelligent-ai-hackathon) | 黑客松 · 线下 · 维也纳 | — | 2026-11-11 | [公告](https://www.btelligent.com/en/events/snowflake-x-btelligent-ai-hackathon) |
| [Healthcare Hackathon Bayern – Erlangen 2026](https://hackathon.medical-valley-emn.de/) | 黑客松 · 线下 · 埃尔朗根 | — | 2026-11-12 | [公告](https://hackathon.medical-valley-emn.de/) |
| [Kane CLI Online Hackathon](https://www.kaneclihack.sh/) | 黑客松 · 线上 | — | 2026-11-12 | [公告](https://www.kaneclihack.sh/) |
| [Netcompany 雅典黑客松 2026](https://netcompany.com/hackathon-athens-2026/) | 黑客松 · 混合 · 雅典 | — | 2026-11-12 | [公告](https://netcompany.com/hackathon-athens-2026/) |
| [System Public Challenge](https://system-public-challenge.devpost.com/) | 黑客松 · 线下 · 纽约 | — | 2026-11-12 | [公告](https://system-public-challenge.devpost.com/) · [来源](https://system-public-challenge.devpost.com/details/dates) |
| [AI x Epistemics Research Sprint](https://apartresearch.com/sprints/ai-x-epistemics-research-sprint-2026-11-13-to-2026-11-15) | 黑客松 · 线上 | — | 2026-11-13 | [公告](https://apartresearch.com/sprints/ai-x-epistemics-research-sprint-2026-11-13-to-2026-11-15) |
| [AWS 周末挑战赛：No Pipeline, No Problem](https://builder.aws.com/build/hackathons/65918542-15dd-3a71-95ac-76af95da8774/weekend-challenge-no-pipeline-no-problem) | 黑客松 · 线上 | — | 2026-11-13 | [公告](https://builder.aws.com/build/hackathons/65918542-15dd-3a71-95ac-76af95da8774/weekend-challenge-no-pipeline-no-problem) |
| [BAND Dark Factory Buildathon](https://luma.com/band-ai-hacks-nov13-2026) | 黑客松 · 混合 · 旧金山 | — | 2026-11-13 | [公告](https://luma.com/band-ai-hacks-nov13-2026) |
| [BoHack 2026 天津青年黑客松「日新 Renew」](https://bohack.top/) | 黑客松 · 线下 · 天津 · 中国 | — | 2026-11-13 | [公告](https://bohack.top/) |
| [Build with Gemma – Innovate in Windsor](https://innovate-in-windsor-hackathon.devpost.com/) | 黑客松 · 混合 · 温莎 | — | 2026-11-13 | [公告](https://innovate-in-windsor-hackathon.devpost.com/) · [来源](https://innovate-in-windsor-hackathon.devpost.com/details/dates) |
| [Buildathon 1.0](https://hack4hack.com/hackathons/buildathon-1-0-7ruu) | 黑客松 · 线上 | — | 2026-11-13 | [公告](https://hack4hack.com/hackathons/buildathon-1-0-7ruu) |
| [CIQ Supercomputing Local AI Hackathon](https://ciq.com/events/local-ai-hackathon-2026) | 黑客松 · 线下 · 芝加哥 | — | 2026-11-13 | [公告](https://ciq.com/events/local-ai-hackathon-2026) |
| [DevDay Exchange 社区 Builderthon·悉尼](https://luma.com/devdaybuilderthon) | 黑客松 · 线下 · 悉尼 | — | 2026-11-13 | [公告](https://luma.com/devdaybuilderthon) |
| [DSU Wildfire Ignite 黑客松 2026 秋季赛](https://dsu.edu/news/2026/10/ignite-hackathon-preview.html) | 黑客松 · 线下 · 待公布 | — | 2026-11-13 | [公告](https://dsu.edu/news/2026/10/ignite-hackathon-preview.html) |
| [Emory Hacks 2026](https://www.emoryhacks.com/) | 黑客松 · 线下 · 亚特兰大 | — | 2026-11-13 | [公告](https://www.emoryhacks.com/) |
| [European Defense Tech Hackathon · 阿尔梅勒站](https://luma.com/edth-2026-almere) | 黑客松 · 线下 · 阿尔梅勒 | — | 2026-11-13 | [公告](https://luma.com/edth-2026-almere) |
| [EVOLVE: 8090 AI 黑客松](https://luma.com/bhnyby9r) | 黑客松 · 线下 · 雷德伍德城 | — | 2026-11-13 | [公告](https://luma.com/bhnyby9r) |
| [GTransformer AI Buildathon 2026：AI for Global Good](https://gtransformer-buildathon-2026.devpost.com/) | 黑客松 · 混合 · 米尔皮塔斯 | — | 2026-11-13 | [公告](https://gtransformer-buildathon-2026.devpost.com/) · [来源](https://gtransformer-buildathon-2026.devpost.com/details/dates) |
| [HackUMass XIV](https://www.hackumass.com/) | 黑客松 · 线下 · 阿默斯特 | — | 2026-11-13 | [公告](https://www.hackumass.com/) |
| [Robot Hackathon: Edge of Intelligence](https://luma.com/ufudokxg) | 黑客松 · 线下 · 纽约 | — | 2026-11-13 | [公告](https://luma.com/ufudokxg) |
| [Junction 2026](https://2026.hackjunction.com/) | 黑客松 · 线下 · 埃斯波 | — | 2026-11-13 | [公告](https://2026.hackjunction.com/) |
| [多模态 AI 教育黑客松 @ Snowflake](https://luma.com/beta-3ue5) | 黑客松 · 线下 · 门洛帕克 | — | 2026-11-13 | [公告](https://luma.com/beta-3ue5) |
| [Making Sense：OxAI 黑客松](https://luma.com/e4wrrck2) | 黑客松 · 线下 · 牛津 | — | 2026-11-13 | [公告](https://luma.com/e4wrrck2) |
| [On-Device AI Hackathon: Cleared for Takeoff](https://luma.com/0nsdnkoa) | 黑客松 · 线下 · 旧金山 | — | 2026-11-13 | [公告](https://luma.com/0nsdnkoa) |
| [University Blockchain Conference Hackathon 2026](https://ubc-hackathon-2026.devpost.com/) | 黑客松 · 混合 · 待公布 | — | 2026-11-13 | [公告](https://ubc-hackathon-2026.devpost.com/) · [来源](https://ubc-hackathon-2026.devpost.com/details/dates) |
| [BCH BLAZE 2026](https://bchblaze.cash/) | 黑客松 · 线上 | — | 2026-11-14 | [公告](https://bchblaze.cash/) |
| [Boat Hackathon](https://boathackathon.com/) | 黑客松 · 混合 · 旧金山 | — | 2026-11-14 | [公告](https://boathackathon.com/) |
| [Central Hacks: In The Shadows](https://central-hacks.devpost.com/) | 黑客松 · 线下 · 芒特普莱森特 | — | 2026-11-14 | [公告](https://central-hacks.devpost.com/) · [来源](https://central-hacks.devpost.com/details/dates) |
| [Claude Build Day 波士顿：AI 医疗黑客松](https://luma.com/claude-hovn) | 黑客松 · 线下 · 波士顿 | — | 2026-11-14 | [公告](https://luma.com/claude-hovn) |
| [Local AI Hackathon: Own Your AI](https://luma.com/60qgy7hi) | 黑客松 · 线下 · 伊萨卡 | — | 2026-11-14 | [公告](https://luma.com/60qgy7hi) |
| [Entropy AI 安全对齐黑客松·柏林](https://luma.com/or3d9qtg) | 黑客松 · 线下 · 柏林 | — | 2026-11-14 | [公告](https://luma.com/or3d9qtg) |
| [Garmin × Tech Thursday 黑客松](https://luma.com/qbri3not) | 黑客松 · 线下 · 卡尔加里 | — | 2026-11-14 | [公告](https://luma.com/qbri3not) |
| [Ground Truth：实时智能体黑客松·纽约](https://luma.com/live-agents-hack-nyc) | 黑客松 · 线下 · 纽约 | — | 2026-11-14 | [公告](https://luma.com/live-agents-hack-nyc) |
| [Hack the Harvest](https://hack-the-harvest.devpost.com/) | 黑客松 · 线下 · 萨克拉门托 | — | 2026-11-14 | [公告](https://hack-the-harvest.devpost.com/) · [来源](https://hack-the-harvest.devpost.com/details/dates) |
| [HackUTA 2026](https://hackuta.com/) | 黑客松 · 线下 · 阿灵顿 | — | 2026-11-14 | [公告](https://hackuta.com/) |
| [Haven 普林斯顿游戏创作马拉松](https://haven-asbury-park.devpost.com/) | 黑客松 · 线下 · 普林斯顿 | — | 2026-11-14 | [公告](https://haven-asbury-park.devpost.com/) · [来源](https://haven-asbury-park.devpost.com/details/dates) |
| [Imperial AI Hackathon](https://luma.com/c6zebxau) | 黑客松 · 线下 · 伦敦 | — | 2026-11-14 | [公告](https://luma.com/c6zebxau) |
| [Agents in Context Toronto: a MongoDB Hackathon](https://cerebralvalley.ai/e/mongodb-toronto-hackathon) | 黑客松 · 线下 · 多伦多 | — | 2026-11-14 | [公告](https://cerebralvalley.ai/e/mongodb-toronto-hackathon) |
| [Drexathon：Nace AI 决策模型黑客松](https://luma.com/nace-drexathon) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://luma.com/nace-drexathon) |
| [NASA Space Apps 2026 全球黑客松](https://www.spaceappschallenge.org/2026/) | 黑客松 · 混合 · 多地 | — | 2026-11-14 | [公告](https://www.spaceappschallenge.org/2026/) · [来源](https://www.spaceappschallenge.org/resources/participant-faqs/) |
| [Codex Community Hackathon - Hanoi](https://luma.com/l0ro71hq) | 黑客松 · 线下 · 河内 | — | 2026-11-14 | [公告](https://luma.com/l0ro71hq) |
| [SearchHack：做下一代 AI 搜索](https://searchhack.devpost.com/) | 黑客松 · 线下 · 森尼维尔 | — | 2026-11-14 | [公告](https://searchhack.devpost.com/) · [来源](https://searchhack.devpost.com/details/dates) |
| [SF AI Research Hackathon](https://luma.com/sht6n8du) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://luma.com/sht6n8du) |
| [{Tech: Europe} Agentic AI Hack 卡尔斯鲁厄站](https://luma.com/kar-hack) | 黑客松 · 线下 · 卡尔斯鲁厄 | — | 2026-11-14 | [公告](https://luma.com/kar-hack) |
| [Vals AI Hackathon](https://www.vals.ai/hackathon) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://www.vals.ai/hackathon) |
| [VexoHacks：AI 可穿戴黑客松](https://luma.com/chgfm6ec) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://luma.com/chgfm6ec) |
| [YHacks 2026](https://www.yhacks.ca/) | 黑客松 · 混合 · 待公布 | — | 2026-11-14 | [公告](https://www.yhacks.ca/) |
| [昇腾 AI 行业创新大赛·2026 电力行业算子专场](https://cann-elec.gccorg.com/) | 黑客松 · 混合 · 广州 · 中国 | — | 2026-11-15 | [公告](https://cann-elec.gccorg.com/) |
| [Stanford vs Berkeley · The Big Hack Game](https://luma.com/t2598jt6) | 黑客松 · 混合 · 多地 | — | 2026-11-15 | [公告](https://luma.com/t2598jt6) |
| [Stupid Ideas Hackathon](https://stupideas-ottawa-f26.devpost.com/) | 黑客松 · 线下 · 渥太华 | — | 2026-11-15 | [公告](https://stupideas-ottawa-f26.devpost.com/) · [来源](https://stupideas-ottawa-f26.devpost.com/details/dates) |
| [$100K Hackathon](https://www.ship-or-die.com/100k-hackathon) | 黑客松 · 线上 | — | 2026-11-16 | [公告](https://www.ship-or-die.com/100k-hackathon) |
| [KUK 线上黑客松](https://kuk-virtual-hackathon.devpost.com/) | 黑客松 · 线上 | — | 2026-11-16 | [公告](https://kuk-virtual-hackathon.devpost.com/) · [来源](https://kuk-virtual-hackathon.devpost.com/details/dates) |
| [GTM Hackathon by Granola x Gemini](https://luma.com/granola-gemini-hackathon) | 黑客松 · 线下 · 伦敦 | — | 2026-11-17 | [公告](https://luma.com/granola-gemini-hackathon) |
| [QwenWork × Hashmeta 一人公司](https://luma.com/kxld1xck) | OPC · 混合 · 新加坡 | — | 2026-11-17 | [公告](https://luma.com/kxld1xck) |
| [Build with CMC：API 黑客松 第二轮](https://coinmarketcap.com/api/resources/api-hackathon-2026-11/) | 黑客松 · 线上 | — | 2026-11-18 | [公告](https://coinmarketcap.com/api/resources/api-hackathon-2026-11/) |
| [Kling Image 4.0「灵感入镜」图片创作大赛](https://hackathon.waytoagi.com/c/kling-image4) | 黑客松 · 线上 | — | 2026-11-18 | [公告](https://hackathon.waytoagi.com/c/kling-image4) |
| [Global Virtual Hackathon 2026](https://gvhackathon.com/) | 黑客松 · 线上 | — | 2026-11-19 | [公告](https://gvhackathon.com/) |
| [Build with Akamai Cloud 西雅图站](https://luma.com/akamai-build-nov20) | 黑客松 · 线下 · 贝尔维尤 | — | 2026-11-20 | [公告](https://luma.com/akamai-build-nov20) |
| [Codex 社区 Game Jam·科钦](https://luma.com/qzms8nhq) | 黑客松 · 线下 · 科钦 | — | 2026-11-20 | [公告](https://luma.com/qzms8nhq) |
| [Hack Western 13](https://hackwestern.com/) | 黑客松 · 线下 · 安大略伦敦 | — | 2026-11-20 | [公告](https://hackwestern.com/) |
| [虹桥国际科技周黑客松大赛](https://www.hongqiaotechweek.com/events/) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-11-20 | [公告](https://www.hongqiaotechweek.com/events/) |
| [IXH26 意大利 XRPL 黑客松](https://luma.com/IXH26-xrpl-hackathon) | 黑客松 · 线下 · 巴里 | — | 2026-11-20 | [公告](https://luma.com/IXH26-xrpl-hackathon) |
| [MAIN Summit 2026](https://luma.com/p31ut495) | 黑客松 · 线下 · 马斯特里赫特 | — | 2026-11-20 | [公告](https://luma.com/p31ut495) |
| [Platanus Hack 26: Santiago ft. Buk](https://hack.platan.us/26-cl) | 黑客松 · 线下 · 圣地亚哥（智利） | — | 2026-11-20 | [公告](https://hack.platan.us/26-cl) |
| [Ardot「救救我的 AI 味儿」设计改造大赛](https://activity.ardot.tencent.com/ai-flavor/) | 黑客松 · 线上 | — | 2026-11-20 | [公告](https://activity.ardot.tencent.com/ai-flavor/) |
| [2027 WFEO 可持续交通工程黑客松](https://worldengineeringday.net/hackathon/) | 黑客松 · 线上 | — | 2026-11-20 | [公告](https://worldengineeringday.net/hackathon/) |
| [BostonHacks 2026](https://bostonhacks.org/) | 黑客松 · 线下 · 波士顿 | — | 2026-11-21 | [公告](https://bostonhacks.org/) |
| [Build with Agora 班加罗尔语音 AI 黑客松](https://luma.com/2g5vcgrr) | 黑客松 · 线下 · 班加罗尔 | — | 2026-11-21 | [公告](https://luma.com/2g5vcgrr) |
| [Capture The Flag Hackathon 2026 v4.0](https://curtin.edu.my/event/capture-the-flag/) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://curtin.edu.my/event/capture-the-flag/) |
| [CrossPointX 2026](https://cpx2026.devpost.com/) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://cpx2026.devpost.com/) · [来源](https://cpx2026.devpost.com/details/dates) |
| [DevFest Münster 2026 Agentic AI Hackathon](https://devfest-ai-hackathon.devpost.com/) | 黑客松 · 线下 · 明斯特 | — | 2026-11-21 | [公告](https://devfest-ai-hackathon.devpost.com/) · [来源](https://devfest-ai-hackathon.devpost.com/details/dates) |
| [EvoHacks 2](https://evohacks2.devpost.com/) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://evohacks2.devpost.com/) · [来源](https://evohacks2.devpost.com/details/dates) |
| [Innovation Galway × ElevenLabs 青年主题黑客松](https://luma.com/9lvi25gl) | 黑客松 · 线下 · 戈尔韦 | — | 2026-11-21 | [公告](https://luma.com/9lvi25gl) |
| [Gemini 4 NYC Hackathon](https://cerebralvalley.ai/e/gemini-4-nyc) | 黑客松 · 线下 · 纽约 | — | 2026-11-21 | [公告](https://cerebralvalley.ai/e/gemini-4-nyc) |
| [Global AI Builder's Challenge](https://global-ai-builders-challenge.devpost.com/) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://global-ai-builders-challenge.devpost.com/) · [来源](https://global-ai-builders-challenge.devpost.com/details/dates) |
| [HACK THE RAILS](https://luma.com/f0eeirec) | 黑客松 · 线下 · 布鲁塞尔 | — | 2026-11-21 | [公告](https://luma.com/f0eeirec) |
| [HackLab #2：ROBOTICS X AI 黑客松](https://luma.com/h0mcaqio) | 黑客松 · 线下 · 柏林 | — | 2026-11-21 | [公告](https://luma.com/h0mcaqio) |
| [Homingo Hackathon](https://hackathon.homingo.co.in/) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://hackathon.homingo.co.in/) |
| [INHA 金融科技黑客松 2026](https://inha.uz/general/fintech-hackathon-2026-with-prize-pool-of-50-million-sums-will-take-place-at-inha/) | 黑客松 · 线下 · 待公布 | — | 2026-11-21 | [公告](https://inha.uz/general/fintech-hackathon-2026-with-prize-pool-of-50-million-sums-will-take-place-at-inha/) |
| [Sea × OpenAI Regional Codex Hackathon Thailand](https://luma.com/39zve8ph) | 黑客松 · 线下 · 曼谷 | — | 2026-11-21 | [公告](https://luma.com/39zve8ph) |
| [Shanghai Impact Hackathon](https://luma.com/nx0iceok) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-11-21 | [公告](https://luma.com/nx0iceok) |
| [SoTA 科学并行计算黑客松](https://luma.com/scientific-parallelism) | 黑客松 · 线下 · 伦敦 | — | 2026-11-21 | [公告](https://luma.com/scientific-parallelism) |
| [START Hack League Munich 2026](https://app.hackleague.org/events/start?chapter=munich) | 黑客松 · 线下 · 慕尼黑 | — | 2026-11-21 | [公告](https://app.hackleague.org/events/start?chapter=munich) |
| [Tech For Community 2026 青少年黑客松](https://tecnurtur.org/hackathon) | 黑客松 · 线下 · 圣约翰斯 | — | 2026-11-21 | [公告](https://tecnurtur.org/hackathon) |
| [WHACK 2026](https://www.wellesleyhacks.org/) | 黑客松 · 线下 · 韦尔斯利 | — | 2026-11-21 | [公告](https://www.wellesleyhacks.org/) |
| [X Square Robot Physical AI Hackathon](https://luma.com/21palhfw) | 黑客松 · 线下 · 旧金山 | — | 2026-11-21 | [公告](https://luma.com/21palhfw) |
| [NYC Non-Slop Hackathon](https://luma.com/enrexhqq) | 黑客松 · 线下 · 纽约 | — | 2026-11-22 | [公告](https://luma.com/enrexhqq) |
| [Creator Economy Hack](https://luma.com/creator-economy-hack-nyc) | 黑客松 · 线下 · 纽约 | — | 2026-11-22 | [公告](https://luma.com/creator-economy-hack-nyc) |
| [AI HACK 东京特别一日黑客松](https://aihackathon.jp/special/1123/) | 黑客松 · 线下 · 东京 | — | 2026-11-23 | [公告](https://aihackathon.jp/special/1123/) |
| [DevDay Exchange 社区黑客松·圣地亚哥](https://luma.com/zv06n9np) | 黑客松 · 线下 · 圣地亚哥（智利） | — | 2026-11-23 | [公告](https://luma.com/zv06n9np) |
| [Meta Muse Ember 黑客松](https://cerebralvalley.ai/e/muse-ember-hackathon) | 黑客松 · 线上 | — | 2026-11-23 | [公告](https://cerebralvalley.ai/e/muse-ember-hackathon) |
| [Multiplayer AI Hackathon](https://luma.com/finch-jd7i) | 黑客松 · 线下 · 旧金山 | — | 2026-11-23 | [公告](https://luma.com/finch-jd7i) |
| [运动部 - ASPN 运动科技青年黑客松](https://www.accupass.com/go/aspn-hackathon2026) | 黑客松 · 线下 · 台北 · 中国 | — | 2026-11-24 | [公告](https://www.accupass.com/go/aspn-hackathon2026) |
| [Build Day 2](https://build-day.devpost.com/) | 黑客松 · 线下 · 达勒姆 | — | 2026-11-24 | [公告](https://build-day.devpost.com/) · [来源](https://build-day.devpost.com/details/dates) |
| [HackWithBay 4.0：Thoughtful Agents for Productivity](https://luma.com/x05cmrqh) | 黑客松 · 线下 · 旧金山 | — | 2026-11-24 | [公告](https://luma.com/x05cmrqh) |
| [RobotHack 2026](https://robothack.co/) | 黑客松 · 混合 · 待公布 | — | 2026-11-24 | [公告](https://robothack.co/) |
| [The Toast Dash 2026](https://www.trytoast.ca/toast-dash) | 黑客松 · 线上 | — | 2026-11-24 | [公告](https://www.trytoast.ca/toast-dash) |
| [Voice of the Oasis：ElevenLabs 24 小时语音 AI 黑客松](https://luma.com/voice-of-the-oasis) | 黑客松 · 线下 · 迪拜 | — | 2026-11-24 | [公告](https://luma.com/voice-of-the-oasis) |
| [BNB Chain 曼谷黑客松及演示之夜 2026](https://www.bnbchain.org/en/blog/bnb-bangkok-build-demo-and-pitch) | 黑客松 · 线下 · 曼谷 | — | 2026-11-25 | [公告](https://www.bnbchain.org/en/blog/bnb-bangkok-build-demo-and-pitch) |
| [BIKiNNOV Hackathon 2026](https://www.bikinnov.pt/hackathon-2026/) | 黑客松 · 线下 · 待公布 | — | 2026-11-26 | [公告](https://www.bikinnov.pt/hackathon-2026/) |
| [Toggle Wars：Flagsmith 功能开关与 A/B 实验黑客松](https://www.wemakedevs.org/hackathons/flagsmith) | 黑客松 · 线上 | — | 2026-11-26 | [公告](https://www.wemakedevs.org/hackathons/flagsmith) |
| [Agentware 2026 AI 智能体黑客松](https://agentwarehack.com/) | 黑客松 · 线上 | — | 2026-11-27 | [公告](https://agentwarehack.com/) |
| [第 12 届 CASSINI 黑客松·立陶宛考纳斯站](https://www.cassini.eu/hackathons/lithuania) | 黑客松 · 线下 · 待公布 | — | 2026-11-27 | [公告](https://www.cassini.eu/hackathons/lithuania) |
| [Dev3pack Global Hackathon 2026](https://hack.dev3pack.xyz/) | 黑客松 · 混合 · 待公布 | — | 2026-11-27 | [公告](https://hack.dev3pack.xyz/) |
| [K-Dub Hacks](https://kdubhacks.com/) | 黑客松 · 线下 · 滑铁卢 | — | 2026-11-27 | [公告](https://kdubhacks.com/) |
| [TSIN × OpenAI Codex Hackathon](https://tsin-openai-hackathon.vercel.app/) | 黑客松 · 线下 · 伦敦 | — | 2026-11-27 | [公告](https://tsin-openai-hackathon.vercel.app/) |
| [AgntID Agent Security Challenge](https://luma.com/event/evt-S5iKtRbuGGb5E80) | 黑客松 · 线上 | — | 2026-11-28 | [公告](https://luma.com/event/evt-S5iKtRbuGGb5E80) |
| [BIG BERLIN HACK](https://luma.com/bbh) | 黑客松 · 线下 · 柏林 | — | 2026-11-28 | [公告](https://luma.com/bbh) |
| [Claude Community × HappyRobot 黑客松：Agents coaching agents](https://luma.com/claude-82uv) | 黑客松 · 线下 · 马德里 | — | 2026-11-28 | [公告](https://luma.com/claude-82uv) |
| [莱里达大学 HackEPS 2026](https://hackeps.dev/) | 黑客松 · 线下 · 莱里达 | — | 2026-11-28 | [公告](https://hackeps.dev/) |
| [Imperial BioHack x Anthropic](https://luma.com/m21rdpv1) | 黑客松 · 线下 · 伦敦 | — | 2026-11-28 | [公告](https://luma.com/m21rdpv1) |
| [北九州 Physical AI 黑客松 2026](https://www.ksrp.or.jp/blog/archives/010962.html) | 黑客松 · 线下 · 北九州 | — | 2026-11-28 | [公告](https://www.ksrp.or.jp/blog/archives/010962.html) |
| [No Slop Allowed：36 Labs × fal 创意 AI Harness 黑客松](https://luma.com/x0qhqiyl) | 黑客松 · 线下 · 伦敦 | — | 2026-11-28 | [公告](https://luma.com/x0qhqiyl) |
| [Codex Community Hackathon: Aalen](https://luma.com/d4rlixh2) | 黑客松 · 线下 · 阿伦 | — | 2026-11-28 | [公告](https://luma.com/d4rlixh2) |
| [Hebbian x Gemini 机器人与具身 AI 黑客松 2026](https://luma.com/1u8sl5mg) | 黑客松 · 线下 · 新加坡 | — | 2026-11-29 | [公告](https://luma.com/1u8sl5mg) |
| [Build with Web Data 黑客松](https://luma.com/krhgootf) | 黑客松 · 线下 · 待公布 | — | 2026-11-30 | [公告](https://luma.com/krhgootf) |
| [Infer-a-Thon 2026](https://luma.com/f7ef30j2) | 黑客松 · 线上 | — | 2026-11-30 | [公告](https://luma.com/f7ef30j2) |
| [The Dawn of Superintelligence &#124; Kaya AI Grand Challenge](https://kaya-ai-grand-challenge.devpost.com/) | 黑客松 · 混合 · 孟买 | — | 2026-11-30 | [公告](https://kaya-ai-grand-challenge.devpost.com/) · [来源](https://kaya-ai-grand-challenge.devpost.com/details/dates) |
| [ai&amp; Build Day](https://amd-advancing-ai.jp/buildday/) | 黑客松 · 线下 · 东京 | — | 2026-12-01 | [公告](https://amd-advancing-ai.jp/buildday/) |
| [BroadBox 科学沙盒黑客松](https://sandboxes.broadinstitute.org/hackathon/) | 黑客松 · 线下 · 剑桥 | — | 2026-12-01 | [公告](https://sandboxes.broadinstitute.org/hackathon/) |
| [Injective Hacker House 曼谷](https://injectivehackerhouse.com/) | 黑客松 · 线下 · 曼谷 | — | 2026-12-01 | [公告](https://injectivehackerhouse.com/) |
| [Netlify Unwrapped 2026 节日黑客松](https://www.netlify.com/unwrapped/) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://www.netlify.com/unwrapped/) |
| [SpectoV 全国黑客松 2026](https://snh.hiringspectov.com/) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://snh.hiringspectov.com/) |
| [Halo 后训练大赛](https://whitecircle.com/halo/competition) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://whitecircle.com/halo/competition) |
| [Accel AI Innovate 柏林黑客松](https://builderbase.com/event/accel-ai-innovate-berlin) | 黑客松 · 混合 · 柏林 | — | 2026-12-02 | [公告](https://builderbase.com/event/accel-ai-innovate-berlin) |
| [Claude Code Hackathon 阿斯塔纳](https://luma.com/claude-bepd) | 黑客松 · 线下 · 阿斯塔纳 | — | 2026-12-02 | [公告](https://luma.com/claude-bepd) |
| [深圳科创学院「极客营」硬件黑客松：Negentropy · Deploy or Die](https://watcha.cn/activities/activity-TBD4g6l1g3SdJPKr) | 黑客松 · 线下 · 深圳 · 中国 | — | 2026-12-02 | [公告](https://watcha.cn/activities/activity-TBD4g6l1g3SdJPKr) |
| [Benelux 机器人黑客松](https://luma.com/hdg4ktrb) | 黑客松 · 线下 · 埃因霍温 | — | 2026-12-03 | [公告](https://luma.com/hdg4ktrb) |
| [ETHGlobal Agentic Markets 线上黑客松](https://ethglobal.com/events/agenticmarkets) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://ethglobal.com/events/agenticmarkets) |
| [Microsoft Agent-a-Thon 2026](https://www.microsoft.com/en-us/events/local-events/microsoft-agent-a-thon) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://www.microsoft.com/en-us/events/local-events/microsoft-agent-a-thon) |
| [Hack4Hack 机器学习挑战赛](https://hack4hack.com/hackathons/ml-challenge) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://hack4hack.com/hackathons/ml-challenge) |
| [Agent Games: Main Street Edition](https://luma.com/vg2hvdre) | 黑客松 · 线上 | — | 2026-12-04 | [公告](https://luma.com/vg2hvdre) |
| [Apart Research：威胁情报与威胁建模黑客松](https://apartresearch.com/sprints/threat-intelligence-threat-modelling-2026) | 黑客松 · 混合 · 丹佛 | — | 2026-12-04 | [公告](https://apartresearch.com/sprints/threat-intelligence-threat-modelling-2026) |
| [Draki Pink 黑客松](https://luma.com/8itaqp8x) | 黑客松 · 线下 · 旧金山 | — | 2026-12-04 | [公告](https://luma.com/8itaqp8x) |
| [第五元素 · AI × 数据创新赛](https://luma.com/9d8jr1ne) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-12-04 | [公告](https://luma.com/9d8jr1ne) |
| [Hack K-State 2026](https://hackkstate.tech/) | 黑客松 · 线下 · 曼哈顿（堪萨斯州） | — | 2026-12-04 | [公告](https://hackkstate.tech/) |
| [Health Frontier NYC：AI × 健康 × 生物黑客松](https://luma.com/6bwgvqrc) | 黑客松 · 线下 · 纽约 | — | 2026-12-04 | [公告](https://luma.com/6bwgvqrc) |
| [Intel Physical AI Challenge](https://luma.com/d3pjvggt) | 黑客松 · 线下 · 苏黎世 | — | 2026-12-04 | [公告](https://luma.com/d3pjvggt) |
| [KA:IGNITE 2026](https://luma.com/01bjklbs) | 黑客松 · 线下 · 卡尔斯鲁厄 | — | 2026-12-04 | [公告](https://luma.com/01bjklbs) |
| [臺大×華南 金融科技黑客松](https://luma.com/hccyc199) | 黑客松 · 混合 · 台北 · 中国 | — | 2026-12-04 | [公告](https://luma.com/hccyc199) |
| [super{set} Hackathon：让 Agent 在企业里靠得住](https://luma.com/superset-6lth) | 黑客松 · 线下 · 旧金山 | — | 2026-12-04 | [公告](https://luma.com/superset-6lth) |
| [Agentic Finance Hack](https://luma.com/financehack) | 黑客松 · 线下 · 纽约 | — | 2026-12-05 | [公告](https://luma.com/financehack) |
| [Alloy × OpenAI Physical AI Hackathon](https://luma.com/0q4dr875) | 黑客松 · 线下 · 悉尼 | — | 2026-12-05 | [公告](https://luma.com/0q4dr875) |
| [長庚大學 Codex 跨域創造黑客松 2026](https://hack.widelab.org/) | 黑客松 · 线下 · 待公布 · 中国 | — | 2026-12-05 | [公告](https://hack.widelab.org/) |
| [Agents for Precision Health：ClawBio 精准医疗 Agent 黑客松](https://luma.com/clawbio-mzh0) | 黑客松 · 线下 · 多哈 | — | 2026-12-05 | [公告](https://luma.com/clawbio-mzh0) |
| [首届地瓜机器人黑客松「48H 和真实世界碰一碰」](https://hackathon.d-robotics.cc/) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-12-05 | [公告](https://hackathon.d-robotics.cc/) |
| [Hack AI × Stan 多伦多](https://hackai-toronto.devpost.com/) | 黑客松 · 线下 · 多伦多 | — | 2026-12-05 | [公告](https://hackai-toronto.devpost.com/) · [来源](https://hackai-toronto.devpost.com/details/dates) |
| [Hackallax 硬件黑客松](https://cerebralvalley.ai/e/parallax-sf-hackathon) | 黑客松 · 线下 · 旧金山 | — | 2026-12-05 | [公告](https://cerebralvalley.ai/e/parallax-sf-hackathon) |
| [JustBuildLah with Gemini 4](https://luma.com/6k3jow8e) | 黑客松 · 线下 · 新加坡 | — | 2026-12-05 | [公告](https://luma.com/6k3jow8e) |
| [Ahead of Time: A Hackathon by Mistral and ClickHouse](https://luma.com/clickh-mistral-hack-paris) | 黑客松 · 线下 · 巴黎 | — | 2026-12-05 | [公告](https://luma.com/clickh-mistral-hack-paris) |
| [MomenTUM Hackathon](https://luma.com/0qlwf7ti) | 黑客松 · 线下 · 旧金山 | — | 2026-12-05 | [公告](https://luma.com/0qlwf7ti) |
| [Protocol Zero 网络安全黑客松](https://cystar.iitm.ac.in/protocol-zero-boot-hack-ctf/) | 黑客松 · 混合 · 钦奈 | — | 2026-12-05 | [公告](https://cystar.iitm.ac.in/protocol-zero-boot-hack-ctf/) |
| [Sapiens：人类智能黑客松](https://lu.ma/utnutt5f) | 黑客松 · 线下 · 旧金山 | — | 2026-12-05 | [公告](https://lu.ma/utnutt5f) |
| [Sea × OpenAI Regional Codex Hackathon Malaysia](https://luma.com/rugks7th) | 黑客松 · 线下 · 吉隆坡 | — | 2026-12-05 | [公告](https://luma.com/rugks7th) |
| [V2Fun 3D AI Hackathon 海外线上赛区「One Room, Infinite Worlds」](https://v2fun.ai/ads/hackathon-one-room) | 黑客松 · 线上 | — | 2026-12-05 | [公告](https://v2fun.ai/ads/hackathon-one-room) |
| [AI Alignment Hackathon](https://aialignmentfoundation.org/hackathons/brazil-alignment-2026) | 黑客松 · 混合 · 弗洛里亚诺波利斯 | — | 2026-12-07 | [公告](https://aialignmentfoundation.org/hackathons/brazil-alignment-2026) |
| [BuildGood 斋月全球线上 Buildathon](https://build.launchgood.com/) | 黑客松 · 线上 | — | 2026-12-07 | [公告](https://build.launchgood.com/) |
| [Seed STEM 计划·分子逆合成挑战赛](https://seed.bytedance.com/zh/blog/seed-stem-%E8%AE%A1%E5%88%92-%E5%88%86%E5%AD%90%E9%80%86%E5%90%88%E6%88%90%E6%8C%91%E6%88%98%E8%B5%9B%E5%90%AF%E5%8A%A8) | 黑客松 · 线上 | — | 2026-12-07 | [公告](https://seed.bytedance.com/zh/blog/seed-stem-%E8%AE%A1%E5%88%92-%E5%88%86%E5%AD%90%E9%80%86%E5%90%88%E6%88%90%E6%8C%91%E6%88%98%E8%B5%9B%E5%90%AF%E5%8A%A8) |
| [AI Kaushal 黑客松 2026](https://www.inmobi.com/ai-kaushal) | 黑客松 · 线下 · 待公布 | — | 2026-12-08 | [公告](https://www.inmobi.com/ai-kaushal) |
| [Claude Holiday Build Day](https://luma.com/claudesf) | 黑客松 · 线下 · 旧金山 | — | 2026-12-08 | [公告](https://luma.com/claudesf) |
| [Burn The Chat · OpenUI 开发赛](https://www.burnthechat.com/) | 黑客松 · 线上 | — | 2026-12-08 | [公告](https://www.burnthechat.com/) |
| [Claude x Sim 黑客松](https://luma.com/wkbxlawk) | 黑客松 · 线下 · 旧金山 | — | 2026-12-09 | [公告](https://luma.com/wkbxlawk) |
| [Build with Qwen：AutoRAG 黑客松](https://luma.com/pcd9sjr8) | 黑客松 · 线下 · 首尔 | — | 2026-12-10 | [公告](https://luma.com/pcd9sjr8) |
| [Cardano DevX 黑客松](https://alwaystrue.io/hackathon) | 黑客松 · 线上 | — | 2026-12-10 | [公告](https://alwaystrue.io/hackathon) |
| [Built for ChatGPT Hackathon](https://cerebralvalley.ai/e/openai-built-for-chatgpt-sf-hackathon) | 黑客松 · 线下 · 旧金山 | — | 2026-12-10 | [公告](https://cerebralvalley.ai/e/openai-built-for-chatgpt-sf-hackathon) |
| [Ryze Hacks 2026](https://ryzehacks.devpost.com/) | 黑客松 · 线上 | — | 2026-12-10 | [公告](https://ryzehacks.devpost.com/) · [来源](https://ryzehacks.devpost.com/details/dates) |
| [Agent Stack 48 AI 智能体与工具黑客松](https://lablab.build/ai-hackathons/agent-stack-48-ai-agents-hackathon) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://lablab.build/ai-hackathons/agent-stack-48-ai-agents-hackathon) |
| [LOCAL HACK：Copernicus Berlin × AMD 柏林本地 AI 一日黑客松](https://luma.com/5lklw2of) | 黑客松 · 线下 · 柏林 | — | 2026-12-11 | [公告](https://luma.com/5lklw2of) |
| [Rogue AI: Early Warning &amp; Attribution Hackathon](https://apartresearch.com/sprints/agent-attribution-2026) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://apartresearch.com/sprints/agent-attribution-2026) |
| [Claude Community × Nova 黑客松：重新发明职场社交](https://luma.com/claude-xmxw) | 黑客松 · 线下 · 马德里 | — | 2026-12-11 | [公告](https://luma.com/claude-xmxw) |
| [Hack the Heck: AI Hacking Hackathon](https://luma.com/woinor1c) | 黑客松 · 线下 · 伦敦 | — | 2026-12-11 | [公告](https://luma.com/woinor1c) |
| [CSEE × OpenAI 黑客松「Make It Exist」](https://makeitexist.csee.tech/) | 黑客松 · 线下 · 慕尼黑 | — | 2026-12-11 | [公告](https://makeitexist.csee.tech/) |
| [Durable Agents Hack Day](https://luma.com/sf-2pgv) | 黑客松 · 线下 · 旧金山 | — | 2026-12-11 | [公告](https://luma.com/sf-2pgv) |
| [Forgis × NVIDIA Physical AI Hackathon](https://luma.com/oj617tvc) | 黑客松 · 线下 · 苏黎世 | — | 2026-12-11 | [公告](https://luma.com/oj617tvc) |
| [The Great Business Bake Off](https://luma.com/bakeoff) | 黑客松 · 线下 · 旧金山 | — | 2026-12-11 | [公告](https://luma.com/bakeoff) |
| [LaunchHacks V](https://launchhacks-v.devpost.com/) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://launchhacks-v.devpost.com/) · [来源](https://launchhacks-v.devpost.com/details/dates) |
| [麦迪逊大道媒体广告黑客松](https://luma.com/event/evt-yQFrRDxWUhfQztP) | 黑客松 · 线下 · 纽约 | — | 2026-12-11 | [公告](https://luma.com/event/evt-yQFrRDxWUhfQztP) |
| [SourceHacks V1](https://sourcehacksv1.devpost.com/) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://sourcehacksv1.devpost.com/) · [来源](https://sourcehacksv1.devpost.com/details/dates) |
| [Blind Spot Hackathon 2026](https://www.blindspothack.io/) | 黑客松 · 线上 | — | 2026-12-12 | [公告](https://www.blindspothack.io/) |
| [HackerRank Orchestrate 假日版黑客松](https://www.hackerrank.com/hackerrank-orchestrate-december26) | 黑客松 · 线上 | — | 2026-12-12 | [公告](https://www.hackerrank.com/hackerrank-orchestrate-december26) |
| [HK AI Week Hackathon](https://luma.com/mf11yxkq) | 黑客松 · 线上 | — | 2026-12-12 | [公告](https://luma.com/mf11yxkq) |
| [Merry Shipmas 圣诞黑客松](https://merryshipmas.com/) | 黑客松 · 混合 · 多地 · 全球 | — | 2026-12-12 | [公告](https://merryshipmas.com/) |
| [Paris AI Hackathon 网络安全场](https://luma.com/59bj0lgf) | 黑客松 · 线下 · 巴黎 | — | 2026-12-12 | [公告](https://luma.com/59bj0lgf) |
| [V2Fun 3D AI 黑客松「房间异想」国内赛区](https://v2fun.art/ads/hackathon-one-room-cn) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-12-12 | [公告](https://v2fun.art/ads/hackathon-one-room-cn) |
| [2026 永續智慧創新黑客松](https://sustainabilityhackathon-tw.org/) | 黑客松 · 混合 · 台中 | — | 2026-12-13 | [公告](https://sustainabilityhackathon-tw.org/) |
| [Sleigh the Backlog](https://luma.com/sleigh) | 黑客松 · 线下 · 旧金山 | — | 2026-12-13 | [公告](https://luma.com/sleigh) |
| [Fireworks Ultra-fast Buildathon](https://ultra-fast-buildathon.fireworks.ai/) | 黑客松 · 线上 | — | 2026-12-14 | [公告](https://ultra-fast-buildathon.fireworks.ai/) |
| [MIT AI 与机器人黑客松·曼谷 2026](https://www.media.mit.edu/events/ai-robotics-hackathon-bangkok-2026/) | 黑客松 · 线下 · 曼谷 | — | 2026-12-14 | [公告](https://www.media.mit.edu/events/ai-robotics-hackathon-bangkok-2026/) |
| [Agentic AI Hackathon 2.0](https://luma.com/12545fxr) | 黑客松 · 线下 · 旧金山 | — | 2026-12-15 | [公告](https://luma.com/12545fxr) |
| [Machine Learning for Microscopy Hackathon 3](https://kaliningroup.github.io/mic_hackathon_3/) | 黑客松 · 混合 · 待公布 | — | 2026-12-15 | [公告](https://kaliningroup.github.io/mic_hackathon_3/) |
| [AI 入企黑客松 · 永联实业专场](https://ourart.ai/hackathons/#event/suzhou-yonglian-ai) | 黑客松 · 线下 · 张家港 · 中国 | — | 2026-12-16 | [公告](https://apply.orionsheep.com/yl/) |
| [Winter Hacks 印度学生线上黑客松](https://www.wemakedevs.org/aws/winter) | 黑客松 · 线上 | — | 2026-12-17 | [公告](https://www.wemakedevs.org/aws/winter) |
| [AgentVerse Winterhack 圣诞版 AI 智能体黑客松](https://luma.com/finch-yeg0) | 黑客松 · 线下 · 旧金山 | — | 2026-12-18 | [公告](https://luma.com/finch-yeg0) |
| [BayHack 2026 大湾区黑客松](https://bayhack.cn/) | 黑客松 · 线下 · 佛山 · 中国 | — | 2026-12-18 | [公告](https://bayhack.cn/) |
| [SAIG 数命 SPU 国际 AI 大赛](https://www.dlife.love/saig/) | 黑客松 · 线下 · 武汉 · 中国 | — | 2026-12-18 | [公告](https://www.dlife.love/saig/) |
| [Real World CTF 智能体挑战赛·第一届](https://realworldctf.cn/) | 黑客松 · 线上 | — | 2026-12-19 | [公告](https://realworldctf.cn/) |
| [软件谷首届 OPC 黑客松](https://mp.weixin.qq.com/s/TZu6FCfLF0FofVuPvNGDyw) | OPC · 线下 · 南京 · 中国 | — | 2026-12-19 | [公告](https://mp.weixin.qq.com/s/TZu6FCfLF0FofVuPvNGDyw) |
| [昇腾 AI 行业创新大赛·2026 制造行业算子专场](https://cann-mfg.gccorg.com/) | 黑客松 · 混合 · 广州 · 中国 | — | 2026-12-20 | [公告](https://cann-mfg.gccorg.com/) |
| [Hebbian × OpenAI 具身 AI 黑客松 2026](https://luma.com/8lkh4gy4) | 黑客松 · 线下 · 新加坡 | — | 2026-12-20 | [公告](https://luma.com/8lkh4gy4) |
| [Hack Canada 2027](https://hackcanada.org/) | 黑客松 · 线下 · 多伦多 · 加拿大 | — | 2027-01-08 | [公告](https://hackcanada.org/) |
| [MIT iQuHACK 2027](https://iquhack.mit.edu/) | 黑客松 · 线下 · 剑桥（美国） | — | 2027-01-29 | [公告](https://iquhack.mit.edu/) |
| [10Alytics Global Hackathon 2026](https://www.10alytics.io/hackathon) | 黑客松 · 线上 | — | — | [公告](https://www.10alytics.io/hackathon) |
| [ACC 2026 × WorkBuddy 超级个体极限挑战赛](https://www.pingwest.com/a/318148) | 黑客松 · 线下 · 北京 · 中国 | — | — | [公告](https://www.pingwest.com/a/318148) |
| [AgentHack Shanghai](https://elastic.huodongxing.com/event/5885527618000) | 黑客松 · 线下 · 上海 · 中国 | — | — | [公告](https://elastic.huodongxing.com/event/5885527618000) |
| [AI for Church Hackathon 2026](https://aiforchurch.com/hackathon) | 黑客松 · 线上 | — | — | [公告](https://aiforchurch.com/hackathon) |
| [「AI上天津」网络精品共创邀请赛 · AI 网络音视频赛道](https://feature.people.cn/tj/page.html) | 黑客松 · 线上 | — | — | [公告](https://feature.people.cn/tj/page.html) |
| [#AI4Elections 尼日利亚选举创新黑客松](https://ai4elections.risenetworks.org/) | 黑客松 · 混合 · 待公布 | — | — | [公告](https://ai4elections.risenetworks.org/) |
| [全球 AI4Science Hackathon 2026](https://sciencepal.ai/hackathon?lang=zh) | 黑客松 · 混合 · 香港 | — | — | [公告](https://sciencepal.ai/hackathon?lang=zh) |
| [Airwallex Agentic Banking Hackathon](https://airwallex.hackerearth.com/) | 黑客松 · 混合 · 旧金山 | — | — | [公告](https://airwallex.hackerearth.com/) |
| [支付宝AI付 PAYATHON 2026](https://aipay.alipay.com/community/events/payathon-2026) | 黑客松 · 混合 · 杭州 · 中国 | — | — | [公告](https://aipay.alipay.com/community/events/payathon-2026) |
| [Anker 首届黑客松挑战赛](https://career.anker.com.cn/hackathon/) | 黑客松 · 线下 · 深圳 · 中国 | — | — | [公告](https://career.anker.com.cn/hackathon/) |
| [ARC Prize 2026](https://arcprize.org/) | 黑客松 · 线上 | — | — | [公告](https://arcprize.org/) |
| [AWS Trainium Frontier Competition](https://trainium-frontier.devpost.com/) | 黑客松 · 线上 | — | — | [公告](https://trainium-frontier.devpost.com/) |
| [Axis HackSprint 2.0](https://unstop.com/o/B7kZHbI) | 黑客松 · 线下 · 待公布 · 印度 | — | — | [公告](https://unstop.com/o/B7kZHbI) |
| [Base44 × Contra $10K Build Challenge](https://contra.com/community/topic/base44challenge/guidelines) | 黑客松 · 线上 | — | — | [公告](https://contra.com/community/topic/base44challenge/guidelines) |
| [BoC 金融科技黑客松 7.0](https://bochackathon.net/) | 黑客松 · 线下 · 尼科西亚 | — | — | [公告](https://bochackathon.net/) |
| [BuildX Hackathon](https://www.t-hub.co/buildx-hackathon) | 黑客松 · 线下 · 钦奈 | — | — | [公告](https://www.t-hub.co/buildx-hackathon) |
| [Cal Hacks 13.0](https://www.calhacks.io/) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://www.calhacks.io/) |
| [第 12 届 CASSINI 黑客松·布加勒斯特站](https://www.cassini.eu/hackathons/romania) | 黑客松 · 线下 · 待公布 | — | — | [公告](https://www.cassini.eu/hackathons/romania) |
| [彰化銀行 e財寶金融數位轉型黑客松 2026](https://chb2026youth.com/hackathon/) | 黑客松 · 混合 · 多地 · 中国 | — | — | [公告](https://chb2026youth.com/hackathon/) |
| [长江杯2026全球AI蛋白质设计挑战赛](https://aiprotein.sjtu.edu.cn/) | 黑客松 · 线上 | — | — | [公告](https://aiprotein.sjtu.edu.cn/) |
| [Claude Impact Lab 旧金山站 · AI 信任与安全](https://luma.com/claude-sf-impact-lab) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://luma.com/claude-sf-impact-lab) |
| [Clocked Build Challenge 2026](https://clocked.rezolve.ai/challenge) | 黑客松 · 线上 | — | — | [公告](https://clocked.rezolve.ai/challenge) |
| [第十五届中国创新创业大赛·工业智能体专业赛](https://kw.beijing.gov.cn/xwdt/kcyx/kcyxkchd/202608/t20260821_4831164.html) | 创业赛 · 混合 · 北京 · 中国 | — | — | [公告](https://kw.beijing.gov.cn/xwdt/kcyx/kcyxkchd/202608/t20260821_4831164.html) |
| [Code for a Billion 黑客松 2026](https://codeforindia.org/hackathon) | 黑客松 · 线上 | — | — | [公告](https://codeforindia.org/hackathon) |
| [Code with Claude: Women in AI Hackathon](https://luma.com/nbo2dlnu) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://luma.com/nbo2dlnu) |
| [Long Tail：CoinGecko API × Superteam Solana 黑客松](https://superteam.fun/earn/hackathon/long-tail/) | 黑客松 · 线上 | — | — | [公告](https://superteam.fun/earn/hackathon/long-tail/) |
| [Cortensor Hackathon #4](https://docs.cortensor.network/community-and-ecosystem/hackathon/hackathon-4) | 黑客松 · 线上 | — | — | [公告](https://docs.cortensor.network/community-and-ecosystem/hackathon/hackathon-4) |
| [2026「数字武当杯」AI 应用创新大赛](https://customers.wdszwd.com/) | 黑客松 · 线上 | — | — | [公告](https://customers.wdszwd.com/) |
| [DOE GEMS Prize Challenge](https://www.drivendata.org/competitions/306/competition-doe-gems/) | 黑客松 · 线上 | — | — | [公告](https://www.drivendata.org/competitions/306/competition-doe-gems/) |
| [DurHack 2026](https://durhack.com/) | 黑客松 · 线下 · 杜伦 | — | — | [公告](https://durhack.com/) |
| [emma 多云 GPU 黑客松](https://hackathon.emma.ms/) | 黑客松 · 线上 | — | — | [公告](https://hackathon.emma.ms/) |
| [Enveda CASMI 2026](https://www.kaggle.com/competitions/enveda-CASMI26-molecule-id-mass-spectra/) | 黑客松 · 线上 | — | — | [公告](https://www.kaggle.com/competitions/enveda-CASMI26-molecule-id-mass-spectra/) |
| [2026 Epic AI MegaJam](https://www.unrealengine.com/news/2026-epic-ai-megajam) | 黑客松 · 混合 · 旧金山 | — | — | [公告](https://www.unrealengine.com/news/2026-epic-ai-megajam) |
| [第四届「神仙湖」国际创新创业大赛](https://fairylakecompetition.cuhk.edu.cn/) | 创业赛 · 混合 · 深圳 · 中国 | — | — | [公告](https://fairylakecompetition.cuhk.edu.cn/) |
| [IEEE GenAI for Good 城市版挑战赛 2026](https://ieeeht.org/get-involved/funding-opportunities/genai-for-good/) | 黑客松 · 线上 | — | — | [公告](https://ieeeht.org/get-involved/funding-opportunities/genai-for-good/) |
| [General Intuition Hackathon London](https://luma.com/mzdghl3p) | 黑客松 · 线下 · 伦敦 | — | — | [公告](https://luma.com/mzdghl3p) |
| [2026 金鸡电影 AI 极客松](https://www.cgrhfff.com/news-center/41987/) | 黑客松 · 线下 · 厦门 · 中国 | — | — | [公告](https://www.cgrhfff.com/news-center/41987/) |
| [Humanity's First Exam 出题赛](https://www.kaggle.com/competitions/hfe-competition) | 黑客松 · 线上 | — | — | [公告](https://www.kaggle.com/competitions/hfe-competition) |
| [GOSIM 2026 巡天智能体](https://mp.weixin.qq.com/s/GXkubtul0YJA1uSc6t0LXw) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/GXkubtul0YJA1uSc6t0LXw) |
| [HackAlem AI](https://www.hackalem.ai/) | 黑客松 · 线下 · 阿斯塔纳 | — | — | [公告](https://www.hackalem.ai/) |
| [hackaTUM 2026](https://hack.tum.de/) | 黑客松 · 线下 · 慕尼黑 | — | — | [公告](https://hack.tum.de/) |
| [HackGlobal 2026 全球学生 AI 黑客松](https://community.vultr.com/e/hackglobal-2026) | 黑客松 · 线上 | — | — | [公告](https://community.vultr.com/e/hackglobal-2026) |
| [HackIAmm 2026](https://hackiamm.com/) | 黑客松 · 线下 · 待公布 | — | — | [公告](https://hackiamm.com/) |
| [HackSheffield11](https://hacksheffield.uk/) | 黑客松 · 线下 · 谢菲尔德 | — | — | [公告](https://hacksheffield.uk/) |
| [heypcb Hardware Challenge](https://heypcb.ai/challenge) | 黑客松 · 线上 | — | — | [公告](https://heypcb.ai/challenge) |
| [Higgsfield RUN:TIME 黑客松](https://higgsfield.ai/contests/runtime-contest) | 黑客松 · 线上 | — | — | [公告](https://higgsfield.ai/contests/runtime-contest) |
| [香港跨院校生成式 AI 黑客松](https://www.hack4sdg.com/) | 黑客松 · 线下 · 香港 | — | — | [公告](https://www.hack4sdg.com/) |
| [荣耀·英特尔 AI 智造创新赛](https://www.honor.com/cn/ai-smart-innovation-challenge/) | 黑客松 · 混合 · 深圳 · 中国 | — | — | [公告](https://www.honor.com/cn/ai-smart-innovation-challenge/) |
| [115 年新竹政策黑客松](https://115hsinchuhackathon.com/) | 黑客松 · 线下 · 待公布 · 中国 | — | — | [公告](https://115hsinchuhackathon.com/) |
| [工业文化创新发展大赛·2026人工智能未来设计赛](https://www.tscup-design.com/) | 黑客松 · 混合 · 东莞 · 中国 | — | — | [公告](https://www.tscup-design.com/) |
| [江苏省AI＋科学与工程黑客松](https://mp.weixin.qq.com/s/lKWZKb2aahlHWpwDOEihpw) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/lKWZKb2aahlHWpwDOEihpw) |
| [2026「锦创杯」青年黑客松](https://mp.weixin.qq.com/s/d7cnb1CjAAx9Ley7NN42IQ) | 黑客松 · 线下 · 成都 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/d7cnb1CjAAx9Ley7NN42IQ) |
| [JPHACKS 2026](https://jphacks.com/) | 黑客松 · 线下 · 东京 | — | — | [公告](https://jphacks.com/) |
| [Google Gemma 4 Developer Agent Competition](https://www.kaggle.com/competitions/gemma-4-developer-agent) | 黑客松 · 线上 | — | — | [公告](https://www.kaggle.com/competitions/gemma-4-developer-agent) |
| [开物黑客松·高校场](https://www.huodongxing.com/event/9883938191800) | 黑客松 · 线下 · 福州 · 中国 | — | — | [公告](https://www.huodongxing.com/event/9883938191800) |
| [Kartika 网络安全黑客松 2026](https://kartikacyberhackathon.id/) | 黑客松 · 混合 · 雅加达 | — | — | [公告](https://kartikacyberhackathon.id/) |
| [Kiro「鬼点子」计划](https://builderx.csdn.net/activity-site/kiro/index) | 黑客松 · 线上 | — | — | [公告](https://builderx.csdn.net/activity-site/kiro/index) |
| [LUMS CleanTech Hackathon 2026](https://lce.lums.edu.pk/cleantech-hackathon-2026/) | 黑客松 · 线下 · 拉合尔 | — | — | [公告](https://lce.lums.edu.pk/cleantech-hackathon-2026/) |
| [Mathathon: Old Problems, New Proofs](https://mathathonchallenge.com/) | 黑客松 · 混合 · 帕萨迪纳 | — | — | [公告](https://mathathonchallenge.com/) |
| [MatrixNext 2026 企业智能体黑客松](https://matrixorigin.cn/matrixnext) | 黑客松 · 混合 · 上海 · 中国 | — | — | [公告](https://matrixorigin.cn/matrixnext) |
| [美图产品挑战赛 Meitu Hatch Catch](https://mhc.meitu.com/zh-cn) | 黑客松 · 线上 | — | — | [公告](https://mhc.meitu.com/zh-cn) |
| [秒哒·应用美学黑客松](https://app-cdcugxfs7bwh.appmiaoda.com/) | 黑客松 · 混合 · 上海 · 中国 | — | — | [公告](https://app-cdcugxfs7bwh.appmiaoda.com/) |
| [MindPulse「STORY: ON」AIGC 创作黑客松](https://mp.weixin.qq.com/s/dPDE9bTUH_Vxb8KIlzPmDA) | 黑客松 · 线下 · 北京 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/dPDE9bTUH_Vxb8KIlzPmDA) |
| [Monad Blitz 广州站](https://luma.com/blitz-guangzhou-nov-2026) | 黑客松 · 线下 · 广州 | — | — | [公告](https://luma.com/blitz-guangzhou-nov-2026) |
| [Muse Spark Open Kernel Challenge](https://openkernelchallenge.dev/) | 黑客松 · 线上 | — | — | [公告](https://openkernelchallenge.dev/) |
| [Naïve Autonomous Company Hackathon](https://events.ycombinator.com/naive-autonomous-companies-hackathon) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://events.ycombinator.com/naive-autonomous-companies-hackathon) |
| [Nexconn Build Challenge 2026](https://reskilll.com/hack/nexconn/) | 黑客松 · 线上 | — | — | [公告](https://reskilll.com/hack/nexconn/) |
| [NVIDIA DGX Spark 黑客松](https://mp.weixin.qq.com/s/QW85aTIWAbiQvZqFeoUFHw) | 黑客松 · 混合 · 苏州 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/QW85aTIWAbiQvZqFeoUFHw) |
| [OpenAI Build Week](https://openai.com/build-week/) | 黑客松 · 线上 | — | — | [公告](https://openai.com/build-week/) |
| [Own Your Intelligence Hackathon](https://events.ycombinator.com/gstack-qm-river-memorable-hackathon) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://events.ycombinator.com/gstack-qm-river-memorable-hackathon) |
| [第十期飞桨黑客松](https://github.com/PaddlePaddle/Paddle/issues/78292) | 黑客松 · 线上 | — | — | [公告](https://github.com/PaddlePaddle/Paddle/issues/78292) |
| [第五届琶洲算法大赛·具身机器人场景应用大赛](https://www.aicompetition-pz.com/topic_detail/42) | 黑客松 · 混合 · 广州 · 中国 | — | — | [公告](https://www.aicompetition-pz.com/topic_detail/42) |
| [第五届琶洲算法大赛·具身智能世界模型挑战赛](https://www.aicompetition-pz.com/topic_detail/58) | 黑客松 · 混合 · 广州 · 中国 | — | — | [公告](https://www.aicompetition-pz.com/topic_detail/58) |
| [第五届琶洲算法大赛·女性专题赛「算法向善・她智未来」](https://www.aicompetition-pz.com/topic_detail/48) | 黑客松 · 混合 · 广州 · 中国 | — | — | [公告](https://www.aicompetition-pz.com/topic_detail/48) |
| [第二届石油和化工行业人工智能创新大赛](https://workshop-ui-platform-outside.eop.hollicube.com/competition/) | 黑客松 · 混合 · 北京 · 中国 | — | — | [公告](https://workshop-ui-platform-outside.eop.hollicube.com/competition/) |
| [2026 野革盃台灣棒球數據黑客松](https://event.rebas.tw/2026-baseball-data-hackathon) | 黑客松 · 混合 · 台中 | — | — | [公告](https://event.rebas.tw/2026-baseball-data-hackathon) |
| [2026 三好 AI 创新应用竞赛](https://3goodai.fgu.edu.tw/) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://3goodai.fgu.edu.tw/) |
| [SEED Hackathon 2026 自主时代黑客松](https://www.seedglobaleducation.com/hackathon-2026/explore) | 黑客松 · 线上 | — | — | [公告](https://www.seedglobaleducation.com/hackathon-2026/explore) |
| [SH Hacks 2026](https://shhacks.com/) | 黑客松 · 混合 · 上海 · 中国 | — | — | [公告](https://shhacks.com/) |
| [SharkByte 2026](https://shark-byte.io/) | 黑客松 · 线下 · 迈阿密 | — | — | [公告](https://shark-byte.io/) |
| [SHEIN AI 创新挑战赛](https://careers.shein.cn/ai-challenge) | 黑客松 · 混合 · 南京 · 中国 | — | — | [公告](https://careers.shein.cn/ai-challenge) |
| [SPECS Hack: Brussels '26](https://devevents.specs.com/specshackbrussels26) | 黑客松 · 线下 · 布鲁塞尔 | — | — | [公告](https://devevents.specs.com/specshackbrussels26) |
| [Startup Buildathon India 2026](https://startupbuildathon.com/) | 黑客松 · 混合 · 班加罗尔 | — | — | [公告](https://startupbuildathon.com/) |
| [sunhacks 9.0](https://2026.sunhacks.io/) | 黑客松 · 线下 · 坦佩 | — | — | [公告](https://2026.sunhacks.io/) |
| [汤泉黑客松](https://mp.weixin.qq.com/s/eo8uhB-yBOuJcGpg37wvFA) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/eo8uhB-yBOuJcGpg37wvFA) |
| [Team1 Vietnam UniHack](https://team1vn.xyz/) | 黑客松 · 混合 · 待公布 | — | — | [公告](https://team1vn.xyz/) |
| [Tech4Bharat 2026](https://www.thegavshackathon.com/) | 黑客松 · 混合 · 班加罗尔 | — | — | [公告](https://www.thegavshackathon.com/) |
| [2026 腾讯 SSV「科技向善」AI 视频大赛](https://docs.qq.com/form/page/DRVdUYmV6c0xqREtI) | 黑客松 · 线上 | — | — | [公告](https://docs.qq.com/form/page/DRVdUYmV6c0xqREtI) |
| [清华FRCBS Protein Design Competition 2026](https://www.fbs.frcbs.tsinghua.edu.cn/competition/PDC2026) | 黑客松 · 线上 | — | — | [公告](https://www.fbs.frcbs.tsinghua.edu.cn/competition/PDC2026) |
| [TUM.ai Makeathon 2026](https://makeathon.tum-ai.com/) | 黑客松 · 线下 · 慕尼黑 | — | — | [公告](https://makeathon.tum-ai.com/) |
| [UB Hacking 2026](https://ubhacking.cse.buffalo.edu/) | 黑客松 · 线下 · 布法罗 | — | — | [公告](https://ubhacking.cse.buffalo.edu/) |
| [网易智企帝王蟹黑客松](https://efpn4icfvhrsvx3g.mikecrm.com/kuJOmZC) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://efpn4icfvhrsvx3g.mikecrm.com/kuJOmZC) |
| [WaytoAGI 爆款开场计划 AI 短片大赛](https://mp.weixin.qq.com/s/WF2hfc2BL8F6gMvMjddmrw) | 黑客松 · 线下 · 北京 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/WF2hfc2BL8F6gMvMjddmrw) |
| [Festive Hacks](https://www.wemakedevs.org/hackathons/festivehacks) | 黑客松 · 混合 · 班加罗尔 | — | — | [公告](https://www.wemakedevs.org/hackathons/festivehacks) |
| [未央黑客松 WeYoung Hackathon 2026](https://mp.weixin.qq.com/s/AuxZ_5Ez4aiPZsaHg452Qw) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/AuxZ_5Ez4aiPZsaHg452Qw) |
| [小米浏览器 Vibe Coding 大赛](https://vibe-coding.browser.miui.com/) | 黑客松 · 线上 | — | — | [公告](https://vibe-coding.browser.miui.com/) |
| [Zalo AI Challenge 2026](https://challenge.zalo.ai/) | 黑客松 · 线上 | — | — | [公告](https://challenge.zalo.ai/) |
| [知乎黑客松 S3 · 湾区共创季](https://hackathon-s3.event.zhihu.com/) | 黑客松 · 线上 | — | — | [公告](https://hackathon-s3.event.zhihu.com/) |
| [Zopia100·AIGC 影像武林大会](https://mp.weixin.qq.com/s/Ru_5Q7HS9vUm5q9O4Zn-yQ) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/Ru_5Q7HS9vUm5q9O4Zn-yQ) |

## 数据与刷新

我们从[黑123](https://hack123.henryht.sh/team)发现活动，回到赛事官网、主办方公告和报名页核对。可查阅[本批核对的公开字段](data/verified-20261221.json)。未公布报名日期的场次留空，部分往期活动按主办方公布的作品提交期列出。

数据来自 OurArt 的[编辑目录](https://ourart.ai/hackathons/catalog.json)及[公开聚合源](https://ourart.ai/hackathons/data/feed.json)。聚合源包括 [Hack Club](https://hackathons.hackclub.com/)、[GTM Hackathons](https://gtmhackathons.com/) 与 [Hackalendar](https://hackalendar.com/)。项目只收录公开赛事事实和链接。赛事名称与资料归各主办方所有。

GitHub Actions 计划每六小时同步一次。数据源失败或校验未通过时保留最近一次成功快照。用 Node.js 24 在仓库根目录运行以下命令即可复现。第二个命令会联网更新目录。

~~~sh
node --test scripts/events.test.mjs
node scripts/refresh.mjs
~~~
