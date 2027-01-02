# Awesome AI Hackathons · 黑客松日历

[English](README.en.md) · [打开互动日历](https://ourart.ai/hackathons/) · [报名期内](https://ourart.ai/hackathons/?period=open) · [七天内截止](https://ourart.ai/hackathons/?period=week) · [OPC](https://ourart.ai/hackathons/?kind=opc) · [创业比赛](https://ourart.ai/hackathons/?kind=startup)

从国内外黑客松、创业比赛和一人公司（OPC）活动里挑一场。点赛事名看日历详情或主办方原页。想研究往届赛题，可以直接翻到已截止或已结束的活动。

**923 场活动 · 53 场在报名期 · 369 场线上**　快照 2027-01-02 09:38 UTC

[JSON](data/events.json) · [CSV](data/events.csv) · [下载日历](data/events.ics) · [订阅地址](https://raw.githubusercontent.com/HBC-Tech-coder/awesome-ai-hackathons/main/data/events.ics) · [推荐赛事或纠错](CONTRIBUTING.md)

将订阅地址粘贴到日历应用的“通过网址订阅”。有具体时刻的截止时间按 UTC 保存，日历应用可换算到当地时间。只公布日期的项目为全天提醒。报名截止与作品交件截止分开，缺失的报名日期显示为 —。截止当天没有具体时间的场次列入待核对。报名资格、名额与最终日期请以主办方为准。

## 用一个 Skill 准备报名

安装 [CoSpark Creator](https://ourart.ai/market/start.html) 0.9.0 或后续兼容版，或把 [官网 AI 说明](https://ourart.ai/llms.txt) 交给你的 AI。游戏发布、产品展示、AIstory 制作与黑客松填表共用一份 Skill。可直接这样说。

> 找本月还在报名的线上黑客松，核对我的项目是否符合条件。用我选定的公开作品链接和报名资料预填我指定的表单，留给我检查和提交。

~~~sh
python .agents/skills/cospark-creator/scripts/hackathon.py list --open
python .agents/skills/cospark-creator/scripts/hackathon.py show lianpu-youth-ai-hackathon-2027
~~~

在安装 Skill 的项目里运行。先准备仓库外的私有目录，补全报名人和项目资料，再用选定赛事的 ID 预览。

~~~sh
python .agents/skills/cospark-creator/scripts/hackathon.py init --out ../private/person.json
python .agents/skills/cospark-creator/scripts/hackathon.py fill yai-singapore-youth-ai-hackathon-2026 --profile ../private/person.json --project ../private/project.json --fields name email project summary
~~~

填表命令默认预览。指定 --execute 并核对目标后才写入表单，提交由报名人完成。个人资料请保存在仓库外，勿在 Issue、PR 或评论粘贴报名信息。

## 报名期内 · 53

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [Youth AI Hackathon 2027](https://ourart.ai/hackathons/#event/lianpu-youth-ai-hackathon-2027) | 黑客松 · 线上 | 2027-01-02 15:59 UTC | 2027-01-31 | [公告](https://lianpu.com/event/youth-ai-hackathon-2027) |
| [YAI 新加坡青年 AI 黑客松 26/27 赛季](https://ourart.ai/hackathons/#event/yai-singapore-youth-ai-hackathon-2026) | 黑客松 · 混合 · 新加坡 · 新加坡 | 2027-01-02 15:59 UTC | 2027-01-31 | [公告](https://yai.sg/) · [报名](https://yai.sg/register/) |
| [智赋香江 AI 智能体应用大赛](https://ourart.ai/hackathons/#event/cyberport-hk-ai-agent-challenge-2026) | 黑客松 · 混合 · 香港 · 中国 | 2027-01-03 | 2027-01-03 | [公告与报名](https://www.cyberport.hk/file/news/hong-kong-ai-agent-challenge-agents-in-actions/) · [来源](https://www.cyberport.hk/zh-cn/news/hong-kong-ai-agent-challenge-agents-in-actions/) |
| [Build on SGLang 线上黑客松](https://ourart.ai/hackathons/#event/build-on-sglang-hackathon-2027) | 黑客松 · 线上 | 2027-01-04 16:00 UTC | 2027-01-11 | [公告](https://datawhalechina.github.io/zero-to-sglang/ch/hackathon/) · [报名](https://modelscope.cn/events/451) |
| [Makeathon 9.0 学生黑客松](https://ourart.ai/hackathons/#event/makeathon-9-0-2027) | 黑客松 · 线下 · 帕蒂亚拉 · 印度 | 2027-01-05 18:29 UTC | 2027-01-30 | [公告](https://makeathon9.mlsctiet.com/) · [报名](https://makeathon-9.devfolio.co/overview) |
| [AI Community Days · 应用与智能体](https://ourart.ai/hackathons/#event/aicd-app-agent-27) | 黑客松 · 线上 | 2027-01-05 22:59 UTC | 2027-01-16 | [公告与报名](https://aicommunitydays.ai/hackathon) |
| [PennApps XXVII](https://ourart.ai/hackathons/#event/pennapps-xxvii) | 黑客松 · 线下 · 费城 · 美国 | 2027-01-06 | 2027-02-05 | [公告](https://pennapps.com/) · [报名](https://pennapps.com/login) |
| [Name That LLM · 辨认文本背后的模型](https://ourart.ai/hackathons/#event/name-that-llm-2026) | 黑客松 · 线上 | 2027-01-06 23:59 UTC | 2026-10-14 | [公告与报名](https://www.kaggle.com/competitions/name-that-llm/) · [来源](https://www.kaggle.com/competitions/name-that-llm/overview/description) |
| [百达集团金融智能体黑客松 2027](https://ourart.ai/hackathons/#event/pictet-hackathon-geneva-2027) | 黑客松 · 线下 · 日内瓦 · 瑞士 | 2027-01-07 | 2027-03-11 | [公告](https://www.tenity.com/program/pictet-hackathon/) · [报名](https://airtable.com/appb0zwRSurqexEzT/pag5OW7okyil4sPL7/form) |
| [Kalpa 2026 深科技黑客松](https://ourart.ai/hackathons/#event/kalpa-2026-deep-tech-hackathon) | 黑客松 · 线上 | 2027-01-07 18:29 UTC | 2027-01-16 | [公告与报名](https://unstop.com/hackathons/kalpa-2026-deep-tech-hackathon-kairos-creative-1829531) |
| [Callin.io AI 电话智能体黑客松 2027 年 1 月赛](https://ourart.ai/hackathons/#event/callin-io-hackathon-2027) | 黑客松 · 线上 | 2027-01-07 22:59 UTC | 2027-01-08 | [公告](https://callin.io/hackathon) · [报名](https://callin.io/hackathon#iscrizione) |
| [母婴与家庭健康 AI 创新挑战赛](https://ourart.ai/hackathons/#event/microsoft-maternal-family-ai-challenge-2027) | 黑客松 · 线下 · 山景城 · 美国 | 2027-01-08 | 2027-02-22 | [公告](https://www.madrona.com/ai-innovation-challenge/) · [报名](https://microsoftforstartups.eventbuilder.com/events/11f1c33a935fbac0ba964b2cab589476) |
| [开放引力 OPC 先锋挑战赛 · 盐城站](https://ourart.ai/hackathons/#event/yan-opc-2027) | OPC · 混合 · 盐城 · 中国 | 2027-01-08 10:00 UTC | 2027-01-23 | [公告与报名](https://opencsg.com/academy/hackathon/b71a9b25-cd68-4632-bc0b-22833e18517a) |
| [巴塞罗那一周开发赛](https://ourart.ai/hackathons/#event/barcelona-build-2027) | 黑客松 · 混合 · 巴塞罗那 · 西班牙 | 2027-01-08 17:00 UTC | 2027-01-08 | [公告](https://mainloopai.com/en/events/barcelona-build/) · [报名](https://mainloopai.com/en/events/barcelona-build/#register) |
| [Interloop AI 黑客松 2027](https://ourart.ai/hackathons/#event/interloop-ai-hackathon-2027) | 黑客松 · 混合 · 古尔冈 · 印度 | 2027-01-09 18:30 UTC | 2027-01-11 | [公告与报名](https://unstop.com/hackathons/interloop-ai-hackathon-interloop-consulting-1842005) |
| [TecHacks 5.0 黑客松](https://ourart.ai/hackathons/#event/techacks-5-0) | 黑客松 · 线下 · 拉杰普拉 · 印度 | 2027-01-10 | 2027-01-15 | [公告](https://www.techacks.tech/) · [报名](https://techacks05.devfolio.co/) |
| [HACK 6.0](https://ourart.ai/hackathons/#event/hack-6-0) | 黑客松 · 线下 · 哈米尔布尔 · 印度 | 2027-01-10 | 2027-01-22 | [公告与报名](https://hack.nith.ac.in/) |
| [魔搭 AI 公开赛 2027](https://ourart.ai/hackathons/#event/modelscope-ai-open-2027) | 黑客松 · 线上 | 2027-01-10 10:00 UTC | — | [公告](https://www.modelscope.cn/events/455) · [报名](https://modelscope.cn/active/AIHT2027) |
| [BUILDARENA 2027 黑客松](https://ourart.ai/hackathons/#event/buildarena-hackathon-stockholm-2027) | 黑客松 · 线下 · 索尔纳 · 瑞典 | 2027-01-10 22:59 UTC | 2027-02-03 | [公告](https://luma.com/buildarena-2027) |
| [Cloud9 × JetBrains 电竞黑客松 2026](https://ourart.ai/hackathons/#event/gtm-23d65212fb3cfd) | 黑客松 · 线上 | 2027-01-12 19:00 UTC | 2026-11-17 | [公告与报名](https://cloud9.devpost.com/) |
| [Google Quantum AI 可验证量子电路编译竞赛](https://ourart.ai/hackathons/#event/google-quantum-ai-circuit-compilation-kaggle-2026) | 黑客松 · 线上 | 2027-01-13 | 2026-10-22 | [公告](https://www.kaggle.com/competitions/google-verifiable-quantum-circuit-compilation) |
| [阿里 Agent 攻防挑战赛「千行砺剑·智破天关」](https://ourart.ai/hackathons/#event/alibaba-agent-attack-defense-challenge-2027) | 黑客松 · 线上 | 2027-01-13 04:00 UTC | 2027-01-11 | [公告](https://xz.aliyun.com/agent) |
| [HackGround India 2.0](https://ourart.ai/hackathons/#event/hackground-india-2-0-2027) | 黑客松 · 混合 · 德里国家首都辖区 · 印度 | 2027-01-15 | 2027-02-13 | [公告](https://www.techhybr.com/hackathon.html) · [报名](https://unstop.com/hackathons/hackground-india-20-techhybr-1839990) |
| [第二十届全国大学生软件创新大赛](https://ourart.ai/hackathons/#event/swcontest-20) | 黑客松 · 混合 · 东莞 · 中国 | 2027-01-15 10:00 UTC | 2027-05-22 | [公告](https://staticfile.eduplus.net/athena/richText/9ed9abcb41cc4cbda5351373a43fa9d1.pdf) · [报名](https://www.swcontest.com.cn/) |
| [AI for Human Impact 高中生黑客松](https://ourart.ai/hackathons/#event/ai-for-human-impact-basis-hackathon-2026) | 黑客松 · 线上 | 2027-01-16 | 2027-02-06 | [公告](https://aiforhumanimpact.devpost.com/) |
| [VisionPsy 视觉智能体黑客松](https://ourart.ai/hackathons/#event/visionpsy-hackathon-2027) | 黑客松 · 线上 | 2027-01-17 | 2027-01-11 | [公告](https://www.eventbrite.com/e/visionpsy-hackathon-build-agents-that-see-tickets-2007330841583) · [报名](https://dorahacks.io/hackathon/visionpsy/detail) |
| [OfEd 智能体工程黑客松 2027](https://ourart.ai/hackathons/#event/ofed-agent-engineering-hackathon-2026) | 黑客松 · 线上 | 2027-01-17 18:30 UTC | 2027-01-22 | [公告与报名](https://unstop.com/hackathons/ofed-agent-engineering-hackathon-2026-data-evals-optimisation-build-and-measure-ai-agents-ofpeople-foundation-1840412) |
| [Syntax Hacks 2026](https://ourart.ai/hackathons/#event/hc-1da5d715e2b8da) | 黑客松 · 线上 | 2027-01-17 22:00 UTC | 2026-12-14 | [公告与报名](https://www.syntaxhacks.org/) |
| [HackTU 8.0 黑客松](https://ourart.ai/hackathons/#event/hacktu-8-0-2027) | 黑客松 · 线下 · 帕蒂亚拉 · 印度 | 2027-01-18 | 2027-02-06 | [公告](https://hacktu-8.devfolio.co/) |
| [Hacklytics 2027 数据科学与 AI 黑客松](https://ourart.ai/hackathons/#event/hacklytics-2027) | 黑客松 · 线下 · 亚特兰大 · 美国 | 2027-01-20 | 2027-02-26 | [公告](https://hacklytics.io/) · [报名](https://datasciencegt.org/hackathons/hacklytics-digital-bloom) |
| [第十七届全国大学生电子商务三创赛](https://ourart.ai/hackathons/#event/ecommerce-17) | 创业赛 · 混合 · 多地 · 中国 | 2027-01-20 | 2027-03-01 | [公告](https://jwc.sues.edu.cn/9a/bc/c9830a301756/page.htm) · [报名](https://www.3chuang.net/) |
| [Bitathon 2027 数据分析挑战赛](https://ourart.ai/hackathons/#event/bitathon-2027) | 黑客松 · 混合 · 果阿 · 印度 | 2027-01-22 18:29 UTC | 2027-01-23 | [公告](https://unstop.com/hackathons/bitathon-2027-goa-institute-of-management-gim-goa-1842626) |
| [百度 S5 AI 互动内容专项赛](https://ourart.ai/hackathons/#event/baidu-ai-future-creation-league-s5-2027) | 黑客松 · 线上 | 2027-01-25 09:00 UTC | 2026-11-20 | [公告](https://www.cdec.org.cn/articleDetail/2552) |
| [Twilio 语音 AI 黑客松](https://ourart.ai/hackathons/#event/gtm-e2e23c21471f55) | 黑客松 · 线上 | 2027-01-26 01:00 UTC | 2026-12-01 | [公告与报名](https://twilio.devpost.com/) |
| [Tindie AI 硬件创意挑战赛 2026](https://ourart.ai/hackathons/#event/tindie-ai-hardware-creative-challenge-2026) | 黑客松 · 线上 | 2027-01-31 | 2026-11-01 | [公告与报名](https://www.tindie.com/campaigns/ai-hardware-2026/) |
| [Ultimate AI Game Hackathon 游戏黑客松](https://ourart.ai/hackathons/#event/starfield-ultimate-ai-game-hackathon-2027) | 黑客松 · 线上 | 2027-01-31 22:59 UTC | 2026-11-30 | [公告](https://starfieldlabs.ai/ai-hackathons/ultimate-ai-game-hackathon) |
| [HackSaigon 供应链创新冲刺 2027](https://ourart.ai/hackathons/#event/hacksaigon-innovation-sprint-2027) | 黑客松 · 线上 | 2027-02-01 | 2027-02-19 | [公告与报名](https://hacksaigon.org/) |
| [Build with AI — PICO 空间开发赛](https://ourart.ai/hackathons/#event/pico-space-program-global-2026) | 黑客松 · 线上 | 2027-02-01 20:00 UTC | 2026-11-18 | [公告](https://pico-space-program.devpost.com/) |
| [Tribe AI 黑客松 · 阿卡迪亚大学站](https://ourart.ai/hackathons/#event/tribe-innovation-hub-ai-hackathon-acadia-2027) | 黑客松 · 线下 · 沃尔夫维尔 · 加拿大 | 2027-02-03 | 2027-02-05 | [公告与报名](https://www.tribenetwork.ca/program/tribe-innovation-hub-ai-hackathon) |
| [嘉立创 EDA AI 驱动硬件开发工具生态热身赛](https://ourart.ai/hackathons/#event/jlceda-ai-hardware-tool-ecosystem-2027) | 黑客松 · 线上 | 2027-02-12 | 2026-12-03 | [公告与报名](https://oshwhub.com/activities/ai-hardware-tool-ecosystem) |
| [第三届 RECERQA AI 智能体开发锦标赛](https://ourart.ai/hackathons/#event/recerqa-ai-agent-tournament-2027) | 黑客松 · 线下 · 东京 · 日本 | 2027-02-12 | 2027-02-19 | [公告与报名](https://www.craftstadium.com/hackathon/recerqa-ai-agent-tournament-2027) |
| [HackRare 罕见病黑客松 2027](https://ourart.ai/hackathons/#event/hackrare-2027) | 黑客松 · 线下 · 剑桥 · 美国 | 2027-02-14 | 2027-02-27 | [公告与报名](https://www.hackrare.org/the-hackathon) |
| [Odoo × JBIT 台拉登黑客松 2027](https://ourart.ai/hackathons/#event/odoo-x-jbit-dehradun-hackathon-2027) | 黑客松 · 混合 · 台拉登 · 印度 | 2027-02-14 | 2027-02-27 | [公告与报名](https://hackathon.odoo.com/event/odoo-x-jbit-dehradun-hackathon-2027-55/register) |
| [通用游戏智能体挑战赛](https://ourart.ai/hackathons/#event/kaggle-generalist-gaming-agent-2027) | 黑客松 · 线上 | 2027-02-22 | 2026-11-23 | [公告与报名](https://www.kaggle.com/competitions/generalist-gaming-agent) · [来源](https://generalistgaming.org/competition/) |
| [Tribe AI 黑客松 · 达尔豪斯大学站](https://ourart.ai/hackathons/#event/tribe-innovation-hub-ai-hackathon-dalhousie-2027) | 黑客松 · 线下 · 哈利法克斯 · 加拿大 | 2027-02-25 | 2027-02-27 | [公告与报名](https://www.tribenetwork.ca/program/tribe-innovation-hub-ai-hackathon-dalhousie) |
| [「数生光影」数智 AI 短剧大赛](https://ourart.ai/hackathons/#event/shusheng-guangying-ai-short-drama-guizhou-2027) | 黑客松 · 线上 | 2027-02-27 | 2026-11-06 | [公告与报名](https://gasdc.gzdex.com.cn/contest) · [来源](https://www.gzstv.com/a/a521a71a17114ee0b8830d3dacdc077a) |
| [微软创新杯 2027](https://ourart.ai/hackathons/#event/microsoft-imagine-cup-2027) | 黑客松 · 线上 | 2027-02-28 | — | [公告与报名](https://imaginecup.microsoft.com/zh-cn/support/faq) |
| [2027 移远开发者大赛](https://ourart.ai/hackathons/#event/quectel-developer-contest-2027) | 黑客松 · 混合 · 多地 · 中国 | 2027-03-31 | — | [公告与报名](https://www.quectel.com.cn/qdc) · [来源](https://www.quectel.com.cn/news-and-pr/quectel-developer-competition) |
| [Agentic OS 开源贡献赛](https://ourart.ai/hackathons/#event/anolisa-agentic-os-open-source-contest-2027) | 黑客松 · 线上 | 2027-09-30 | — | [公告与报名](https://competition.openatom.tech/competitionInfo/a3621254e3edc1797e6600f43fe3d07d) |
| [OpenLET 具身智能挑战赛](https://ourart.ai/hackathons/#event/openlet-embodied-ai-challenge-2026) | 黑客松 · 混合 · 多地 | 滚动 | 2026-09-29 | [公告](https://tianchi.aliyun.com/competition/entrance/532515/introduction) · [报名](https://tianchi.aliyun.com/competition/entrance/532515/information) |
| [B 站 AI 创造公开赛 S2](https://ourart.ai/hackathons/#event/bilibili-ai-creation-open-s2-2026) | 黑客松 · 线上 | 滚动 | 2026-10-24 | [公告与报名](https://www.bilibili.com/opus/1262431200618741810) |
| [戴尔 × 英伟达本地 AI 黑客松 · 迈阿密站](https://ourart.ai/hackathons/#event/dell-nvidia-gb10-local-ai-hackathon-miami-2027) | 黑客松 · 线下 · 迈阿密 · 美国 | 滚动 | 2027-01-10 | [公告与报名](https://luma.com/x8j5yv7s) |
| [Qupper's Forge 快跑云黑客松](https://ourart.ai/hackathons/#event/qupper-forge-dalian-2027) | 黑客松 · 混合 · 大连 · 中国 | 滚动 | — | [公告与报名](https://qupper.fastrun.com.cn/) |

## 尚未开始报名 · 1

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [苹果 Swift 学生挑战赛 2027](https://ourart.ai/hackathons/#event/apple-swift-student-challenge-2027) | 黑客松 · 线上 | — | 2027-02-08 | [公告与报名](https://developer.apple.com/swift-student-challenge/) |

## 请核对报名时间 · 220

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [上海 OPC 超级个体创新创业大赛](https://ourart.ai/hackathons/#event/shanghai-opc-2027) | OPC · 混合 · 上海 · 中国 | 2027-01-10 | — | [公告](https://www.huodongxing.com/event/7890144898100) |
| [马来西亚科研与工程 AI 黑客松 2027](https://ourart.ai/hackathons/#event/ai-research-engineering-hackathon-malaysia-2027) | 黑客松 · 线下 · 吉隆坡 · 马来西亚 | 2027-01-15 | 2027-01-23 | [公告](https://pipress.xyz/events/ai-hackathon-malaysia-2027) · [来源](https://www.eventbrite.sg/e/global-innovation-hackathon-malaysia-2027-tickets-2004275433776) |
| [AWS 合作伙伴智能体与自动化黑客松](https://ourart.ai/hackathons/#event/aws-partnerships-reimagined-agents-automations-hackathon) | 黑客松 · 线上 | 2027-01-20 | 2026-11-18 | [公告](https://awspartnerautomation.devpost.com/) |
| [HICOOL 2027 全球创业大赛](https://ourart.ai/hackathons/#event/hicool-beijing-27) | 创业赛 · 混合 · 北京 · 中国 | 2027-03-31 | — | [公告与报名](https://www.hicool.com/web/#/match2027) |
| [HackerNoon 去中心化 AI 黑客松](https://ourart.ai/hackathons/#event/decentralize-ai-hackathon-hackernoon-2026) | 黑客松 · 线上 | — | 2026-06-02 | [公告与报名](https://decentralizeai.tech/) |
| [Code for Humanity](https://ourart.ai/hackathons/#event/devpost-30740) | 黑客松 · 线上 | — | 2026-07-16 | [公告与报名](https://code-for-humanity.devpost.com/) |
| [Syntax Summit](https://ourart.ai/hackathons/#event/devpost-30764) | 黑客松 · 线上 | — | 2026-07-18 | [公告与报名](https://syntax-summit.devpost.com/) |
| [InnovArt 2027: Art and Technology Hack Day](https://ourart.ai/hackathons/#event/devpost-31108) | 黑客松 · 线上 | — | 2026-08-23 | [公告与报名](https://innovart2027.devpost.com/) |
| [“松江创世纪”首届 AI 游戏创作创业大赛](https://ourart.ai/hackathons/#event/songjiang-genesis-ai-game-contest-2026) | 黑客松 · 混合 · 上海 · 中国 | — | 2026-09-14 | [公告](https://aiplaylab.cn/topics/songjiang-ai-genesis-2026) |
| [新加坡制造业具身 AI 挑战赛](https://ourart.ai/hackathons/#event/singapore-embodied-ai-challenge-manufacturing-2026) | 黑客松 · 混合 · 新加坡 · 新加坡 | — | 2026-10-01 | [公告](https://nrp.gov.sg/SGEAIchallenge/) |
| [NFL 2027 大数据碗](https://ourart.ai/hackathons/#event/nfl-big-data-bowl-2027) | 黑客松 · 线上 | — | 2026-10-06 | [公告与报名](https://www.kaggle.com/c/nfl-big-data-bowl-2027) · [来源](https://www.kaggle.com/competitions/nfl-big-data-bowl-2027/overview/timeline) |
| [迪拜 AI 智能体创作锦标赛](https://ourart.ai/hackathons/#event/dubai-create-ai-agents-championship-2026) | 黑客松 · 混合 · 迪拜 · 阿联酋 | — | 2026-10-07 | [公告与报名](https://www.dubaichamberdigital.com/en/create-ai-agents) |
| [英飞凌 AI 擂台挑战赛](https://ourart.ai/hackathons/#event/infineon-boss-battle-ai-arena-2026) | 黑客松 · 线上 | — | 2026-10-13 | [公告与报名](https://www.hackster.io/contests/infineon-boss-battle) · [来源](https://www.hackster.io/contests/infineon-boss-battle/rules) |
| [Chroma 创作奖第二季](https://ourart.ai/hackathons/#event/chroma-awards-season-2) | 黑客松 · 线上 | — | 2026-10-19 | [公告](https://chromaawards.com/) · [报名](https://submit.chromaawards.com/) · [来源](https://chromaawards.com/faq) |
| [Google Cloud Agents for Impact 公益智能体挑战](https://ourart.ai/hackathons/#event/google-cloud-agents-for-impact-2026) | 黑客松 · 混合 · 多地 | — | 2026-10-20 | [公告](https://cloud.google.com/resources/agents-for-impact-2026) |
| [PhysTech 2027: Physical Activity and Technology Hack Day](https://ourart.ai/hackathons/#event/devpost-31974) | 黑客松 · 线上 | — | 2026-11-04 | [公告与报名](https://phystech2027.devpost.com/) |
| [ContextCon 智能体记忆挑战赛](https://ourart.ai/hackathons/#event/gtm-0a431a9ee89c8c) | 黑客松 · 线上 | — | 2026-11-07 | [公告](https://www.hackerearth.com/lp/challenges/contextcon) |
| [Open Agentic Web Challenge](https://ourart.ai/hackathons/#event/gtm-e1f872b4de4291) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://cognizant-agenticweb.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [Teens in AI Global Challenge 2027](https://ourart.ai/hackathons/#event/devpost-31905) | 黑客松 · 线上 | — | 2026-11-15 | [公告与报名](https://teens-in-ai.devpost.com/) |
| [unihacks](https://ourart.ai/hackathons/#event/devpost-32141) | 黑客松 · 线上 | — | 2026-11-15 | [公告与报名](https://unihacks-youth.devpost.com/) |
| [Hackster 创客作品赛 2026](https://ourart.ai/hackathons/#event/hackster-junk-drawer-competition-2026) | 黑客松 · 线上 | — | 2026-11-16 | [公告与报名](https://www.hackster.io/contests/junkdrawer26) · [来源](https://www.hackster.io/contests/junkdrawer26/rules) |
| [HACKRISE'26](https://ourart.ai/hackathons/#event/devpost-31924) | 黑客松 · 线上 | — | 2026-11-29 | [公告与报名](https://hackrise-26.devpost.com/) |
| [YCMA 词元燃烧创作大赛](https://ourart.ai/hackathons/#event/ycma-token-burn-creation-contest-2027) | 黑客松 · 线上 | — | 2026-11-29 | [公告](https://www.ycma-ai.com/) |
| [Dev Winter of Creativity](https://ourart.ai/hackathons/#event/devpost-32134) | 黑客松 · 线上 | — | 2026-12-02 | [公告与报名](https://devwoc.devpost.com/) |
| [Innovate for Inclusion 2 无障碍创新黑客松](https://ourart.ai/hackathons/#event/microsoft-ey-innovate-for-inclusion-2-2027) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://www.improove.tech/hackathons/innovate-for-inclusion-2) |
| [AGENTRA 2K26](https://ourart.ai/hackathons/#event/gtm-f19e6c26780d94) | 黑客松 · 线上 | — | 2026-12-04 | [公告](https://agentra-2k26.devpost.com/) · [来源](https://gtmhackathons.com/) |
| [AWS Amplify Your Ideas 应用开发赛](https://ourart.ai/hackathons/#event/aws-amplify-your-ideas-2027) | 黑客松 · 线上 | — | 2026-12-07 | [公告](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas-competition) |
| [AI in Finance: Investing &amp; Financial Decisions](https://ourart.ai/hackathons/#event/devpost-32343) | 黑客松 · 线上 | — | 2026-12-10 | [公告与报名](https://ai-in-finance-investing.devpost.com/) |
| [Bytex 开源交易引擎黑客松](https://ourart.ai/hackathons/#event/bytex-trading-engine-hackathon-2027) | 黑客松 · 线上 | — | 2026-12-16 | [公告与报名](https://dorahacks.io/hackathon/bytex-trading-engine/detail) |
| [Nebius AI Builder 黑客松](https://ourart.ai/hackathons/#event/nebius-ai-builder-hackathon-2027) | 黑客松 · 线上 | — | 2026-12-18 | [公告与报名](https://nebiusaibuilderhackathon.devpost.com/) · [来源](https://nebiusaibuilderhackathon.devpost.com/details/dates) |
| [Cosmo Hacks 2026](https://ourart.ai/hackathons/#event/devpost-30455) | 黑客松 · 线上 | — | 2026-12-19 | [公告与报名](https://cosmohacks.devpost.com/) |
| [CodeTheCure Winter Hackathon: Advancing the Future of Oncology](https://ourart.ai/hackathons/#event/devpost-32062) | 黑客松 · 线上 | — | 2026-12-19 | [公告与报名](https://codethecure-winter-hackathon.devpost.com/) |
| [Cosmo Hacks](https://ourart.ai/hackathons/#event/hc-7aaad472e4f173) | 黑客松 · 线上 | — | 2026-12-19 | [公告](https://www.cosmohacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [CrackleHacks](https://ourart.ai/hackathons/#event/devpost-30359) | 黑客松 · 线上 | — | 2026-12-20 | [公告与报名](https://cracklehacks.devpost.com/) |
| [AQX Sports Analytics Data Bowl 5.0](https://ourart.ai/hackathons/#event/devpost-32430) | 黑客松 · 线上 | — | 2026-12-20 | [公告与报名](https://aqxanalyticsfive.devpost.com/) |
| [NUS FinTech Summit 2027](https://ourart.ai/hackathons/#event/devpost-32340) | 黑客松 · 线上 | — | 2026-12-23 | [公告与报名](https://nus-fintech-summit-2027.devpost.com/) |
| [12 days of AI](https://ourart.ai/hackathons/#event/devpost-32296) | 黑客松 · 线上 | — | 2026-12-25 | [公告与报名](https://12-days-of-ai.devpost.com/) |
| [HackTheCure](https://ourart.ai/hackathons/#event/devpost-32067) | 黑客松 · 线上 | — | 2026-12-27 | [公告与报名](https://hackthecure.devpost.com/) |
| [VentureForge: Winter Break Startup Challenge](https://ourart.ai/hackathons/#event/devpost-32470) | 黑客松 · 线上 | — | 2026-12-27 | [公告与报名](https://ventureforge.devpost.com/) |
| [UEC BuildFest](https://ourart.ai/hackathons/#event/devpost-32483) | 黑客松 · 线上 | — | 2026-12-27 | [公告与报名](https://uec-buildfest.devpost.com/) |
| [Arduino UNO Q × Embedder 硬件挑战](https://ourart.ai/hackathons/#event/arduino-uno-q-embedder-build-challenge-2026) | 黑客松 · 线上 | — | 2026-12-28 | [公告](https://embedder.com/uno-q-challenge) |
| [BeyondTomorrow Summit](https://ourart.ai/hackathons/#event/devpost-32495) | 黑客松 · 线上 | — | 2026-12-29 | [公告与报名](https://beyondtomorrow-summit.devpost.com/) |
| [Steel City Codes Healthcare Hackathon](https://ourart.ai/hackathons/#event/devpost-32031) | 黑客松 · 线上 | — | 2027-01-01 | [公告与报名](https://scc-healthcare-hackathon.devpost.com/) |
| [JanHacksTM 2027](https://ourart.ai/hackathons/#event/devpost-32209) | 黑客松 · 线上 | — | 2027-01-01 | [公告与报名](https://janhacks-2027.devpost.com/) |
| [New years goal hackothon](https://ourart.ai/hackathons/#event/devpost-32237) | 黑客松 · 线上 | — | 2027-01-01 | [公告与报名](https://thanksgiving-code.devpost.com/) |
| [Interloop AI Hackathon](https://ourart.ai/hackathons/#event/devpost-32320) | 黑客松 · 线下 · 待公布 · Gurugram, Delhi NCR (Exact Venue TBA) | — | 2027-01-01 | [公告与报名](https://interloop-ai-hackathon.devpost.com/) |
| [Marina Winter STEM Challenge 2027](https://ourart.ai/hackathons/#event/devpost-32506) | 黑客松 · 线上 | — | 2027-01-01 | [公告与报名](https://marina-stem-winter-2027.devpost.com/) |
| [MACHINE AGE 全球 AI 挑战赛](https://ourart.ai/hackathons/#event/machine-age-global-ai-challenge-2027) | 黑客松 · 线上 | — | 2027-01-01 | [公告与报名](https://machineage.devpost.com/) |
| [The First 黑客松](https://ourart.ai/hackathons/#event/the-first-hackathon-nanjing-2027) | 黑客松 · 线下 · 南京 · 中国 | — | 2027-01-01 | [公告与报名](https://lianpu.com/event/the-first-hackathon) |
| [Tripothon S1.5 游戏创作赛 · 序章](https://ourart.ai/hackathons/#event/tripothon-s1-5-chapter-zero-2027) | 黑客松 · 线上 | — | 2027-01-01 | [公告](https://itch.io/jam/tripo-game-jam-chapter-zero) · [报名](https://studio.tripo3d.ai/event/gamejam-2027) |
| [FrostByte](https://ourart.ai/hackathons/#event/devpost-32308) | 黑客松 · 线上 | — | 2027-01-02 | [公告与报名](https://frost-byte.devpost.com/) |
| [QTigerTraceX](https://ourart.ai/hackathons/#event/devpost-32411) | 黑客松 · 线下 · 待公布 · Chennai- tamilnadu | — | 2027-01-02 | [公告与报名](https://qtigertracex.devpost.com/) |
| [Interlake Programming Club 2026 Winter Hackathon](https://ourart.ai/hackathons/#event/devpost-32418) | 黑客松 · 线下 · 待公布 · Interlake High School | — | 2027-01-02 | [公告与报名](https://ipc-26-winter-hackathon.devpost.com/) |
| [FROSTBYTE 2027 医疗健康 AI 黑客松](https://ourart.ai/hackathons/#event/frostbyte-healthcare-ai-hackathon-2027) | 黑客松 · 线上 | — | 2027-01-02 | [公告](https://www.frostbytehacks.org/) · [报名](https://www.frostbytehacks.org/#join) |
| [Data for Good Work 全球线上黑客松](https://ourart.ai/hackathons/#event/clickhouse-good-work-hackathon-2027) | 黑客松 · 线上 | — | 2027-01-04 | [公告与报名](https://globalhackathon.clickhouse.com/) |
| [CODE-A-THON 2.0](https://ourart.ai/hackathons/#event/devpost-32484) | 黑客松 · 线下 · 待公布 · Knowledge Institute of Technology (KIOT) | — | 2027-01-06 | [公告与报名](https://code-a-thon-2-0.devpost.com/) |
| [Agentic AI Hackathon 3.0](https://ourart.ai/hackathons/#event/agentic-ai-hackathon-3-aws-builder-loft-sf-2027) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-08 | [公告](https://builder.aws.com/content/3JmucEOSZ51PQGX413wRKwij7UK/agentic-ai-hackathon-30-build-the-next-generation-of-ai-agents) · [报名](https://builder.aws.com/connect/event/8dd4d5ae-5895-3597-bd23-3afe277081f5) |
| [DeFy'27](https://ourart.ai/hackathons/#event/devpost-32346) | 黑客松 · 线下 · 待公布 · VIT Chennai | — | 2027-01-08 | [公告与报名](https://defy-27.devpost.com/) |
| [checkpoint 1 — games for good](https://ourart.ai/hackathons/#event/hc-1e7f9be1902e21) | 黑客松 · 线上 | — | 2027-01-08 | [公告](https://checkpointhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [AI PLAY 72H 互动影游全球化黑客松](https://ourart.ai/hackathons/#event/lianpu-ai-play-72h-interactive-fmv-global-hackathon) | 黑客松 · 线下 · 杭州 | — | 2027-01-08 | [公告](https://lianpu.com/event/ai-play-72h-interactive-fmv-global-hackathon) |
| [MLH 全球黑客周 · 新手周](https://ourart.ai/hackathons/#event/mlh-ghw-beginners-2027) | 黑客松 · 线上 | — | 2027-01-08 | [公告](https://ghw.mlh.com/events/beginners-week2) · [报名](https://mlh.link/ghw) |
| [United Hacks V8 学生黑客松](https://ourart.ai/hackathons/#event/united-hacks-v8-2027) | 黑客松 · 线上 | — | 2027-01-08 | [公告](https://unitedhacksv8.devpost.com/) |
| [Generathon #5 · New Year, New You](https://ourart.ai/hackathons/#event/cal-6735f977f6c5d2) | 黑客松 · 线下 · 巴黎 · 法国 | — | 2027-01-09 | [公告](https://hackalendar.com/e/generathon-new-year-new-you-paris-2027) · [报名](https://lu.ma/rixify8p) · [来源](https://hackalendar.com/) |
| [波士顿 Claude 公共服务 AI 实验室](https://ourart.ai/hackathons/#event/claude-gov-ai-impact-lab-boston-2027) | 黑客松 · 线下 · 剑桥（马萨诸塞州） · 美国 | — | 2027-01-09 | [公告与报名](https://luma.com/claude-njf8) |
| [DeltaHacks 13](https://ourart.ai/hackathons/#event/deltahacks-13-2027) | 黑客松 · 线下 · 待公布 · 加拿大 | — | 2027-01-09 | [公告](https://www.deltahacks.com/) · [报名](https://portal.deltahacks.com/) |
| [Students in AI Build Challenge](https://ourart.ai/hackathons/#event/devpost-32360) | 黑客松 · 线上 | — | 2027-01-09 | [公告与报名](https://students-in-ai-build-challenge.devpost.com/) |
| [CureHacks 2027](https://ourart.ai/hackathons/#event/devpost-32520) | 黑客松 · 线下 · 待公布 · The Fallser Club | — | 2027-01-09 | [公告与报名](https://curehacks-2027.devpost.com/) |
| [Grok Build 武汉黑客松](https://ourart.ai/hackathons/#event/grok-build-hackathon-wuhan-2027) | 黑客松 · 线下 · 武汉 · 中国 | — | 2027-01-09 | [公告与报名](https://luma.com/spacexai-wuhan0109) |
| [AI Memory Mini Hackathon 烂摊子接力赛 &#124; 上海](https://ourart.ai/hackathons/#event/lianpu-ai-memory-mini-hackathon-lan-tan-zi-jie-li-sai-shang-hai) | 黑客松 · 线下 · 上海 | — | 2027-01-09 | [公告](https://lianpu.com/event/ai-memory-mini-hackathon-lan-tan-zi-jie-li-sai-shang-hai) |
| [QuantHacks](https://ourart.ai/hackathons/#event/devpost-32499) | 黑客松 · 线上 | — | 2027-01-10 | [公告与报名](https://quanthacks.devpost.com/) |
| [GreenMind 2.0 可持续 AI 黑客松](https://ourart.ai/hackathons/#event/greenmind-sustainable-ai-hackathon-2-2026) | 黑客松 · 混合 · 班加罗尔 · 印度 | — | 2027-01-12 | [公告](https://greencomputingfoundation.org/greenmind-hackathon/) · [报名](https://www.f6s.com/greenmind-sustainable-ai-hackathon-2/apply) |
| [Moss Inference Hackathon (Bengaluru Edition)](https://ourart.ai/hackathons/#event/devpost-32377) | 黑客松 · 线下 · 待公布 · OJone Building, Bengaluru. | — | 2027-01-13 | [公告与报名](https://moss-inference-hackathon-blb.devpost.com/) |
| [CODE RED 5.0](https://ourart.ai/hackathons/#event/devpost-32464) | 黑客松 · 线下 · 待公布 · Jaipur, India | — | 2027-01-13 | [公告与报名](https://code-red-5-0-32464.devpost.com/) |
| [AI HACK 东京第 4 回 · 麻将 AI 黑客松](https://ourart.ai/hackathons/#event/ai-hack-tokyo-4-2027) | 黑客松 · 混合 · 东京 · 日本 | — | 2027-01-15 | [公告与报名](https://aihackathon.jp/) |
| [CruzHacks 2027](https://ourart.ai/hackathons/#event/cruzhacks-2027) | 黑客松 · 线下 · 圣克鲁兹 · 美国 | — | 2027-01-15 | [公告](https://cruzhacks.com/) |
| [HackStorm 3.0: Sense, Think and Act](https://ourart.ai/hackathons/#event/devpost-31141) | 黑客松 · 线下 · 旧金山 · California, USA | — | 2027-01-15 | [公告与报名](https://hackstorm3.devpost.com/) |
| [Innovation AI](https://ourart.ai/hackathons/#event/devpost-32357) | 黑客松 · 线上 | — | 2027-01-15 | [公告与报名](https://innovation-ai.devpost.com/) |
| [Neighborhood Hacks: Accessibility Challenge 2027](https://ourart.ai/hackathons/#event/devpost-32455) | 黑客松 · 线上 | — | 2027-01-15 | [公告与报名](https://neighborhood-hacks-access-27.devpost.com/) |
| [Swift Hacks](https://ourart.ai/hackathons/#event/devpost-32493) | 黑客松 · 线上 | — | 2027-01-15 | [公告与报名](https://swifthacks.devpost.com/) |
| [Frontier Security Hackathon 2027](https://ourart.ai/hackathons/#event/frontier-security-hackathon-2027) | 黑客松 · 线上 | — | 2027-01-15 | [公告](https://luma.com/jdrcdows) |
| [HackStorm 具身智能黑客松](https://ourart.ai/hackathons/#event/hackstorm-3-0-2026) | 黑客松 · 线下 · 旧金山湾区 · 美国 | — | 2027-01-15 | [公告](https://www.hackstorm.ai/) · [报名](https://luma.com/568fqhic) |
| [nwHacks 2027](https://ourart.ai/hackathons/#event/devpost-30402) | 黑客松 · 线下 · 待公布 · UBC LSI Life Sciences Institute | — | 2027-01-16 | [公告与报名](https://nwhacks-2027.devpost.com/) |
| [DragonHacks 2027 冰与火](https://ourart.ai/hackathons/#event/dragonhacks-2027) | 黑客松 · 线下 · 费城 · 美国 | — | 2027-01-16 | [公告](https://dragonhacks-2027.devpost.com/) |
| [PeakHacks 2027](https://ourart.ai/hackathons/#event/labyrinth-hackathon-2027) | 黑客松 · 线下 · 哈米尔普尔 · 印度 | — | 2027-01-16 | [公告](https://gdg.nith.ac.in/peakhacks) · [报名](https://gdg.nith.ac.in/peakhacks#register) |
| [nwHacks 2027 温哥华黑客松](https://ourart.ai/hackathons/#event/nwhacks-2027) | 黑客松 · 线下 · 温哥华 · 加拿大 | — | 2027-01-16 | [公告](https://nwhacks.io/) |
| [Physical AI Hack 具身智能黑客松](https://ourart.ai/hackathons/#event/physical-ai-hack-sf-2026) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-16 | [公告](https://luma.com/physicalhack) |
| [Stupid Ideas Hackathon (NYC W27)](https://ourart.ai/hackathons/#event/devpost-32477) | 黑客松 · 线下 · 纽约 · NY, USA | — | 2027-01-17 | [公告与报名](https://stupideas-nyc-w27.devpost.com/) |
| [Realms 2.0 全国 XR 黑客松](https://ourart.ai/hackathons/#event/realms-2-0-national-xr-hackathon-2026) | 黑客松 · 混合 · 孟买 · 印度 | — | 2027-01-17 | [公告与报名](https://unstop.com/hackathons/realms-20-national-xr-hackathon-kj-somaiya-college-of-science-commerce-mumbai-maharashtra-1844916) |
| [AGA Datathon 2027 数据挑战赛](https://ourart.ai/hackathons/#event/aga-datathon-2027) | 黑客松 · 混合 · 华盛顿 · 美国 | — | 2027-01-19 | [公告](https://www.agacgfm.org/event/datathon/) · [报名](https://www.agacgfm.org/event/datathon/registration/) |
| [Women in Data 2026 数据应用黑客松](https://ourart.ai/hackathons/#event/women-in-data-2026) | 黑客松 · 线上 | — | 2027-01-20 | [公告](https://women-in-data-2026.devpost.com/) · [来源](https://women-in-data-2026.devpost.com/details/dates) |
| [AI 闹奇想黑客松游戏特别赛](https://ourart.ai/hackathons/#event/ai-nao-qixiang-game-hackathon-beijing-2027) | 黑客松 · 线下 · 北京 · 中国 | — | 2027-01-21 | [公告](https://lianpu.com/event/ai-nao-qixiang-hackathon-game) |
| [Elysium Precompiles 黑客松](https://ourart.ai/hackathons/#event/elysium-precompiles-hackathon-2027) | 黑客松 · 线上 | — | 2027-01-21 | [公告与报名](https://taikai.network/kinetiq/hackathons/ElysiumPrecompilesHackathon) |
| [MongoDB × Cerebral Valley 智能体开发日](https://ourart.ai/hackathons/#event/mongodb-cerebral-valley-agent-build-day-seattle-2027) | 黑客松 · 线下 · 西雅图 · 美国 | — | 2027-01-21 | [公告](https://luma.com/el08bdgn) |
| [BoilerMake XIV 黑客松](https://ourart.ai/hackathons/#event/boilermake-xiv-2027) | 黑客松 · 线下 · 西拉法叶 · 美国 | — | 2027-01-22 | [公告](https://boilermake.org/) · [报名](https://apply.boilermake.org/) |
| [HackCWRU2027](https://ourart.ai/hackathons/#event/devpost-31851) | 黑客松 · 线下 · 待公布 · Sears Think\[box\] | — | 2027-01-22 | [公告与报名](https://hackcwru2027.devpost.com/) |
| [LyfeHacks 2027](https://ourart.ai/hackathons/#event/devpost-32347) | 黑客松 · 线上 | — | 2027-01-22 | [公告与报名](https://lyfehacks.devpost.com/) |
| [Hackbridge × neXus 剑桥香港 AI 黑客松 · 香港赛区](https://ourart.ai/hackathons/#event/hackbridge-nexus-ai-hackathon-hk-round-guangzhou-2027) | 黑客松 · 混合 · 广州 · 中国 | — | 2027-01-22 | [公告](https://nexushk.tech/university) · [报名](https://app.nexushk.tech/) |
| [Hoya Hacks 2027](https://ourart.ai/hackathons/#event/hoya-hacks-2027) | 黑客松 · 线下 · 华盛顿 · 美国 | — | 2027-01-22 | [公告](https://hoyahacks.georgetown.domains/) |
| [LNMHacks 9.0](https://ourart.ai/hackathons/#event/lnmhacks-9-2027) | 黑客松 · 线下 · 斋浦尔 · 印度 | — | 2027-01-22 | [公告](https://www.lnmhacks.com/) · [报名](https://dorahacks.io/hackathon/lnmhacks9/detail) |
| [HackEMinds 2027](https://ourart.ai/hackathons/#event/devpost-27882) | 黑客松 · 线上 | — | 2027-01-23 | [公告与报名](https://hackeminds2027.devpost.com/) |
| [H.A.R.D. Hack 2027](https://ourart.ai/hackathons/#event/devpost-30163) | 黑客松 · 线下 · 待公布 · University of California - Jacobs Hall | — | 2027-01-23 | [公告与报名](https://h-a-r-d-hack-2027.devpost.com/) |
| [BrewHacks 2027](https://ourart.ai/hackathons/#event/devpost-32338) | 黑客松 · 线上 | — | 2027-01-23 | [公告与报名](https://brewhacks-2027.devpost.com/) |
| [JerseyJam](https://ourart.ai/hackathons/#event/devpost-32431) | 黑客松 · 线上 | — | 2027-01-23 | [公告与报名](https://jerseyjam.devpost.com/) |
| [CODE RED 5.0 Designathon](https://ourart.ai/hackathons/#event/devpost-32467) | 黑客松 · 线下 · 待公布 · Jaipur | — | 2027-01-23 | [公告与报名](https://code-red-5-0-designathon-32467.devpost.com/) |
| [Foundry for Good 公益黑客松](https://ourart.ai/hackathons/#event/foundry-for-good-social-good-hackathon-2027) | 黑客松 · 线下 · 马卡蒂 · 菲律宾 | — | 2027-01-23 | [公告](https://venturestudio.foundryforgood.com/hackathon) · [报名](https://venturestudio.foundryforgood.com/hackathon/apply) |
| [Beyond the Prompt 2027](https://ourart.ai/hackathons/#event/fundex-prompt-27) | 黑客松 · 线上 | — | 2027-01-23 | [公告](https://www.fundexglobal.vc/hackathon/rules) · [报名](https://www.fundexglobal.vc/hackathon/register) |
| [Hackbridge × neXus AI 黑客松 · 剑桥站](https://ourart.ai/hackathons/#event/hackbridge-nexus-ai-hackathon-cambridge-2027) | 黑客松 · 线下 · 剑桥 · 英国 | — | 2027-01-23 | [公告](https://luma.com/nywthv75) |
| [Hackville 2027 产品黑客松](https://ourart.ai/hackathons/#event/hackville-2027) | 黑客松 · 线下 · 奥克维尔 · 加拿大 | — | 2027-01-23 | [公告](https://www.hackville.io/) |
| [Mango Hacks](https://ourart.ai/hackathons/#event/hc-1ff3712060659f) | 黑客松 · 线上 | — | 2027-01-23 | [公告](https://mangohacks.ecily.org/) · [来源](https://hackathons.hackclub.com/) |
| [Sentinel Hacks](https://ourart.ai/hackathons/#event/hc-ac39eac3f1b2fa) | 黑客松 · 线下 · 森尼韦尔 · 美国 | — | 2027-01-23 | [公告](https://www.sentinelhacks.tech/) · [来源](https://hackathons.hackclub.com/) |
| [Earth Hacks 2027](https://ourart.ai/hackathons/#event/hc-b34fda3401eaf4) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-23 | [公告](https://earthhacks.dev/) · [来源](https://hackathons.hackclub.com/) |
| [London Aerospace Hackathon](https://ourart.ai/hackathons/#event/london-aerospace-hackathon-2026) | 黑客松 · 线下 · 伦敦 | — | 2027-01-23 | [公告](https://luma.com/tqnpm7ih) |
| [T-Spark 大湾区青少年 AI 黑客松](https://ourart.ai/hackathons/#event/t-spark-youth-ai-agent-hackathon-shenzhen-2027) | 黑客松 · 混合 · 深圳 · 中国 | — | 2027-01-23 | [公告](https://luma.com/ym7gxt0e) |
| [MOROCCO DEV CHALLENGE 2027](https://ourart.ai/hackathons/#event/devpost-32277) | 黑客松 · 线上 | — | 2027-01-24 | [公告与报名](https://morocco-dev-challenge-2027.devpost.com/) |
| [SearchHack 2.0 实时搜索黑客松](https://ourart.ai/hackathons/#event/searchhack-2-0-2027) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-24 | [公告](https://luma.com/telem-prtl) |
| [DeveloperWeek 2027 黑客松](https://ourart.ai/hackathons/#event/developerweek-2027-hackathon) | 黑客松 · 混合 · 圣克拉拉 · 美国 | — | 2027-01-25 | [公告与报名](https://developerweek-2027-hackathon.devpost.com/) |
| [SunnyHacks Jan 2027](https://ourart.ai/hackathons/#event/devpost-32213) | 黑客松 · 线上 | — | 2027-01-25 | [公告与报名](https://sunnyhacks-jan-2027.devpost.com/) |
| [Larpable Pitch Competition](https://ourart.ai/hackathons/#event/devpost-32444) | 黑客松 · 线上 | — | 2027-01-25 | [公告与报名](https://larpable-pitch-competition.devpost.com/) |
| [ShipIt 2027 大连黑客松](https://ourart.ai/hackathons/#event/shipit-hackathon-dalian-2027) | 黑客松 · 线下 · 大连 · 中国 | — | 2027-01-25 | [公告](https://www.shipit.cn/) |
| [GNEC 2027 冬季黑客松](https://ourart.ai/hackathons/#event/gnec-hackathon-2027-winter) | 黑客松 · 线上 | — | 2027-01-26 | [公告与报名](https://gnec-hackathon-2027-winter.devpost.com/) |
| [Launchly Project Sprint](https://ourart.ai/hackathons/#event/devpost-32166) | 黑客松 · 线上 | — | 2027-01-27 | [公告与报名](https://launchlyapp.devpost.com/) |
| [Hong Kong Techathon+ 第十一届](https://ourart.ai/hackathons/#event/hktechathon-11) | 黑客松 · 线下 · 香港 · 中国 | — | 2027-01-28 | [公告](https://www.hktechathon.com/) |
| [CMBB Biotech Bridge 2027 生物技术黑客松](https://ourart.ai/hackathons/#event/cmbb-biotech-bridge-hackathon-2027) | 黑客松 · 线下 · 博卡拉顿 · 美国 | — | 2027-01-29 | [公告](https://www.fau.edu/science/research/cmbb/hackathon/index.php) |
| [hack55](https://ourart.ai/hackathons/#event/devpost-32297) | 黑客松 · 线上 | — | 2027-01-29 | [公告与报名](https://hack55.devpost.com/) |
| [Build for Illinois 2027](https://ourart.ai/hackathons/#event/devpost-32397) | 黑客松 · 线下 · 待公布 · iSchool Hub, 4th Floor | — | 2027-01-29 | [公告与报名](https://build-for-illinois-2027.devpost.com/) |
| [Playzy Games Hackathon](https://ourart.ai/hackathons/#event/devpost-32468) | 黑客松 · 线上 | — | 2027-01-29 | [公告与报名](https://playzy-games-hackathon.devpost.com/) |
| [hack55](https://ourart.ai/hackathons/#event/hc-9076a3b866b4d1) | 黑客松 · 线上 | — | 2027-01-29 | [公告](https://hack55.org/) · [来源](https://hackathons.hackclub.com/) |
| [Postman × Claude 智能体与 API 黑客松](https://ourart.ai/hackathons/#event/postman-anthropic-agents-apis-hackathon-sf-2027) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-01-29 | [公告](https://luma.com/anthropic-postman-SF-hackathon) |
| [Speed Demon II 金门大奖赛](https://ourart.ai/hackathons/#event/speed-demon-ii-golden-gate-2027) | 黑客松 · 线上 | — | 2027-01-29 | [公告](https://speeddemon.dev/2027/) |
| [ASU 视频与具身智能黑客松](https://ourart.ai/hackathons/#event/asu-voxel51-video-to-embodied-ai-hackathon-2027) | 黑客松 · 线下 · 坦佩 · 美国 | — | 2027-01-30 | [公告](https://luma.com/asu-video-to-physical-ai-hackathon-jan-2027) |
| [Haxiom Winter Hackathon](https://ourart.ai/hackathons/#event/devpost-32368) | 黑客松 · 混合 · 待公布 · DigiPen Redmond | — | 2027-01-30 | [公告与报名](https://haxiom-winter-hackathon-32368.devpost.com/) |
| [Beacon Hacks](https://ourart.ai/hackathons/#event/hc-cb4225ea5b791e) | 黑客松 · 线下 · 库比蒂诺 · 美国 | — | 2027-01-30 | [公告](https://beaconhacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [INCURSION 2027](https://ourart.ai/hackathons/#event/incursion-2027) | 黑客松 · 混合 · 待公布 | — | 2027-01-30 | [公告](https://www.incursion.tech/universe) |
| [NSH @RPI 2027](https://ourart.ai/hackathons/#event/nsh-rpi-2027) | 黑客松 · 线下 · 特洛伊 · 美国 | — | 2027-01-30 | [公告](https://nsh-rpi-2027.devpost.com/) |
| [VisionHacks 计算机视觉黑客松](https://ourart.ai/hackathons/#event/visionhacks-2026) | 黑客松 · 线下 · 奥克维尔 · 加拿大 | — | 2027-01-30 | [公告](https://www.visionhacks.com/) |
| [Africa Digital ID Hackathon 2027](https://ourart.ai/hackathons/#event/devpost-32414) | 黑客松 · 线下 · 待公布 · Kigali Rwanda | — | 2027-01-31 | [公告与报名](https://africadigitalidhackathon2027.devpost.com/) |
| [HackTitan 2027](https://ourart.ai/hackathons/#event/hacktitan-2027) | 黑客松 · 线上 | — | 2027-02-02 | [公告与报名](https://hacktitan.devpost.com/) |
| [HackVA](https://ourart.ai/hackathons/#event/devpost-32080) | 黑客松 · 线下 · 待公布 · Northern Virginia Community College | — | 2027-02-05 | [公告与报名](https://hackva27.devpost.com/) |
| [BurHacks - AI For The Little Things](https://ourart.ai/hackathons/#event/devpost-32255) | 黑客松 · 线上 | — | 2027-02-05 | [公告与报名](https://burhacks.devpost.com/) |
| [MLH 全球黑客周 · 智能体](https://ourart.ai/hackathons/#event/mlh-ghw-agents-2027) | 黑客松 · 线上 | — | 2027-02-05 | [公告与报名](https://ghw.mlh.io/events/agents) |
| [哥伦比亚大学 DevFest 2027](https://ourart.ai/hackathons/#event/columbia-devfest-2027) | 黑客松 · 线下 · 纽约 · 美国 | — | 2027-02-06 | [公告](https://columbia-devfest-2027.devpost.com/) · [来源](https://devpost.com/c/artificial-intelligence) |
| [SpartaHack 12](https://ourart.ai/hackathons/#event/devpost-30608) | 黑客松 · 线下 · 待公布 · MSU - STEM Building | — | 2027-02-06 | [公告与报名](https://spartahack-12.devpost.com/) |
| [Stevens QuackHacks 2027](https://ourart.ai/hackathons/#event/devpost-31323) | 黑客松 · 线下 · 待公布 · SIT - Babbio Building | — | 2027-02-06 | [公告与报名](https://stevens-quackhacks-27.devpost.com/) |
| [Decisions Modeling for Greater Philadelphia](https://ourart.ai/hackathons/#event/devpost-31681) | 黑客松 · 线下 · 待公布 · Pennovation Works | — | 2027-02-06 | [公告与报名](https://tbd-hackathon.devpost.com/) |
| [Hack McWiCS 2027](https://ourart.ai/hackathons/#event/devpost-32219) | 黑客松 · 线下 · 待公布 · L.M. Trottier Building | — | 2027-02-06 | [公告与报名](https://hack-mcwics-2027.devpost.com/) |
| [SpartaHack 12 密歇根州立大学黑客松](https://ourart.ai/hackathons/#event/spartahack-12) | 黑客松 · 线下 · 东兰辛 · 美国 | — | 2027-02-06 | [公告与报名](https://www.spartahack.com/) |
| [Devsprint](https://ourart.ai/hackathons/#event/devpost-32486) | 黑客松 · 线上 | — | 2027-02-07 | [公告与报名](https://devsprint.devpost.com/) |
| [南洋理工大学 Beyond Binary 科技挑战赛 2027](https://ourart.ai/hackathons/#event/ntu-beyond-binary-techathon-2027) | 黑客松 · 线下 · 新加坡 · 新加坡 | — | 2027-02-09 | [公告与报名](https://ntu-beyond-binary-2027.devpost.com/) |
| [TreeHacks 2027](https://ourart.ai/hackathons/#event/devpost-32507) | 黑客松 · 线下 · 待公布 · duvhc | — | 2027-02-12 | [公告与报名](https://treehacks-2027.devpost.com/) |
| [PHANTOM](https://ourart.ai/hackathons/#event/hc-595f167b4e9488) | 黑客松 · 线下 · 费城 · 美国 | — | 2027-02-12 | [公告](https://phantom.hackclub.com/) · [来源](https://hackathons.hackclub.com/) |
| [TreeHacks 2027 斯坦福大学黑客松](https://ourart.ai/hackathons/#event/treehacks-2027) | 黑客松 · 线下 · 斯坦福 · 美国 | — | 2027-02-12 | [公告](https://treehacks.com/) · [报名](https://trunk.treehacks.com/) |
| [MEGA Hackathon 2027](https://ourart.ai/hackathons/#event/devpost-30110) | 黑客松 · 线上 | — | 2027-02-14 | [公告与报名](https://megahackathon-27.devpost.com/) |
| [72-Hour Research Hackathon 2027](https://ourart.ai/hackathons/#event/hc-f30545a7f18949) | 黑客松 · 线上 | — | 2027-02-18 | [公告](https://hackathon.projectq2.com/) · [来源](https://hackathons.hackclub.com/) |
| [.devHacks 2027](https://ourart.ai/hackathons/#event/devpost-30853) | 黑客松 · 线下 · 待公布 · EITC Building, University of Manitoba | — | 2027-02-19 | [公告与报名](https://devhacks-2027.devpost.com/) |
| [Hack the Web 实时网络智能体黑客松](https://ourart.ai/hackathons/#event/hack-the-web-2027) | 黑客松 · 线下 · 旧金山 · 美国 | — | 2027-02-19 | [公告与报名](https://luma.com/telem-9k55) |
| [INCEPTRIX 3.0](https://ourart.ai/hackathons/#event/inceptrix-3-0-2026) | 黑客松 · 混合 · 班加罗尔 · 印度 | — | 2027-02-19 | [公告与报名](https://inceptrix.in/) |
| [BisonHacks 2027](https://ourart.ai/hackathons/#event/devpost-30802) | 黑客松 · 线下 · 待公布 · Howard University School of Business | — | 2027-02-20 | [公告与报名](https://bisonhacks-2027.devpost.com/) |
| [Business Battlefield 2027](https://ourart.ai/hackathons/#event/devpost-31181) | 黑客松 · 线下 · 待公布 · Virginia De Land Theatre | — | 2027-02-20 | [公告与报名](https://business-battkefuekd.devpost.com/) |
| [Civic Hacks 2027](https://ourart.ai/hackathons/#event/devpost-32027) | 黑客松 · 线下 · 待公布 · Boston University- CDS | — | 2027-02-20 | [公告与报名](https://civic-hacks-2027-32027.devpost.com/) |
| [HackSmart 2.0 电动出行黑客松](https://ourart.ai/hackathons/#event/hacksmart-2-0) | 黑客松 · 混合 · 古尔冈 · 印度 | — | 2027-02-20 | [公告与报名](https://unstop.com/hackathons/hacksmart-20-geek-room-1799091) |
| [RebelHacks 2027](https://ourart.ai/hackathons/#event/rebelhacks-2027) | 黑客松 · 线下 · 拉斯维加斯 · 美国 | — | 2027-02-20 | [公告与报名](https://rebelhacks.com/) |
| [ATM 多伦多智能体支付黑客松 2.0](https://ourart.ai/hackathons/#event/atm-toronto-2-0-2027) | 黑客松 · 线下 · 多伦多 · 加拿大 | — | 2027-02-21 | [公告](https://atmhackathon.devpost.com/) · [来源](https://devpost.com/c/blockchain) |
| [Mission AIRA A27](https://ourart.ai/hackathons/#event/devpost-32514) | 黑客松 · 线下 · 待公布 · ADITYA DEGREE COLLEGE KAKINADA | — | 2027-02-25 | [公告与报名](https://mission-aira-a27.devpost.com/) |
| [ForgeHacks 2027 硬件黑客松](https://ourart.ai/hackathons/#event/forgehacks-2027) | 黑客松 · 线下 · 温哥华 · 加拿大 | — | 2027-02-26 | [公告](https://forgehacks-biztech.devpost.com/) |
| [南洋理工大学 EEE 机器人创新黑客松 2026](https://ourart.ai/hackathons/#event/ntu-eee-robotics-innovation-hackathon-2026) | 黑客松 · 线下 · 新加坡 · 新加坡 | — | 2027-02-26 | [公告](https://event.ntu.edu.sg/document/a369291b-5530-4844-a22d-7530cb5d4cba) |
| [Hook Em Hacks 2027](https://ourart.ai/hackathons/#event/devpost-31340) | 黑客松 · 线下 · 奥斯汀 · TX, USA | — | 2027-02-27 | [公告与报名](https://hook-em-hacks-2027.devpost.com/) |
| [HackTCNJ 2027](https://ourart.ai/hackathons/#event/devpost-31918) | 黑客松 · 线下 · 待公布 · The College of New Jersey | — | 2027-02-27 | [公告与报名](https://hacktcnj-2027.devpost.com/) |
| [LancerHacks X](https://ourart.ai/hackathons/#event/devpost-32290) | 黑客松 · 线下 · 山景城 · CA, USA | — | 2027-02-27 | [公告与报名](https://lancerhacks-x-32290.devpost.com/) |
| [杜克大学 SCAI 2027 社会创新创意赛](https://ourart.ai/hackathons/#event/duke-scai-ideathon-2027) | 黑客松 · 线下 · 达勒姆 | — | 2027-02-27 | [公告](https://sites.duke.edu/scai/hackathon/) |
| [Hack-Nation 第八届全球 AI 黑客松](https://ourart.ai/hackathons/#event/hack-nation-8th-global-ai-hackathon-2027) | 黑客松 · 混合 · 多地 · 全球 | — | 2027-02-27 | [公告与报名](https://luma.com/9j6zoc6n) |
| [Pakistan Hardware Hack 27](https://ourart.ai/hackathons/#event/hc-de29a754043f3b) | 黑客松 · 线下 · 拉合尔 · 巴基斯坦 | — | 2027-02-27 | [公告](https://teenhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [长三角 OPC 人工智能应用创新技能大赛](https://ourart.ai/hackathons/#event/sensetime-xiaohuanxiong-yangtze-opc-2027) | OPC · 混合 · 上海 · 中国 | — | 2027-02-27 | [公告](https://community.xiaohuanxiong.com/2026-winter/competition) |
| [WiCS Hackathon](https://ourart.ai/hackathons/#event/devpost-31522) | 黑客松 · 线上 | — | 2027-02-28 | [公告与报名](https://wics-hackathon.devpost.com/) |
| [Build Beyond 学生黑客松](https://ourart.ai/hackathons/#event/build-beyond-hackathon-2027) | 黑客松 · 线上 | — | 2027-03-01 | [公告与报名](https://build-beyond.devpost.com/) |
| [Tech to Treasure Hackathon](https://ourart.ai/hackathons/#event/devpost-28629) | 黑客松 · 线下 · 待公布 · Tully Community Branch Library | — | 2027-03-03 | [公告与报名](https://techtotreasure.devpost.com/) |
| [RUMAD Appathon - SideQuest 2027](https://ourart.ai/hackathons/#event/devpost-32475) | 黑客松 · 线下 · 待公布 · Rutgers University- Busch Student Center | — | 2027-03-05 | [公告与报名](https://rumad-appathon-sidequest-2027.devpost.com/) |
| [Creative AI Hackathon](https://ourart.ai/hackathons/#event/cal-fa0bb60874a853) | 黑客松 · 线下 · 阿姆斯特丹 · 荷兰 | — | 2027-03-06 | [公告](https://hackalendar.com/e/creative-ai-hackathon-amsterdam-2026) · [报名](https://lu.ma/dsitzw4b) · [来源](https://hackalendar.com/) |
| [Kent Hack Enough 2027](https://ourart.ai/hackathons/#event/devpost-30263) | 黑客松 · 线下 · 待公布 · Kent State University - DI Hub | — | 2027-03-06 | [公告与报名](https://khe-2027.devpost.com/) |
| [HenHacks 2027](https://ourart.ai/hackathons/#event/devpost-31488) | 黑客松 · 线下 · 待公布 · University of Delaware - Smith Hall | — | 2027-03-06 | [公告与报名](https://henhacks2027.devpost.com/) |
| [Hack the Galaxy 2027](https://ourart.ai/hackathons/#event/devpost-32142) | 黑客松 · 线下 · 待公布 · Applied Sciences Building - SFU Burnaby | — | 2027-03-06 | [公告与报名](https://hack-the-galaxy-2027.devpost.com/) |
| [LumaHacks](https://ourart.ai/hackathons/#event/devpost-32039) | 黑客松 · 线下 · 奥兰多 · FL, USA | — | 2027-03-07 | [公告与报名](https://lumahacks.devpost.com/) |
| [EagleHacks 2027](https://ourart.ai/hackathons/#event/devpost-32000) | 黑客松 · 线下 · 待公布 · Florida Gulf Coast University | — | 2027-03-12 | [公告与报名](https://eaglehacks2027.devpost.com/) |
| [Daniel H. Plotnick Memorial Computing Competition](https://ourart.ai/hackathons/#event/devpost-32386) | 黑客松 · 线下 · 待公布 · Bergen County Academies | — | 2027-03-13 | [公告与报名](https://dhpmcc.devpost.com/) |
| [VaultHacks](https://ourart.ai/hackathons/#event/devpost-32433) | 黑客松 · 线上 | — | 2027-03-13 | [公告与报名](https://vaulthacks.devpost.com/) |
| [QDSHacks 2027](https://ourart.ai/hackathons/#event/devpost-32513) | 黑客松 · 线下 · 待公布 · BCIT SE2 | — | 2027-03-13 | [公告与报名](https://qdshacks-2027.devpost.com/) |
| [HackLab #3 柏林 AI 与机器人黑客松](https://ourart.ai/hackathons/#event/hacklab-3-ai-robotics-berlin-2027) | 黑客松 · 线下 · 柏林 · 德国 | — | 2027-03-13 | [公告与报名](https://luma.com/raz2cujk) |
| [Against the Clock](https://ourart.ai/hackathons/#event/devpost-32436) | 黑客松 · 线下 · 待公布 · Nokia Office | — | 2027-03-15 | [公告与报名](https://againsttheclock.devpost.com/) |
| [Talentbank 科技黑客松第二期](https://ourart.ai/hackathons/#event/talentbank-tech-hackathon-cohort-2-2027) | 黑客松 · 线上 | — | 2027-03-15 | [公告与报名](https://www.techhackathon.com/) |
| [欧洲 AI 智能黑客松](https://ourart.ai/hackathons/#event/edth-ai-intelligence-belgrade-2027) | 黑客松 · 线下 · 贝尔格莱德 · 塞尔维亚 | — | 2027-03-19 | [公告与报名](https://events.eurodefense.tech/ai-intelligence-2027) |
| [AiXelerate Build Sprint 2027](https://ourart.ai/hackathons/#event/devpost-32454) | 黑客松 · 线下 · 待公布 · University of Portland | — | 2027-03-20 | [公告与报名](https://aixelerate-build-sprint-2027.devpost.com/) |
| [HTCJ Fashion Tech Hackathon](https://ourart.ai/hackathons/#event/devpost-32509) | 黑客松 · 线下 · 待公布 · Los Angeles — venue TBA | — | 2027-03-20 | [公告与报名](https://htcj-fashion-tech-hackathon.devpost.com/) |
| [checkpoint journeys — hanoi](https://ourart.ai/hackathons/#event/hc-22779359b3d61f) | 黑客松 · 线下 · 河内 · 越南 | — | 2027-03-20 | [公告](https://hanoi.checkpointhacks.org/) · [来源](https://hackathons.hackclub.com/) |
| [GoatHacks 2027](https://ourart.ai/hackathons/#event/devpost-29927) | 黑客松 · 线下 · 待公布 · WPI - Campus Center | — | 2027-03-26 | [公告与报名](https://goathacks-2027.devpost.com/) |
| [BISV Hacks 2027](https://ourart.ai/hackathons/#event/devpost-31799) | 黑客松 · 线下 · 待公布 · BASIS Independent Silicon Valley | — | 2027-03-27 | [公告与报名](https://bisv-hacks-2027.devpost.com/) |
| [KeanUHackThis 2027](https://ourart.ai/hackathons/#event/devpost-31148) | 黑客松 · 线上 | — | 2027-04-02 | [公告与报名](https://keauhackthis-2027.devpost.com/) |
| [英国无人机自主挑战赛 2027](https://ourart.ai/hackathons/#event/uk-drone-autonomy-challenge-london-2027) | 黑客松 · 线下 · 伦敦 · 英国 | — | 2027-04-03 | [公告](https://www.ukdac.com/) |
| [VandyHacks XIII](https://ourart.ai/hackathons/#event/devpost-32140) | 黑客松 · 线下 · 待公布 · Featheringill Hall | — | 2027-04-09 | [公告与报名](https://vandyhacks-xiii.devpost.com/) |
| [Knightlytics](https://ourart.ai/hackathons/#event/devpost-32149) | 黑客松 · 线上 | — | 2027-04-09 | [公告与报名](https://knightlytics.devpost.com/) |
| [SourceHacks V2](https://ourart.ai/hackathons/#event/devpost-32447) | 黑客松 · 线上 | — | 2027-04-09 | [公告与报名](https://sourcehacksv2.devpost.com/) |
| [Build305](https://ourart.ai/hackathons/#event/devpost-32273) | 黑客松 · 线下 · 待公布 · Venue TBA - Miami, FL | — | 2027-04-10 | [公告与报名](https://build305.devpost.com/) |
| [Firebird Hacks 2027](https://ourart.ai/hackathons/#event/devpost-32077) | 黑客松 · 线下 · 待公布 · Arcadia High School - Gym | — | 2027-04-17 | [公告与报名](https://firebird-hacks-32077.devpost.com/) |
| [FIrebird Hacks](https://ourart.ai/hackathons/#event/hc-35541e7df36ed5) | 黑客松 · 线下 · Oak Hall · 美国 | — | 2027-04-17 | [公告](https://ahs.phoenixbot.org/) · [来源](https://hackathons.hackclub.com/) |
| [Telos Hacks](https://ourart.ai/hackathons/#event/hc-4ceaddb2cce335) | 黑客松 · 线下 · 旧金山湾区 · 美国 | — | 2027-04-17 | [公告](https://hack.telost.org/) · [来源](https://hackathons.hackclub.com/) |
| [BearHacks 2027](https://ourart.ai/hackathons/#event/bearhacks-2027) | 黑客松 · 线下 · 密西沙加 · 加拿大 | — | 2027-04-23 | [公告与报名](https://bearhacks2027.devpost.com/) · [来源](https://www.bearhacks.com/) |
| [BR41N.IO 脑机接口设计黑客松 2027](https://ourart.ai/hackathons/#event/br41n-io-hackathon-2027) | 黑客松 · 混合 · 多地 · 全球 | — | 2027-04-24 | [公告与报名](https://www.gtec.at/hackathon/2027-spring-school/) |
| [DeveloperWeek 纽约 2027 黑客松](https://ourart.ai/hackathons/#event/developerweek-new-york-2027-hackathon) | 黑客松 · 混合 · 锡考克斯 · 美国 | — | 2027-05-31 | [公告与报名](https://developerweek-new-york-2027.devpost.com/) |
| [Health Hacks](https://ourart.ai/hackathons/#event/devpost-32425) | 黑客松 · 线上 | — | 2027-06-02 | [公告与报名](https://medx-hacks.devpost.com/) |
| [Almaden Hacks](https://ourart.ai/hackathons/#event/hc-bc6a859acfc7bd) | 黑客松 · 线下 · 圣何塞 · 美国 | — | 2027-06-05 | [公告](https://almadenhacks.com/) · [来源](https://hackathons.hackclub.com/) |
| [Ryze Hacks 2027](https://ourart.ai/hackathons/#event/devpost-32471) | 黑客松 · 线上 | — | 2027-06-30 | [公告与报名](https://ryzehacks-27.devpost.com/) |
| [DevNetwork API、云与 AI 黑客松 2027](https://ourart.ai/hackathons/#event/devnetwork-api-cloud-ai-hackathon-2027) | 黑客松 · 混合 · 圣克拉拉 · 美国 | — | 2027-09-09 | [公告与报名](https://devnetwork-api-hackathon-2027.devpost.com/) |
| [Claude Code Impact Lab 波哥大：Human &amp; AI Flourishing](https://ourart.ai/hackathons/#event/claude-impact-lab-bogota-2026) | 黑客松 · 线下 · 波哥大 | — | — | [公告](https://luma.com/claude-zqrg) |
| [Claude Impact Lab 墨尔本](https://ourart.ai/hackathons/#event/claude-impact-lab-melbourne-2026-11) | 黑客松 · 线下 · 墨尔本 | — | — | [公告](https://luma.com/claude-ggvx) |
| [HALO 2027 冰球数据挑战赛](https://ourart.ai/hackathons/#event/databricks-halo-hackathon-2027) | 黑客松 · 混合 · 费城 · 美国 | — | — | [公告与报名](https://students.dbx.community/halo) |
| [EasyEDA Spark 2026 硬件创作计划](https://ourart.ai/hackathons/#event/easyeda-spark-2026) | 黑客松 · 线上 | — | — | [公告与报名](https://oshwlab.com/activities/easyeda-spark-2026) · [来源](https://jlcpcb.com/news/jlc-spark-conference-2026) |
| [Google 工程智能体挑战赛 · Physical-Engineering’s Last Exam](https://ourart.ai/hackathons/#event/google-physical-engineerings-last-exam-kaggle-2026) | 黑客松 · 线上 | — | — | [公告与报名](https://www.kaggle.com/competitions/physical-engineerings-last-exam) |
| [海光 DCU「国芯国模」黑客松](https://ourart.ai/hackathons/#event/haiguang-dcu-guoxin-guomo-hackathon-2026) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/zVldBHFJGILIGTm-7tAmsg) |
| [华为算法挑战赛第 40 期 · 大规模推理请求内核图在线调度](https://ourart.ai/hackathons/#event/huawei-algorithm-challenge-40-kernel-scheduling-2027) | 黑客松 · 线上 | — | — | [公告与报名](https://developer.huaweicloud.com/competition/information/1300000410/introduction) · [来源](https://developer.huaweicloud.com/tags/200128/post_1) |
| [MiniCPM 火种计划 S2 智能硬件赛道](https://ourart.ai/hackathons/#event/minicpm-spark-s2-smart-hardware-2027) | 黑客松 · 线上 | — | — | [公告](https://openbmb.cn/docs/community/minicpm-spark-program-hardware) |
| [Spatial Joy 2026 · Rokid 全球开发大赛](https://ourart.ai/hackathons/#event/rokid-spatial-joy-2026) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告与报名](https://spatialjoy.rokid.com/2026) |
| [Z·Inf 2026 全国黑客松南京站](https://ourart.ai/hackathons/#event/zinf-2026-nanjing) | 黑客松 · 线下 · 南京 | — | — | [公告](https://mp.weixin.qq.com/s/1JiR_M7D5g2Z8zaTGfgXMw) |

## 已截止或已结束 · 649

| 赛事 | 类型与地点 | 报名截止 | 开赛 | 入口 |
| --- | --- | --- | --- | --- |
| [ETHChiangmai 2026 清迈黑客松](https://ourart.ai/hackathons/#event/eth-chiang-mai) | 黑客松 · 线下 · 清迈 | 2026-01-25 16:59 UTC | 2026-01-28 | [公告](https://ethchiangmai.com/hackathon/registration) |
| [环球黑客松 AI Hackathon Tour 2026 高校联赛](https://ourart.ai/hackathons/#event/ai-hackathon-tour-2026-campus) | 黑客松 · 线上 | 2026-02-10 | — | [公告](https://mp.weixin.qq.com/s/7WJQCiRDo2lexSBrWh4mow) |
| [世界银行 Small AI for Development 黑客松](https://ourart.ai/hackathons/#event/world-bank-small-ai) | 黑客松 · 线上 | 2026-09-26 | 2026-10-03 | [公告](https://www.worldbank.org/en/events/2026/10/19/global-ai-and-digital-summit-2026) |
| [2026 和泰 AI 黑客松](https://ourart.ai/hackathons/#event/hetai-ai-hackathon-2026) | 黑客松 · 混合 · 待公布 | 2026-10-14 05:00 UTC | 2026-11-07 | [公告](https://ht-hackathon.tw/tw/) |
| [HackerWrath 3.0](https://ourart.ai/hackathons/#event/hackerwrath-3-0-2026) | 黑客松 · 线下 · 阿姆利则 · 印度 | 2026-10-20 18:29 UTC | 2026-10-22 | [公告](https://unstop.com/hackathons/hackerwrath-30-guru-nanak-dev-university-gndu-amritsar-1764531) |
| [HIV Hackathon 2026](https://ourart.ai/hackathons/#event/hiv-hackathon-2026) | 黑客松 · 线下 · 香港 · 中国 | 2026-10-21 | — | [公告](https://hivhackathon.hk/index.html) |
| [GOTC 少年开源 AI 黑客松](https://ourart.ai/hackathons/#event/gotc-youth-ai-hackathon-2026) | 黑客松 · 线下 · 北京 | 2026-10-31 | 2026-11-07 | [公告](https://www.oschina.net/news/503065) |
| [第四届开放原子大赛 · 开源行业解决方案创新赛](https://ourart.ai/hackathons/#event/openatom-open-source-solution-2026) | 黑客松 · 混合 · 北京 | 2026-10-31 | 2026-11-13 | [公告](https://www.oschina.net/oa2026/) · [来源](https://events.waytoagi.com/events/e_fa883cfcd9) |
| [第四届 Cardif InsurHack 法国巴黎人寿校园黑客松](https://ourart.ai/hackathons/#event/cardif-insurhack-2026) | 黑客松 · 混合 · 台北 · 中国 | 2026-11-06 09:00 UTC | 2027-01-19 | [公告](https://contest.bhuntr.com/tw/2026_cardif_insurhack/) |
| [NITS Hacks 9.0 编程赛道](https://ourart.ai/hackathons/#event/coding-track-nits-hacks-9-0-2026) | 黑客松 · 线上 | 2026-11-10 15:00 UTC | 2026-11-10 | [公告](https://unstop.com/hackathons/coding-track-nits-hacks-90-national-institute-of-technology-nit-silchar-1795122) |
| [INFRASHIFT Hackathon 2026](https://ourart.ai/hackathons/#event/infrashift-2026) | 黑客松 · 线下 · 新德里 · 印度 | 2026-11-11 18:29 UTC | 2026-11-14 | [公告](https://unstop.com/hackathons/infrashift-infrasitycom-1792835) · [来源](https://unstop.com/hackathons/infrashift-infrasitycom-1792835/amp) |
| [The DevForge Hackathon](https://ourart.ai/hackathons/#event/devforge-hackathon-2026) | 黑客松 · 混合 · 班加罗尔 · 印度 | 2026-11-12 18:29 UTC | 2026-11-26 | [公告](https://unstop.com/hackathons/the-devforge-hackathon-scaler-school-of-technology-bengaluru-karnataka-1765465) · [来源](https://unstop.com/competitions/1765465) |
| [PokerBots 2026](https://ourart.ai/hackathons/#event/pokerbots-2026) | 黑客松 · 线上 | 2026-11-12 18:29 UTC | — | [公告](https://unstop.com/hackathons/pokerbots-synergy-26-international-institute-of-information-technology-iiit-bangalore-1762863) |
| [Meta Earth 黑客松 Beacon](https://ourart.ai/hackathons/#event/metaearth-hackathon-beacon-2026) | 黑客松 · 混合 · 台北 · 中国 | 2026-11-13 | — | [公告](https://www.mec.me/zh-TW/hackathon/beacon) |
| [HackNPitch 2026](https://ourart.ai/hackathons/#event/hacknpitch-2026) | 黑客松 · 线下 · 加尔各答 · 印度 | 2026-11-14 18:29 UTC | 2026-11-20 | [公告](https://unstop.com/hackathons/hacknpitch-e-summit26-jadavpur-university-jadavpur-university-kolkata-1780735) |
| [Build @ Deerfield 医疗 AI 黑客松](https://ourart.ai/hackathons/#event/build-at-deerfield-2026) | 黑客松 · 混合 · 纽约 · 美国 | 2026-11-19 | 2026-12-12 | [公告](https://www.outofpocket.health/build-at-deerfield) |
| [珠海人工智能 OPC 创业大赛](https://ourart.ai/hackathons/#event/zhuhai-opc-26) | OPC · 混合 · 珠海 · 中国 | 2026-11-20 | — | [公告](https://zhrsj.zhuhai.gov.cn/ywdt/zhdt/content/post_3957423.html) |
| [Silicon Sprint 2026](https://ourart.ai/hackathons/#event/silicon-sprint-2026) | 黑客松 · 线上 | 2026-11-27 10:20 UTC | 2026-11-27 | [公告](https://unstop.com/hackathons/silicon-sprint-2026-nitk-surathkal-1814263) |
| [K\! Hacks 4.0](https://ourart.ai/hackathons/#event/k-hacks-4-0) | 黑客松 · 混合 · 金奈 · 印度 | 2026-11-27 18:29 UTC | 2026-12-17 | [公告](https://unstop.com/hackathons/k-hacks-40-anna-university-au-chennai-1772496) |
| [404 Hackathon](https://ourart.ai/hackathons/#event/404-hackathon-2026) | 黑客松 · 线上 | 2026-11-27 18:30 UTC | 2026-11-29 | [公告](https://unstop.com/hackathons/404-hackathon-hax-baby-1793392) |
| [Meta Earth 黑客松 HARBOR](https://ourart.ai/hackathons/#event/metaearth-hackathon-harbor-2026) | 黑客松 · 线上 | 2026-11-29 15:59 UTC | 2026-11-16 | [公告](https://www.mec.me/en-US/hackathon/harbor) |
| [全球超级个体 OPC 3.0 创新创业大赛 · 第二赛季](https://ourart.ai/hackathons/#event/gec-opc-2026-s2) | OPC · 混合 · 长沙 · 中国 | 2026-11-30 | — | [公告](https://opc.gecacademy.cn/) |
| [NextWave 2026 AI 法创黑客松](https://ourart.ai/hackathons/#event/nextwave-ai-legaltech-hackathon-2026) | 黑客松 · 混合 · 台北 · 中国 | 2026-11-30 15:59 UTC | 2026-12-27 | [公告](https://aiscuclub.github.io/nextweave2026/) · [来源](https://aiscuclub.github.io/nextweave2026/NextWave_AI%E6%B3%95%E5%89%B5%E9%BB%91%E5%AE%A2%E6%9D%BE_%E7%B0%A1%E7%AB%A0.pdf) |
| [联通杯上海市人工智能开源教育创新大赛](https://ourart.ai/hackathons/#event/sh-ai-open-2026) | 黑客松 · 混合 · 上海 · 中国 | 2026-12-04 | — | [公告](https://b-smile.shec.edu.cn/ai-edu-competition/web/index) |
| [NeuroHack 2027 计算神经科学黑客松](https://ourart.ai/hackathons/#event/neurohack-2027) | 黑客松 · 混合 · 金奈 · 印度 | 2026-12-04 11:30 UTC | — | [公告](https://unstop.com/hackathons/neurohack-2027-iit-madras-1781449) |
| [uOttaHack 9 渥太华黑客松](https://ourart.ai/hackathons/#event/uottahack-9-2027) | 黑客松 · 线下 · 渥太华 · 加拿大 | 2026-12-05 | 2027-01-15 | [公告](https://2027.uottahack.ca/) · [来源](https://ca.linkedin.com/company/uottahack) |
| [卡内基梅隆大学联邦学习黑客松](https://ourart.ai/hackathons/#event/cmu-nvidia-aws-federated-learning-hackathon-2027) | 黑客松 · 混合 · 匹兹堡 · 美国 | 2026-12-07 | 2027-01-06 | [公告](https://guides.library.cmu.edu/hackathon) |
| [WSDM Cup 2027 社区笔记智能体赛](https://ourart.ai/hackathons/#event/wsdm-cup-2027-community-notes-agents) | 黑客松 · 线上 | 2026-12-11 | 2026-11-18 | [公告](https://noteagents.org/) |
| [洄游 · 成都 AI 与空间交互黑客松](https://ourart.ai/hackathons/#event/seeed-chengdu-2027) | 黑客松 · 线下 · 成都 · 中国 | 2026-12-13 | 2027-01-09 | [公告](https://luma.com/28i962gj) |
| [iQOO Builders Cup 印度站](https://ourart.ai/hackathons/#event/iqoo-builders-cup-india-2026) | 黑客松 · 混合 · 班加罗尔 · 印度 | 2026-12-15 | 2026-12-09 | [公告](https://iqoobuilderscup.reskilll.com/) |
| [AECO 2027 建筑行业黑客松](https://ourart.ai/hackathons/#event/aeco-hackathon-bau-munich-2027) | 黑客松 · 线下 · 慕尼黑 · 德国 | 2026-12-15 | 2027-01-14 | [公告](https://luma.com/gpm4s6w7) |
| [千问 AI 创造大赛 · 小应用赛道](https://ourart.ai/hackathons/#event/qianwen-go-2026) | 黑客松 · 线上 | 2026-12-15 | — | [公告](https://b.qianwen.com/apps/KinRJzhzq/routes/contest?tab=coding) |
| [HackZ’26](https://ourart.ai/hackathons/#event/hackz-26) | 黑客松 · 混合 · 待公布 | 2026-12-15 04:30 UTC | 2027-01-29 | [公告](https://unstop.com/hackathons/hackz26-computer-science-and-engineering-association-csea-ceg-anna-university-1776729) |
| [McHacks 14 麦吉尔大学黑客松](https://ourart.ai/hackathons/#event/mchacks-14-2027) | 黑客松 · 线下 · 蒙特利尔 · 加拿大 | 2026-12-15 04:59 UTC | 2027-01-16 | [公告](https://mchacks.ca/) |
| [CTF · Capture The Flag（Shaastra 2027）](https://ourart.ai/hackathons/#event/ctf-shastra-2027) | 黑客松 · 混合 · 待公布 | 2026-12-15 13:30 UTC | — | [公告](https://unstop.com/hackathons/ctf-capture-the-flag-iit-madras-1782683) |
| [造化首届体素游戏创作大赛](https://ourart.ai/hackathons/#event/zaohua-voxel-2026) | 黑客松 · 线上 | 2026-12-15 15:59 UTC | — | [公告](https://zaohua.qq.com/activity/voxel-jam-2026) |
| [奥迪沙能源创新黑客松 2027](https://ourart.ai/hackathons/#event/odisha-energy-innovation-hackathon-2027) | 黑客松 · 混合 · 布巴内什瓦尔 · 印度 | 2026-12-15 18:29 UTC | 2026-12-16 | [公告](https://unstop.com/hackathons/odisha-energy-innovation-challenge-hackathon-2027-odisha-energy-innovation-challange-hackathon-2027-paniit-al-1836876) |
| [QNX 全球黑客松](https://ourart.ai/hackathons/#event/qnx-global-hackathon-2026) | 黑客松 · 线上 | 2026-12-15 19:00 UTC | 2026-11-02 | [公告](https://qnx.devpost.com/) · [来源](https://qnx.devpost.com/details/dates) |
| [嗨客大理 2026](https://ourart.ai/hackathons/#event/hackdali-2026) | 黑客松 · 线下 · 大理 · 中国 | 2026-12-17 15:59 UTC | 2026-12-19 | [公告](https://hackdali.mtpark.ai/) |
| [Meta Horizon 创作者大赛 · 手机游戏开发赛](https://ourart.ai/hackathons/#event/meta-horizon-creator-competition-game-build-2026) | 黑客松 · 线上 | 2026-12-18 | 2026-11-23 | [公告](https://mhcp-game-build.devpost.com/) · [来源](https://mhcp-game-build.devpost.com/rules) |
| [SusHi Tech Tokyo 2027 创业路演](https://ourart.ai/hackathons/#event/tokyo-sushi-tech-2027) | 创业赛 · 线下 · 东京 · 日本 | 2026-12-18 08:00 UTC | 2027-05-20 | [公告](https://sushitech-startup.metro.tokyo.lg.jp/en/recruiting-pitch/) |
| [官鸥黑客松暨 OPC 年度盛典](https://ourart.ai/hackathons/#event/guanu-hack-2026) | 黑客松 · OPC · 混合 · 昆明 · 中国 | 2026-12-18 15:59 UTC | 2026-12-27 | [公告](https://hackathon.sparko.cn/) |
| [启元星计划首届创作者大赛 · 创意征集赛](https://ourart.ai/hackathons/#event/qiyuan-star-creator-contest-2026) | 黑客松 · 线上 | 2026-12-19 | 2026-11-28 | [公告](https://dev.primebot.com/contest/1) |
| [IITM FedEx SMART Center 黑客松](https://ourart.ai/hackathons/#event/iitm-fedex-smart-center-hackathon-2027) | 黑客松 · 混合 · 金奈 · 印度 | 2026-12-19 | 2027-01-05 | [公告](https://unstop.com/hackathons/shaastra-fedex-hackathon-2027-iit-madras-1866058) · [来源](https://unstop.com/hackathons/shaastra-fedex-hackathon-2027-iit-madras-1866058/amp) |
| [PICO Space Program 2026 中国区开发者大赛](https://ourart.ai/hackathons/#event/pico-space-program-2026) | 黑客松 · 混合 · 北京 · 中国 | 2026-12-19 01:00 UTC | 2026-12-26 | [公告](https://spaceprogram-cn.picoxr.com/#timeline) · [来源](https://developer-cn.picoxr.com/blog/pico-space-program-CN-is-now-live/) |
| [ATLAS 提示词到产品黑客松 2026](https://ourart.ai/hackathons/#event/atlas-hackathon-2026) | 黑客松 · 混合 · 孟买 · 印度 | 2026-12-19 18:29 UTC | 2026-12-19 | [公告](https://unstop.com/hackathons/atlas-hackathon-2026-prompt-to-product-atlas-skilltech-university-maharashtra-1820748) |
| [泰国 GPF 会员体验创新黑客松 2026](https://ourart.ai/hackathons/#event/gpf-hackathon-2026) | 黑客松 · 混合 · 多地 · 泰国 | 2026-12-20 | — | [公告](https://minio.contester.life/contest/gpf-hackathon-2026) |
| [香港 IoT 数据黑客松 2027](https://ourart.ai/hackathons/#event/hk-iot-data-27) | 黑客松 · 线下 · 香港 · 中国 | 2026-12-20 15:59 UTC | 2027-03-20 | [公告](https://ec.hkust.edu.hk/events/iot-data-hackathon-2027) |
| [Quasar 5.0 国际黑客松](https://ourart.ai/hackathons/#event/quasar-5-0) | 黑客松 · 混合 · 孟买 · 印度 | 2026-12-21 18:29 UTC | 2027-01-23 | [公告](https://unstop.com/hackathons/quasar-50-36-hour-international-hackathon-vasantdada-patil-pratishthans-college-of-engineering-and-visual-art-1772406) |
| [Robotics’ First Exam](https://ourart.ai/hackathons/#event/robotics-first-exam-sf-2027) | 黑客松 · 线下 · 旧金山 · 美国 | 2026-12-22 | 2027-01-22 | [公告](https://roboticsfirstexam.com/) |
| [WSDM Cup 2027 智能体经验检索赛](https://ourart.ai/hackathons/#event/wsdm-cup-2027-agentic-search) | 黑客松 · 线上 | 2026-12-22 15:59 UTC | 2026-12-04 | [公告](https://wsdm2027-cup.github.io/agenticsearch/) |
| [BeachHack 第八季](https://ourart.ai/hackathons/#event/beachhack-season-8-2027) | 黑客松 · 线下 · 查瓦卡德 · 印度 | 2026-12-25 | 2027-02-05 | [公告](https://www.beachhack.in/) |
| [TRAE AI 全国大学生创造力大赛](https://ourart.ai/hackathons/#event/trae-campus-2026) | 黑客松 · 混合 · 待公布 · 中国 | 2026-12-25 | — | [公告](https://forum.trae.cn/t/topic/604504) |
| [2026 秋季启元人工智能大赛](https://ourart.ai/hackathons/#event/qiyuan-ai-contest-autumn-2026) | 黑客松 · 线上 | 2026-12-25 15:59 UTC | 2026-11-25 | [公告](https://www.infinitensor.com/contests/autumn2026) |
| [Human Touch 人机协作黑客松](https://ourart.ai/hackathons/#event/human-touch-mit-media-lab-2027) | 黑客松 · 线下 · 剑桥（马萨诸塞州） · 美国 | 2026-12-27 | 2027-01-14 | [公告](https://humantouch.media.mit.edu/) |
| [第8届台积电校园黑客松](https://ourart.ai/hackathons/#event/tsmc-it-careerhack-2027) | 黑客松 · 混合 · 台北 · 中国台湾 | 2026-12-27 | 2027-02-12 | [公告](https://www.tsmc.com/static/english/careers/Careerhack/index.html) |
| [2026 高德空间智能开发者大赛 · 探图者计划](https://ourart.ai/hackathons/#event/amap-spatial-intelligence-developer-contest-2026) | 黑客松 · 混合 · 待公布 · 中国 | 2026-12-27 | — | [公告](https://lbsai.amap.com/contests/tantuzhe) |
| [Agri-Tech Hackathon 2027](https://ourart.ai/hackathons/#event/agri-tech-hackathon-2027) | 黑客松 · 混合 · 孟买 · 印度 | 2026-12-27 18:29 UTC | 2027-01-28 | [公告](https://unstop.com/hackathons/agri-tech-hackathon-2027-24-hours-to-hack-the-harvest-k-j-somaiya-college-of-engineering-kjsce-vidyavihar-1792152) |
| [HACKNOVA 全国创新科技黑客松](https://ourart.ai/hackathons/#event/hacknova-bharat-academix-2027) | 黑客松 · 线上 | 2026-12-27 18:30 UTC | 2027-01-05 | [公告](https://unstop.com/hackathons/hacknova-national-level-innovation-and-technology-hackathon-bharat-academix-1863062) |
| [FrontierOR 运筹优化挑战赛](https://ourart.ai/hackathons/#event/frontieror-challenge-2027) | 黑客松 · 线上 | 2026-12-28 04:59 UTC | 2027-01-04 | [公告](https://frontieror-challenge.com/) |
| [Stellar Hacks: Full Orbit](https://ourart.ai/hackathons/#event/stellar-hacks-full-orbit-2026) | 黑客松 · 线上 | 2026-12-29 | 2026-12-14 | [公告](https://www.risein.com/programs/stellar-hacks-full-orbit) |
| [Innerve 11.0](https://ourart.ai/hackathons/#event/innerve-11-0) | 黑客松 · 线下 · 浦那 · 印度 | 2026-12-30 | 2027-01-29 | [公告](https://innerve-11.devfolio.co/) · [来源](https://innerve-11.devfolio.co/schedule) |
| [逐梦吉林·智创未来创业大赛](https://ourart.ai/hackathons/#event/jilin-youth-2026) | 创业赛 · 混合 · 吉林省 · 中国 | 2026-12-31 | — | [公告](https://hrss.jl.gov.cn/gg/202612/t20261207_9757888.html) |
| [CCF 算法能力大赛 · 创业赛道第二轮](https://ourart.ai/hackathons/#event/ningbo-cacc-r2) | 创业赛 · 线上 | 2026-12-31 01:00 UTC | — | [公告](https://www.ccf.org.cn/Media_list/cacc/2026-11-16/949272.shtml) |
| [雾客松 WAKEATHON 2027 重庆站](https://ourart.ai/hackathons/#event/wukesong-2027) | 黑客松 · 线下 · 重庆 · 中国 | 2026-12-31 15:59 UTC | 2027-01-22 | [公告](https://lianpu.com/event/wuke-song-wakeathon-2027) |
| [IRIS 5 手语 AI 黑客松](https://ourart.ai/hackathons/#event/iris-5-sign-speak-hackathon-2026) | 黑客松 · 线上 | 2027-01-01 04:59 UTC | 2026-12-16 | [公告](https://www.sign-speak.com/hackathon) · [来源](https://www.sign-speak.com/hackathon/rules) |
| [HackOut\! 2027 科技向善黑客松](https://ourart.ai/hackathons/#event/hackout-2027) | 黑客松 · 线上 | 2027-01-01 05:00 UTC | 2027-01-01 | [公告](https://hackout-branchout.devpost.com/) |
| [Telegraph 黑客松第二季 · 第二阶段](https://ourart.ai/hackathons/#event/telegraph-hackathon-season-2-2026) | 黑客松 · 线上 | 2027-01-01 23:59 UTC | 2026-12-17 | [公告](https://anjoman.ai/dashboard/hackathon/season-2/part-2) · [来源](https://anjoman.ai/dashboard/hackathon) |
| [Serverpod Flutter Butler 应用挑战](https://ourart.ai/hackathons/#event/serverpod-flutter-butler) | 黑客松 · 线上 | — | 2025-12-09 | [公告](https://serverpod.devpost.com/) |
| [Google Gemini 3 Hackathon](https://ourart.ai/hackathons/#event/google-gemini-3) | 黑客松 · 线上 | — | 2025-12-17 | [公告](https://gemini3.devpost.com/) |
| [Commit To Change AI 智能体黑客松](https://ourart.ai/hackathons/#event/encode-commit-to-change) | 黑客松 · 线上 | — | 2026-01-13 | [公告](https://www.encodeclub.com/programmes/comet-resolution-v2-hackathon) |
| [Reddit Daily Games Hackathon](https://ourart.ai/hackathons/#event/reddit-daily-games) | 黑客松 · 线上 | — | 2026-01-15 | [公告](https://redditdailygames2026.devpost.com/) · [来源](https://redditdailygames2026.devpost.com/details/dates) |
| [Rebel in Paradise AI 智能体黑客松](https://ourart.ai/hackathons/#event/rebel-in-paradise) | 黑客松 · 混合 · 多地 | — | 2026-01-19 | [公告](https://mp.weixin.qq.com/s/d2Y7279fOX5BR0H-rxcsDw) |
| [DevStudio 2026 by Logitech](https://ourart.ai/hackathons/#event/logitech-devstudio-2026) | 黑客松 · 线上 | — | 2026-01-21 | [公告](https://devstudiologitech2026.devpost.com/) · [来源](https://devstudiologitech2026.devpost.com/details/dates) |
| [Elasticsearch Agent Builder Hackathon](https://ourart.ai/hackathons/#event/elasticsearch-agent-builder) | 黑客松 · 线上 | — | 2026-01-22 | [公告](https://elasticsearch.devpost.com/) · [来源](https://elasticsearch.devpost.com/details/dates) |
| [DigitalOcean Gradient AI Hackathon](https://ourart.ai/hackathons/#event/digitalocean-gradient) | 黑客松 · 线上 | — | 2026-01-28 | [公告](https://digitalocean.devpost.com/) · [来源](https://digitalocean.devpost.com/details/dates) |
| [ETHGlobal HackMoney 2026](https://ourart.ai/hackathons/#event/ethglobal-hackmoney-2026) | 黑客松 · 线上 | — | 2026-01-30 | [公告](https://ethglobal.com/events/hackmoney2026) |
| [MAL.LAB Launchpad S1](https://ourart.ai/hackathons/#event/launchpad-s1) | 黑客松 · 线下 · 上海 | — | 2026-01-30 | [公告](https://mp.weixin.qq.com/s/sqLDwIx5NUw2SCJRNlzA2w) |
| [Amazon Nova AI Hackathon](https://ourart.ai/hackathons/#event/amazon-nova) | 黑客松 · 线上 | — | 2026-02-02 | [公告](https://amazon-nova.devpost.com/) · [来源](https://amazon-nova.devpost.com/details/dates) |
| [Chainlink Convergence 黑客松](https://ourart.ai/hackathons/#event/chainlink-convergence) | 黑客松 · 线上 | — | 2026-02-06 | [公告](https://mp.weixin.qq.com/s/TmxMp6XHj_WBEfLQZCaqtw) |
| [Continual Learning Hackathon](https://ourart.ai/hackathons/#event/continual-learning) | 黑客松 · 线下 · 旧金山 | — | 2026-02-06 | [公告](https://luma.com/intercomai) |
| [Granola x Google DeepMind Hackathon](https://ourart.ai/hackathons/#event/granola-deepmind) | 黑客松 · 线下 · 伦敦 | — | 2026-02-07 | [公告](https://luma.com/granola-deepmind) |
| [「AI 终端新物种」京东 JoyInside 首届创新大赛](https://ourart.ai/hackathons/#event/jd-joyinside-ai-terminal-2026) | 黑客松 · 混合 · 宿迁 · 中国 | — | 2026-03-26 | [公告](https://docs.watcha.cn/post/jingdong-0326/) |
| [AI Builder Challenge 2026](https://ourart.ai/hackathons/#event/ai-builder-challenge-2026) | 黑客松 · 线上 | — | 2026-04-01 | [公告](https://www.aibuilderchallenge.bg/) |
| [第八届 MindSpore 量子计算黑客松](https://ourart.ai/hackathons/#event/mindspore-quantum-hackathon-8-2026) | 黑客松 · 线上 | — | 2026-04-24 | [公告](https://micos.genomics.cn/mindspore/) |
| [Sea × OpenAI Codex Hackathon](https://ourart.ai/hackathons/#event/sea-openai-codex-hackathon-sg-2026) | 黑客松 · 线下 · 新加坡 | — | 2026-06-06 | [公告](https://luma.com/kv0kks2a) |
| [UC Berkeley AI Hackathon 2026](https://ourart.ai/hackathons/#event/uc-berkeley-ai-hackathon-2026) | 黑客松 · 线下 · 伯克利 | — | 2026-06-20 | [公告](https://aihackberkeley.org/) |
| [Backblaze Generative Media Hackathon](https://ourart.ai/hackathons/#event/backblaze-generative-media) | 黑客松 · 线上 | — | 2026-06-22 | [公告](https://backblaze-generative-media.devpost.com/) · [来源](https://backblaze-generative-media.devpost.com/details/dates) |
| [DSH Hacks V2](https://ourart.ai/hackathons/#event/dsh-hacks-v2-2026) | 黑客松 · 线上 | — | 2026-06-24 | [公告](https://dsh-hacks-v2.devpost.com/) · [来源](https://dsh-hacks-v2.devpost.com/details/dates) |
| [LUMA Hackathon](https://ourart.ai/hackathons/#event/luma-hackathon-fall-2026) | 黑客松 · 线上 | — | 2026-06-26 | [公告](https://luma-hackathon-fall.devpost.com/) · [来源](https://luma-hackathon-fall.devpost.com/details/dates) |
| [Gemini AI Hackathon @ Google Japan](https://ourart.ai/hackathons/#event/gemini-ai-hackathon-google-japan-tokyo-2026) | 黑客松 · 线下 · 东京 | — | 2026-06-27 | [公告](https://luma.com/geminitokyo) |
| [CockroachDB × AWS 黑客松](https://ourart.ai/hackathons/#event/cockroachdb-aws) | 黑客松 · 线上 | — | 2026-06-30 | [公告](https://cockroachdb-ai.devpost.com/) · [来源](https://cockroachdb-ai.devpost.com/details/dates) |
| [Build with DataHub: The Agent Hackathon](https://ourart.ai/hackathons/#event/datahub-agent) | 黑客松 · 线上 | — | 2026-07-06 | [公告](https://datahub.devpost.com/) · [来源](https://datahub.devpost.com/details/dates) |
| [Global Innovation Build Challenge V2](https://ourart.ai/hackathons/#event/global-innovation-build-challenge-v2) | 黑客松 · 线上 | — | 2026-07-11 | [公告](https://gibc-v2.devpost.com/) · [来源](https://gibc-v2.devpost.com/details/dates) |
| [AMD AI DevMaster 黑客松](https://ourart.ai/hackathons/#event/amd-ai-devmaster) | 黑客松 · 线上 | — | 2026-07-15 | [公告](https://luma.com/amd-4dhi) |
| [AdventureX 2026 杭州站](https://ourart.ai/hackathons/#event/adventurex-2026) | 黑客松 · 线下 · 杭州 | — | 2026-07-22 | [公告](https://www.adventure-x.cn/en/) |
| [CALL-E: Your Code Is Calling](https://ourart.ai/hackathons/#event/call-e) | 黑客松 · 线上 | — | 2026-07-23 | [公告](https://call-e.devpost.com/) · [来源](https://call-e.devpost.com/details/dates) |
| [Agentic Cinema: The Blockbuster Hackathon](https://ourart.ai/hackathons/#event/agentic-cinema) | 黑客松 · 线上 | — | 2026-07-27 | [公告](https://agentic-cinema.devpost.com/) · [来源](https://agentic-cinema.devpost.com/details/dates) |
| [2026 Unity 中国开发挑战赛](https://ourart.ai/hackathons/#event/unity-china-dev-challenge-2026) | 黑客松 · 线上 | — | 2026-07-28 | [公告](https://unity.cn/ucdc2026) |
| [RevenueCat Shipaton 2026](https://ourart.ai/hackathons/#event/revenuecat-shipaton-2026) | 黑客松 · 线上 | — | 2026-07-31 | [公告](https://revenuecat-shipaton-2026.devpost.com/) · [来源](https://revenuecat-shipaton-2026.devpost.com/details/dates) |
| [知乎知学堂大模型挑战赛 · 复杂表格理解](https://ourart.ai/hackathons/#event/zhihu-tianchi-table-llm-challenge-2026) | 黑客松 · 线上 | — | 2026-08-07 | [公告](https://tianchi.aliyun.com/competition/entrance/532510/information) · [来源](https://tianchi.aliyun.com/competition/aillmList) |
| [Agents for Humans Hackathon](https://ourart.ai/hackathons/#event/agents-for-humans) | 黑客松 · 线上 | — | 2026-08-10 | [公告](https://agentsforhumans.devpost.com/) · [来源](https://agentsforhumans.devpost.com/details/dates) |
| [HackHarvard China Challenge 2026](https://ourart.ai/hackathons/#event/hackharvard-china-challenge-2026) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-08-21 | [公告](https://www.hhuh.io/china) |
| [Bittensor 全球子网黑客松](https://ourart.ai/hackathons/#event/bittensor-global-subnet-hackathon) | 黑客松 · 线上 | — | 2026-08-22 | [公告](https://www.hackquest.io/hackathons/Bittensor-Global-Subnet-Hackathon) |
| [CITY OS 产品型 CEO 黑客松](https://ourart.ai/hackathons/#event/city-os) | 黑客松 · 混合 · 待公布 · 中国 | — | 2026-08-24 | [公告](https://preview.aihuashen.com/cityos) |
| [The WebMCP Challenge](https://ourart.ai/hackathons/#event/webmcp-challenge-2026) | 黑客松 · 线上 | — | 2026-08-25 | [公告](https://webmcp.devpost.com/) · [来源](https://webmcp.devpost.com/details/dates) |
| [Nebius × NVIDIA Global AI Hackathon](https://ourart.ai/hackathons/#event/nebius-nvidia-global) | 黑客松 · 线上 | — | 2026-08-26 | [公告](https://nebiusglobalaihackathon.devpost.com/) · [来源](https://nebiusglobalaihackathon.devpost.com/details/dates) |
| [OpenCV AI Competition 2026](https://ourart.ai/hackathons/#event/opencv-ai-competition-2026) | 黑客松 · 线上 | — | 2026-08-26 | [公告](https://opencv26.devpost.com/) · [来源](https://opencv26.devpost.com/details/dates) |
| [VentureD Hackathon 2026](https://ourart.ai/hackathons/#event/ventured-vibe-coding-hackathon-2026) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-08-27 | [公告](https://venturedhackathon.com/) |
| [AI 造物黑客松·福州首站](https://ourart.ai/hackathons/#event/ai-zaowu-fuzhou) | 黑客松 · 线下 · 福州 · 中国 | — | 2026-08-28 | [公告](https://join.moneyai.top/) |
| [Build, Ship, Shape: Amazon Developer Hackathon](https://ourart.ai/hackathons/#event/amazon-developer-hackathon) | 黑客松 · 线上 | — | 2026-08-31 | [公告](https://amazonappdev2026.devpost.com/) · [来源](https://amazonappdev2026.devpost.com/details/dates) |
| [AMD AI 联赛](https://ourart.ai/hackathons/#event/amd-ai-league) | 黑客松 · 线上 | — | 2026-09-01 | [公告](https://lablab.ai/ai-hackathons/amd-lablab-ai-academy-challenge) · [来源](https://lablab.ai/) |
| [Monad Metropolis 全球黑客松](https://ourart.ai/hackathons/#event/monad-metropolis) | 黑客松 · 线上 | — | 2026-09-01 | [公告](https://hackathon.monad.xyz/) |
| [复客松·华润三九杯 AI 医疗健康黑客松](https://ourart.ai/hackathons/#event/fukesong-999) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-09-10 | [公告](https://watcha.cn/activities/activity-2ddYVxCvcrnMdwDr) |
| [Sime Darby Property 大学生黑客松 2026](https://ourart.ai/hackathons/#event/sime-darby-property-university-hackathon-2026) | 黑客松 · 混合 · 待公布 | — | 2026-09-11 | [公告](https://www.simedarbyproperty.com/universityhackathon/) |
| [CoreWeave Hacks: Agent Loops](https://ourart.ai/hackathons/#event/coreweave-agent-loops) | 黑客松 · 线下 · 旧金山 | — | 2026-09-12 | [公告](https://wandb.ai/site/resources/events/coreweave-hacks-agent-loops-hackathon-with-weights-biases-and-agi-house/) |
| [AWS CDS Agentic AI Partner Hackathon](https://ourart.ai/hackathons/#event/aws-cds-partner-2026) | 黑客松 · 线上 | — | 2026-09-14 | [公告](https://aws-cds-partner.devpost.com/) · [来源](https://aws-cds-partner.devpost.com/details/dates) |
| [OneAquaHealth IEEE 全球黑客松 2026](https://ourart.ai/hackathons/#event/oneaquahealth-ieee-hackathon-2026) | 黑客松 · 线上 | — | 2026-09-14 | [公告](https://oneaquahealth-ieee-hackathon.devpost.com/) · [来源](https://oneaquahealth-ieee-hackathon.devpost.com/details/dates) |
| [2026 深圳市第一届「深小应」应急安全 AI 创意大赛](https://ourart.ai/hackathons/#event/shenzhen-shenxiaoying-ai-2026) | 黑客松 · 线上 | — | 2026-09-15 | [公告](https://www.sz.gov.cn/cn/xxgk/zfxxgj/tzgg/content/post_12982521.html) |
| [鲸锐 AI 创作大赛](https://ourart.ai/hackathons/#event/jingrui-ai-creation-2026) | 黑客松 · 混合 · 北京 · 中国 | — | 2026-09-17 | [公告](https://jingrui-ai-competition.youku.com/) |
| [Hack the North 2026](https://ourart.ai/hackathons/#event/hack-the-north-2026) | 黑客松 · 线下 · 滑铁卢 | — | 2026-09-18 | [公告](https://hackthenorth.com/) |
| [MLAI Hackathon 2026](https://ourart.ai/hackathons/#event/mlai-hackathon-2026) | 黑客松 · 线上 | — | 2026-09-19 | [公告](https://mlai-hackathon.devpost.com/) · [来源](https://mlai-hackathon.devpost.com/details/dates) |
| [SVYCA 青年地球黑客松 2026](https://ourart.ai/hackathons/#event/svyca-y4e-hackathon-2026) | 黑客松 · 混合 · 斯坦福 | — | 2026-09-20 | [公告](https://svycay4e.devpost.com/) · [来源](https://svycay4e.devpost.com/details/dates) |
| [LibTV × 王者荣耀「王者无界剧场计划」AI 短片大赛](https://ourart.ai/hackathons/#event/libtv-honor-of-kings-ai-theater-2026) | 黑客松 · 线上 | — | 2026-09-21 | [公告](https://www.liblib.tv/activity/62) |
| [Build With AI: Basics](https://ourart.ai/hackathons/#event/build-with-ai-basics-2026) | 黑客松 · 线上 | — | 2026-09-22 | [公告](https://learn-ai-basics.devpost.com/) · [来源](https://learn-ai-basics.devpost.com/details/dates) |
| [Meta VR Start 开发者大赛 2026](https://ourart.ai/hackathons/#event/meta-vr-start-developer-competition-2026) | 黑客松 · 线上 | — | 2026-09-24 | [公告](https://start-developer-competition-26.devpost.com/) · [来源](https://start-developer-competition-26.devpost.com/details/dates) |
| [Team1 Avalanche Builder Launchpad 线上黑客松](https://ourart.ai/hackathons/#event/team1-avalanche-builder-launchpad-2026) | 黑客松 · 线上 | — | 2026-09-24 | [公告](https://luma.com/umdyirg3) |
| [Jāgriti Hacks](https://ourart.ai/hackathons/#event/jagriti-hacks-2026) | 黑客松 · 线上 | — | 2026-09-26 | [公告](https://jagriti-hacks1.devpost.com/) · [来源](https://jagriti-hacks1.devpost.com/details/dates) |
| [EurekaDev 2026](https://ourart.ai/hackathons/#event/eurekadev-2026) | 黑客松 · 线上 | — | 2026-09-27 | [公告](https://eurekadev.devpost.com/) · [来源](https://eurekadev.devpost.com/details/dates) |
| [Ship it Sunday #013 · Jev 主题黑客松](https://ourart.ai/hackathons/#event/jev-ship-it-sunday) | 黑客松 · 线下 · 上海 | — | 2026-09-27 | [公告](https://luma.com/eau9plgf) |
| [Xylem 全球学生创新挑战赛 2026](https://ourart.ai/hackathons/#event/xylem-global-student-innovation-challenge-2026) | 黑客松 · 线上 | — | 2026-09-28 | [公告](https://xyleminnovationchallenge.bemyapp.com/) |
| [YouCam API 黑客松](https://ourart.ai/hackathons/#event/youcam-api-hackathon-2026) | 黑客松 · 线上 | — | 2026-09-29 | [公告](https://youcam-api-skin-ai-ecommerce.devpost.com/) · [来源](https://youcam-api-skin-ai-ecommerce.devpost.com/details/dates) |
| [Multimodal AI Hackathon 2026](https://ourart.ai/hackathons/#event/multimodal-ai-hackathon-2026) | 黑客松 · 线上 | — | 2026-09-30 | [公告](https://multimodal-ai-hackathon-2026-7.devpost.com/) · [来源](https://multimodal-ai-hackathon-2026-7.devpost.com/details/dates) |
| [Qloo Agentic 黑客松 2026](https://ourart.ai/hackathons/#event/qloo-agentic-hackathon-2026) | 黑客松 · 线上 | — | 2026-09-30 | [公告](https://qloo.devpost.com/) · [来源](https://qloo.devpost.com/details/dates) |
| [Crypto World's Fair 黑客松 2026](https://ourart.ai/hackathons/#event/crypto-worlds-fair-2026) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://colosseum.com/worldsfair) |
| [ForgeHacks Online 2026](https://ourart.ai/hackathons/#event/forgehacks-online-2026) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://forgehacks-2026.devpost.com/) · [来源](https://forgehacks-2026.devpost.com/details/dates) |
| [HackFW: MADE Challenge](https://ourart.ai/hackathons/#event/hackfw-made-challenge-2026) | 黑客松 · 线下 · 沃思堡 | — | 2026-10-01 | [公告](https://hackfw.devpost.com/) · [来源](https://hackfw.devpost.com/details/dates) |
| [回响·48H 青年创造营](https://ourart.ai/hackathons/#event/huixiang-48h) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-10-01 | [公告](https://mp.weixin.qq.com/s/7Qt8Omxy2c0Xjo8PCixmRA) |
| [Hyperbloom October UI/UX 与网页设计黑客松](https://ourart.ai/hackathons/#event/hyperbloom-october-2026) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://hyperbloom-october.devpost.com/) · [来源](https://hyperbloom-october.devpost.com/details/dates) |
| [Mergetober × Cognee](https://ourart.ai/hackathons/#event/mergetober-cognee-2026) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://www.wemakedevs.org/hackathons/mergetober) |
| [PayPal AI Hackathon 2026](https://ourart.ai/hackathons/#event/paypal-ai-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-01 | [公告](https://paypalaihackathon.devpost.com/) · [来源](https://paypalaihackathon.devpost.com/details/dates) |
| [Hack-Nation 第 7 届全球 AI 黑客松](https://ourart.ai/hackathons/#event/hack-nation-7th-global-ai-hackathon) | 黑客松 · 混合 · 波士顿 | — | 2026-10-03 | [公告](https://luma.com/z3za7zow) |
| [MHacks 2026](https://ourart.ai/hackathons/#event/mhacks-2026) | 黑客松 · 线下 · 安娜堡 | — | 2026-10-03 | [公告](https://www.mhacks.org/) |
| [The Multiplayer Coding Hackathon](https://ourart.ai/hackathons/#event/multiplayer-coding-hackathon) | 黑客松 · 线下 · 旧金山 | — | 2026-10-03 | [公告](https://luma.com/hacs1uig) |
| [IEEE ClimateChain 全球黑客松](https://ourart.ai/hackathons/#event/ieee-climatechain-global-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-05 | [公告](https://ieee-climatechain-hack.devpost.com/) · [来源](https://ieee-climatechain-hack.devpost.com/details/dates) |
| [Life After Code](https://ourart.ai/hackathons/#event/life-after-code-2026) | 黑客松 · 线上 | — | 2026-10-05 | [公告](https://gitlab-transcend.devpost.com/) · [来源](https://gitlab-transcend.devpost.com/details/dates) |
| [Solana Mini Hacker House 新加坡](https://ourart.ai/hackathons/#event/solana-mini-hacker-house-sg) | 黑客松 · 线下 · 新加坡 | — | 2026-10-05 | [公告](https://luma.com/dpdxyo2d) |
| [Agents on Open Rails 黑客松](https://ourart.ai/hackathons/#event/celo-agents-on-open-rails-2026) | 黑客松 · 线上 | — | 2026-10-06 | [公告](https://www.loops.house/agents-on-open-rails) |
| [Hacktoberfest 开源 AI 挑战赛第 1 周](https://ourart.ai/hackathons/#event/hacktoberfest-open-source-ai-week1-2026) | 黑客松 · 线上 | — | 2026-10-06 | [公告](https://dev.to/devteam/join-the-hacktoberfest-open-source-ai-challenge-week-1-touch-grass-2450-in-prizes-across-17-4pom) |
| [TOKEN2049 Origins Hackathon 2026](https://ourart.ai/hackathons/#event/token2049-origins-hackathon-2026) | 黑客松 · 线下 · 新加坡 | — | 2026-10-06 | [公告](https://token2049.com/singapore/2049-origins) |
| [Build an Agent 旧金山黑客松](https://ourart.ai/hackathons/#event/build-an-agent-hackathon-2026) | 黑客松 · 混合 · 旧金山 | — | 2026-10-07 | [公告](https://luma.com/b54ojqhl) |
| [Caribbean AI Summit 黑客松 2026](https://ourart.ai/hackathons/#event/caribbean-ai-summit-hackathon-2026) | 黑客松 · 线下 · 待公布 | — | 2026-10-08 | [公告](https://caribbean-ai-summit-hackathon.devpost.com/) · [来源](https://caribbean-ai-summit-hackathon.devpost.com/details/dates) |
| [Banana Hacks 2026](https://ourart.ai/hackathons/#event/banana-hacks-2026) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://banana-hacks-1111.devpost.com/) · [来源](https://banana-hacks-1111.devpost.com/details/dates) |
| [Geek Room Global AI Hackathon](https://ourart.ai/hackathons/#event/geek-room-global-ai-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://www.geekroom.co.in/event/global-ai-hackathon) |
| [Hacklanta '26](https://ourart.ai/hackathons/#event/hacklanta-2026) | 黑客松 · 线下 · 亚特兰大 | — | 2026-10-09 | [公告](https://hacklanta.dev/) |
| [Hacks for Humanity 2026](https://ourart.ai/hackathons/#event/hacks-for-humanity-2026) | 黑客松 · 线下 · 坦佩 | — | 2026-10-09 | [公告](https://hacks-for-humanity-2026.devpost.com/) · [来源](https://hacks-for-humanity-2026.devpost.com/details/dates) |
| [麦当劳程序员创意开发大赛](https://ourart.ai/hackathons/#event/mcd-developer-innovation-challenge-2026) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://github.com/M-China/mcd-developer-innovation-challenge) |
| [MLH 全球黑客周 · Hacktoberfest](https://ourart.ai/hackathons/#event/mlh-global-hack-week-hacktoberfest-2026) | 黑客松 · 线上 | — | 2026-10-09 | [公告](https://ghw.mlh.com/events/open-source) |
| [Solar mini Hacker House 深圳站](https://ourart.ai/hackathons/#event/solar-hacker-house-shenzhen) | 黑客松 · 线下 · 深圳 | — | 2026-10-09 | [公告](https://luma.com/673y4m0q) |
| [EvoHacks 2026](https://ourart.ai/hackathons/#event/evohacks-2026) | 黑客松 · 线上 | — | 2026-10-10 | [公告](https://evohackathon2026.devpost.com/) · [来源](https://evohackathon2026.devpost.com/details/dates) |
| [HackUCD x Stripe](https://ourart.ai/hackathons/#event/hackucd-x-stripe-2026) | 黑客松 · 线下 · 待公布 | — | 2026-10-10 | [公告](https://hackucd.devpost.com/) · [来源](https://hackucd.devpost.com/details/dates) |
| [InfiniSynapse Vibe Coding Hackathon 2026](https://ourart.ai/hackathons/#event/infinisynapse-vibe-coding-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-10 | [公告](https://infinisynapse.com/en/hackathon/2026) |
| [PalmettoHacks 2026](https://ourart.ai/hackathons/#event/palmettohacks-2026) | 黑客松 · 线下 · 待公布 | — | 2026-10-10 | [公告](https://palmettohacks.com/) |
| [STORY101 LAB &#124; AI Storytelling Challenge](https://ourart.ai/hackathons/#event/story101-lab-ai-storytelling-challenge-2026) | 黑客松 · 线下 · 森尼维尔 | — | 2026-10-10 | [公告](https://luma.com/STORY101LAB) |
| [Young Worldor 一日黑客松](https://ourart.ai/hackathons/#event/young-worldor) | 黑客松 · 线下 · 沈阳 · 中国 | — | 2026-10-11 | [公告](https://mp.weixin.qq.com/s/DwWrgI8u_oFVSnZ1lIkEJw) |
| [Black Code Collective Hacktoberfest](https://ourart.ai/hackathons/#event/black-code-collective-hacktoberfest-2026) | 黑客松 · 线下 · 华盛顿 | — | 2026-10-12 | [公告](https://bcc-hacktoberfest.devpost.com/) · [来源](https://bcc-hacktoberfest.devpost.com/details/dates) |
| [2026 CityGov Hackathon Challenge](https://ourart.ai/hackathons/#event/citygov-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-12 | [公告](https://www.citygov.com/hackathon) |
| [NTU x ST Engineering Hackathon](https://ourart.ai/hackathons/#event/ntu-x-st-engineering-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-12 | [公告](https://ntu-x-st-engineering-hackathon.devpost.com/) · [来源](https://ntu-x-st-engineering-hackathon.devpost.com/details/dates) |
| [Graph Hacks: Context for AI Agents](https://ourart.ai/hackathons/#event/graph-hacks-falkordb-2026) | 黑客松 · 线上 | — | 2026-10-15 | [公告](https://www.wemakedevs.org/hackathons/falkordb) |
| [MEME.ZKWASM() 黑客松](https://ourart.ai/hackathons/#event/meme-zkwasm-hackathon-2026) | 黑客松 · 混合 · 曼谷 | — | 2026-10-15 | [公告](https://build.bewater.pro/en/campaigns/wK6i-MEMEZKWASM-Hackathon) |
| [MineArena 1.0](https://ourart.ai/hackathons/#event/minearena-1-0-2026) | 黑客松 · 线上 | — | 2026-10-15 | [公告](https://minearena-1-0.devpost.com/) · [来源](https://minearena-1-0.devpost.com/details/dates) |
| [Black Forest Hackathon 2026 · Smart Automation](https://ourart.ai/hackathons/#event/black-forest-hackathon-smart-automation-2026) | 黑客松 · 线下 · 奥芬堡 | — | 2026-10-16 | [公告](https://www.blackforesthackathon.de/smartxautomation-2026/) |
| [Daytona HackSprint × Arize AI](https://ourart.ai/hackathons/#event/daytona-hacksprint-nyc-2026) | 黑客松 · 线下 · 纽约 | — | 2026-10-16 | [公告](https://luma.com/hacksprint-nyc) |
| [Dual-Use 黑客松](https://ourart.ai/hackathons/#event/dual-use-hackathon-usc-2026) | 黑客松 · 线下 · 洛杉矶 | — | 2026-10-16 | [公告](https://partiful.com/e/KIbFeMFfXAYA0RI0UjUR) |
| [HackHarvard 2026](https://ourart.ai/hackathons/#event/hackharvard-2026) | 黑客松 · 线下 · 剑桥 | — | 2026-10-16 | [公告](https://hackharvard.io/) |
| [HackWithAditya 2026](https://ourart.ai/hackathons/#event/hackwithaditya-2026) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://hackwithaditya.devpost.com/) · [来源](https://hackwithaditya.devpost.com/details/dates) |
| [Neighborhood Hacks 2026](https://ourart.ai/hackathons/#event/neighborhood-hacks-2026) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://neighborhood-hacks-2026.devpost.com/) · [来源](https://neighborhood-hacks-2026.devpost.com/details/dates) |
| [QHack 2026 量子编程锦标赛](https://ourart.ai/hackathons/#event/qhack-2026) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://qhack.ai/) |
| [SwampHacks XII](https://ourart.ai/hackathons/#event/swamphacks-xii-2026) | 黑客松 · 线下 · 盖恩斯维尔 | — | 2026-10-16 | [公告](https://swamphacks-xii.devpost.com/) · [来源](https://swamphacks-xii.devpost.com/details/dates) |
| [X Layer × TapeOut Accelerate 黑客松](https://ourart.ai/hackathons/#event/x-layer-tapeout-accelerate-2026) | 黑客松 · 线上 | — | 2026-10-16 | [公告](https://web3.okx.com/xlayer/build-x-series) |
| [Blank Page: Find Your First Yes](https://ourart.ai/hackathons/#event/blank-page-hackathon-2026) | 黑客松 · 线下 · 剑桥 | — | 2026-10-17 | [公告](https://blankpage.devpost.com/) · [来源](https://blankpage.devpost.com/details/dates) |
| [BNB Builder Hack: Kuala Lumpur](https://ourart.ai/hackathons/#event/bnb-builder-hack-kuala-lumpur-2026) | 黑客松 · 线下 · 吉隆坡 | — | 2026-10-17 | [公告](https://luma.com/ldp3i5kn) |
| [CreateOS × Stripe「Build Agents That Run Code」黑客松](https://ourart.ai/hackathons/#event/createos-stripe-build-agents-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-17 | [公告](https://createos.sh/hackathon) |
| [DubHacks 2026](https://ourart.ai/hackathons/#event/dubhacks-2026) | 黑客松 · 线下 · 西雅图 | — | 2026-10-17 | [公告](https://dh26.dubhacks.co/) |
| [HERHACK 2026](https://ourart.ai/hackathons/#event/herhack-2026) | 黑客松 · 线上 | — | 2026-10-17 | [公告](https://herhack.devpost.com/) · [来源](https://herhack.devpost.com/details/dates) |
| [HuskyHack 2026](https://ourart.ai/hackathons/#event/huskyhack-2026) | 黑客松 · 线下 · 塔科马 | — | 2026-10-17 | [公告](https://huskyhack2026.devpost.com/) · [来源](https://huskyhack2026.devpost.com/details/dates) |
| [IBM Z Datathon 2026](https://ourart.ai/hackathons/#event/ibm-z-datathon-2026) | 黑客松 · 混合 · 待公布 | — | 2026-10-17 | [公告](https://www.starhacks.org/ibm-z-datathon-2026) |
| [LA Hacks AI Hackathon 2026](https://ourart.ai/hackathons/#event/la-hacks-ai-hackathon-2026) | 黑客松 · 线下 · 洛杉矶 | — | 2026-10-17 | [公告](https://ai.lahacks.com/) |
| [Monad Blitz V3 上海](https://ourart.ai/hackathons/#event/monad-blitz-shanghai) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-10-17 | [公告](https://luma.com/2a2bc5hy) |
| [The Recursive Agents Hackathon](https://ourart.ai/hackathons/#event/recursive-agents-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-10-17 | [公告](https://cerebralvalley.ai/e/crusoe-recursive-agents-hackathon) |
| [Technica 2026](https://ourart.ai/hackathons/#event/technica-2026) | 黑客松 · 混合 · 大学公园 | — | 2026-10-17 | [公告](https://gotechnica.org/) |
| [Appwrite Databases 黑客松](https://ourart.ai/hackathons/#event/appwrite-databases-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-19 | [公告](https://hackathon.appwrite.io/) |
| [群核科技 Aholo 全球 3D AI 黑客松](https://ourart.ai/hackathons/#event/manycore-aholo-global-3d-ai-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-19 | [公告](https://www.aholo.ai/hackathon) |
| [SDC Hackathon 2026](https://ourart.ai/hackathons/#event/sdc-hackathon-2026) | 黑客松 · 混合 · 雪邦 | — | 2026-10-19 | [公告](https://sdchack.my/) |
| [「单人成军·智创高新」首届 OPC 创新应用挑战赛](https://ourart.ai/hackathons/#event/tianjin-binhai-opc-innovation-challenge-2026) | OPC · 混合 · 天津 · 中国 | — | 2026-10-19 | [公告](https://www.opczone.cn/events/dan-ren-cheng-jun-zhi-chuang-gao-xin-shou-jie-opc-chuang-xin) |
| [AI Startup Challenge Hackathon](https://ourart.ai/hackathons/#event/ai-startup-challenge-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-10-20 | [公告](https://luma.com/0oww46mm) |
| [Arbiter Hacks V1](https://ourart.ai/hackathons/#event/arbiter-hacks-v1-2026) | 黑客松 · 线上 | — | 2026-10-20 | [公告](https://arbiter-hacks-v1.devpost.com/) · [来源](https://arbiter-hacks-v1.devpost.com/details/dates) |
| [中国独立游戏节 · 零代码 AI 游戏创作大赛](https://ourart.ai/hackathons/#event/lingzhu-china-indie-game-festival-2026) | 黑客松 · 线上 | — | 2026-10-20 | [公告](https://www.lzhu.cn/activity/2026/china-good-game/index.html) |
| [Total Recall 黑客松](https://ourart.ai/hackathons/#event/walrus-tatum-total-recall-2026) | 黑客松 · 线上 | — | 2026-10-20 | [公告](https://tatum.io/hackathon/total-recall) |
| [Emmy Hackathon 2026](https://ourart.ai/hackathons/#event/emmy-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-21 | [公告](https://riftstack.ai/hackathon) |
| [山海坞·大湾区 72 小时 AI × 硬件创客松](https://ourart.ai/hackathons/#event/shanhaiwoo-gba-ai-hardware-hackathon-2026) | 黑客松 · 线下 · 深圳 · 中国 | — | 2026-10-21 | [公告](https://luma.com/47rm8enp) |
| [Open Agent Hackathon 2026](https://ourart.ai/hackathons/#event/open-agent-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-22 | [公告](https://hackathon.genai.works/event/open-agent-hackathon-2026) |
| [亚马逊 Amazon Ring Appstore 挑战赛 2026](https://ourart.ai/hackathons/#event/ring-appstore-challenge-2026) | 黑客松 · 混合 · 霍桑 | — | 2026-10-22 | [公告](https://blog.ring.com/products-innovation/ring-appstore-challenge-2026/) |
| [UGREEN Hackathon 2026 on AI NAS](https://ourart.ai/hackathons/#event/ugreen-ai-nas-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-22 | [公告](https://ugreenhackathon.devpost.com/) · [来源](https://ugreenhackathon.devpost.com/details/dates) |
| [AI Collusion Research Sprint](https://ourart.ai/hackathons/#event/apart-ai-collusion-research-sprint-2026) | 黑客松 · 混合 · 多地 | — | 2026-10-23 | [公告](https://apartresearch.com/sprints/ai-collusion-research-sprint-2026-10-23-to-2026-10-25) |
| [Codex x TwitchCon Hackathon](https://ourart.ai/hackathons/#event/codex-twitchcon-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-23 | [公告](https://twitchcon-codex.devpost.com/) · [来源](https://twitchcon-codex.devpost.com/details/dates) |
| [Gator Hack V · AI Days 2026](https://ourart.ai/hackathons/#event/gator-hack-v-2026) | 黑客松 · 线上 | — | 2026-10-23 | [公告](https://gatorhack2026.devpost.com/) · [来源](https://gatorhack2026.devpost.com/details/dates) |
| [HarborHack 2026](https://ourart.ai/hackathons/#event/harborhack-2026) | 黑客松 · 线下 · 查尔斯顿 | — | 2026-10-23 | [公告](https://harborhack-2026.devpost.com/) · [来源](https://harborhack-2026.devpost.com/details/dates) |
| [Ambition for Korea 2026](https://ourart.ai/hackathons/#event/ambition-for-korea-2026) | 黑客松 · 线下 · 首尔 | — | 2026-10-24 | [公告](https://bloomworld.ai/community/en/ambition/) |
| [Decode &amp; Detect: The XRPL AI Hack](https://ourart.ai/hackathons/#event/decode-detect-xrpl-ai-hack-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-10-24 | [公告](https://luma.com/71nckopa) |
| [DS+X Hackathon 2026](https://ourart.ai/hackathons/#event/ds-x-hackathon-2026) | 黑客松 · 线下 · 波士顿 | — | 2026-10-24 | [公告](https://ds-x-hackathon-2026.devpost.com/) · [来源](https://ds-x-hackathon-2026.devpost.com/details/dates) |
| [ETH Shenzhen 2026 黑客松](https://ourart.ai/hackathons/#event/eth-shenzhen-2026) | 黑客松 · 线下 · 深圳 · 中国 | — | 2026-10-24 | [公告](https://luma.com/7ggxnhbh) |
| [Hack for Social Impact 2026](https://ourart.ai/hackathons/#event/hack-for-social-impact-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-10-24 | [公告](https://luma.com/59t8euck) |
| [HackPSU 2026 秋季黑客松](https://ourart.ai/hackathons/#event/hackpsu-fall-2026) | 黑客松 · 线下 · State College | — | 2026-10-24 | [公告](https://hackpsu-fall-2026.devpost.com/) · [来源](https://hackpsu-fall-2026.devpost.com/details/dates) |
| [Local Align #3 — AI × GTM 增长黑客松](https://ourart.ai/hackathons/#event/local-align-3-ai-gtm-hackathon) | 黑客松 · 线下 · 圣克拉拉 | — | 2026-10-24 | [公告](https://luma.com/bo69pa9j) |
| [OxHack 2026](https://ourart.ai/hackathons/#event/oxhack) | 黑客松 · 线下 · 牛津 | — | 2026-10-24 | [公告](https://26.oxhack.net/) |
| [AI &amp; Fintech XRPL Hackathon 纽约](https://ourart.ai/hackathons/#event/xrpl-ai-fintech-hackathon) | 黑客松 · 线下 · 纽约 | — | 2026-10-24 | [公告](https://luma.com/xrpl-hackathon-nyc) |
| [Gemini 4 Argon SF Hackathon](https://ourart.ai/hackathons/#event/gemini-4-argon-sf-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-10-25 | [公告](https://cerebralvalley.ai/e/gemini-4-argon-sf) |
| [HackMeridian 2026](https://ourart.ai/hackathons/#event/hackmeridian-2026) | 黑客松 · 线下 · 里斯本 | — | 2026-10-25 | [公告](https://www.hackmeridian.com/) |
| [APU 云创新黑客松 2026](https://ourart.ai/hackathons/#event/apu-cloud-innovation-hackathon-2026) | 黑客松 · 线下 · 吉隆坡 | — | 2026-10-26 | [公告](https://apu-cloud-innovation-hackathon.gdgocapu.com/) |
| [Dakar Bitcoin Hack by BTrust](https://ourart.ai/hackathons/#event/dakar-bitcoin-hack-2026) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://dakar-bitcoin-hack-2026.devpost.com/) · [来源](https://dakar-bitcoin-hack-2026.devpost.com/details/dates) |
| [DataNova 2026 Global Data-thon](https://ourart.ai/hackathons/#event/datanova-2026-global-data-thon) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://datanova-2026-global-data-thon.devpost.com/) · [来源](https://datanova-2026-global-data-thon.devpost.com/details/dates) |
| [Google Mumbai Data Challenge](https://ourart.ai/hackathons/#event/google-mumbai-data-challenge-2026) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://zindi.world/competitions/google-mumbai-data-challenge) |
| [Meta Global AI Developer Hackathon](https://ourart.ai/hackathons/#event/meta-global-ai-developer-hackathon) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://dev.meta.ai/events/global-hackathon) |
| [Symfony AI &amp; MCP 黑客松](https://ourart.ai/hackathons/#event/symfony-ai-mcp-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-26 | [公告](https://symfony.com/hackathon) |
| [Agent-Native 黑客松](https://ourart.ai/hackathons/#event/agent-native-hackathon-builderio-2026) | 黑客松 · 线上 | — | 2026-10-27 | [公告](https://www.builder.io/hackathon) |
| [Codegeist 2026](https://ourart.ai/hackathons/#event/gtm-737e0e335e74cc) | 黑客松 · 线上 | — | 2026-10-27 | [公告](https://codegeist2026.devpost.com/) · [来源](https://codegeist2026.devpost.com/details/dates) |
| [Hacker House Goa 2026](https://ourart.ai/hackathons/#event/hacker-house-goa-2026) | 黑客松 · 线下 · 果阿 | — | 2026-10-28 | [公告](https://hacker-house-goa-2026.devfolio.co/) |
| [ODSC × Nebius 黑客松](https://ourart.ai/hackathons/#event/odsc-nebius-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-28 | [公告](https://hackathon.odsc.ai/event) |
| [NextGen Hackathon 2026](https://ourart.ai/hackathons/#event/nextgen-hackathon-2026) | 黑客松 · 线下 · 卡拉布拉吉 | — | 2026-10-29 | [公告](https://www.t-hub.co/nextgen-hackathon-aic-t-hub-x-shetty-institute-of-technology) |
| [Kiroween 万圣节黑客松](https://ourart.ai/hackathons/#event/kiroween-2026) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://kiroween.devpost.com/) · [来源](https://kiroween.devpost.com/details/dates) |
| [micro1 Eval Hackathon](https://ourart.ai/hackathons/#event/micro1-eval-hackathon-2026) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://www.hackerrank.com/event/micro1-eval-hackathon) |
| [Speed Demon 2026](https://ourart.ai/hackathons/#event/speed-demon-2026) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://speeddemon.dev/) |
| [STEMergent Hacks 2026](https://ourart.ai/hackathons/#event/stemergent-hacks-2026) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://stemergent-hacks.devpost.com/) · [来源](https://stemergent-hacks.devpost.com/details/dates) |
| [TUM Blockchain &amp; AI Hackathon](https://ourart.ai/hackathons/#event/tum-blockchain-ai-hackathon-2026) | 黑客松 · 线下 · 慕尼黑 | — | 2026-10-30 | [公告](https://tum.devfolio.co/) |
| [VibeHacks #06：Vibe Coding for 3D 游戏世界](https://ourart.ai/hackathons/#event/vibehacks-06-3d-game-shanghai-2026) | 黑客松 · 线上 | — | 2026-10-30 | [公告](https://vibecafe.ai/hacks/6) |
| [hackCBS 9.0](https://ourart.ai/hackathons/#event/hackcbs-9-0) | 黑客松 · 线下 · 新德里 | — | 2026-10-31 | [公告](https://hackcbs.tech/) |
| [Make-A-Ton 9.0](https://ourart.ai/hackathons/#event/make-a-ton-9-0) | 黑客松 · 混合 · 待公布 | — | 2026-10-31 | [公告](https://www.makeaton.in/) |
| [STRANGER BUILDS 万圣节黑客松](https://ourart.ai/hackathons/#event/stranger-builds-halloween-hackathon-2026) | 黑客松 · 混合 · 旧金山 | — | 2026-10-31 | [公告](https://luma.com/strangerbuilds) |
| [GenHacks](https://ourart.ai/hackathons/#event/genhacks-2026) | 黑客松 · 线上 | — | 2026-11-01 | [公告](https://genhacks-open.devpost.com/) |
| [LarpHacks](https://ourart.ai/hackathons/#event/larphacks) | 黑客松 · 线下 · 多伦多 | — | 2026-11-01 | [公告](https://larphacks.devpost.com/) · [来源](https://larphacks.devpost.com/details/dates) |
| [Lexsi AI Safety and Alignment Hackathon](https://ourart.ai/hackathons/#event/lexsi-ai-safety-alignment-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-01 | [公告](https://hackathon.lexsi.ai/) |
| [NEAR HACKATHON 2026](https://ourart.ai/hackathons/#event/near-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-01 | [公告](https://nearhackathon.com/) |
| [Redhawk Builds 2026](https://ourart.ai/hackathons/#event/redhawk-builds-2026) | 黑客松 · 线下 · 牛津 | — | 2026-11-01 | [公告](https://redhawk-builds-2026.devpost.com/) · [来源](https://redhawk-builds-2026.devpost.com/details/dates) |
| [AI Builders Challenge 北美版 2026](https://ourart.ai/hackathons/#event/ai-builders-challenge-north-america-2026) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://aibuilderschallenge-na.bemyapp.com/) |
| [首届 AI × 音乐视觉黑客松](https://ourart.ai/hackathons/#event/ai-music-visual-hackathon-2026) | 黑客松 · 混合 · 北京 · 中国 | — | 2026-11-02 | [公告](https://events.waytoagi.com/events/e_6c03ce7c53) |
| [AWS MSP AI Hackathon](https://ourart.ai/hackathons/#event/aws-msp-ai-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://aws-agentic-msp.devpost.com/) · [来源](https://aws-agentic-msp.devpost.com/details/dates) |
| [Built with Claude: Japan 2026](https://ourart.ai/hackathons/#event/built-with-claude-japan-2026) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://cerebralvalley.ai/e/built-with-claude-japan2026) |
| [Concordium Trusted Agents Hackathon](https://ourart.ai/hackathons/#event/concordium-trusted-agents-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://www.concordium.com/article/concordium-trusted-agents-hackathon-encode-club) |
| [EthnoHack 2026](https://ourart.ai/hackathons/#event/ethnohack-2026) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://ethnohack2026.devpost.com/) |
| [Fireworks: Deploy Buildathon](https://ourart.ai/hackathons/#event/fireworks-deploy-buildathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-02 | [公告](https://luma.com/fireworks-8kmc) |
| [HackCamp 2026](https://ourart.ai/hackathons/#event/hackcamp-2026) | 黑客松 · 线下 · 温哥华 | — | 2026-11-02 | [公告](https://hackcamp.nwplus.io/) |
| [Machine-Checked Devcon Week](https://ourart.ai/hackathons/#event/machine-checked-devcon-week-2026) | 黑客松 · 线上 | — | 2026-11-02 | [公告](https://invisible.garden/machine-checked-devcon) |
| [MAKE ME MONEY 黑客松 2026](https://ourart.ai/hackathons/#event/make-me-money-shipyard-2026) | 黑客松 · 混合 · 伦敦 | — | 2026-11-02 | [公告](https://shipyard.london/hackathon) |
| [Build with Cloudflare Stockholm](https://ourart.ai/hackathons/#event/build-with-cloudflare-stockholm-2026) | 黑客松 · 线下 · 斯德哥尔摩 | — | 2026-11-03 | [公告](https://fieldmarketing.www.cloudflare.com/buildwithcloudflarestockholm?i=) |
| [Dabao Open Hardware Hackathon](https://ourart.ai/hackathons/#event/dabao-open-hardware-hackathon-2026) | 黑客松 · 混合 · 孟买 | — | 2026-11-03 | [公告](https://luma.com/qivci0a6) |
| [AI Agents for Founders Challenge](https://ourart.ai/hackathons/#event/ai-agents-founders-hetic-2026) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://ai-agents-founders-hetic-26.devpost.com/) · [来源](https://ai-agents-founders-hetic-26.devpost.com/details/dates) |
| [AI for Medicine 全球学生线上黑客松](https://ourart.ai/hackathons/#event/ai-for-medicine-student-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://ai-for-medicine.devpost.com/) · [来源](https://ai-for-medicine.devpost.com/details/dates) |
| [Flip the Switch Hackathon](https://ourart.ai/hackathons/#event/flip-the-switch-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://wemakedevs.org/hackathons/switch) |
| [Build Before Q-Day：QoreChain Developer Fest](https://ourart.ai/hackathons/#event/qorechain-build-before-q-day-2026) | 黑客松 · 线上 | — | 2026-11-04 | [公告](https://build.qorechain.io/) |
| [Supabase × Sodabase × BuilderBase 纽约黑客松](https://ourart.ai/hackathons/#event/supabase-soda-nyc-hackathon-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-04 | [公告](https://luma.com/supabase-soda-nyc) |
| [AI OpenBuild](https://ourart.ai/hackathons/#event/ai-openbuild-2026) | 黑客松 · 线上 | — | 2026-11-05 | [公告](https://ai-openbuild.devpost.com/) · [来源](https://ai-openbuild.devpost.com/details/dates) |
| [DevFest GDGoC Japan Hackathon 2026](https://ourart.ai/hackathons/#event/devfest-gdgoc-japan-hackathon-2026) | 黑客松 · 混合 · 东京 | — | 2026-11-05 | [公告](https://df-hack26.gdgs.jp/en) |
| [ETHGlobal Mumbai 2026](https://ourart.ai/hackathons/#event/ethglobal-mumbai-2026) | 黑客松 · 线下 · 孟买 | — | 2026-11-05 | [公告](https://ethglobal.com/events/mumbai) |
| [Hack the Audience 创作者黑客松](https://ourart.ai/hackathons/#event/hack-the-audience-2026) | 黑客松 · 线上 | — | 2026-11-05 | [公告](https://extriver.com/event1/) |
| [Health Hackathon 3.0](https://ourart.ai/hackathons/#event/health-hackathon-3-0-2026) | 黑客松 · 线下 · 待公布 | — | 2026-11-05 | [公告](https://health-hack-3.devpost.com/) · [来源](https://health-hack-3.devpost.com/details/dates) |
| [Reactive Omni Buildathon](https://ourart.ai/hackathons/#event/reactive-omni-buildathon-2026) | 黑客松 · 线上 | — | 2026-11-05 | [公告](https://blog.reactive.network/reactive-omni-buildathon-thirty-days-to-find-out-what-one-second-buys/) |
| [India Runs on Voice](https://ourart.ai/hackathons/#event/scaler-wispr-build-out-loud-2026) | 黑客松 · 混合 · 班加罗尔 | — | 2026-11-05 | [公告](https://hackos.scaler.com/wispr/) |
| [Assay-A-Thon](https://ourart.ai/hackathons/#event/assay-a-thon-london-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-06 | [公告](https://immunos.bio/assay-a-thon/) |
| [Build with Gemini](https://ourart.ai/hackathons/#event/build-with-gemini-india-2026) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://hack2skill.com/event/buildwithgemini/) |
| [Capital Hacks 5.0 黑客松](https://ourart.ai/hackathons/#event/capital-hacks-5-0-2026) | 黑客松 · 线下 · 萨克拉门托 | — | 2026-11-06 | [公告](https://www.capitalhacks.ai/) |
| [Founding.dev 设计黑客松 2026](https://ourart.ai/hackathons/#event/founding-dev-design-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://www.founding.dev/hackathon/design) |
| [Hack the Feed 创作者工具黑客松](https://ourart.ai/hackathons/#event/hack-the-feed-creator-tools-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-06 | [公告](https://luma.com/92iq2a12) |
| [Intermountain Quantum Competition](https://ourart.ai/hackathons/#event/intermountain-quantum-competition-2026) | 黑客松 · 线下 · 普罗沃 | — | 2026-11-06 | [公告](https://iqc.devpost.com/) · [来源](https://iqc.devpost.com/details/dates) |
| [Junction China 2026 北京站](https://ourart.ai/hackathons/#event/junction-china-2026) | 黑客松 · 线下 · 北京 | — | 2026-11-06 | [公告](https://hackjunction.cn/) |
| [MIT Energy &amp; Climate Hack 2026](https://ourart.ai/hackathons/#event/mit-energy-climate-hack-2026) | 黑客松 · 线下 · 剑桥 | — | 2026-11-06 | [公告](https://luma.com/y097td45) |
| [MLH 全球黑客周 · Builders Week](https://ourart.ai/hackathons/#event/mlh-ghw-builders-week-2026) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://ghw.mlh.com/events/builders-week) |
| [MLH × Solana Hackathon](https://ourart.ai/hackathons/#event/mlh-solana-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-06 | [公告](https://events.mlh.com/events/15200-solana-hackathon) |
| [Nucleate Pittsburgh BioHack 2026](https://ourart.ai/hackathons/#event/nucleate-pittsburgh-biohack-2026) | 黑客松 · 线下 · 匹兹堡 | — | 2026-11-06 | [公告](https://luma.com/bzhycis6) |
| [Since AI Hackathon 2026](https://ourart.ai/hackathons/#event/since-ai-hackathon-2026) | 黑客松 · 线下 · 图尔库 | — | 2026-11-06 | [公告](https://sinceai.ai/hackathon) |
| [Social Good Hackathon: Maximizing Potential @ West Valley College](https://ourart.ai/hackathons/#event/social-good-hackathon-west-valley-2026) | 黑客松 · 线下 · 萨拉托加（加利福尼亚州） | — | 2026-11-06 | [公告](https://luma.com/squblihc) |
| [Swarm Alignment Hackathon](https://ourart.ai/hackathons/#event/swarm-alignment-hackathon-2026) | 黑客松 · 混合 · 洛杉矶 | — | 2026-11-06 | [公告](https://www.aialignmentfoundation.org/hackathons/swarm-alignment-2026) |
| [AIE Code Summit 2026 Hackathon](https://ourart.ai/hackathons/#event/aie-code-summit-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-07 | [公告](https://cerebralvalley.ai/e/aie-code-2026-hackathon) |
| [AWS x A10 Hack 2026](https://ourart.ai/hackathons/#event/aws-x-a10-hack-2026) | 黑客松 · 线下 · 圣克拉拉 | — | 2026-11-07 | [公告](https://a10-x-aws-hack-26.devpost.com/) · [来源](https://a10-x-aws-hack-26.devpost.com/details/dates) |
| [Claude Code Hackathon — Close the Books](https://ourart.ai/hackathons/#event/claude-code-hackathon-madrid-close-the-books-2026) | 黑客松 · 线下 · 马德里 | — | 2026-11-07 | [公告](https://luma.com/claude-kggz) |
| [CommuniHacks 2026](https://ourart.ai/hackathons/#event/communihacks-2026) | 黑客松 · 线下 · 基奇纳 | — | 2026-11-07 | [公告](https://communihacks.ca/) |
| [DevDay Exchange 社区黑客松·墨西哥城](https://ourart.ai/hackathons/#event/devday-exchange-community-hackathon-cdmx-2026) | 黑客松 · 线下 · 墨西哥城 | — | 2026-11-07 | [公告](https://luma.com/f755f0k6) |
| [DevDay Exchange 社区黑客松·大阪](https://ourart.ai/hackathons/#event/devday-exchange-community-hackathon-osaka-2026) | 黑客松 · 线下 · 大阪 | — | 2026-11-07 | [公告](https://luma.com/uu2f2pby) |
| [Google DevFest Florida Hackathon 2026](https://ourart.ai/hackathons/#event/devfest-florida-hackathon-2026) | 黑客松 · 线下 · 待公布 | — | 2026-11-07 | [公告](https://www.eventbrite.com/e/devfest-florida-hackathon-11726-11826-tickets-1998655551557) |
| [H Company × 42AI Computer Use Agents Hackathon](https://ourart.ai/hackathons/#event/h-company-computer-use-agents-hackathon-paris-2026) | 黑客松 · 线下 · 巴黎 | — | 2026-11-07 | [公告](https://luma.com/hz9db5u9) |
| [Hack the Change 2026](https://ourart.ai/hackathons/#event/hack-the-change-2026) | 黑客松 · 线下 · 卡尔加里 | — | 2026-11-07 | [公告](https://hack-the-change-2026.devpost.com/) · [来源](https://hack-the-change-2026.devpost.com/details/dates) |
| [Hack the Feed 巴黎站](https://ourart.ai/hackathons/#event/hack-the-feed-paris-2026) | 黑客松 · 线下 · 巴黎 | — | 2026-11-07 | [公告](https://luma.com/h7aqkkw4) |
| [HackRPI 2026：In the Clouds](https://ourart.ai/hackathons/#event/hackrpi-2026) | 黑客松 · 线下 · 特洛伊 | — | 2026-11-07 | [公告](https://hackrpi.com/) |
| [HackUTD 2026: Zero Day](https://ourart.ai/hackathons/#event/hackutd-2026) | 黑客松 · 线下 · 达拉斯 | — | 2026-11-07 | [公告](https://zeroday.hackutd.co/) |
| [LOCALHOST NYC 主权 AI 黑客松](https://ourart.ai/hackathons/#event/localhost-nyc-sovereign-ai-hackathon-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-07 | [公告](https://luma.com/cognee-m0ow) |
| [MakerMods Physical AI Hackathon](https://ourart.ai/hackathons/#event/makermods-physical-ai-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-07 | [公告](https://luma.com/pah) |
| [MakeUC 2026](https://ourart.ai/hackathons/#event/makeuc-2026) | 黑客松 · 混合 · 辛辛那提 | — | 2026-11-07 | [公告](https://makeuc.io/) |
| [DevDay Exchange Community Hack Day：台中](https://ourart.ai/hackathons/#event/openai-codex-hack-day-taichung-2026) | 黑客松 · 线下 · 台中 · 中国 | — | 2026-11-07 | [公告](https://luma.com/8al1pfmi) |
| [DevDay Exchange Community Hackathon: Miami](https://ourart.ai/hackathons/#event/openai-codex-hackathon-miami-2026) | 黑客松 · 线下 · 迈阿密 | — | 2026-11-07 | [公告](https://luma.com/codexmiami) |
| [Oxford Neurotech Hackathon 2026](https://ourart.ai/hackathons/#event/oxford-neurotech-hackathon-2026) | 黑客松 · 线下 · 牛津 | — | 2026-11-07 | [公告](https://luma.com/ceww7ooe) |
| [Sheridan Datathon 2026](https://ourart.ai/hackathons/#event/sheridan-datathon-2026) | 黑客松 · 线下 · 密西沙加 | — | 2026-11-07 | [公告](https://sheridandatathon2026.devpost.com/) · [来源](https://sheridandatathon2026.devpost.com/details/dates) |
| [SLAY HACKS 2026](https://ourart.ai/hackathons/#event/slay-hacks-2026) | 黑客松 · 线上 | — | 2026-11-07 | [公告](https://slayy-hacks.devpost.com/) |
| [2026 臺北秋季程式設計節·城市冒險任務黑客松](https://ourart.ai/hackathons/#event/taipei-codefest-2026) | 黑客松 · 线下 · 待公布 · 中国 | — | 2026-11-07 | [公告](https://codefest.taipei/) |
| [TAMU Datathon 2026](https://ourart.ai/hackathons/#event/tamu-datathon-2026) | 黑客松 · 线下 · 大学城 | — | 2026-11-07 | [公告](https://tamudatathon.com/) |
| [AgentVerse 2026](https://ourart.ai/hackathons/#event/ucl-agentverse-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-07 | [公告](https://agentverse.devfolio.co/) |
| [迈阿密大学 AI Hackathon Weekend 2026](https://ourart.ai/hackathons/#event/university-of-miami-ai-hackathon-weekend-2026) | 黑客松 · 线下 · 迈阿密 | — | 2026-11-07 | [公告](https://idsc.miami.edu/ai-hackathon-2026/) |
| [Silicon Valley Buildathon](https://ourart.ai/hackathons/#event/devpost-32060) | 黑客松 · 线上 | — | 2026-11-08 | [公告](https://silicon-valley-buildathon.devpost.com/) |
| [IceHacks 2026](https://ourart.ai/hackathons/#event/icehacks-2026) | 黑客松 · 线上 | — | 2026-11-08 | [公告](https://icehacks.devpost.com/) · [来源](https://icehacks.devpost.com/details/dates) |
| [SDxSDSU 语音 Agent 黑客松](https://ourart.ai/hackathons/#event/sdxsdsu-voice-agent-hackathon-2026) | 黑客松 · 线下 · 圣迭戈 | — | 2026-11-08 | [公告](https://luma.com/uan97kyo) |
| [Cloud Native Hackathon](https://ourart.ai/hackathons/#event/cloud-native-hackathon-slc-2026) | 黑客松 · 线下 · 盐湖城 | — | 2026-11-09 | [公告](https://luma.com/cnh) |
| [Build Day: OpenRouter × Meta](https://ourart.ai/hackathons/#event/openrouter-meta-muse-build-day-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-09 | [公告](https://luma.com/openro-lu9g) |
| [绿联首届黑客松挑战赛 · AI NAS「Skills 生态共创计划」](https://ourart.ai/hackathons/#event/ugreen-ai-nas-skills-cn-2026) | 黑客松 · 线上 | — | 2026-11-09 | [公告](https://hackathon.ugnas.com/) |
| [UzHack 乌兹别克斯坦—马来西亚科技桥黑客松](https://ourart.ai/hackathons/#event/uzhack-uzbekistan-malaysia-tech-bridge-2026) | 黑客松 · 混合 · 待公布 | — | 2026-11-09 | [公告](https://uzhack.uz/en) |
| [VIVERSE 沉浸式世界黑客松 2026](https://ourart.ai/hackathons/#event/viverse-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-09 | [公告](https://www.viverse.com/events/hackathon) |
| [Agents Need Solid Ground：Archil 4 小时 Agent 黑客松](https://ourart.ai/hackathons/#event/archil-agent-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-10 | [公告](https://luma.com/t9hsthtk) |
| [Deck the Pixels 节日设计挑战赛](https://ourart.ai/hackathons/#event/google-deck-the-pixels-2026) | 黑客松 · 线上 | — | 2026-11-10 | [公告](https://deckthepixels.devpost.com/) · [来源](https://deckthepixels.devpost.com/details/dates) |
| [Learn AR with SPECS 第二轮](https://ourart.ai/hackathons/#event/learn-ar-with-specs-round-2-2026) | 黑客松 · 线上 | — | 2026-11-10 | [公告](https://learn-specs.devpost.com/) · [来源](https://learn-specs.devpost.com/details/dates) |
| [AgentX Hackathon 2026](https://ourart.ai/hackathons/#event/agentx-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://hack4hack.com/hackathons/agentx-hackathon-2026-hooc) |
| [c0mpiled-18：YC Startup School 黑客松·台北站](https://ourart.ai/hackathons/#event/c0mpiled-18-taipei-2026) | 黑客松 · 线下 · 台北 · 中国 | — | 2026-11-11 | [公告](https://luma.com/compiled-poy7) |
| [#BuildHybridAI 2026](https://ourart.ai/hackathons/#event/firebase-buildhybridai-2026) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://firebasehybridaihackathon.devpost.com/) · [来源](https://firebasehybridaihackathon.devpost.com/details/dates) |
| [Reddit「每日游戏」线上黑客松](https://ourart.ai/hackathons/#event/reddit-game-of-the-day-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://redditgameofday2026.devpost.com/) · [来源](https://redditgameofday2026.devpost.com/details/dates) |
| [Relate by Neo4j 黑客松](https://ourart.ai/hackathons/#event/relate-by-neo4j-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-11 | [公告](https://relate.devpost.com/) · [来源](https://relate.devpost.com/details/dates) |
| [Snowflake × b.telligent AI Hackathon](https://ourart.ai/hackathons/#event/snowflake-btelligent-ai-hackathon-vienna-2026) | 黑客松 · 线下 · 维也纳 | — | 2026-11-11 | [公告](https://www.btelligent.com/en/events/snowflake-x-btelligent-ai-hackathon) |
| [Healthcare Hackathon Bayern – Erlangen 2026](https://ourart.ai/hackathons/#event/healthcare-hackathon-bayern-erlangen-2026) | 黑客松 · 线下 · 埃尔朗根 | — | 2026-11-12 | [公告](https://hackathon.medical-valley-emn.de/) |
| [Kane CLI Online Hackathon](https://ourart.ai/hackathons/#event/kane-cli-online-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-12 | [公告](https://www.kaneclihack.sh/) |
| [Netcompany 雅典黑客松 2026](https://ourart.ai/hackathons/#event/netcompany-hackathon-athens-2026) | 黑客松 · 混合 · 雅典 | — | 2026-11-12 | [公告](https://netcompany.com/hackathon-athens-2026/) |
| [System Public Challenge](https://ourart.ai/hackathons/#event/system-public-challenge-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-12 | [公告](https://system-public-challenge.devpost.com/) · [来源](https://system-public-challenge.devpost.com/details/dates) |
| [AI x Epistemics Research Sprint](https://ourart.ai/hackathons/#event/apart-ai-x-epistemics-sprint-2026) | 黑客松 · 线上 | — | 2026-11-13 | [公告](https://apartresearch.com/sprints/ai-x-epistemics-research-sprint-2026-11-13-to-2026-11-15) |
| [AWS 周末挑战赛：No Pipeline, No Problem](https://ourart.ai/hackathons/#event/aws-weekend-challenge-no-pipeline-no-problem-2026) | 黑客松 · 线上 | — | 2026-11-13 | [公告](https://builder.aws.com/build/hackathons/65918542-15dd-3a71-95ac-76af95da8774/weekend-challenge-no-pipeline-no-problem) |
| [BAND Dark Factory Buildathon](https://ourart.ai/hackathons/#event/band-dark-factory-buildathon-sf-2026) | 黑客松 · 混合 · 旧金山 | — | 2026-11-13 | [公告](https://luma.com/band-ai-hacks-nov13-2026) |
| [BoHack 2026 天津青年黑客松「日新 Renew」](https://ourart.ai/hackathons/#event/bohack-2026) | 黑客松 · 线下 · 天津 · 中国 | — | 2026-11-13 | [公告](https://bohack.top/) |
| [Build with Gemma – Innovate in Windsor](https://ourart.ai/hackathons/#event/build-with-gemma-innovate-in-windsor-2026) | 黑客松 · 混合 · 温莎 | — | 2026-11-13 | [公告](https://innovate-in-windsor-hackathon.devpost.com/) · [来源](https://innovate-in-windsor-hackathon.devpost.com/details/dates) |
| [Buildathon 1.0](https://ourart.ai/hackathons/#event/buildathon-1-0-2026) | 黑客松 · 线上 | — | 2026-11-13 | [公告](https://hack4hack.com/hackathons/buildathon-1-0-7ruu) |
| [CIQ Supercomputing Local AI Hackathon](https://ourart.ai/hackathons/#event/ciq-local-ai-hackathon-chicago-2026) | 黑客松 · 线下 · 芝加哥 | — | 2026-11-13 | [公告](https://ciq.com/events/local-ai-hackathon-2026) |
| [DevDay Exchange 社区 Builderthon·悉尼](https://ourart.ai/hackathons/#event/devday-exchange-community-builderthon-sydney-2026) | 黑客松 · 线下 · 悉尼 | — | 2026-11-13 | [公告](https://luma.com/devdaybuilderthon) |
| [DSU Wildfire Ignite 黑客松 2026 秋季赛](https://ourart.ai/hackathons/#event/dsu-wildfire-ignite-hackathon-2026) | 黑客松 · 线下 · 待公布 | — | 2026-11-13 | [公告](https://dsu.edu/news/2026/10/ignite-hackathon-preview.html) |
| [Emory Hacks 2026](https://ourart.ai/hackathons/#event/emory-hacks-2026) | 黑客松 · 线下 · 亚特兰大 | — | 2026-11-13 | [公告](https://www.emoryhacks.com/) |
| [European Defense Tech Hackathon · 阿尔梅勒站](https://ourart.ai/hackathons/#event/european-defense-tech-hackathon-almere-2026) | 黑客松 · 线下 · 阿尔梅勒 | — | 2026-11-13 | [公告](https://luma.com/edth-2026-almere) |
| [EVOLVE: 8090 AI 黑客松](https://ourart.ai/hackathons/#event/evolve-8090-ai-hackathon-2026) | 黑客松 · 线下 · 雷德伍德城 | — | 2026-11-13 | [公告](https://luma.com/bhnyby9r) |
| [GTransformer AI Buildathon 2026：AI for Global Good](https://ourart.ai/hackathons/#event/gtransformer-ai-buildathon-2026) | 黑客松 · 混合 · 米尔皮塔斯 | — | 2026-11-13 | [公告](https://gtransformer-buildathon-2026.devpost.com/) · [来源](https://gtransformer-buildathon-2026.devpost.com/details/dates) |
| [HackUMass XIV](https://ourart.ai/hackathons/#event/hackumass-xiv-2026) | 黑客松 · 线下 · 阿默斯特 | — | 2026-11-13 | [公告](https://www.hackumass.com/) |
| [Robot Hackathon: Edge of Intelligence](https://ourart.ai/hackathons/#event/intel-viam-robot-hackathon-nyc-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-13 | [公告](https://luma.com/ufudokxg) |
| [Junction 2026](https://ourart.ai/hackathons/#event/junction-2026) | 黑客松 · 线下 · 埃斯波 | — | 2026-11-13 | [公告](https://2026.hackjunction.com/) |
| [多模态 AI 教育黑客松 @ Snowflake](https://ourart.ai/hackathons/#event/multimodal-ai-education-hackathon-2026) | 黑客松 · 线下 · 门洛帕克 | — | 2026-11-13 | [公告](https://luma.com/beta-3ue5) |
| [Making Sense：OxAI 黑客松](https://ourart.ai/hackathons/#event/oxai-making-sense-hackathon-2026) | 黑客松 · 线下 · 牛津 | — | 2026-11-13 | [公告](https://luma.com/e4wrrck2) |
| [On-Device AI Hackathon: Cleared for Takeoff](https://ourart.ai/hackathons/#event/qualcomm-liquid-ai-on-device-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-13 | [公告](https://luma.com/0nsdnkoa) |
| [University Blockchain Conference Hackathon 2026](https://ourart.ai/hackathons/#event/university-blockchain-conference-hackathon-2026) | 黑客松 · 混合 · 待公布 | — | 2026-11-13 | [公告](https://ubc-hackathon-2026.devpost.com/) · [来源](https://ubc-hackathon-2026.devpost.com/details/dates) |
| [BCH BLAZE 2026](https://ourart.ai/hackathons/#event/bch-blaze-2026) | 黑客松 · 线上 | — | 2026-11-14 | [公告](https://bchblaze.cash/) |
| [Boat Hackathon](https://ourart.ai/hackathons/#event/boat-hackathon-2026) | 黑客松 · 混合 · 旧金山 | — | 2026-11-14 | [公告](https://boathackathon.com/) |
| [Central Hacks: In The Shadows](https://ourart.ai/hackathons/#event/central-hacks-2026) | 黑客松 · 线下 · 芒特普莱森特 | — | 2026-11-14 | [公告](https://central-hacks.devpost.com/) · [来源](https://central-hacks.devpost.com/details/dates) |
| [Claude Build Day 波士顿：AI 医疗黑客松](https://ourart.ai/hackathons/#event/claude-build-day-boston-healthcare-2026) | 黑客松 · 线下 · 波士顿 | — | 2026-11-14 | [公告](https://luma.com/claude-hovn) |
| [Local AI Hackathon: Own Your AI](https://ourart.ai/hackathons/#event/cornell-local-ai-hackathon-2026) | 黑客松 · 线下 · 伊萨卡 | — | 2026-11-14 | [公告](https://luma.com/60qgy7hi) |
| [Entropy AI 安全对齐黑客松·柏林](https://ourart.ai/hackathons/#event/entropy-alignment-security-hackathon-berlin-2026) | 黑客松 · 线下 · 柏林 | — | 2026-11-14 | [公告](https://luma.com/or3d9qtg) |
| [Garmin × Tech Thursday 黑客松](https://ourart.ai/hackathons/#event/garmin-tech-thursday-hackathon-calgary-2026) | 黑客松 · 线下 · 卡尔加里 | — | 2026-11-14 | [公告](https://luma.com/qbri3not) |
| [Ground Truth：实时智能体黑客松·纽约](https://ourart.ai/hackathons/#event/ground-truth-live-agents-hackathon-nyc-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-14 | [公告](https://luma.com/live-agents-hack-nyc) |
| [Hack the Harvest](https://ourart.ai/hackathons/#event/hack-the-harvest-2026) | 黑客松 · 线下 · 萨克拉门托 | — | 2026-11-14 | [公告](https://hack-the-harvest.devpost.com/) · [来源](https://hack-the-harvest.devpost.com/details/dates) |
| [HackUTA 2026](https://ourart.ai/hackathons/#event/hackuta-2026) | 黑客松 · 线下 · 阿灵顿 | — | 2026-11-14 | [公告](https://hackuta.com/) |
| [Haven 普林斯顿游戏创作马拉松](https://ourart.ai/hackathons/#event/haven-princeton-game-jam-2026) | 黑客松 · 线下 · 普林斯顿 | — | 2026-11-14 | [公告](https://haven-asbury-park.devpost.com/) · [来源](https://haven-asbury-park.devpost.com/details/dates) |
| [Imperial AI Hackathon](https://ourart.ai/hackathons/#event/imperial-ai-hackathon-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-14 | [公告](https://luma.com/c6zebxau) |
| [Agents in Context Toronto: a MongoDB Hackathon](https://ourart.ai/hackathons/#event/mongodb-agents-in-context-toronto-2026) | 黑客松 · 线下 · 多伦多 | — | 2026-11-14 | [公告](https://cerebralvalley.ai/e/mongodb-toronto-hackathon) |
| [Drexathon：Nace AI 决策模型黑客松](https://ourart.ai/hackathons/#event/nace-drexathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://luma.com/nace-drexathon) |
| [NASA Space Apps 2026 全球黑客松](https://ourart.ai/hackathons/#event/nasa-space-apps-2026) | 黑客松 · 混合 · 多地 | — | 2026-11-14 | [公告](https://www.spaceappschallenge.org/2026/) · [来源](https://www.spaceappschallenge.org/resources/participant-faqs/) |
| [Codex Community Hackathon - Hanoi](https://ourart.ai/hackathons/#event/openai-codex-hackathon-hanoi-2026) | 黑客松 · 线下 · 河内 | — | 2026-11-14 | [公告](https://luma.com/l0ro71hq) |
| [SearchHack：做下一代 AI 搜索](https://ourart.ai/hackathons/#event/searchhack-sunnyvale-2026) | 黑客松 · 线下 · 森尼维尔 | — | 2026-11-14 | [公告](https://searchhack.devpost.com/) · [来源](https://searchhack.devpost.com/details/dates) |
| [SF AI Research Hackathon](https://ourart.ai/hackathons/#event/sf-ai-research-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://luma.com/sht6n8du) |
| [{Tech: Europe} Agentic AI Hack 卡尔斯鲁厄站](https://ourart.ai/hackathons/#event/tech-europe-agentic-ai-hack-karlsruhe-2026) | 黑客松 · 线下 · 卡尔斯鲁厄 | — | 2026-11-14 | [公告](https://luma.com/kar-hack) |
| [Vals AI Hackathon](https://ourart.ai/hackathons/#event/vals-ai-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://www.vals.ai/hackathon) |
| [VexoHacks：AI 可穿戴黑客松](https://ourart.ai/hackathons/#event/vexohacks-ai-wearables-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-14 | [公告](https://luma.com/chgfm6ec) |
| [YHacks 2026](https://ourart.ai/hackathons/#event/yhacks-2026) | 黑客松 · 混合 · 待公布 | — | 2026-11-14 | [公告](https://www.yhacks.ca/) |
| [昇腾 AI 行业创新大赛·2026 电力行业算子专场](https://ourart.ai/hackathons/#event/ascend-cann-power-operator-2026) | 黑客松 · 混合 · 广州 · 中国 | — | 2026-11-15 | [公告](https://cann-elec.gccorg.com/) |
| [Stanford vs Berkeley · The Big Hack Game](https://ourart.ai/hackathons/#event/stanford-vs-berkeley-big-hack-game-2026) | 黑客松 · 混合 · 多地 | — | 2026-11-15 | [公告](https://luma.com/t2598jt6) |
| [Stupid Ideas Hackathon](https://ourart.ai/hackathons/#event/stupid-ideas-hackathon-ottawa-2026) | 黑客松 · 线下 · 渥太华 | — | 2026-11-15 | [公告](https://stupideas-ottawa-f26.devpost.com/) · [来源](https://stupideas-ottawa-f26.devpost.com/details/dates) |
| [$100K Hackathon](https://ourart.ai/hackathons/#event/100k-hackathon-ship-or-die-2026) | 黑客松 · 线上 | — | 2026-11-16 | [公告](https://www.ship-or-die.com/100k-hackathon) |
| [KUK 线上黑客松](https://ourart.ai/hackathons/#event/kuk-virtual-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-16 | [公告](https://kuk-virtual-hackathon.devpost.com/) · [来源](https://kuk-virtual-hackathon.devpost.com/details/dates) |
| [GTM Hackathon by Granola x Gemini](https://ourart.ai/hackathons/#event/granola-google-gemini-gtm-hackathon-london-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-17 | [公告](https://luma.com/granola-gemini-hackathon) |
| [QwenWork × Hashmeta 一人公司](https://ourart.ai/hackathons/#event/qwenwork-hashmeta-opc-hackathon-2026) | OPC · 混合 · 新加坡 | — | 2026-11-17 | [公告](https://luma.com/kxld1xck) |
| [Build with CMC：API 黑客松 第二轮](https://ourart.ai/hackathons/#event/build-with-cmc-api-hackathon-round-2-2026) | 黑客松 · 线上 | — | 2026-11-18 | [公告](https://coinmarketcap.com/api/resources/api-hackathon-2026-11/) |
| [Kling Image 4.0「灵感入镜」图片创作大赛](https://ourart.ai/hackathons/#event/kling-image-4-inspiration-contest-2026) | 黑客松 · 线上 | — | 2026-11-18 | [公告](https://hackathon.waytoagi.com/c/kling-image4) |
| [Global Virtual Hackathon 2026](https://ourart.ai/hackathons/#event/global-virtual-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-19 | [公告](https://gvhackathon.com/) |
| [Build with Akamai Cloud 西雅图站](https://ourart.ai/hackathons/#event/akamai-build-seattle-2026) | 黑客松 · 线下 · 贝尔维尤 | — | 2026-11-20 | [公告](https://luma.com/akamai-build-nov20) |
| [Codex 社区 Game Jam·科钦](https://ourart.ai/hackathons/#event/codex-community-game-jam-kochi-2026) | 黑客松 · 线下 · 科钦 | — | 2026-11-20 | [公告](https://luma.com/qzms8nhq) |
| [Hack Western 13](https://ourart.ai/hackathons/#event/hack-western-13-2026) | 黑客松 · 线下 · 安大略伦敦 | — | 2026-11-20 | [公告](https://hackwestern.com/) |
| [虹桥国际科技周黑客松大赛](https://ourart.ai/hackathons/#event/hongqiao-tech-week-hackathon-2026) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-11-20 | [公告](https://www.hongqiaotechweek.com/events/) |
| [IXH26 意大利 XRPL 黑客松](https://ourart.ai/hackathons/#event/ixh26-italian-xrpl-hackathon) | 黑客松 · 线下 · 巴里 | — | 2026-11-20 | [公告](https://luma.com/IXH26-xrpl-hackathon) |
| [MAIN Summit 2026](https://ourart.ai/hackathons/#event/main-summit-maastricht-2026) | 黑客松 · 线下 · 马斯特里赫特 | — | 2026-11-20 | [公告](https://luma.com/p31ut495) |
| [Platanus Hack 26: Santiago ft. Buk](https://ourart.ai/hackathons/#event/platanus-hack-26-santiago-2026) | 黑客松 · 线下 · 圣地亚哥（智利） | — | 2026-11-20 | [公告](https://hack.platan.us/26-cl) |
| [Ardot「救救我的 AI 味儿」设计改造大赛](https://ourart.ai/hackathons/#event/tencent-ardot-ai-flavor-redesign-2026) | 黑客松 · 线上 | — | 2026-11-20 | [公告](https://activity.ardot.tencent.com/ai-flavor/) |
| [2027 WFEO 可持续交通工程黑客松](https://ourart.ai/hackathons/#event/wfeo-hackathon-2027) | 黑客松 · 线上 | — | 2026-11-20 | [公告](https://worldengineeringday.net/hackathon/) |
| [BostonHacks 2026](https://ourart.ai/hackathons/#event/bostonhacks-2026) | 黑客松 · 线下 · 波士顿 | — | 2026-11-21 | [公告](https://bostonhacks.org/) |
| [Build with Agora 班加罗尔语音 AI 黑客松](https://ourart.ai/hackathons/#event/build-with-agora-bengaluru-2026) | 黑客松 · 线下 · 班加罗尔 | — | 2026-11-21 | [公告](https://luma.com/2g5vcgrr) |
| [Capture The Flag Hackathon 2026 v4.0](https://ourart.ai/hackathons/#event/capture-the-flag-hackathon-2026-v4-0) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://curtin.edu.my/event/capture-the-flag/) |
| [CrossPointX 2026](https://ourart.ai/hackathons/#event/crosspointx-2026) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://cpx2026.devpost.com/) · [来源](https://cpx2026.devpost.com/details/dates) |
| [DevFest Münster 2026 Agentic AI Hackathon](https://ourart.ai/hackathons/#event/devfest-munster-agentic-ai-hackathon-2026) | 黑客松 · 线下 · 明斯特 | — | 2026-11-21 | [公告](https://devfest-ai-hackathon.devpost.com/) · [来源](https://devfest-ai-hackathon.devpost.com/details/dates) |
| [EvoHacks 2](https://ourart.ai/hackathons/#event/evohacks-2-2026) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://evohacks2.devpost.com/) · [来源](https://evohacks2.devpost.com/details/dates) |
| [Innovation Galway × ElevenLabs 青年主题黑客松](https://ourart.ai/hackathons/#event/galway-elevenlabs-youth-hackathon-2026) | 黑客松 · 线下 · 戈尔韦 | — | 2026-11-21 | [公告](https://luma.com/9lvi25gl) |
| [Gemini 4 NYC Hackathon](https://ourart.ai/hackathons/#event/gemini-4-nyc-hackathon-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-21 | [公告](https://cerebralvalley.ai/e/gemini-4-nyc) |
| [Global AI Builder's Challenge](https://ourart.ai/hackathons/#event/global-ai-builders-challenge-2026) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://global-ai-builders-challenge.devpost.com/) · [来源](https://global-ai-builders-challenge.devpost.com/details/dates) |
| [HACK THE RAILS](https://ourart.ai/hackathons/#event/hack-the-rails-brussels-2026) | 黑客松 · 线下 · 布鲁塞尔 | — | 2026-11-21 | [公告](https://luma.com/f0eeirec) |
| [HackLab #2：ROBOTICS X AI 黑客松](https://ourart.ai/hackathons/#event/hacklab-robotics-x-ai-berlin-2026) | 黑客松 · 线下 · 柏林 | — | 2026-11-21 | [公告](https://luma.com/h0mcaqio) |
| [Homingo Hackathon](https://ourart.ai/hackathons/#event/homingo-hack-days-2026) | 黑客松 · 线上 | — | 2026-11-21 | [公告](https://hackathon.homingo.co.in/) |
| [INHA 金融科技黑客松 2026](https://ourart.ai/hackathons/#event/inha-fintech-hackathon-2026) | 黑客松 · 线下 · 待公布 | — | 2026-11-21 | [公告](https://inha.uz/general/fintech-hackathon-2026-with-prize-pool-of-50-million-sums-will-take-place-at-inha/) |
| [Sea × OpenAI Regional Codex Hackathon Thailand](https://ourart.ai/hackathons/#event/sea-openai-codex-hackathon-thailand-2026) | 黑客松 · 线下 · 曼谷 | — | 2026-11-21 | [公告](https://luma.com/39zve8ph) |
| [Shanghai Impact Hackathon](https://ourart.ai/hackathons/#event/shanghai-impact-hackathon-2026) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-11-21 | [公告](https://luma.com/nx0iceok) |
| [SoTA 科学并行计算黑客松](https://ourart.ai/hackathons/#event/sota-scientific-parallelism-hackathon-london-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-21 | [公告](https://luma.com/scientific-parallelism) |
| [START Hack League Munich 2026](https://ourart.ai/hackathons/#event/start-hack-league-munich-2026) | 黑客松 · 线下 · 慕尼黑 | — | 2026-11-21 | [公告](https://app.hackleague.org/events/start?chapter=munich) |
| [Tech For Community 2026 青少年黑客松](https://ourart.ai/hackathons/#event/tech-for-community-2026) | 黑客松 · 线下 · 圣约翰斯 | — | 2026-11-21 | [公告](https://tecnurtur.org/hackathon) |
| [WHACK 2026](https://ourart.ai/hackathons/#event/whack-wellesley-2026) | 黑客松 · 线下 · 韦尔斯利 | — | 2026-11-21 | [公告](https://www.wellesleyhacks.org/) |
| [X Square Robot Physical AI Hackathon](https://ourart.ai/hackathons/#event/x-square-robot-physical-ai-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-21 | [公告](https://luma.com/21palhfw) |
| [NYC Non-Slop Hackathon](https://ourart.ai/hackathons/#event/nyc-non-slop-hackathon-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-22 | [公告](https://luma.com/enrexhqq) |
| [Creator Economy Hack](https://ourart.ai/hackathons/#event/you-com-creator-economy-hack-nyc-2026) | 黑客松 · 线下 · 纽约 | — | 2026-11-22 | [公告](https://luma.com/creator-economy-hack-nyc) |
| [AI HACK 东京特别一日黑客松](https://ourart.ai/hackathons/#event/ai-hack-tokyo-oneday-20261123) | 黑客松 · 线下 · 东京 | — | 2026-11-23 | [公告](https://aihackathon.jp/special/1123/) |
| [DevDay Exchange 社区黑客松·圣地亚哥](https://ourart.ai/hackathons/#event/devday-exchange-community-santiago-codex-games-2026) | 黑客松 · 线下 · 圣地亚哥（智利） | — | 2026-11-23 | [公告](https://luma.com/zv06n9np) |
| [Global Perceive Drawing Challenge](https://ourart.ai/hackathons/#event/devpost-32218) | 黑客松 · 线上 | — | 2026-11-23 | [公告](https://perceive-drawing-challenge.devpost.com/) |
| [Meta Muse Ember 黑客松](https://ourart.ai/hackathons/#event/meta-muse-ember-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-23 | [公告](https://cerebralvalley.ai/e/muse-ember-hackathon) |
| [Multiplayer AI Hackathon](https://ourart.ai/hackathons/#event/multiplayer-ai-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-23 | [公告](https://luma.com/finch-jd7i) |
| [运动部 - ASPN 运动科技青年黑客松](https://ourart.ai/hackathons/#event/aspn-sports-tech-hackathon-2026) | 黑客松 · 线下 · 台北 · 中国 | — | 2026-11-24 | [公告](https://www.accupass.com/go/aspn-hackathon2026) |
| [Build Day 2](https://ourart.ai/hackathons/#event/build-day-2-durham-2026) | 黑客松 · 线下 · 达勒姆 | — | 2026-11-24 | [公告](https://build-day.devpost.com/) · [来源](https://build-day.devpost.com/details/dates) |
| [HackWithBay 4.0：Thoughtful Agents for Productivity](https://ourart.ai/hackathons/#event/hackwithbay-4-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-11-24 | [公告](https://luma.com/x05cmrqh) |
| [RobotHack 2026](https://ourart.ai/hackathons/#event/robothack-2026) | 黑客松 · 混合 · 待公布 | — | 2026-11-24 | [公告](https://robothack.co/) |
| [The Toast Dash 2026](https://ourart.ai/hackathons/#event/toast-dash-2026) | 黑客松 · 线上 | — | 2026-11-24 | [公告](https://www.trytoast.ca/toast-dash) |
| [Voice of the Oasis：ElevenLabs 24 小时语音 AI 黑客松](https://ourart.ai/hackathons/#event/voice-of-the-oasis-dubai-2026) | 黑客松 · 线下 · 迪拜 | — | 2026-11-24 | [公告](https://luma.com/voice-of-the-oasis) |
| [BNB Chain 曼谷黑客松及演示之夜 2026](https://ourart.ai/hackathons/#event/bnb-chain-hackathon-bangkok-2026) | 黑客松 · 线下 · 曼谷 | — | 2026-11-25 | [公告](https://www.bnbchain.org/en/blog/bnb-bangkok-build-demo-and-pitch) |
| [BIKiNNOV Hackathon 2026](https://ourart.ai/hackathons/#event/bikinnov-hackathon-2026) | 黑客松 · 线下 · 待公布 | — | 2026-11-26 | [公告](https://www.bikinnov.pt/hackathon-2026/) |
| [Toggle Wars：Flagsmith 功能开关与 A/B 实验黑客松](https://ourart.ai/hackathons/#event/toggle-wars-flagsmith-hackathon-2026) | 黑客松 · 线上 | — | 2026-11-26 | [公告](https://www.wemakedevs.org/hackathons/flagsmith) |
| [Agentware 2026 AI 智能体黑客松](https://ourart.ai/hackathons/#event/agentware-2026) | 黑客松 · 线上 | — | 2026-11-27 | [公告](https://agentwarehack.com/) |
| [第 12 届 CASSINI 黑客松·立陶宛考纳斯站](https://ourart.ai/hackathons/#event/cassini-12th-hackathon-lithuania-2026) | 黑客松 · 线下 · 待公布 | — | 2026-11-27 | [公告](https://www.cassini.eu/hackathons/lithuania) |
| [Dev3pack Global Hackathon 2026](https://ourart.ai/hackathons/#event/dev3pack-global-hackathon-2026) | 黑客松 · 混合 · 待公布 | — | 2026-11-27 | [公告](https://hack.dev3pack.xyz/) |
| [K-Dub Hacks](https://ourart.ai/hackathons/#event/k-dub-hacks-2026) | 黑客松 · 线下 · 滑铁卢 | — | 2026-11-27 | [公告](https://kdubhacks.com/) |
| [创意无界 AI 影视创作大赛](https://ourart.ai/hackathons/#event/qixiang-volcengine-chuangyi-wujie-ai-film-2026) | 黑客松 · 线上 | — | 2026-11-27 | [公告](https://www.qixiangai.com.cn/film) |
| [TSIN × OpenAI Codex Hackathon](https://ourart.ai/hackathons/#event/tsin-openai-codex-hackathon-london-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-27 | [公告](https://tsin-openai-hackathon.vercel.app/) |
| [AgntID Agent Security Challenge](https://ourart.ai/hackathons/#event/agntid-agent-security-challenge-2026) | 黑客松 · 线上 | — | 2026-11-28 | [公告](https://luma.com/event/evt-S5iKtRbuGGb5E80) |
| [BIG BERLIN HACK](https://ourart.ai/hackathons/#event/big-berlin-hack-nov-2026) | 黑客松 · 线下 · 柏林 | — | 2026-11-28 | [公告](https://luma.com/bbh) |
| [Claude Community × HappyRobot 黑客松：Agents coaching agents](https://ourart.ai/hackathons/#event/claude-happyrobot-hackathon-madrid-2026) | 黑客松 · 线下 · 马德里 | — | 2026-11-28 | [公告](https://luma.com/claude-82uv) |
| [莱里达大学 HackEPS 2026](https://ourart.ai/hackathons/#event/hackeps-2026) | 黑客松 · 线下 · 莱里达 | — | 2026-11-28 | [公告](https://hackeps.dev/) |
| [Imperial BioHack x Anthropic](https://ourart.ai/hackathons/#event/imperial-biohack-anthropic-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-28 | [公告](https://luma.com/m21rdpv1) |
| [北九州 Physical AI 黑客松 2026](https://ourart.ai/hackathons/#event/kitakyushu-physical-ai-2026) | 黑客松 · 线下 · 北九州 | — | 2026-11-28 | [公告](https://www.ksrp.or.jp/blog/archives/010962.html) |
| [No Slop Allowed：36 Labs × fal 创意 AI Harness 黑客松](https://ourart.ai/hackathons/#event/no-slop-allowed-36labs-fal-london-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-11-28 | [公告](https://luma.com/x0qhqiyl) |
| [Codex Community Hackathon: Aalen](https://ourart.ai/hackathons/#event/openai-codex-hackathon-aalen-2026) | 黑客松 · 线下 · 阿伦 | — | 2026-11-28 | [公告](https://luma.com/d4rlixh2) |
| [Global Open source competition (Elite Coders Winter of Code)](https://ourart.ai/hackathons/#event/devpost-32267) | 黑客松 · 线上 | — | 2026-11-29 | [公告](https://ecwoc.devpost.com/) |
| [Hebbian x Gemini 机器人与具身 AI 黑客松 2026](https://ourart.ai/hackathons/#event/hebbian-gemini-robotics-hackathon-2026) | 黑客松 · 线下 · 新加坡 | — | 2026-11-29 | [公告](https://luma.com/1u8sl5mg) |
| [Build with Web Data 黑客松](https://ourart.ai/hackathons/#event/build-with-web-data-hackathon-2026) | 黑客松 · 线下 · 待公布 | — | 2026-11-30 | [公告](https://luma.com/krhgootf) |
| [Infer-a-Thon 2026](https://ourart.ai/hackathons/#event/infer-a-thon-2026) | 黑客松 · 线上 | — | 2026-11-30 | [公告](https://luma.com/f7ef30j2) |
| [The Dawn of Superintelligence &#124; Kaya AI Grand Challenge](https://ourart.ai/hackathons/#event/kaya-ai-grand-challenge-2026) | 黑客松 · 混合 · 孟买 | — | 2026-11-30 | [公告](https://kaya-ai-grand-challenge.devpost.com/) · [来源](https://kaya-ai-grand-challenge.devpost.com/details/dates) |
| [ai&amp; Build Day](https://ourart.ai/hackathons/#event/amd-aiand-build-day-tokyo-2026) | 黑客松 · 线下 · 东京 | — | 2026-12-01 | [公告](https://amd-advancing-ai.jp/buildday/) |
| [BroadBox 科学沙盒黑客松](https://ourart.ai/hackathons/#event/broadbox-science-hackathon-2026) | 黑客松 · 线下 · 剑桥 | — | 2026-12-01 | [公告](https://sandboxes.broadinstitute.org/hackathon/) |
| [UrbanForge: Engineering Tomorrow's Cities](https://ourart.ai/hackathons/#event/devpost-32282) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://urbanforge.devpost.com/) |
| [Injective Hacker House 曼谷](https://ourart.ai/hackathons/#event/injective-hacker-house-bangkok-2026) | 黑客松 · 线下 · 曼谷 | — | 2026-12-01 | [公告](https://injectivehackerhouse.com/) |
| [Netlify Unwrapped 2026 节日黑客松](https://ourart.ai/hackathons/#event/netlify-unwrapped-2026) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://www.netlify.com/unwrapped/) |
| [SpectoV 全国黑客松 2026](https://ourart.ai/hackathons/#event/spectov-national-hackathon-2026) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://snh.hiringspectov.com/) |
| [Halo 后训练大赛](https://ourart.ai/hackathons/#event/white-circle-halo-post-training-competition-2026) | 黑客松 · 线上 | — | 2026-12-01 | [公告](https://whitecircle.com/halo/competition) |
| [Accel AI Innovate 柏林黑客松](https://ourart.ai/hackathons/#event/accel-ai-innovate-berlin-2026) | 黑客松 · 混合 · 柏林 | — | 2026-12-02 | [公告](https://builderbase.com/event/accel-ai-innovate-berlin) |
| [Claude Code Hackathon 阿斯塔纳](https://ourart.ai/hackathons/#event/claude-code-hackathon-astana-2026) | 黑客松 · 线下 · 阿斯塔纳 | — | 2026-12-02 | [公告](https://luma.com/claude-bepd) |
| [深圳科创学院「极客营」硬件黑客松：Negentropy · Deploy or Die](https://ourart.ai/hackathons/#event/innox-geek-camp-negentropy-2026) | 黑客松 · 线下 · 深圳 · 中国 | — | 2026-12-02 | [公告](https://watcha.cn/activities/activity-TBD4g6l1g3SdJPKr) |
| [Benelux 机器人黑客松](https://ourart.ai/hackathons/#event/benelux-robotics-hackathon-eindhoven-2026) | 黑客松 · 线下 · 埃因霍温 | — | 2026-12-03 | [公告](https://luma.com/hdg4ktrb) |
| [ETHGlobal Agentic Markets 线上黑客松](https://ourart.ai/hackathons/#event/ethglobal-agentic-markets-2026) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://ethglobal.com/events/agenticmarkets) |
| [Microsoft Agent-a-Thon 2026](https://ourart.ai/hackathons/#event/microsoft-agent-a-thon-2026) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://www.microsoft.com/en-us/events/local-events/microsoft-agent-a-thon) |
| [Hack4Hack 机器学习挑战赛](https://ourart.ai/hackathons/#event/ml-challenge-2026) | 黑客松 · 线上 | — | 2026-12-03 | [公告](https://hack4hack.com/hackathons/ml-challenge) |
| [Agent Games: Main Street Edition](https://ourart.ai/hackathons/#event/agent-games-main-street-2026) | 黑客松 · 线上 | — | 2026-12-04 | [公告](https://luma.com/vg2hvdre) |
| [Apart Research：威胁情报与威胁建模黑客松](https://ourart.ai/hackathons/#event/apart-threat-intelligence-modelling-2026) | 黑客松 · 混合 · 丹佛 | — | 2026-12-04 | [公告](https://apartresearch.com/sprints/threat-intelligence-threat-modelling-2026) |
| [Draki Pink 黑客松](https://ourart.ai/hackathons/#event/draki-pink-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-04 | [公告](https://luma.com/8itaqp8x) |
| [第五元素 · AI × 数据创新赛](https://ourart.ai/hackathons/#event/fifth-element-ai-data-hangzhou-2026) | 黑客松 · 线下 · 杭州 · 中国 | — | 2026-12-04 | [公告](https://luma.com/9d8jr1ne) |
| [Hack K-State 2026](https://ourart.ai/hackathons/#event/hack-k-state-2026) | 黑客松 · 线下 · 曼哈顿（堪萨斯州） | — | 2026-12-04 | [公告](https://hackkstate.tech/) |
| [Health Frontier NYC：AI × 健康 × 生物黑客松](https://ourart.ai/hackathons/#event/health-frontier-nyc-hackathon-2026) | 黑客松 · 线下 · 纽约 | — | 2026-12-04 | [公告](https://luma.com/6bwgvqrc) |
| [Intel Physical AI Challenge](https://ourart.ai/hackathons/#event/intel-physical-ai-challenge-zurich-2026) | 黑客松 · 线下 · 苏黎世 | — | 2026-12-04 | [公告](https://luma.com/d3pjvggt) |
| [KA:IGNITE 2026](https://ourart.ai/hackathons/#event/ka-ignite-hardware-hackathon-karlsruhe-2026) | 黑客松 · 线下 · 卡尔斯鲁厄 | — | 2026-12-04 | [公告](https://luma.com/01bjklbs) |
| [臺大×華南 金融科技黑客松](https://ourart.ai/hackathons/#event/ntu-huanan-fintech-hackathon-2026) | 黑客松 · 混合 · 台北 · 中国 | — | 2026-12-04 | [公告](https://luma.com/hccyc199) |
| [super{set} Hackathon：让 Agent 在企业里靠得住](https://ourart.ai/hackathons/#event/superset-reliable-agents-enterprise-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-04 | [公告](https://luma.com/superset-6lth) |
| [Agentic Finance Hack](https://ourart.ai/hackathons/#event/agentic-finance-hack-nyc-2026) | 黑客松 · 线下 · 纽约 | — | 2026-12-05 | [公告](https://luma.com/financehack) |
| [Alloy × OpenAI Physical AI Hackathon](https://ourart.ai/hackathons/#event/alloy-openai-physical-ai-hackathon-sydney-2026) | 黑客松 · 线下 · 悉尼 | — | 2026-12-05 | [公告](https://luma.com/0q4dr875) |
| [長庚大學 Codex 跨域創造黑客松 2026](https://ourart.ai/hackathons/#event/cgu-ai-hackathon-2026) | 黑客松 · 线下 · 待公布 · 中国 | — | 2026-12-05 | [公告](https://hack.widelab.org/) |
| [Agents for Precision Health：ClawBio 精准医疗 Agent 黑客松](https://ourart.ai/hackathons/#event/clawbio-doha-precision-health-hackathon-2026) | 黑客松 · 线下 · 多哈 | — | 2026-12-05 | [公告](https://luma.com/clawbio-mzh0) |
| [首届地瓜机器人黑客松「48H 和真实世界碰一碰」](https://ourart.ai/hackathons/#event/d-robotics-hackathon-shanghai-2026) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-12-05 | [公告](https://hackathon.d-robotics.cc/) |
| [AI for Humanity](https://ourart.ai/hackathons/#event/devpost-32285) | 黑客松 · 线上 | — | 2026-12-05 | [公告](https://ai-for-humanity.devpost.com/) |
| [BioDiscovery: Exploring the Science of Life](https://ourart.ai/hackathons/#event/devpost-32334) | 黑客松 · 线上 | — | 2026-12-05 | [公告](https://biodiscovery.devpost.com/) |
| [NeuroQuest - Exploring the Science of the Mind](https://ourart.ai/hackathons/#event/devpost-32335) | 黑客松 · 线上 | — | 2026-12-05 | [公告](https://neuro-quest.devpost.com/) |
| [GenomeX: Decoding the Blueprint of Life](https://ourart.ai/hackathons/#event/devpost-32337) | 黑客松 · 线上 | — | 2026-12-05 | [公告](https://genomex.devpost.com/) |
| [Hack AI × Stan 多伦多](https://ourart.ai/hackathons/#event/hack-ai-stan-toronto-2026) | 黑客松 · 线下 · 多伦多 | — | 2026-12-05 | [公告](https://hackai-toronto.devpost.com/) · [来源](https://hackai-toronto.devpost.com/details/dates) |
| [Hackallax 硬件黑客松](https://ourart.ai/hackathons/#event/hackallax-parallax-anthropic-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-05 | [公告](https://cerebralvalley.ai/e/parallax-sf-hackathon) |
| [JustBuildLah with Gemini 4](https://ourart.ai/hackathons/#event/justbuildlah-gemini-4-singapore-2026) | 黑客松 · 线下 · 新加坡 | — | 2026-12-05 | [公告](https://luma.com/6k3jow8e) |
| [Ahead of Time: A Hackathon by Mistral and ClickHouse](https://ourart.ai/hackathons/#event/mistral-clickhouse-ahead-of-time-hackathon-paris-2026) | 黑客松 · 线下 · 巴黎 | — | 2026-12-05 | [公告](https://luma.com/clickh-mistral-hack-paris) |
| [MomenTUM Hackathon](https://ourart.ai/hackathons/#event/momentum-hackathon-tum-ai-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-05 | [公告](https://luma.com/0qlwf7ti) |
| [Protocol Zero 网络安全黑客松](https://ourart.ai/hackathons/#event/protocol-zero-boot-hack-ctf) | 黑客松 · 混合 · 钦奈 | — | 2026-12-05 | [公告](https://cystar.iitm.ac.in/protocol-zero-boot-hack-ctf/) |
| [Sapiens：人类智能黑客松](https://ourart.ai/hackathons/#event/sapiens-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-05 | [公告](https://lu.ma/utnutt5f) |
| [Sea × OpenAI Regional Codex Hackathon Malaysia](https://ourart.ai/hackathons/#event/sea-openai-codex-hackathon-malaysia-2026) | 黑客松 · 线下 · 吉隆坡 | — | 2026-12-05 | [公告](https://luma.com/rugks7th) |
| [V2Fun 3D AI Hackathon 海外线上赛区「One Room, Infinite Worlds」](https://ourart.ai/hackathons/#event/v2fun-3d-ai-hackathon-online-2026) | 黑客松 · 线上 | — | 2026-12-05 | [公告](https://v2fun.ai/ads/hackathon-one-room) |
| [AI Alignment Hackathon](https://ourart.ai/hackathons/#event/ai-alignment-hackathon-brazil-2026) | 黑客松 · 混合 · 弗洛里亚诺波利斯 | — | 2026-12-07 | [公告](https://aialignmentfoundation.org/hackathons/brazil-alignment-2026) |
| [BuildGood 斋月全球线上 Buildathon](https://ourart.ai/hackathons/#event/buildgood-ramadan-global-buildathon-2026) | 黑客松 · 线上 | — | 2026-12-07 | [公告](https://build.launchgood.com/) |
| [Seed STEM 计划·分子逆合成挑战赛](https://ourart.ai/hackathons/#event/bytedance-seed-stem-retrosynthesis-challenge-2026) | 黑客松 · 线上 | — | 2026-12-07 | [公告](https://seed.bytedance.com/zh/blog/seed-stem-%E8%AE%A1%E5%88%92-%E5%88%86%E5%AD%90%E9%80%86%E5%90%88%E6%88%90%E6%8C%91%E6%88%98%E8%B5%9B%E5%90%AF%E5%8A%A8) |
| [AI Kaushal 黑客松 2026](https://ourart.ai/hackathons/#event/ai-kaushal-hackathon-2026) | 黑客松 · 线下 · 待公布 | — | 2026-12-08 | [公告](https://www.inmobi.com/ai-kaushal) |
| [Claude Holiday Build Day](https://ourart.ai/hackathons/#event/claude-holiday-build-day-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-08 | [公告](https://luma.com/claudesf) |
| [ConstructEd 2026](https://ourart.ai/hackathons/#event/devpost-32228) | 黑客松 · 线上 | — | 2026-12-08 | [公告](https://constructed-2026.devpost.com/) |
| [CSAI RESEARCH &#124; WINTER 26](https://ourart.ai/hackathons/#event/devpost-32350) | 黑客松 · 线上 | — | 2026-12-08 | [公告](https://csai-research-winter-26.devpost.com/) |
| [HackTheFashion Global 2026](https://ourart.ai/hackathons/#event/hackthefashion-global-2026) | 黑客松 · 线上 | — | 2026-12-08 | [公告](https://hackthefashion-global-26.devpost.com/) · [来源](https://hackthefashion-global-26.devpost.com/details/dates) |
| [Burn The Chat · OpenUI 开发赛](https://ourart.ai/hackathons/#event/openui-burn-the-chat-buildathon-2026) | 黑客松 · 线上 | — | 2026-12-08 | [公告](https://www.burnthechat.com/) |
| [Claude x Sim 黑客松](https://ourart.ai/hackathons/#event/claude-x-sim-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-09 | [公告](https://luma.com/wkbxlawk) |
| [Build with Qwen：AutoRAG 黑客松](https://ourart.ai/hackathons/#event/build-with-qwen-autorag-hackathon-seoul-2026) | 黑客松 · 线下 · 首尔 | — | 2026-12-10 | [公告](https://luma.com/pcd9sjr8) |
| [Cardano DevX 黑客松](https://ourart.ai/hackathons/#event/cardano-devx-hackathon-2026) | 黑客松 · 线上 | — | 2026-12-10 | [公告](https://alwaystrue.io/hackathon) |
| [Computational Science Challenge](https://ourart.ai/hackathons/#event/devpost-32369) | 黑客松 · 线上 | — | 2026-12-10 | [公告](https://computational-science.devpost.com/) |
| [Future Materials](https://ourart.ai/hackathons/#event/devpost-32370) | 黑客松 · 线上 | — | 2026-12-10 | [公告](https://future-materials.devpost.com/) |
| [Smart Infrastructure](https://ourart.ai/hackathons/#event/devpost-32372) | 黑客松 · 线上 | — | 2026-12-10 | [公告](https://smart-infrastructure.devpost.com/) |
| [Built for ChatGPT Hackathon](https://ourart.ai/hackathons/#event/openai-built-for-chatgpt-hackathon-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-10 | [公告](https://cerebralvalley.ai/e/openai-built-for-chatgpt-sf-hackathon) |
| [Ryze Hacks 2026](https://ourart.ai/hackathons/#event/ryze-hacks-2026) | 黑客松 · 线上 | — | 2026-12-10 | [公告](https://ryzehacks.devpost.com/) · [来源](https://ryzehacks.devpost.com/details/dates) |
| [Agent Stack 48 AI 智能体与工具黑客松](https://ourart.ai/hackathons/#event/agent-stack-48-lablab-2026) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://lablab.build/ai-hackathons/agent-stack-48-ai-agents-hackathon) |
| [LOCAL HACK：Copernicus Berlin × AMD 柏林本地 AI 一日黑客松](https://ourart.ai/hackathons/#event/amd-local-hack-copernicus-berlin-2026) | 黑客松 · 线下 · 柏林 | — | 2026-12-11 | [公告](https://luma.com/5lklw2of) |
| [Rogue AI: Early Warning &amp; Attribution Hackathon](https://ourart.ai/hackathons/#event/apart-agent-attribution-hackathon-2026) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://apartresearch.com/sprints/agent-attribution-2026) |
| [Claude Community × Nova 黑客松：重新发明职场社交](https://ourart.ai/hackathons/#event/claude-nova-hackathon-madrid-2026) | 黑客松 · 线下 · 马德里 | — | 2026-12-11 | [公告](https://luma.com/claude-xmxw) |
| [Hack the Heck: AI Hacking Hackathon](https://ourart.ai/hackathons/#event/codewall-hack-the-heck-london-2026) | 黑客松 · 线下 · 伦敦 | — | 2026-12-11 | [公告](https://luma.com/woinor1c) |
| [CSEE × OpenAI 黑客松「Make It Exist」](https://ourart.ai/hackathons/#event/csee-openai-hackathon-munich-2026) | 黑客松 · 线下 · 慕尼黑 | — | 2026-12-11 | [公告](https://makeitexist.csee.tech/) |
| [Durable Agents Hack Day](https://ourart.ai/hackathons/#event/durable-agents-hack-day-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-11 | [公告](https://luma.com/sf-2pgv) |
| [Forgis × NVIDIA Physical AI Hackathon](https://ourart.ai/hackathons/#event/forgis-nvidia-physical-ai-hackathon-zurich-2026) | 黑客松 · 线下 · 苏黎世 | — | 2026-12-11 | [公告](https://luma.com/oj617tvc) |
| [The Great Business Bake Off](https://ourart.ai/hackathons/#event/great-business-bake-off-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-11 | [公告](https://luma.com/bakeoff) |
| [LaunchHacks V](https://ourart.ai/hackathons/#event/launchhacks-v-2026) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://launchhacks-v.devpost.com/) · [来源](https://launchhacks-v.devpost.com/details/dates) |
| [麦迪逊大道媒体广告黑客松](https://ourart.ai/hackathons/#event/madison-avenue-hackathon-2026) | 黑客松 · 线下 · 纽约 | — | 2026-12-11 | [公告](https://luma.com/event/evt-yQFrRDxWUhfQztP) |
| [SourceHacks V1](https://ourart.ai/hackathons/#event/sourcehacks-v1-2026) | 黑客松 · 线上 | — | 2026-12-11 | [公告](https://sourcehacksv1.devpost.com/) · [来源](https://sourcehacksv1.devpost.com/details/dates) |
| [Blind Spot Hackathon 2026](https://ourart.ai/hackathons/#event/blind-spot-hackathon-2026) | 黑客松 · 线上 | — | 2026-12-12 | [公告](https://www.blindspothack.io/) |
| [HackerRank Orchestrate 假日版黑客松](https://ourart.ai/hackathons/#event/hackerrank-orchestrate-december-2026) | 黑客松 · 线上 | — | 2026-12-12 | [公告](https://www.hackerrank.com/hackerrank-orchestrate-december26) |
| [HK AI Week Hackathon](https://ourart.ai/hackathons/#event/hk-ai-week-hackathon-2026) | 黑客松 · 线上 | — | 2026-12-12 | [公告](https://luma.com/mf11yxkq) |
| [Merry Shipmas 圣诞黑客松](https://ourart.ai/hackathons/#event/merry-shipmas-hackathon-2026) | 黑客松 · 混合 · 多地 · 全球 | — | 2026-12-12 | [公告](https://merryshipmas.com/) |
| [Paris AI Hackathon 网络安全场](https://ourart.ai/hackathons/#event/paris-ai-hackathon-cybersecurity-2026) | 黑客松 · 线下 · 巴黎 | — | 2026-12-12 | [公告](https://luma.com/59bj0lgf) |
| [V2Fun 3D AI 黑客松「房间异想」国内赛区](https://ourart.ai/hackathons/#event/v2fun-3d-ai-hackathon-shanghai-2026) | 黑客松 · 线下 · 上海 · 中国 | — | 2026-12-12 | [公告](https://v2fun.art/ads/hackathon-one-room-cn) |
| [NeuroAI Hackathon](https://ourart.ai/hackathons/#event/devpost-32274) | 黑客松 · 线上 | — | 2026-12-13 | [公告](https://neuroai-hackathon.devpost.com/) |
| [2026 永續智慧創新黑客松](https://ourart.ai/hackathons/#event/sustainability-hackathon-tw-2026) | 黑客松 · 混合 · 台中 | — | 2026-12-13 | [公告](https://sustainabilityhackathon-tw.org/) |
| [Sleigh the Backlog](https://ourart.ai/hackathons/#event/vercel-factory-sleigh-the-backlog-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-13 | [公告](https://luma.com/sleigh) |
| [Fireworks Ultra-fast Buildathon](https://ourart.ai/hackathons/#event/fireworks-ultra-fast-buildathon-2026) | 黑客松 · 线上 | — | 2026-12-14 | [公告](https://ultra-fast-buildathon.fireworks.ai/) |
| [MIT AI 与机器人黑客松·曼谷 2026](https://ourart.ai/hackathons/#event/mit-ai-robotics-hackathon-bangkok-2026) | 黑客松 · 线下 · 曼谷 | — | 2026-12-14 | [公告](https://www.media.mit.edu/events/ai-robotics-hackathon-bangkok-2026/) |
| [Agentic AI Hackathon 2.0](https://ourart.ai/hackathons/#event/agentic-ai-hackathon-2-aws-builder-loft-sf-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-15 | [公告](https://luma.com/12545fxr) |
| [Machine Learning for Microscopy Hackathon 3](https://ourart.ai/hackathons/#event/ml-microscopy-hackathon-3-2026) | 黑客松 · 混合 · 待公布 | — | 2026-12-15 | [公告](https://kaliningroup.github.io/mic_hackathon_3/) |
| [AI 入企黑客松 · 永联实业专场](https://ourart.ai/hackathons/#event/suzhou-yonglian-ai) | 黑客松 · 线下 · 张家港 · 中国 | — | 2026-12-16 | [公告](https://apply.orionsheep.com/yl/) |
| [Winter Hacks 印度学生线上黑客松](https://ourart.ai/hackathons/#event/aws-wemakedevs-winter-hacks-2026) | 黑客松 · 线上 | — | 2026-12-17 | [公告](https://www.wemakedevs.org/aws/winter) |
| [Night Shift](https://ourart.ai/hackathons/#event/wemakedevs-night-shift-hackathon-2026) | 黑客松 · 线上 | — | 2026-12-17 | [公告](https://www.wemakedevs.org/hackathons/nightshift) |
| [AgentVerse Winterhack 圣诞版 AI 智能体黑客松](https://ourart.ai/hackathons/#event/agentverse-winterhack-2026) | 黑客松 · 线下 · 旧金山 | — | 2026-12-18 | [公告](https://luma.com/finch-yeg0) |
| [BayHack 2026 大湾区黑客松](https://ourart.ai/hackathons/#event/bayhack-foshan-2026) | 黑客松 · 线下 · 佛山 · 中国 | — | 2026-12-18 | [公告](https://bayhack.cn/) |
| [HackFlows S1 · 青岛纺织谷](https://ourart.ai/hackathons/#event/hackflows-s1) | 黑客松 · 线下 · 青岛 · 中国 | — | 2026-12-18 | [公告](https://hackflows.cn/zh-CN) |
| [SAIG 数命 SPU 国际 AI 大赛](https://ourart.ai/hackathons/#event/saig-shuming-spu-ai-hackathon-2026) | 黑客松 · 线下 · 武汉 · 中国 | — | 2026-12-18 | [公告](https://www.dlife.love/saig/) |
| [Real World CTF 智能体挑战赛·第一届](https://ourart.ai/hackathons/#event/real-world-ctf-agent-challenge-2026) | 黑客松 · 线上 | — | 2026-12-19 | [公告](https://realworldctf.cn/) |
| [软件谷首届 OPC 黑客松](https://ourart.ai/hackathons/#event/software-valley-opc-hackathon-nanjing-2026) | OPC · 线下 · 南京 · 中国 | — | 2026-12-19 | [公告](https://mp.weixin.qq.com/s/TZu6FCfLF0FofVuPvNGDyw) |
| [昇腾 AI 行业创新大赛·2026 制造行业算子专场](https://ourart.ai/hackathons/#event/ascend-cann-manufacturing-operator-2026) | 黑客松 · 混合 · 广州 · 中国 | — | 2026-12-20 | [公告](https://cann-mfg.gccorg.com/) |
| [Global FinTech Innovation Challenge 2026](https://ourart.ai/hackathons/#event/devpost-32284) | 黑客松 · 线上 | — | 2026-12-20 | [公告](https://global-fintech-2026.devpost.com/) |
| [Global Mathematical Modeling &amp; Innovation Challenge](https://ourart.ai/hackathons/#event/devpost-32355) | 黑客松 · 线上 | — | 2026-12-20 | [公告](https://gil-math-modeling.devpost.com/) |
| [CiV Advent Mini-CTF Week](https://ourart.ai/hackathons/#event/devpost-32435) | 黑客松 · 线上 | — | 2026-12-20 | [公告](https://civ-advent-mini-ctf-week.devpost.com/) |
| [ForgeHacks 2026 年12月场](https://ourart.ai/hackathons/#event/forgehacks-december-2026) | 黑客松 · 线上 | — | 2026-12-20 | [公告](https://forgehacks-december-2026.devpost.com/) · [来源](https://forgehacks-december-2026.devpost.com/details/dates) |
| [Hebbian × OpenAI 具身 AI 黑客松 2026](https://ourart.ai/hackathons/#event/hebbian-openai-physical-ai-hackathon-2026) | 黑客松 · 线下 · 新加坡 | — | 2026-12-20 | [公告](https://luma.com/8lkh4gy4) |
| [checkpoint x lineage — unfinished business](https://ourart.ai/hackathons/#event/devpost-32395) | 黑客松 · 线上 | — | 2026-12-21 | [公告](https://checkpoint-x-lineage.devpost.com/) |
| [Agora Edtech Sprint (HCM)](https://ourart.ai/hackathons/#event/devpost-32387) | 黑客松 · 线下 · 待公布 · Vietnam | — | 2026-12-22 | [公告](https://agora-edtech-sprint-hcm.devpost.com/) |
| [CodeStorm Karachi - Hack Day 2026](https://ourart.ai/hackathons/#event/devpost-32408) | 黑客松 · 线下 · 待公布 · Saylani IT Training | — | 2026-12-22 | [公告](https://codestorm-karachi-hack-day.devpost.com/) |
| [清迈 ETHChiangmai 与长寿健康黑客松](https://ourart.ai/hackathons/#event/ethchiangmai-longevity-hackathon-2026) | 黑客松 · 线下 · 清迈 · 泰国 | — | 2026-12-26 | [公告](https://chiangmai.devfolio.co/) |
| [Slapjam #4 AI 游戏创作赛](https://ourart.ai/hackathons/#event/slapjam-4-2026) | 黑客松 · 线上 | — | 2026-12-29 | [公告](https://slapjam.ai/) |
| [evensonarisnord](https://ourart.ai/hackathons/#event/devpost-27097) | 黑客松 · 线上 | — | 2026-12-31 | [公告](https://evensonarisnord.devpost.com/) |
| [Hack Canada 2027](https://ourart.ai/hackathons/#event/hack-canada-2027) | 黑客松 · 线下 · 多伦多 · 加拿大 | — | 2027-01-08 | [公告](https://hackcanada.org/) |
| [MIT iQuHACK 2027](https://ourart.ai/hackathons/#event/mit-iquhack) | 黑客松 · 线下 · 剑桥（美国） | — | 2027-01-29 | [公告](https://iquhack.mit.edu/) |
| [10Alytics Global Hackathon 2026](https://ourart.ai/hackathons/#event/10alytics-global-hackathon-2026) | 黑客松 · 线上 | — | — | [公告](https://www.10alytics.io/hackathon) |
| [ACC 2026 × WorkBuddy 超级个体极限挑战赛](https://ourart.ai/hackathons/#event/acc-workbuddy-super-individual-2026) | 黑客松 · 线下 · 北京 · 中国 | — | — | [公告](https://www.pingwest.com/a/318148) |
| [AgentHack Shanghai](https://ourart.ai/hackathons/#event/agenthack-shanghai-elastic-qoder-2026) | 黑客松 · 线下 · 上海 · 中国 | — | — | [公告](https://elastic.huodongxing.com/event/5885527618000) |
| [AI for Church Hackathon 2026](https://ourart.ai/hackathons/#event/ai-for-church-hackathon-2026) | 黑客松 · 线上 | — | — | [公告](https://aiforchurch.com/hackathon) |
| [「AI上天津」网络精品共创邀请赛 · AI 网络音视频赛道](https://ourart.ai/hackathons/#event/ai-shang-tianjin-2026) | 黑客松 · 线上 | — | — | [公告](https://feature.people.cn/tj/page.html) |
| [#AI4Elections 尼日利亚选举创新黑客松](https://ourart.ai/hackathons/#event/ai4elections-hackathon-2026) | 黑客松 · 混合 · 待公布 | — | — | [公告](https://ai4elections.risenetworks.org/) |
| [全球 AI4Science Hackathon 2026](https://ourart.ai/hackathons/#event/ai4science-hackathon-2026) | 黑客松 · 混合 · 香港 | — | — | [公告](https://sciencepal.ai/hackathon?lang=zh) |
| [Airwallex Agentic Banking Hackathon](https://ourart.ai/hackathons/#event/airwallex-agentic-banking-hackathon-2026) | 黑客松 · 混合 · 旧金山 | — | — | [公告](https://airwallex.hackerearth.com/) |
| [支付宝AI付 PAYATHON 2026](https://ourart.ai/hackathons/#event/alipay-payathon-2026) | 黑客松 · 混合 · 杭州 · 中国 | — | — | [公告](https://aipay.alipay.com/community/events/payathon-2026) |
| [Anker 首届黑客松挑战赛](https://ourart.ai/hackathons/#event/anker-hackathon) | 黑客松 · 线下 · 深圳 · 中国 | — | — | [公告](https://career.anker.com.cn/hackathon/) |
| [ARC Prize 2026](https://ourart.ai/hackathons/#event/arc-prize-2026) | 黑客松 · 线上 | — | — | [公告](https://arcprize.org/) |
| [AWS Trainium Frontier Competition](https://ourart.ai/hackathons/#event/aws-trainium-frontier-2026) | 黑客松 · 线上 | — | — | [公告](https://trainium-frontier.devpost.com/) |
| [Axis HackSprint 2.0](https://ourart.ai/hackathons/#event/axis-hacksprint-2-0-2026) | 黑客松 · 线下 · 待公布 · 印度 | — | — | [公告](https://unstop.com/o/B7kZHbI) |
| [Base44 × Contra $10K Build Challenge](https://ourart.ai/hackathons/#event/base44-contra-build-challenge-2026) | 黑客松 · 线上 | — | — | [公告](https://contra.com/community/topic/base44challenge/guidelines) |
| [BoC 金融科技黑客松 7.0](https://ourart.ai/hackathons/#event/boc-fintech-hackathon-7-0) | 黑客松 · 线下 · 尼科西亚 | — | — | [公告](https://bochackathon.net/) |
| [BuildX Hackathon](https://ourart.ai/hackathons/#event/buildx-hackathon-2026) | 黑客松 · 线下 · 钦奈 | — | — | [公告](https://www.t-hub.co/buildx-hackathon) |
| [Cal Hacks 13.0](https://ourart.ai/hackathons/#event/cal-hacks-13-2026) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://www.calhacks.io/) |
| [第 12 届 CASSINI 黑客松·布加勒斯特站](https://ourart.ai/hackathons/#event/cassini-12th-hackathon-bucharest-2026) | 黑客松 · 线下 · 待公布 | — | — | [公告](https://www.cassini.eu/hackathons/romania) |
| [彰化銀行 e財寶金融數位轉型黑客松 2026](https://ourart.ai/hackathons/#event/changhua-bank-fintech-hackathon-2026) | 黑客松 · 混合 · 多地 · 中国 | — | — | [公告](https://chb2026youth.com/hackathon/) |
| [长江杯2026全球AI蛋白质设计挑战赛](https://ourart.ai/hackathons/#event/changjiang-cup-ai-protein-design-2026) | 黑客松 · 线上 | — | — | [公告](https://aiprotein.sjtu.edu.cn/) |
| [Claude Impact Lab 旧金山站 · AI 信任与安全](https://ourart.ai/hackathons/#event/claude-impact-lab-sf-trust-safety-2026) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://luma.com/claude-sf-impact-lab) |
| [Clocked Build Challenge 2026](https://ourart.ai/hackathons/#event/clocked-build-challenge-2026) | 黑客松 · 线上 | — | — | [公告](https://clocked.rezolve.ai/challenge) |
| [第十五届中国创新创业大赛·工业智能体专业赛](https://ourart.ai/hackathons/#event/cncie-industrial-agents-2026) | 创业赛 · 混合 · 北京 · 中国 | — | — | [公告](https://kw.beijing.gov.cn/xwdt/kcyx/kcyxkchd/202608/t20260821_4831164.html) |
| [Code for a Billion 黑客松 2026](https://ourart.ai/hackathons/#event/code-for-a-billion-2026) | 黑客松 · 线上 | — | — | [公告](https://codeforindia.org/hackathon) |
| [Code with Claude: Women in AI Hackathon](https://ourart.ai/hackathons/#event/code-with-claude-women-in-ai-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://luma.com/nbo2dlnu) |
| [Long Tail：CoinGecko API × Superteam Solana 黑客松](https://ourart.ai/hackathons/#event/coingecko-superteam-long-tail-hackathon-2026) | 黑客松 · 线上 | — | — | [公告](https://superteam.fun/earn/hackathon/long-tail/) |
| [Cortensor Hackathon #4](https://ourart.ai/hackathons/#event/cortensor-4) | 黑客松 · 线上 | — | — | [公告](https://docs.cortensor.network/community-and-ecosystem/hackathon/hackathon-4) |
| [2026「数字武当杯」AI 应用创新大赛](https://ourart.ai/hackathons/#event/digital-wudang-cup-ai-2026) | 黑客松 · 线上 | — | — | [公告](https://customers.wdszwd.com/) |
| [DOE GEMS Prize Challenge](https://ourart.ai/hackathons/#event/doe-gems-prize-challenge-2026) | 黑客松 · 线上 | — | — | [公告](https://www.drivendata.org/competitions/306/competition-doe-gems/) |
| [DurHack 2026](https://ourart.ai/hackathons/#event/durhack-2026) | 黑客松 · 线下 · 杜伦 | — | — | [公告](https://durhack.com/) |
| [emma 多云 GPU 黑客松](https://ourart.ai/hackathons/#event/emma-multi-cloud-hackathon-2026) | 黑客松 · 线上 | — | — | [公告](https://hackathon.emma.ms/) |
| [Enveda CASMI 2026](https://ourart.ai/hackathons/#event/enveda-casmi-2026) | 黑客松 · 线上 | — | — | [公告](https://www.kaggle.com/competitions/enveda-CASMI26-molecule-id-mass-spectra/) |
| [2026 Epic AI MegaJam](https://ourart.ai/hackathons/#event/epic-ai-megajam-2026) | 黑客松 · 混合 · 旧金山 | — | — | [公告](https://www.unrealengine.com/news/2026-epic-ai-megajam) |
| [第四届「神仙湖」国际创新创业大赛](https://ourart.ai/hackathons/#event/fairylake-shenxianhu-2026) | 创业赛 · 混合 · 深圳 · 中国 | — | — | [公告](https://fairylakecompetition.cuhk.edu.cn/) |
| [IEEE GenAI for Good 城市版挑战赛 2026](https://ourart.ai/hackathons/#event/genai-for-good-challenge-cities-edition-2026) | 黑客松 · 线上 | — | — | [公告](https://ieeeht.org/get-involved/funding-opportunities/genai-for-good/) |
| [General Intuition Hackathon London](https://ourart.ai/hackathons/#event/general-intuition-hackathon-london-2026) | 黑客松 · 线下 · 伦敦 | — | — | [公告](https://luma.com/mzdghl3p) |
| [2026 金鸡电影 AI 极客松](https://ourart.ai/hackathons/#event/golden-rooster-ai-hackathon-2026) | 黑客松 · 线下 · 厦门 · 中国 | — | — | [公告](https://www.cgrhfff.com/news-center/41987/) |
| [Humanity's First Exam 出题赛](https://ourart.ai/hackathons/#event/google-deepmind-humanitys-first-exam-kaggle-2026) | 黑客松 · 线上 | — | — | [公告](https://www.kaggle.com/competitions/hfe-competition) |
| [GOSIM 2026 巡天智能体](https://ourart.ai/hackathons/#event/gosim-agentic-observer-2026) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/GXkubtul0YJA1uSc6t0LXw) |
| [HackAlem AI](https://ourart.ai/hackathons/#event/hackalem-ai-2026) | 黑客松 · 线下 · 阿斯塔纳 | — | — | [公告](https://www.hackalem.ai/) |
| [hackaTUM 2026](https://ourart.ai/hackathons/#event/hackatum-2026) | 黑客松 · 线下 · 慕尼黑 | — | — | [公告](https://hack.tum.de/) |
| [HackGlobal 2026 全球学生 AI 黑客松](https://ourart.ai/hackathons/#event/hackglobal-2026) | 黑客松 · 线上 | — | — | [公告](https://community.vultr.com/e/hackglobal-2026) |
| [HackIAmm 2026](https://ourart.ai/hackathons/#event/hackiamm-2026) | 黑客松 · 线下 · 待公布 | — | — | [公告](https://hackiamm.com/) |
| [HackSheffield11](https://ourart.ai/hackathons/#event/hacksheffield-11-2026) | 黑客松 · 线下 · 谢菲尔德 | — | — | [公告](https://hacksheffield.uk/) |
| [heypcb Hardware Challenge](https://ourart.ai/hackathons/#event/heypcb-hardware-challenge-2026) | 黑客松 · 线上 | — | — | [公告](https://heypcb.ai/challenge) |
| [Higgsfield RUN:TIME 黑客松](https://ourart.ai/hackathons/#event/higgsfield-runtime-hackathon-2026) | 黑客松 · 线上 | — | — | [公告](https://higgsfield.ai/contests/runtime-contest) |
| [香港跨院校生成式 AI 黑客松](https://ourart.ai/hackathons/#event/hk-genai-hackathon-sdgs-2026) | 黑客松 · 线下 · 香港 | — | — | [公告](https://www.hack4sdg.com/) |
| [荣耀·英特尔 AI 智造创新赛](https://ourart.ai/hackathons/#event/honor-intel-ai-smart-innovation-2026) | 黑客松 · 混合 · 深圳 · 中国 | — | — | [公告](https://www.honor.com/cn/ai-smart-innovation-challenge/) |
| [115 年新竹政策黑客松](https://ourart.ai/hackathons/#event/hsinchu-policy-hackathon-2026) | 黑客松 · 线下 · 待公布 · 中国 | — | — | [公告](https://115hsinchuhackathon.com/) |
| [工业文化创新发展大赛·2026人工智能未来设计赛](https://ourart.ai/hackathons/#event/industrial-culture-ai-future-design-2026) | 黑客松 · 混合 · 东莞 · 中国 | — | — | [公告](https://www.tscup-design.com/) |
| [江苏省AI＋科学与工程黑客松](https://ourart.ai/hackathons/#event/jiangsu-ai-science-engineering-2026) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/lKWZKb2aahlHWpwDOEihpw) |
| [2026「锦创杯」青年黑客松](https://ourart.ai/hackathons/#event/jinchuang-cup-youth-hackathon-2026) | 黑客松 · 线下 · 成都 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/d7cnb1CjAAx9Ley7NN42IQ) |
| [JPHACKS 2026](https://ourart.ai/hackathons/#event/jphacks-2026) | 黑客松 · 线下 · 东京 | — | — | [公告](https://jphacks.com/) |
| [Google Gemma 4 Developer Agent Competition](https://ourart.ai/hackathons/#event/kaggle-gemma-4-developer-agent-2026) | 黑客松 · 线上 | — | — | [公告](https://www.kaggle.com/competitions/gemma-4-developer-agent) |
| [开物黑客松·高校场](https://ourart.ai/hackathons/#event/kaiwu-hackathon-fuzhou-campus-2026) | 黑客松 · 线下 · 福州 · 中国 | — | — | [公告](https://www.huodongxing.com/event/9883938191800) |
| [Kartika 网络安全黑客松 2026](https://ourart.ai/hackathons/#event/kartika-cyber-hackathon-2026) | 黑客松 · 混合 · 雅加达 | — | — | [公告](https://kartikacyberhackathon.id/) |
| [Kiro「鬼点子」计划](https://ourart.ai/hackathons/#event/kiro-guidianzi-2026) | 黑客松 · 线上 | — | — | [公告](https://builderx.csdn.net/activity-site/kiro/index) |
| [LUMS CleanTech Hackathon 2026](https://ourart.ai/hackathons/#event/lums-cleantech-hackathon-2026) | 黑客松 · 线下 · 拉合尔 | — | — | [公告](https://lce.lums.edu.pk/cleantech-hackathon-2026/) |
| [Mathathon: Old Problems, New Proofs](https://ourart.ai/hackathons/#event/mathathon-caltech-2026) | 黑客松 · 混合 · 帕萨迪纳 | — | — | [公告](https://mathathonchallenge.com/) |
| [MatrixNext 2026 企业智能体黑客松](https://ourart.ai/hackathons/#event/matrixnext-2026) | 黑客松 · 混合 · 上海 · 中国 | — | — | [公告](https://matrixorigin.cn/matrixnext) |
| [美图产品挑战赛 Meitu Hatch Catch](https://ourart.ai/hackathons/#event/meitu-hatch-catch) | 黑客松 · 线上 | — | — | [公告](https://mhc.meitu.com/zh-cn) |
| [秒哒·应用美学黑客松](https://ourart.ai/hackathons/#event/miaoda-app-aesthetics-hackathon-2026) | 黑客松 · 混合 · 上海 · 中国 | — | — | [公告](https://app-cdcugxfs7bwh.appmiaoda.com/) |
| [MindPulse「STORY: ON」AIGC 创作黑客松](https://ourart.ai/hackathons/#event/mindpulse-story-on-aigc-hackathon-2026) | 黑客松 · 线下 · 北京 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/dPDE9bTUH_Vxb8KIlzPmDA) |
| [Monad Blitz 广州站](https://ourart.ai/hackathons/#event/monad-blitz-guangzhou-2026) | 黑客松 · 线下 · 广州 | — | — | [公告](https://luma.com/blitz-guangzhou-nov-2026) |
| [Muse Spark Open Kernel Challenge](https://ourart.ai/hackathons/#event/muse-spark-open-kernel-challenge-2026) | 黑客松 · 线上 | — | — | [公告](https://openkernelchallenge.dev/) |
| [Naïve Autonomous Company Hackathon](https://ourart.ai/hackathons/#event/naive-autonomous-company-hackathon-2026) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://events.ycombinator.com/naive-autonomous-companies-hackathon) |
| [Nexconn Build Challenge 2026](https://ourart.ai/hackathons/#event/nexconn-build-challenge-2026) | 黑客松 · 线上 | — | — | [公告](https://reskilll.com/hack/nexconn/) |
| [NVIDIA DGX Spark 黑客松](https://ourart.ai/hackathons/#event/nvidia-dgx-spark-3) | 黑客松 · 混合 · 苏州 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/QW85aTIWAbiQvZqFeoUFHw) |
| [OpenAI Build Week](https://ourart.ai/hackathons/#event/openai-build-week) | 黑客松 · 线上 | — | — | [公告](https://openai.com/build-week/) |
| [Own Your Intelligence Hackathon](https://ourart.ai/hackathons/#event/own-your-intelligence) | 黑客松 · 线下 · 旧金山 | — | — | [公告](https://events.ycombinator.com/gstack-qm-river-memorable-hackathon) |
| [第十期飞桨黑客松](https://ourart.ai/hackathons/#event/paddle-hackathon-10-2026) | 黑客松 · 线上 | — | — | [公告](https://github.com/PaddlePaddle/Paddle/issues/78292) |
| [第五届琶洲算法大赛·具身机器人场景应用大赛](https://ourart.ai/hackathons/#event/pazhou-embodied-robot-application-2026) | 黑客松 · 混合 · 广州 · 中国 | — | — | [公告](https://www.aicompetition-pz.com/topic_detail/42) |
| [第五届琶洲算法大赛·具身智能世界模型挑战赛](https://ourart.ai/hackathons/#event/pazhou-embodied-world-model-2026) | 黑客松 · 混合 · 广州 · 中国 | — | — | [公告](https://www.aicompetition-pz.com/topic_detail/58) |
| [第五届琶洲算法大赛·女性专题赛「算法向善・她智未来」](https://ourart.ai/hackathons/#event/pazhou-women-ai-2026) | 黑客松 · 混合 · 广州 · 中国 | — | — | [公告](https://www.aicompetition-pz.com/topic_detail/48) |
| [第二届石油和化工行业人工智能创新大赛](https://ourart.ai/hackathons/#event/petrochemical-ai-innovation-2026) | 黑客松 · 混合 · 北京 · 中国 | — | — | [公告](https://workshop-ui-platform-outside.eop.hollicube.com/competition/) |
| [2026 野革盃台灣棒球數據黑客松](https://ourart.ai/hackathons/#event/rebas-baseball-data-hackathon-2026) | 黑客松 · 混合 · 台中 | — | — | [公告](https://event.rebas.tw/2026-baseball-data-hackathon) |
| [2026 三好 AI 创新应用竞赛](https://ourart.ai/hackathons/#event/sanhao-ai-innovation-competition-2026) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://3goodai.fgu.edu.tw/) |
| [SEED Hackathon 2026 自主时代黑客松](https://ourart.ai/hackathons/#event/seed-hackathon-2026) | 黑客松 · 线上 | — | — | [公告](https://www.seedglobaleducation.com/hackathon-2026/explore) |
| [SH Hacks 2026](https://ourart.ai/hackathons/#event/sh-hacks-shanghai-2026) | 黑客松 · 混合 · 上海 · 中国 | — | — | [公告](https://shhacks.com/) |
| [SharkByte 2026](https://ourart.ai/hackathons/#event/sharkbyte-2026) | 黑客松 · 线下 · 迈阿密 | — | — | [公告](https://shark-byte.io/) |
| [SHEIN AI 创新挑战赛](https://ourart.ai/hackathons/#event/shein-ai-innovation-challenge-2026) | 黑客松 · 混合 · 南京 · 中国 | — | — | [公告](https://careers.shein.cn/ai-challenge) |
| [SPECS Hack: Brussels '26](https://ourart.ai/hackathons/#event/specs-hack-brussels-2026) | 黑客松 · 线下 · 布鲁塞尔 | — | — | [公告](https://devevents.specs.com/specshackbrussels26) |
| [Startup Buildathon India 2026](https://ourart.ai/hackathons/#event/startup-buildathon-india-2026) | 黑客松 · 混合 · 班加罗尔 | — | — | [公告](https://startupbuildathon.com/) |
| [sunhacks 9.0](https://ourart.ai/hackathons/#event/sunhacks-9-2026) | 黑客松 · 线下 · 坦佩 | — | — | [公告](https://2026.sunhacks.io/) |
| [汤泉黑客松](https://ourart.ai/hackathons/#event/tangquan-hackathon) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/eo8uhB-yBOuJcGpg37wvFA) |
| [Team1 Vietnam UniHack](https://ourart.ai/hackathons/#event/team1-vietnam-unihack-2026) | 黑客松 · 混合 · 待公布 | — | — | [公告](https://team1vn.xyz/) |
| [Tech4Bharat 2026](https://ourart.ai/hackathons/#event/tech4bharat-gavs-hackathon-2026) | 黑客松 · 混合 · 班加罗尔 | — | — | [公告](https://www.thegavshackathon.com/) |
| [2026 腾讯 SSV「科技向善」AI 视频大赛](https://ourart.ai/hackathons/#event/tencent-ssv-ai-for-good-video-2026) | 黑客松 · 线上 | — | — | [公告](https://docs.qq.com/form/page/DRVdUYmV6c0xqREtI) |
| [清华FRCBS Protein Design Competition 2026](https://ourart.ai/hackathons/#event/tsinghua-frcbs-protein-design-competition-2026) | 黑客松 · 线上 | — | — | [公告](https://www.fbs.frcbs.tsinghua.edu.cn/competition/PDC2026) |
| [TUM.ai Makeathon 2026](https://ourart.ai/hackathons/#event/tum-ai-makeathon-2026) | 黑客松 · 线下 · 慕尼黑 | — | — | [公告](https://makeathon.tum-ai.com/) |
| [UB Hacking 2026](https://ourart.ai/hackathons/#event/ub-hacking-2026) | 黑客松 · 线下 · 布法罗 | — | — | [公告](https://ubhacking.cse.buffalo.edu/) |
| [网易智企帝王蟹黑客松](https://ourart.ai/hackathons/#event/wangyi-zhiqi-diwangxie-quzhou-2026) | 黑客松 · 混合 · 待公布 · 中国 | — | — | [公告](https://efpn4icfvhrsvx3g.mikecrm.com/kuJOmZC) |
| [WaytoAGI 爆款开场计划 AI 短片大赛](https://ourart.ai/hackathons/#event/waytoagi-ai-short-film) | 黑客松 · 线下 · 北京 · 中国 | — | — | [公告](https://mp.weixin.qq.com/s/WF2hfc2BL8F6gMvMjddmrw) |
| [Festive Hacks](https://ourart.ai/hackathons/#event/wemakedevs-festive-hacks-2026) | 黑客松 · 混合 · 班加罗尔 | — | — | [公告](https://www.wemakedevs.org/hackathons/festivehacks) |
| [未央黑客松 WeYoung Hackathon 2026](https://ourart.ai/hackathons/#event/weyoung-2026) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/AuxZ_5Ez4aiPZsaHg452Qw) |
| [小米浏览器 Vibe Coding 大赛](https://ourart.ai/hackathons/#event/xiaomi-browser-vibe-coding-contest-2026) | 黑客松 · 线上 | — | — | [公告](https://vibe-coding.browser.miui.com/) |
| [Zalo AI Challenge 2026](https://ourart.ai/hackathons/#event/zalo-ai-challenge-2026) | 黑客松 · 线上 | — | — | [公告](https://challenge.zalo.ai/) |
| [知乎黑客松 S3 · 湾区共创季](https://ourart.ai/hackathons/#event/zhihu-hackathon-s3-2026) | 黑客松 · 线上 | — | — | [公告](https://hackathon-s3.event.zhihu.com/) |
| [Zopia100·AIGC 影像武林大会](https://ourart.ai/hackathons/#event/zopia100) | 黑客松 · 线上 | — | — | [公告](https://mp.weixin.qq.com/s/Ru_5Q7HS9vUm5q9O4Zn-yQ) |

## 数据与刷新

我们从[黑123](https://hack123.henryht.sh/team)发现活动，回到赛事官网、主办方公告和报名页核对。可查阅[本批核对的公开字段](data/verified-20261221.json)。未公布报名日期的场次留空，部分往期活动按主办方公布的作品提交期列出。

数据来自 OurArt 的[编辑目录](https://ourart.ai/hackathons/catalog.json)及[公开聚合源](https://ourart.ai/hackathons/data/feed.json)。聚合源包括 [Hack Club](https://hackathons.hackclub.com/)、[GTM Hackathons](https://gtmhackathons.com/) 与 [Hackalendar](https://hackalendar.com/)。项目只收录公开赛事事实和链接。赛事名称与资料归各主办方所有。

GitHub Actions 计划每六小时同步一次。数据源失败或校验未通过时保留最近一次成功快照。用 Node.js 24 在仓库根目录运行以下命令即可复现。第二个命令会联网更新目录。

~~~sh
node --test scripts/events.test.mjs
node scripts/refresh.mjs
~~~
