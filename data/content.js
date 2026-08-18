window.AI_GUIDE_DATA = {
  "dataVersion": "1.3.0",
  "projects": [
    {
      "id": "project-001",
      "relatedTutorialIds": [
        "tutorial-001"
      ],
      "title": "个人主页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "自由职业者"
      ],
      "summary": "用 AI 做一个能展示自己、作品和联系方式的手机端主页。",
      "finalProduct": "一个可部署到 Vercel 或 Netlify 的个人主页。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "静态部署"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 1,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "作品集"
      ],
      "preparation": [
        "准备头像或昵称",
        "整理 3 个想展示的作品",
        "准备联系方式"
      ],
      "steps": [
        "写清楚个人定位",
        "生成页面结构",
        "补充作品卡片",
        "调整移动端样式",
        "本地预览",
        "部署并生成链接"
      ],
      "starterPrompt": "我想做一个手机端个人主页。请先问我 6 个问题，帮我确认定位、展示内容、作品卡片、联系方式和页面风格。然后生成一个简单可运行的静态网页项目，要求代码清晰、手机端优先、不要引入复杂框架。",
      "pitfalls": [
        "不要一开始追求炫酷动画",
        "联系方式不要暴露过多隐私",
        "先做一页，不要做复杂博客系统"
      ],
      "acceptance": [
        "手机打开不横向滚动",
        "能看到个人介绍和作品",
        "按钮可以跳转或复制联系方式"
      ],
      "monetization": [
        "作为作品集入口",
        "接单展示",
        "卖同款个人主页模板"
      ],
      "compliance": [
        "展示真实联系方式前先确认是否适合公开"
      ],
      "contentIdeas": [
        "发一条“我用 AI 做了自己的主页”",
        "对比修改前后的页面截图"
      ]
    },
    {
      "id": "project-002",
      "relatedTutorialIds": [
        "tutorial-001",
        "tutorial-003"
      ],
      "title": "BMI 计算器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "健身爱好者",
        "运营"
      ],
      "summary": "做一个输入身高体重后自动计算 BMI 的小工具。",
      "finalProduct": "一个可分享的 BMI 计算 H5 页面。",
      "tools": [
        "Bolt",
        "Kimi Code",
        "Cursor"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "表单计算"
      ],
      "estimatedTime": "1-2 小时",
      "difficulty": 1,
      "businessValue": 2,
      "contentValue": 3,
      "tags": [
        "新手",
        "H5/网页",
        "工具类"
      ],
      "preparation": [
        "准备 BMI 判断区间",
        "确认是否要展示健康提示"
      ],
      "steps": [
        "确定输入字段",
        "生成表单页面",
        "实现计算逻辑",
        "补充结果解释",
        "测试边界值",
        "生成分享文案"
      ],
      "starterPrompt": "请帮我做一个手机端 BMI 计算器 H5。先用普通人能看懂的话说明页面结构，再生成 HTML、CSS、JavaScript。要求输入身高和体重后立即显示 BMI、结果区间和一句温和提醒，并加入空值和异常值提示。",
      "pitfalls": [
        "不要把结果写成医学诊断",
        "不要收集用户真实身份信息"
      ],
      "acceptance": [
        "输入 170 和 60 可以算出结果",
        "空输入有提示",
        "结果说明不夸大"
      ],
      "monetization": [
        "健身账号引流",
        "健康课程落地页组件",
        "工具模板售卖"
      ],
      "compliance": [
        "健康建议只做参考，不能替代医生诊断"
      ],
      "contentIdeas": [
        "做一条“10 分钟做出健康小工具”的内容"
      ]
    },
    {
      "id": "project-003",
      "relatedTutorialIds": [
        "tutorial-005",
        "tutorial-002"
      ],
      "title": "待办事项小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "用 AI 做一个能新增、完成、删除任务的小程序。",
      "finalProduct": "一个可在微信开发者工具预览的待办事项小程序。",
      "tools": [
        "Cursor",
        "Trae",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 2,
      "contentValue": 4,
      "tags": [
        "新手",
        "小程序",
        "工具类"
      ],
      "preparation": [
        "微信开发者工具",
        "小程序测试号",
        "列出任务字段"
      ],
      "steps": [
        "确认任务字段",
        "生成首页列表",
        "实现新增任务",
        "实现完成和删除",
        "保存到本地存储",
        "测试空状态"
      ],
      "starterPrompt": "我想做一个微信小程序待办事项工具。请用微信小程序原生 WXML、WXSS、JavaScript 开发，不要登录、不要云开发。功能包括新增任务、标记完成、删除任务、本地存储和空状态。请先给项目结构，再逐个文件生成代码。",
      "pitfalls": [
        "不要先做账号系统",
        "不要把所有逻辑塞进一个复杂函数"
      ],
      "acceptance": [
        "可以新增任务",
        "可以标记完成",
        "关闭后数据还在"
      ],
      "monetization": [
        "做成效率工具模板",
        "给社群成员定制",
        "扩展成习惯打卡"
      ],
      "compliance": [
        "本地任务可能包含个人信息，不要默认上传云端"
      ],
      "contentIdeas": [
        "演示从一句话到可运行小程序的过程"
      ]
    },
    {
      "id": "project-004",
      "relatedTutorialIds": [
        "tutorial-002",
        "tutorial-005"
      ],
      "title": "记账小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "用 AI 做一个能记录收入和支出的微信小程序。",
      "finalProduct": "一个可在微信开发者工具预览的记账小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "小程序",
        "工具类"
      ],
      "preparation": [
        "微信开发者工具",
        "小程序 AppID，可先用测试号"
      ],
      "steps": [
        "明确记账字段",
        "生成页面结构",
        "实现新增记录",
        "实现统计展示",
        "本地预览和修复",
        "整理为作品"
      ],
      "starterPrompt": "请帮我用微信小程序原生开发一个记账小程序 MVP。不要登录、不要云开发、不要支付。功能包括收入/支出记录、金额、分类、备注、日期、历史列表、月度收入支出统计和本地存储。请先输出页面结构和数据结构，再逐步生成代码。",
      "pitfalls": [
        "不要一开始接支付",
        "先用本地存储，不要急着上云"
      ],
      "acceptance": [
        "可以新增记录",
        "可以查看历史",
        "关闭后数据还在"
      ],
      "monetization": [
        "广告流量主",
        "高级统计付费",
        "给小商家定制"
      ],
      "compliance": [
        "金额数据属于个人敏感信息，不要上传云端，除非有隐私说明"
      ],
      "contentIdeas": [
        "分享“半天做出记账小程序”的过程",
        "发功能截图和数据结构图"
      ]
    },
    {
      "id": "project-005",
      "relatedTutorialIds": [
        "tutorial-005",
        "tutorial-002"
      ],
      "title": "天气查询小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "新手开发者",
        "学生",
        "小程序练习者"
      ],
      "summary": "先用模拟数据做天气页，后续再替换成真实天气接口。",
      "finalProduct": "一个展示城市天气、温度和出行建议的小程序页面。",
      "tools": [
        "Trae",
        "Cursor",
        "Kimi Code"
      ],
      "techStack": [
        "微信小程序原生",
        "本地模拟数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 2,
      "contentValue": 3,
      "tags": [
        "新手",
        "小程序",
        "接口练习"
      ],
      "preparation": [
        "微信开发者工具",
        "准备 3 个城市的模拟天气数据"
      ],
      "steps": [
        "设计天气卡片",
        "写城市切换",
        "展示温度和建议",
        "处理空城市",
        "预留接口字段",
        "测试移动端"
      ],
      "starterPrompt": "请帮我做一个天气查询微信小程序练习项目。MVP 阶段不要调用真实第三方 API，先使用本地模拟数据。页面包含城市选择、当前天气、温度、湿度、未来三天和出行建议。请写清楚后续如何替换成真实接口。",
      "pitfalls": [
        "不要把第三方 API Key 写在前端",
        "接口失败要有提示"
      ],
      "acceptance": [
        "切换城市后天气会变化",
        "没有数据时有空状态",
        "页面手机端清爽"
      ],
      "monetization": [
        "本地生活账号内容工具",
        "小程序教学案例",
        "出行工具模板"
      ],
      "compliance": [
        "接入真实接口时要遵守接口服务条款"
      ],
      "contentIdeas": [
        "用模拟数据讲清楚接口项目怎么起步"
      ]
    },
    {
      "id": "project-006",
      "relatedTutorialIds": [
        "tutorial-003"
      ],
      "title": "H5 心理测试页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "内容创作者",
        "运营",
        "课程讲师"
      ],
      "summary": "做一个有题目、计分和结果页的轻量测试 H5。",
      "finalProduct": "一个手机端心理测试 H5，适合发布到公众号或社群。",
      "tools": [
        "Claude Code",
        "Bolt",
        "Cursor"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地题库"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "新手",
        "H5/网页",
        "内容运营"
      ],
      "preparation": [
        "测试主题",
        "10-20 道题",
        "3-4 种结果类型"
      ],
      "steps": [
        "确认测试主题",
        "生成题库结构",
        "实现答题流程",
        "实现计分结果",
        "优化分享页",
        "补充免责声明"
      ],
      "starterPrompt": "我想做一个手机端 H5 心理测试页。请先问我测试主题、目标用户、题目数量、结果类型和传播场景。然后生成一个静态网页项目，包含欢迎页、答题页、进度、结果页和娱乐参考免责声明。",
      "pitfalls": [
        "不要包装成医学诊断",
        "题目不要太长",
        "先做 10 道题验证传播感"
      ],
      "acceptance": [
        "可以连续答题",
        "结果页能按分数展示",
        "有“仅供娱乐参考”提醒"
      ],
      "monetization": [
        "课程引流",
        "社群裂变",
        "品牌人格测试定制"
      ],
      "compliance": [
        "心理测试必须标注娱乐参考，不能声称诊断或治疗"
      ],
      "contentIdeas": [
        "发测试链接和结果海报",
        "做测试主题选题合集"
      ]
    },
    {
      "id": "project-007",
      "relatedTutorialIds": [
        "tutorial-003"
      ],
      "title": "MBTI 测试 H5",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "内容创作者",
        "社群运营",
        "学生"
      ],
      "summary": "做一个娱乐向 MBTI 风格测试页，强调分享和结果文案。",
      "finalProduct": "一个可分享的 MBTI 风格 H5 测试。",
      "tools": [
        "Bolt",
        "Claude Code",
        "Kimi Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地计分"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 5,
      "tags": [
        "新手",
        "H5/网页",
        "内容运营"
      ],
      "preparation": [
        "测试主题",
        "结果类型文案",
        "分享标题"
      ],
      "steps": [
        "设计结果类型",
        "写题目和选项",
        "生成答题页面",
        "实现维度计分",
        "做结果页",
        "移动端测试"
      ],
      "starterPrompt": "请帮我做一个娱乐向 MBTI 风格 H5 测试，不要声称这是官方 MBTI，也不要做心理诊断。请用本地题库和本地计分，实现欢迎页、答题页、结果页和分享文案。",
      "pitfalls": [
        "不要使用官方商标暗示权威认证",
        "结果文案要轻松，不要绝对化"
      ],
      "acceptance": [
        "题目能逐题切换",
        "结果和选择有关",
        "手机端页面不卡顿"
      ],
      "monetization": [
        "公众号涨粉",
        "品牌活动页",
        "课程预热"
      ],
      "compliance": [
        "避免冒充官方 MBTI，结果只做娱乐参考"
      ],
      "contentIdeas": [
        "发“你的 AI 编程人格是哪种”测试"
      ]
    },
    {
      "id": "project-008",
      "relatedTutorialIds": [
        "tutorial-004"
      ],
      "title": "课程落地页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "知识博主",
        "课程讲师",
        "运营"
      ],
      "summary": "用 AI 做一个介绍课程、收集线索的手机端落地页。",
      "finalProduct": "一个课程介绍 H5 页面，包含卖点、目录、适合人群和报名按钮。",
      "tools": [
        "Bolt",
        "Claude Code",
        "Cursor"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "静态部署"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "变现"
      ],
      "preparation": [
        "课程名称",
        "目标人群",
        "3 个核心卖点",
        "报名方式"
      ],
      "steps": [
        "梳理课程卖点",
        "生成页面结构",
        "写课程目录",
        "加入报名 CTA",
        "适配手机端",
        "部署上线"
      ],
      "starterPrompt": "我有一个课程想做手机端落地页。请先问我课程名称、目标用户、痛点、结果承诺、课程目录、价格和报名方式。然后帮我生成一个清爽的静态落地页，文案要像朋友介绍，不要夸大收益。",
      "pitfalls": [
        "不要夸大效果或承诺收益",
        "表单收集信息要说明用途"
      ],
      "acceptance": [
        "首屏能看懂课程价值",
        "报名按钮明显",
        "移动端阅读舒服"
      ],
      "monetization": [
        "课程报名",
        "社群转化",
        "训练营预售"
      ],
      "compliance": [
        "涉及个人信息收集要提供隐私说明"
      ],
      "contentIdeas": [
        "展示 AI 如何把课程大纲变成落地页"
      ]
    },
    {
      "id": "project-009",
      "relatedTutorialIds": [
        "tutorial-004",
        "tutorial-003",
        "tutorial-010"
      ],
      "title": "活动报名页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "运营",
        "社群主理人",
        "活动策划"
      ],
      "summary": "做一个能介绍活动并引导报名的轻量 H5。",
      "finalProduct": "一个活动报名 H5，可展示时间、地点、嘉宾和报名方式。",
      "tools": [
        "Bolt",
        "Cursor",
        "Kimi Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "静态部署"
      ],
      "estimatedTime": "2-4 小时",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "H5/网页",
        "内容运营",
        "变现"
      ],
      "preparation": [
        "活动主题",
        "时间地点",
        "报名方式",
        "嘉宾信息"
      ],
      "steps": [
        "确认活动信息",
        "生成活动页",
        "补充报名 CTA",
        "加入常见问题",
        "移动端测试",
        "发布到社群"
      ],
      "starterPrompt": "请帮我做一个手机端活动报名页。页面要包含活动主题、适合人群、时间地点、嘉宾、流程、报名按钮和常见问题。先用静态页面，不接支付和真实表单。",
      "pitfalls": [
        "不要收集无关个人信息",
        "线下活动要写清楚退款或取消规则"
      ],
      "acceptance": [
        "活动信息完整",
        "报名入口清楚",
        "手机端一屏能看到核心信息"
      ],
      "monetization": [
        "活动报名",
        "线索收集",
        "社群转化"
      ],
      "compliance": [
        "收集手机号或微信号时需要隐私说明"
      ],
      "contentIdeas": [
        "把活动海报升级成可打开的报名页"
      ]
    },
    {
      "id": "project-010",
      "relatedTutorialIds": [
        "tutorial-001",
        "tutorial-004"
      ],
      "title": "简历生成器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "学生",
        "求职者",
        "职场人"
      ],
      "summary": "输入基础信息后生成一份简洁的网页简历。",
      "finalProduct": "一个手机端简历生成工具，可预览简历内容。",
      "tools": [
        "Claude Code",
        "Cursor",
        "Bolt"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地表单"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "工具类"
      ],
      "preparation": [
        "简历字段",
        "目标岗位",
        "示例经历"
      ],
      "steps": [
        "设计表单字段",
        "生成预览模板",
        "实现输入联动",
        "加入保存提醒",
        "优化打印样式",
        "测试长文本"
      ],
      "starterPrompt": "请帮我做一个简历生成器 H5。用户输入姓名、目标岗位、教育经历、项目经历、技能和联系方式后，页面右侧或下方实时生成简洁简历预览。MVP 阶段只用本地状态，不上传数据。",
      "pitfalls": [
        "不要默认上传用户简历",
        "长文本要避免撑破页面"
      ],
      "acceptance": [
        "输入后预览会更新",
        "手机端表单可用",
        "关闭刷新前提醒用户保存"
      ],
      "monetization": [
        "求职服务引流",
        "简历模板售卖",
        "一对一修改服务"
      ],
      "compliance": [
        "简历包含个人敏感信息，默认只保存在本地"
      ],
      "contentIdeas": [
        "发“AI 做了一个简历生成器”的案例"
      ]
    },
    {
      "id": "project-011",
      "relatedTutorialIds": [
        "tutorial-003"
      ],
      "title": "黄金矿工小游戏",
      "type": "H5/网页",
      "stage": "进阶",
      "persona": [
        "前端练习者",
        "游戏爱好者",
        "内容创作者"
      ],
      "summary": "做一个轻量小游戏，练习 Canvas、碰撞和计分。",
      "finalProduct": "一个可在浏览器打开的黄金矿工风格小游戏。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Canvas",
        "JavaScript"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 2,
      "contentValue": 5,
      "tags": [
        "H5/网页",
        "小游戏",
        "进阶"
      ],
      "preparation": [
        "游戏规则说明",
        "素材风格",
        "关卡目标"
      ],
      "steps": [
        "定义游戏循环",
        "实现钩子摆动",
        "加入物体和碰撞",
        "实现计分",
        "加入重开按钮",
        "测试手机触控"
      ],
      "starterPrompt": "请帮我做一个手机端可玩的黄金矿工小游戏 MVP。用 Canvas 和 JavaScript 实现钩子摆动、点击发射、抓取物体、计分、倒计时和重新开始。先用简单图形占位，代码结构要方便后续替换素材。",
      "pitfalls": [
        "不要一开始做复杂关卡系统",
        "手机触控要比键盘优先"
      ],
      "acceptance": [
        "可以开始和重开",
        "点击后钩子能抓取物体",
        "分数和倒计时正常"
      ],
      "monetization": [
        "小游戏内容传播",
        "广告流量",
        "给品牌活动定制"
      ],
      "compliance": [
        "避免使用未经授权的游戏素材"
      ],
      "contentIdeas": [
        "做一条“AI 帮我写小游戏”的演示视频"
      ]
    },
    {
      "id": "project-012",
      "relatedTutorialIds": [
        "tutorial-006",
        "tutorial-013"
      ],
      "title": "Chrome 摘要插件",
      "type": "插件",
      "stage": "进阶",
      "persona": [
        "职场人",
        "研究者",
        "效率工具爱好者"
      ],
      "summary": "做一个读取当前网页文本并生成摘要的浏览器插件壳。",
      "finalProduct": "一个 Chrome 插件 MVP，先完成页面读取和摘要展示占位。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Chrome Extension Manifest V3",
        "JavaScript"
      ],
      "estimatedTime": "1 天",
      "difficulty": 4,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "插件",
        "效率工具",
        "进阶"
      ],
      "preparation": [
        "Chrome 浏览器",
        "插件目录",
        "摘要调用方式说明"
      ],
      "steps": [
        "生成 Manifest",
        "读取当前页面文本",
        "做 popup 面板",
        "加入摘要按钮",
        "先用本地摘要占位",
        "预留 API 调用位置"
      ],
      "starterPrompt": "请帮我做一个 Chrome 摘要插件 MVP，使用 Manifest V3。先不要接真实 AI API，先实现读取当前页面标题和正文片段、popup 展示、点击按钮生成本地模拟摘要。请说明后续如何安全接入服务端 API。",
      "pitfalls": [
        "不要把 API Key 写进插件前端",
        "权限只申请必要范围"
      ],
      "acceptance": [
        "插件能加载",
        "能显示当前页面标题",
        "点击后出现摘要内容"
      ],
      "monetization": [
        "效率工具订阅",
        "企业内部工具",
        "内容创作者素材整理"
      ],
      "compliance": [
        "读取网页内容要遵守网站和浏览器扩展规则"
      ],
      "contentIdeas": [
        "演示插件如何帮你读长文章"
      ]
    },
    {
      "id": "project-013",
      "relatedTutorialIds": [
        "tutorial-006"
      ],
      "title": "AI 简历优化器",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "求职者",
        "职业顾问",
        "独立开发者"
      ],
      "summary": "做一个输入简历和岗位后给出优化建议的 MVP。",
      "finalProduct": "一个简历优化 Web MVP，MVP 可先用模拟建议展示流程。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Next.js",
        "本地模拟数据",
        "后续接 AI API"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "SaaS/MVP",
        "变现",
        "工具类"
      ],
      "preparation": [
        "目标岗位样例",
        "简历示例",
        "隐私说明草稿"
      ],
      "steps": [
        "设计输入流程",
        "生成建议卡片",
        "做结果页",
        "加入导出占位",
        "补隐私提醒",
        "规划 API 接入"
      ],
      "starterPrompt": "请帮我设计一个 AI 简历优化器 MVP。MVP 阶段先不接真实 AI API，用模拟建议跑通流程。页面包括简历输入、目标岗位输入、分析中状态、优化建议、改写示例和隐私提醒。",
      "pitfalls": [
        "不要上传真实简历到不可信服务",
        "不要承诺一定拿到 offer"
      ],
      "acceptance": [
        "输入后能看到建议",
        "有隐私提醒",
        "流程能完整演示"
      ],
      "monetization": [
        "简历修改服务",
        "模板售卖",
        "求职训练营引流"
      ],
      "compliance": [
        "简历属于敏感个人信息，必须说明存储和使用方式"
      ],
      "contentIdeas": [
        "做简历前后对比内容"
      ]
    },
    {
      "id": "project-014",
      "relatedTutorialIds": [
        "tutorial-006"
      ],
      "title": "预约系统 MVP",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "小商家",
        "独立开发者",
        "服务业从业者"
      ],
      "summary": "做一个服务项目、时间选择和预约记录的最小系统。",
      "finalProduct": "一个预约系统 Web MVP，可展示服务和模拟预约。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Next.js",
        "Supabase",
        "Vercel"
      ],
      "estimatedTime": "2-4 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "SaaS/MVP",
        "变现",
        "服务业"
      ],
      "preparation": [
        "服务项目列表",
        "可预约时段",
        "商家联系方式"
      ],
      "steps": [
        "定义预约字段",
        "生成用户端页面",
        "生成管理列表",
        "接入数据保存",
        "处理重复预约",
        "部署演示版"
      ],
      "starterPrompt": "请帮我做一个预约系统 MVP。目标用户是小型服务商家。功能包括服务项目展示、选择日期和时段、填写联系方式、提交预约、商家查看预约列表。请先用最小数据表设计和页面结构开始。",
      "pitfalls": [
        "不要一开始做复杂排班",
        "个人联系方式要合规收集"
      ],
      "acceptance": [
        "用户可以提交预约",
        "商家能看到预约列表",
        "重复时段有提示"
      ],
      "monetization": [
        "卖给本地商家",
        "SaaS 订阅",
        "定制开发"
      ],
      "compliance": [
        "收集手机号或微信号需要隐私政策和用途说明"
      ],
      "contentIdeas": [
        "展示如何把线下预约变成小系统"
      ]
    },
    {
      "id": "project-015",
      "relatedTutorialIds": [
        "tutorial-006"
      ],
      "title": "数据可视化看板",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "运营",
        "产品经理",
        "数据分析新手"
      ],
      "summary": "用模拟数据做一个能看趋势、排行和关键指标的看板。",
      "finalProduct": "一个移动端友好的数据看板页面。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "React/Vue 或静态 HTML",
        "本地 JSON 数据"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "SaaS/MVP",
        "数据看板",
        "进阶"
      ],
      "preparation": [
        "指标名称",
        "模拟数据",
        "看板使用场景"
      ],
      "steps": [
        "确定核心指标",
        "准备模拟数据",
        "生成卡片和趋势图",
        "加入筛选",
        "测试移动端",
        "整理成作品"
      ],
      "starterPrompt": "请帮我做一个数据可视化看板 MVP。先用本地 JSON 模拟数据，不接数据库。看板包含 4 个核心指标、趋势图、排行榜和简单筛选。要求手机端也能看清楚。",
      "pitfalls": [
        "不要一开始做复杂权限",
        "模拟数据要接近真实业务"
      ],
      "acceptance": [
        "指标显示正确",
        "筛选会更新数据",
        "手机端不拥挤"
      ],
      "monetization": [
        "给商家做经营看板",
        "运营咨询服务",
        "模板售卖"
      ],
      "compliance": [
        "真实业务数据上线前要脱敏"
      ],
      "contentIdeas": [
        "用一张看板讲清楚业务变化"
      ]
    },
    {
      "id": "project-016",
      "relatedTutorialIds": [
        "tutorial-007",
        "tutorial-016"
      ],
      "title": "Figma 设计稿转页面",
      "type": "设计转代码",
      "stage": "进阶",
      "persona": [
        "设计师",
        "前端开发者",
        "独立开发者"
      ],
      "summary": "让 AI 根据 Figma 或截图还原一个可运行页面。",
      "finalProduct": "一个接近设计稿的静态页面或小程序页面。",
      "tools": [
        "Claude Code",
        "Figma MCP",
        "Cursor"
      ],
      "techStack": [
        "HTML/CSS 或小程序原生",
        "设计稿标注"
      ],
      "estimatedTime": "半天-1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "设计转代码",
        "H5/网页",
        "进阶"
      ],
      "preparation": [
        "Figma 链接或截图",
        "页面尺寸",
        "素材导出"
      ],
      "steps": [
        "整理设计稿",
        "让 AI 描述布局",
        "生成页面结构",
        "还原样式",
        "截图对比",
        "逐项修正"
      ],
      "starterPrompt": "我会给你一个 Figma 设计稿或截图。请先用文字拆解页面布局、颜色、字号、间距和组件，再生成可运行代码。实现后请给我一份对照检查清单，方便我用截图继续反馈修改。",
      "pitfalls": [
        "不要只看一张低清截图",
        "素材版权要确认",
        "不要让 AI 随意改设计层级"
      ],
      "acceptance": [
        "主要布局一致",
        "颜色和间距接近",
        "移动端不溢出"
      ],
      "monetization": [
        "设计稿切图服务",
        "前端模板交付",
        "设计师提效"
      ],
      "compliance": [
        "确认设计稿和素材有使用授权"
      ],
      "contentIdeas": [
        "发布设计稿到页面的前后对比"
      ]
    },
    {
      "id": "project-017",
      "relatedTutorialIds": [
        "tutorial-008",
        "tutorial-020"
      ],
      "title": "飞书日报 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "团队负责人",
        "运营",
        "效率工具玩家"
      ],
      "summary": "让 Agent 汇总信息并生成飞书日报草稿。",
      "finalProduct": "一个日报自动化流程，先做草稿生成和人工确认。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "Webhook",
        "飞书 API",
        "自动化工作流"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "自动化 Agent",
        "效率工具",
        "进阶"
      ],
      "preparation": [
        "日报模板",
        "信息来源",
        "飞书机器人或 Webhook"
      ],
      "steps": [
        "定义日报模板",
        "整理输入来源",
        "生成 Agent 流程",
        "加入人工确认",
        "发送到飞书",
        "记录日志"
      ],
      "starterPrompt": "请帮我设计一个飞书日报 Agent。目标是每天汇总指定信息源，生成日报草稿，并在人工确认后发送到飞书群。请先给工作流设计，明确触发器、输入、处理、人工确认、发送和日志。",
      "pitfalls": [
        "不要默认自动群发",
        "不要读取无权限信息",
        "失败要有日志"
      ],
      "acceptance": [
        "能生成日报草稿",
        "发送前需要人工确认",
        "失败时能看到原因"
      ],
      "monetization": [
        "企业提效服务",
        "自动化模板",
        "团队内训"
      ],
      "compliance": [
        "企业数据和内部消息不能随意发送到外部模型"
      ],
      "contentIdeas": [
        "展示“日报不用手写”的自动化流程图"
      ]
    },
    {
      "id": "project-018",
      "relatedTutorialIds": [
        "tutorial-008",
        "tutorial-015",
        "tutorial-019"
      ],
      "title": "公众号选题自动化工具",
      "type": "内容运营",
      "stage": "进阶",
      "persona": [
        "自媒体人",
        "运营",
        "内容团队"
      ],
      "summary": "把选题收集、分类和标题生成做成半自动流程。",
      "finalProduct": "一个选题库和标题生成流程 MVP。",
      "tools": [
        "OpenClaw",
        "Claude Code",
        "Hermes Agent"
      ],
      "techStack": [
        "表格/Notion/飞书多维表",
        "自动化工作流"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "内容运营",
        "自动化 Agent",
        "变现"
      ],
      "preparation": [
        "账号定位",
        "选题来源",
        "标题风格"
      ],
      "steps": [
        "定义选题字段",
        "收集样例内容",
        "设计分类规则",
        "生成标题建议",
        "加入人工筛选",
        "沉淀选题库"
      ],
      "starterPrompt": "请帮我设计一个公众号选题自动化工具。它要根据账号定位，把输入的素材整理成选题、分类、标题建议、目标读者和发布时间建议。所有发布动作必须人工确认。",
      "pitfalls": [
        "不要采集侵权内容",
        "标题不要夸张误导",
        "不要自动发布"
      ],
      "acceptance": [
        "输入素材后能得到选题表",
        "标题风格可调整",
        "发布前保留人工判断"
      ],
      "monetization": [
        "内容代运营",
        "选题咨询",
        "卖选题模板"
      ],
      "compliance": [
        "尊重版权，不抓取或洗稿他人内容"
      ],
      "contentIdeas": [
        "做一篇“AI 如何帮我规划 30 天选题”"
      ]
    },
    {
      "id": "project-019",
      "relatedTutorialIds": [
        "tutorial-006"
      ],
      "title": "知识库问答助手",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "团队负责人",
        "客服",
        "知识管理者"
      ],
      "summary": "把文档变成能问答的助手，MVP 先做本地问答演示。",
      "finalProduct": "一个知识库问答 Web MVP，后续可接 RAG。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 页面",
        "本地文档示例",
        "后续接向量库"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "SaaS/MVP",
        "知识库",
        "进阶"
      ],
      "preparation": [
        "FAQ 文档",
        "目标用户问题",
        "权限边界"
      ],
      "steps": [
        "整理知识文档",
        "设计问答界面",
        "先做本地匹配",
        "展示答案来源",
        "处理无答案",
        "规划 RAG 接入"
      ],
      "starterPrompt": "请帮我做一个知识库问答助手 MVP。先用本地 FAQ JSON 数据，不接真实大模型和向量库。页面包含问题输入、答案展示、来源片段、无答案提示和隐私提醒。请说明后续 RAG 接入路径。",
      "pitfalls": [
        "不要把内部文档随便上传",
        "答案要显示来源",
        "无答案时不要胡编"
      ],
      "acceptance": [
        "输入常见问题能返回答案",
        "答案有来源",
        "无匹配时提示人工确认"
      ],
      "monetization": [
        "企业知识库服务",
        "客服提效工具",
        "内部培训系统"
      ],
      "compliance": [
        "企业内部文档需做权限控制和脱敏"
      ],
      "contentIdeas": [
        "演示“把常见问题变成问答助手”"
      ]
    },
    {
      "id": "project-020",
      "relatedTutorialIds": [
        "tutorial-002",
        "tutorial-005"
      ],
      "title": "电商展示小程序",
      "type": "小程序",
      "stage": "接触过 AI 编程",
      "persona": [
        "小商家",
        "运营",
        "小程序练习者"
      ],
      "summary": "做一个展示商品、分类和详情的轻量小程序。",
      "finalProduct": "一个可预览的商品展示小程序，暂不接支付。",
      "tools": [
        "Trae",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "微信小程序原生",
        "本地商品数据"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "小程序",
        "变现",
        "电商"
      ],
      "preparation": [
        "商品图片",
        "商品分类",
        "联系方式或咨询方式"
      ],
      "steps": [
        "整理商品字段",
        "生成商品列表",
        "实现分类筛选",
        "实现商品详情",
        "加入咨询按钮",
        "测试空状态"
      ],
      "starterPrompt": "请帮我做一个电商展示微信小程序 MVP。不要登录、不要支付、不要云开发。使用本地商品数据，实现首页商品列表、分类筛选、商品详情、收藏或咨询入口，并说明后续如何接入云开发和支付。",
      "pitfalls": [
        "不要一开始接支付",
        "商品图片要压缩",
        "价格和库存要避免误导"
      ],
      "acceptance": [
        "能按分类查看商品",
        "能打开商品详情",
        "咨询入口清楚"
      ],
      "monetization": [
        "商家展示页",
        "私域成交",
        "小程序定制服务"
      ],
      "compliance": [
        "商品宣传不能夸大，食品药品等类目要注意资质"
      ],
      "contentIdeas": [
        "展示小商家如何先做展示版再上线交易"
      ]
    },
    {
      "id": "project-021",
      "relatedTutorialIds": [
        "tutorial-009"
      ],
      "title": "番茄专注钟小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "用倒计时和完成记录，帮用户开始一段专注时间。",
      "finalProduct": "一个可设置时长、暂停并记录专注次数的小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "businessValue": 2,
      "contentValue": 4,
      "tags": [
        "新手",
        "小程序",
        "效率工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“设置专注时长、开始和暂停倒计时”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“设置专注时长”所需字段",
        "设置专注时长",
        "开始和暂停倒计时",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“番茄专注钟小程序”MVP。目标是：用倒计时和完成记录，帮用户开始一段专注时间。 使用 微信小程序原生、本地存储，核心功能包括设置专注时长、开始和暂停倒计时、记录完成次数。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“设置专注时长”可以正常使用",
        "“开始和暂停倒计时”可以正常使用",
        "“记录完成次数”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "默认只使用本地数据；收集个人信息前必须说明用途"
      ],
      "contentIdeas": [
        "展示“番茄专注钟小程序”从想法到可运行版本的过程",
        "整理番茄专注钟小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-022",
      "relatedTutorialIds": [
        "tutorial-017"
      ],
      "title": "喝水打卡小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "记录每天喝水次数，用简单进度提醒自己补水。",
      "finalProduct": "一个有每日目标、快捷打卡和历史记录的小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "businessValue": 2,
      "contentValue": 3,
      "tags": [
        "新手",
        "小程序",
        "健康习惯"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“设置每日目标、快捷喝水打卡”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“设置每日目标”所需字段",
        "设置每日目标",
        "快捷喝水打卡",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“喝水打卡小程序”MVP。目标是：记录每天喝水次数，用简单进度提醒自己补水。 使用 微信小程序原生、本地存储，核心功能包括设置每日目标、快捷喝水打卡、查看当天进度。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“设置每日目标”可以正常使用",
        "“快捷喝水打卡”可以正常使用",
        "“查看当天进度”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "只做生活习惯提醒，不提供医疗诊断或治疗建议"
      ],
      "contentIdeas": [
        "展示“喝水打卡小程序”从想法到可运行版本的过程",
        "整理喝水打卡小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-023",
      "relatedTutorialIds": [
        "tutorial-017"
      ],
      "title": "习惯打卡小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "创建习惯并每天打卡，看到连续完成天数。",
      "finalProduct": "一个支持新建习惯、每日打卡和连续天数统计的小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "小程序",
        "效率工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“创建习惯、每日打卡”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“创建习惯”所需字段",
        "创建习惯",
        "每日打卡",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“习惯打卡小程序”MVP。目标是：创建习惯并每天打卡，看到连续完成天数。 使用 微信小程序原生、本地存储，核心功能包括创建习惯、每日打卡、统计连续天数。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“创建习惯”可以正常使用",
        "“每日打卡”可以正常使用",
        "“统计连续天数”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "默认只使用本地数据；收集个人信息前必须说明用途"
      ],
      "contentIdeas": [
        "展示“习惯打卡小程序”从想法到可运行版本的过程",
        "整理习惯打卡小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-024",
      "relatedTutorialIds": [
        "tutorial-017"
      ],
      "title": "单词卡片小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "用翻卡方式复习单词、释义和例句。",
      "finalProduct": "一个支持卡片翻面、标记掌握和复习进度的小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "小程序",
        "学习工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“浏览单词卡片、翻面查看释义”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“浏览单词卡片”所需字段",
        "浏览单词卡片",
        "翻面查看释义",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“单词卡片小程序”MVP。目标是：用翻卡方式复习单词、释义和例句。 使用 微信小程序原生、本地存储，核心功能包括浏览单词卡片、翻面查看释义、标记掌握状态。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“浏览单词卡片”可以正常使用",
        "“翻面查看释义”可以正常使用",
        "“标记掌握状态”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "默认只使用本地数据；收集个人信息前必须说明用途"
      ],
      "contentIdeas": [
        "展示“单词卡片小程序”从想法到可运行版本的过程",
        "整理单词卡片小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-025",
      "relatedTutorialIds": [],
      "title": "菜谱收藏小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "把常做的菜和步骤整理成随手可查的菜谱本。",
      "finalProduct": "一个支持分类、收藏和查看做法的本地菜谱小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "小程序",
        "生活工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“浏览菜谱分类、收藏常用菜谱”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“浏览菜谱分类”所需字段",
        "浏览菜谱分类",
        "收藏常用菜谱",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“菜谱收藏小程序”MVP。目标是：把常做的菜和步骤整理成随手可查的菜谱本。 使用 微信小程序原生、本地存储，核心功能包括浏览菜谱分类、收藏常用菜谱、查看食材和步骤。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“浏览菜谱分类”可以正常使用",
        "“收藏常用菜谱”可以正常使用",
        "“查看食材和步骤”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "菜谱图片需确认版权；涉及过敏原时应明确提醒用户自行判断"
      ],
      "contentIdeas": [
        "展示“菜谱收藏小程序”从想法到可运行版本的过程",
        "整理菜谱收藏小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-026",
      "relatedTutorialIds": [],
      "title": "旅行行李清单小程序",
      "type": "小程序",
      "stage": "新手",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "按旅行场景生成清单，出发前逐项勾选。",
      "finalProduct": "一个可选择场景、编辑物品并勾选完成的小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "2-4 小时",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "小程序",
        "旅行",
        "清单"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“选择旅行场景、编辑行李项目”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“选择旅行场景”所需字段",
        "选择旅行场景",
        "编辑行李项目",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“旅行行李清单小程序”MVP。目标是：按旅行场景生成清单，出发前逐项勾选。 使用 微信小程序原生、本地存储，核心功能包括选择旅行场景、编辑行李项目、勾选打包状态。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“选择旅行场景”可以正常使用",
        "“编辑行李项目”可以正常使用",
        "“勾选打包状态”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "默认只使用本地数据；收集个人信息前必须说明用途"
      ],
      "contentIdeas": [
        "展示“旅行行李清单小程序”从想法到可运行版本的过程",
        "整理旅行行李清单小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-027",
      "relatedTutorialIds": [],
      "title": "班级投票小程序",
      "type": "小程序",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "先用本地模拟数据完成发起投票、选择和结果展示。",
      "finalProduct": "一个包含投票列表、选项和结果页的小程序演示版。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 3,
      "contentValue": 3,
      "tags": [
        "接触过 AI 编程",
        "小程序",
        "校园",
        "互动"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“创建投票主题、提交单个选项”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“创建投票主题”所需字段",
        "创建投票主题",
        "提交单个选项",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“班级投票小程序”MVP。目标是：先用本地模拟数据完成发起投票、选择和结果展示。 使用 微信小程序原生、本地存储，核心功能包括创建投票主题、提交单个选项、展示投票结果。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“创建投票主题”可以正常使用",
        "“提交单个选项”可以正常使用",
        "“展示投票结果”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "MVP 使用模拟数据；真实投票需防重复提交并保护参与者隐私"
      ],
      "contentIdeas": [
        "展示“班级投票小程序”从想法到可运行版本的过程",
        "整理班级投票小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-028",
      "relatedTutorialIds": [],
      "title": "社群签到小程序",
      "type": "小程序",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "为活动或社群做一个轻量签到和名单确认页面。",
      "finalProduct": "一个可输入昵称、确认签到并查看模拟名单的小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 3,
      "tags": [
        "接触过 AI 编程",
        "小程序",
        "社群",
        "活动"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“填写签到信息、确认签到状态”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“填写签到信息”所需字段",
        "填写签到信息",
        "确认签到状态",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“社群签到小程序”MVP。目标是：为活动或社群做一个轻量签到和名单确认页面。 使用 微信小程序原生、本地存储，核心功能包括填写签到信息、确认签到状态、查看签到名单。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“填写签到信息”可以正常使用",
        "“确认签到状态”可以正常使用",
        "“查看签到名单”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "真实使用时只收集必要信息，并说明名单用途和保存时间"
      ],
      "contentIdeas": [
        "展示“社群签到小程序”从想法到可运行版本的过程",
        "整理社群签到小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-029",
      "relatedTutorialIds": [],
      "title": "门店菜单小程序",
      "type": "小程序",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "让顾客按分类查看菜品、价格和门店联系方式。",
      "finalProduct": "一个不接下单支付的门店菜单展示小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "小程序",
        "本地生活",
        "展示"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“按分类浏览菜品、查看菜品详情”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“按分类浏览菜品”所需字段",
        "按分类浏览菜品",
        "查看菜品详情",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“门店菜单小程序”MVP。目标是：让顾客按分类查看菜品、价格和门店联系方式。 使用 微信小程序原生、本地存储，核心功能包括按分类浏览菜品、查看菜品详情、联系门店。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“按分类浏览菜品”可以正常使用",
        "“查看菜品详情”可以正常使用",
        "“联系门店”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "价格、图片和食品描述必须真实；特殊食品类目需遵守资质要求"
      ],
      "contentIdeas": [
        "展示“门店菜单小程序”从想法到可运行版本的过程",
        "整理门店菜单小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-030",
      "relatedTutorialIds": [],
      "title": "宠物健康档案小程序",
      "type": "小程序",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "学生",
        "普通职场人"
      ],
      "summary": "记录宠物基本信息、疫苗和日常护理事项。",
      "finalProduct": "一个使用本地存储的宠物档案与护理记录小程序。",
      "tools": [
        "Trae",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "小程序",
        "宠物",
        "记录工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“建立宠物档案、记录疫苗和护理”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“建立宠物档案”所需字段",
        "建立宠物档案",
        "记录疫苗和护理",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“宠物健康档案小程序”MVP。目标是：记录宠物基本信息、疫苗和日常护理事项。 使用 微信小程序原生、本地存储，核心功能包括建立宠物档案、记录疫苗和护理、查看历史记录。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "不要一开始接登录、支付或云开发",
        "先用本地数据跑通核心流程",
        "真机前检查点击区域和空状态"
      ],
      "acceptance": [
        "“建立宠物档案”可以正常使用",
        "“记录疫苗和护理”可以正常使用",
        "“查看历史记录”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为作品集项目",
        "出售模板或提供定制",
        "扩展成垂直场景工具"
      ],
      "compliance": [
        "仅用于个人记录，不替代兽医诊断；不要上传证件或无关隐私"
      ],
      "contentIdeas": [
        "展示“宠物健康档案小程序”从想法到可运行版本的过程",
        "整理宠物健康档案小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-031",
      "relatedTutorialIds": [],
      "title": "快递费用计算器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "根据重量和地区，用本地规则估算快递费用。",
      "finalProduct": "一个输入重量、选择地区后显示估算价格的 H5。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "1-2 小时",
      "difficulty": 1,
      "businessValue": 2,
      "contentValue": 3,
      "tags": [
        "新手",
        "H5/网页",
        "计算器",
        "工具类"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“输入包裹重量、选择寄送地区”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“输入包裹重量”所需字段",
        "输入包裹重量",
        "选择寄送地区",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“快递费用计算器”MVP。目标是：根据重量和地区，用本地规则估算快递费用。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括输入包裹重量、选择寄送地区、计算预估费用。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“输入包裹重量”可以正常使用",
        "“选择寄送地区”可以正常使用",
        "“计算预估费用”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "结果必须标注为估算，实际价格以快递公司为准"
      ],
      "contentIdeas": [
        "展示“快递费用计算器”从想法到可运行版本的过程",
        "整理快递费用计算器的提示词和验收清单"
      ]
    },
    {
      "id": "project-032",
      "relatedTutorialIds": [],
      "title": "房贷月供计算器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "输入金额、期限和利率，查看等额本息月供估算。",
      "finalProduct": "一个带输入校验和还款摘要的房贷计算 H5。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "计算器",
        "金融工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“输入贷款参数、计算月供金额”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“输入贷款参数”所需字段",
        "输入贷款参数",
        "计算月供金额",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“房贷月供计算器”MVP。目标是：输入金额、期限和利率，查看等额本息月供估算。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括输入贷款参数、计算月供金额、展示总利息摘要。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“输入贷款参数”可以正常使用",
        "“计算月供金额”可以正常使用",
        "“展示总利息摘要”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "明确标注仅供测算参考，不构成贷款或投资建议"
      ],
      "contentIdeas": [
        "展示“房贷月供计算器”从想法到可运行版本的过程",
        "整理房贷月供计算器的提示词和验收清单"
      ]
    },
    {
      "id": "project-033",
      "relatedTutorialIds": [],
      "title": "年终奖计算器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "用可编辑的示例规则估算年终奖到手金额。",
      "finalProduct": "一个输入奖金后显示示例计算过程的 H5 工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "1-2 小时",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "计算器",
        "职场"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“输入奖金金额、选择示例规则”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“输入奖金金额”所需字段",
        "输入奖金金额",
        "选择示例规则",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“年终奖计算器”MVP。目标是：用可编辑的示例规则估算年终奖到手金额。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括输入奖金金额、选择示例规则、展示计算明细。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“输入奖金金额”可以正常使用",
        "“选择示例规则”可以正常使用",
        "“展示计算明细”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "税务规则会变化，页面应注明规则日期并建议以官方口径为准"
      ],
      "contentIdeas": [
        "展示“年终奖计算器”从想法到可运行版本的过程",
        "整理年终奖计算器的提示词和验收清单"
      ]
    },
    {
      "id": "project-034",
      "relatedTutorialIds": [],
      "title": "配色方案生成器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "选择主色后得到一组可复制的界面配色。",
      "finalProduct": "一个能生成色板、预览组件并复制色值的网页工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "2-4 小时",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 5,
      "tags": [
        "新手",
        "H5/网页",
        "设计工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“选择主色、生成配色色板”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“选择主色”所需字段",
        "选择主色",
        "生成配色色板",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“配色方案生成器”MVP。目标是：选择主色后得到一组可复制的界面配色。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括选择主色、生成配色色板、复制十六进制色值。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“选择主色”可以正常使用",
        "“生成配色色板”可以正常使用",
        "“复制十六进制色值”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "不要收集无关个人信息；对外发布前检查素材版权"
      ],
      "contentIdeas": [
        "展示“配色方案生成器”从想法到可运行版本的过程",
        "整理配色方案生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-035",
      "relatedTutorialIds": [],
      "title": "二维码电子名片",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "用一页展示个人介绍、联系方式和二维码。",
      "finalProduct": "一个适合手机打开和分享的电子名片页。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "1-2 小时",
      "difficulty": 1,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "个人品牌",
        "展示"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“展示个人信息、展示联系二维码”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“展示个人信息”所需字段",
        "展示个人信息",
        "展示联系二维码",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“二维码电子名片”MVP。目标是：用一页展示个人介绍、联系方式和二维码。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括展示个人信息、展示联系二维码、复制联系方式。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“展示个人信息”可以正常使用",
        "“展示联系二维码”可以正常使用",
        "“复制联系方式”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "公开前检查手机号、二维码和地址是否适合长期暴露"
      ],
      "contentIdeas": [
        "展示“二维码电子名片”从想法到可运行版本的过程",
        "整理二维码电子名片的提示词和验收清单"
      ]
    },
    {
      "id": "project-036",
      "relatedTutorialIds": [
        "tutorial-018"
      ],
      "title": "节日祝福生成页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "选择节日和语气，组合一段可复制的祝福文案。",
      "finalProduct": "一个使用本地文案模板的节日祝福 H5。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "1-2 小时",
      "difficulty": 1,
      "businessValue": 2,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "内容工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“选择节日主题、选择祝福语气”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“选择节日主题”所需字段",
        "选择节日主题",
        "选择祝福语气",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“节日祝福生成页”MVP。目标是：选择节日和语气，组合一段可复制的祝福文案。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括选择节日主题、选择祝福语气、复制生成文案。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“选择节日主题”可以正常使用",
        "“选择祝福语气”可以正常使用",
        "“复制生成文案”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "不要收集无关个人信息；对外发布前检查素材版权"
      ],
      "contentIdeas": [
        "展示“节日祝福生成页”从想法到可运行版本的过程",
        "整理节日祝福生成页的提示词和验收清单"
      ]
    },
    {
      "id": "project-037",
      "relatedTutorialIds": [
        "tutorial-018"
      ],
      "title": "婚礼邀请函 H5",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "用手机页面展示婚礼时间、地点、故事和导航信息。",
      "finalProduct": "一个可分享的单页婚礼邀请函 H5。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "新手",
        "H5/网页",
        "邀请函",
        "活动"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“展示婚礼信息、呈现照片和故事”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“展示婚礼信息”所需字段",
        "展示婚礼信息",
        "呈现照片和故事",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“婚礼邀请函 H5”MVP。目标是：用手机页面展示婚礼时间、地点、故事和导航信息。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括展示婚礼信息、呈现照片和故事、提供导航与联系入口。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“展示婚礼信息”可以正常使用",
        "“呈现照片和故事”可以正常使用",
        "“提供导航与联系入口”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "公开页面避免展示家庭住址等敏感信息；照片需获得当事人同意"
      ],
      "contentIdeas": [
        "展示“婚礼邀请函 H5”从想法到可运行版本的过程",
        "整理婚礼邀请函 H5的提示词和验收清单"
      ]
    },
    {
      "id": "project-038",
      "relatedTutorialIds": [
        "tutorial-018"
      ],
      "title": "产品发布倒计时页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "用倒计时和订阅占位页为新产品发布预热。",
      "finalProduct": "一个带产品亮点、倒计时和联系入口的单页网站。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "产品发布",
        "落地页"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“展示产品亮点、运行发布倒计时”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“展示产品亮点”所需字段",
        "展示产品亮点",
        "运行发布倒计时",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“产品发布倒计时页”MVP。目标是：用倒计时和订阅占位页为新产品发布预热。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括展示产品亮点、运行发布倒计时、提供联系或预约入口。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“展示产品亮点”可以正常使用",
        "“运行发布倒计时”可以正常使用",
        "“提供联系或预约入口”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "不要收集无关个人信息；对外发布前检查素材版权"
      ],
      "contentIdeas": [
        "展示“产品发布倒计时页”从想法到可运行版本的过程",
        "整理产品发布倒计时页的提示词和验收清单"
      ]
    },
    {
      "id": "project-039",
      "relatedTutorialIds": [
        "tutorial-010"
      ],
      "title": "在线问卷 H5",
      "type": "H5/网页",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "用本地题目完成单选、多选和提交结果演示。",
      "finalProduct": "一个有进度、校验和结果摘要的手机问卷 H5。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 3,
      "tags": [
        "接触过 AI 编程",
        "H5/网页",
        "表单",
        "调研"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“填写单选和多选题、校验必填题”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“填写单选和多选题”所需字段",
        "填写单选和多选题",
        "校验必填题",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“在线问卷 H5”MVP。目标是：用本地题目完成单选、多选和提交结果演示。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括填写单选和多选题、校验必填题、展示提交摘要。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“填写单选和多选题”可以正常使用",
        "“校验必填题”可以正常使用",
        "“展示提交摘要”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "真实收集问卷前需说明用途、保存期限和退出方式"
      ],
      "contentIdeas": [
        "展示“在线问卷 H5”从想法到可运行版本的过程",
        "整理在线问卷 H5的提示词和验收清单"
      ]
    },
    {
      "id": "project-040",
      "relatedTutorialIds": [],
      "title": "自由职业报价单生成器",
      "type": "H5/网页",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "填写服务项目、数量和单价，快速生成报价单预览。",
      "finalProduct": "一个可编辑条目、计算总价并打印的报价单网页。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "H5/网页",
        "商业工具",
        "自由职业"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“编辑报价条目、自动计算总价”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“编辑报价条目”所需字段",
        "编辑报价条目",
        "自动计算总价",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“自由职业报价单生成器”MVP。目标是：填写服务项目、数量和单价，快速生成报价单预览。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括编辑报价条目、自动计算总价、打印报价单。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“编辑报价条目”可以正常使用",
        "“自动计算总价”可以正常使用",
        "“打印报价单”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "报价单应明确有效期、服务范围和税费口径，不替代正式合同"
      ],
      "contentIdeas": [
        "展示“自由职业报价单生成器”从想法到可运行版本的过程",
        "整理自由职业报价单生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-041",
      "relatedTutorialIds": [],
      "title": "发票抬头管理工具",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "在本机保存常用发票抬头，使用时一键复制。",
      "finalProduct": "一个支持新增、编辑和复制抬头信息的本地网页工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 3,
      "tags": [
        "新手",
        "H5/网页",
        "办公工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“新增发票抬头、编辑常用信息”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“新增发票抬头”所需字段",
        "新增发票抬头",
        "编辑常用信息",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“发票抬头管理工具”MVP。目标是：在本机保存常用发票抬头，使用时一键复制。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括新增发票抬头、编辑常用信息、一键复制字段。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“新增发票抬头”可以正常使用",
        "“编辑常用信息”可以正常使用",
        "“一键复制字段”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "税号等信息只存本地，不得在未告知时上传"
      ],
      "contentIdeas": [
        "展示“发票抬头管理工具”从想法到可运行版本的过程",
        "整理发票抬头管理工具的提示词和验收清单"
      ]
    },
    {
      "id": "project-042",
      "relatedTutorialIds": [],
      "title": "Markdown 简历网页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "把 Markdown 简历内容转换成整洁的网页预览。",
      "finalProduct": "一个支持编辑 Markdown、实时预览和打印的简历页。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "简历",
        "作品集"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“编辑 Markdown 简历、实时预览排版”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“编辑 Markdown 简历”所需字段",
        "编辑 Markdown 简历",
        "实时预览排版",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Markdown 简历网页”MVP。目标是：把 Markdown 简历内容转换成整洁的网页预览。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括编辑 Markdown 简历、实时预览排版、打印或导出 PDF。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“编辑 Markdown 简历”可以正常使用",
        "“实时预览排版”可以正常使用",
        "“打印或导出 PDF”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "分享简历前隐藏身份证号、家庭地址等不必要的敏感信息"
      ],
      "contentIdeas": [
        "展示“Markdown 简历网页”从想法到可运行版本的过程",
        "整理Markdown 简历网页的提示词和验收清单"
      ]
    },
    {
      "id": "project-043",
      "relatedTutorialIds": [],
      "title": "摄影作品集画廊",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "用大图、分类和项目说明展示摄影作品。",
      "finalProduct": "一个手机端优先的摄影作品集网站。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "新手",
        "H5/网页",
        "作品集",
        "图片展示"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“按主题浏览作品、查看大图详情”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“按主题浏览作品”所需字段",
        "按主题浏览作品",
        "查看大图详情",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“摄影作品集画廊”MVP。目标是：用大图、分类和项目说明展示摄影作品。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括按主题浏览作品、查看大图详情、联系摄影师。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“按主题浏览作品”可以正常使用",
        "“查看大图详情”可以正常使用",
        "“联系摄影师”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "确认人物肖像和图片版权；公开前压缩图片并移除敏感 EXIF 信息"
      ],
      "contentIdeas": [
        "展示“摄影作品集画廊”从想法到可运行版本的过程",
        "整理摄影作品集画廊的提示词和验收清单"
      ]
    },
    {
      "id": "project-044",
      "relatedTutorialIds": [],
      "title": "读书清单网页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "记录想读、在读和读完的书，并写一句短评。",
      "finalProduct": "一个使用本地存储的个人读书清单网页。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "2-4 小时",
      "difficulty": 2,
      "businessValue": 2,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "阅读",
        "清单"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“添加书籍、切换阅读状态”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“添加书籍”所需字段",
        "添加书籍",
        "切换阅读状态",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“读书清单网页”MVP。目标是：记录想读、在读和读完的书，并写一句短评。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括添加书籍、切换阅读状态、记录一句短评。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“添加书籍”可以正常使用",
        "“切换阅读状态”可以正常使用",
        "“记录一句短评”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "不要收集无关个人信息；对外发布前检查素材版权"
      ],
      "contentIdeas": [
        "展示“读书清单网页”从想法到可运行版本的过程",
        "整理读书清单网页的提示词和验收清单"
      ]
    },
    {
      "id": "project-045",
      "relatedTutorialIds": [],
      "title": "播客节目主页",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "集中展示播客简介、节目列表和收听入口。",
      "finalProduct": "一个适合分享的播客节目静态主页。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "内容展示",
        "个人品牌"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“展示播客简介、列出节目单集”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“展示播客简介”所需字段",
        "展示播客简介",
        "列出节目单集",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“播客节目主页”MVP。目标是：集中展示播客简介、节目列表和收听入口。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括展示播客简介、列出节目单集、跳转收听平台。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“展示播客简介”可以正常使用",
        "“列出节目单集”可以正常使用",
        "“跳转收听平台”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "节目封面、音乐和嘉宾照片需要获得相应使用授权"
      ],
      "contentIdeas": [
        "展示“播客节目主页”从想法到可运行版本的过程",
        "整理播客节目主页的提示词和验收清单"
      ]
    },
    {
      "id": "project-046",
      "relatedTutorialIds": [],
      "title": "本地图片压缩工具",
      "type": "H5/网页",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "在浏览器本地压缩图片，不把文件上传到服务器。",
      "finalProduct": "一个可选图片、调整质量并下载压缩结果的网页工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "H5/网页",
        "图片工具",
        "隐私友好"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“选择本地图片、调整压缩质量”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“选择本地图片”所需字段",
        "选择本地图片",
        "调整压缩质量",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“本地图片压缩工具”MVP。目标是：在浏览器本地压缩图片，不把文件上传到服务器。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括选择本地图片、调整压缩质量、下载压缩结果。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“选择本地图片”可以正常使用",
        "“调整压缩质量”可以正常使用",
        "“下载压缩结果”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "明确说明图片仅在本地处理；不要默默上传用户文件"
      ],
      "contentIdeas": [
        "展示“本地图片压缩工具”从想法到可运行版本的过程",
        "整理本地图片压缩工具的提示词和验收清单"
      ]
    },
    {
      "id": "project-047",
      "relatedTutorialIds": [
        "tutorial-011"
      ],
      "title": "JSON 格式化工具",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "粘贴 JSON 后自动格式化、校验并提示错误位置。",
      "finalProduct": "一个支持格式化、压缩和复制结果的 JSON 网页工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "1-2 小时",
      "difficulty": 2,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "开发工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“粘贴 JSON 文本、格式化和校验”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“粘贴 JSON 文本”所需字段",
        "粘贴 JSON 文本",
        "格式化和校验",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“JSON 格式化工具”MVP。目标是：粘贴 JSON 后自动格式化、校验并提示错误位置。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括粘贴 JSON 文本、格式化和校验、复制处理结果。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“粘贴 JSON 文本”可以正常使用",
        "“格式化和校验”可以正常使用",
        "“复制处理结果”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "不要收集无关个人信息；对外发布前检查素材版权"
      ],
      "contentIdeas": [
        "展示“JSON 格式化工具”从想法到可运行版本的过程",
        "整理JSON 格式化工具的提示词和验收清单"
      ]
    },
    {
      "id": "project-048",
      "relatedTutorialIds": [
        "tutorial-011"
      ],
      "title": "文本差异对比工具",
      "type": "H5/网页",
      "stage": "接触过 AI 编程",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "输入两段文本，直观看到新增、删除和变化。",
      "finalProduct": "一个左右输入、突出显示差异的网页工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "半天",
      "difficulty": 3,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "H5/网页",
        "开发工具",
        "办公工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“输入两版文本、计算文本差异”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“输入两版文本”所需字段",
        "输入两版文本",
        "计算文本差异",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“文本差异对比工具”MVP。目标是：输入两段文本，直观看到新增、删除和变化。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括输入两版文本、计算文本差异、高亮新增和删除。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“输入两版文本”可以正常使用",
        "“计算文本差异”可以正常使用",
        "“高亮新增和删除”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "不要收集无关个人信息；对外发布前检查素材版权"
      ],
      "contentIdeas": [
        "展示“文本差异对比工具”从想法到可运行版本的过程",
        "整理文本差异对比工具的提示词和验收清单"
      ]
    },
    {
      "id": "project-049",
      "relatedTutorialIds": [],
      "title": "UTM 链接生成器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "填写渠道、活动和内容参数，生成可复制的跟踪链接。",
      "finalProduct": "一个带字段说明、链接预览和历史记录的 UTM 工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 3,
      "tags": [
        "新手",
        "H5/网页",
        "运营工具",
        "增长"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“填写 UTM 参数、生成完整链接”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“填写 UTM 参数”所需字段",
        "填写 UTM 参数",
        "生成完整链接",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“UTM 链接生成器”MVP。目标是：填写渠道、活动和内容参数，生成可复制的跟踪链接。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括填写 UTM 参数、生成完整链接、复制并保存历史。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“填写 UTM 参数”可以正常使用",
        "“生成完整链接”可以正常使用",
        "“复制并保存历史”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "不要收集无关个人信息；对外发布前检查素材版权"
      ],
      "contentIdeas": [
        "展示“UTM 链接生成器”从想法到可运行版本的过程",
        "整理UTM 链接生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-050",
      "relatedTutorialIds": [
        "tutorial-011"
      ],
      "title": "密码强度检查器",
      "type": "H5/网页",
      "stage": "新手",
      "persona": [
        "零基础",
        "运营",
        "独立开发者"
      ],
      "summary": "在本地检查密码长度和组合，并给出改进建议。",
      "finalProduct": "一个不上传密码的强度提示网页工具。",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地数据"
      ],
      "estimatedTime": "1-2 小时",
      "difficulty": 2,
      "businessValue": 2,
      "contentValue": 4,
      "tags": [
        "新手",
        "H5/网页",
        "安全工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“输入待检查密码、显示强度等级”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“输入待检查密码”所需字段",
        "输入待检查密码",
        "显示强度等级",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“密码强度检查器”MVP。目标是：在本地检查密码长度和组合，并给出改进建议。 使用 HTML/CSS/JavaScript、本地数据，核心功能包括输入待检查密码、显示强度等级、给出改进建议。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先完成一个可用页面再加效果",
        "不要堆叠复杂动画",
        "检查小屏幕和长文本"
      ],
      "acceptance": [
        "“输入待检查密码”可以正常使用",
        "“显示强度等级”可以正常使用",
        "“给出改进建议”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "作为公开作品展示",
        "出售网页模板",
        "为垂直客户提供定制"
      ],
      "compliance": [
        "密码必须只在浏览器本地处理，不记录、不上传，也不要声称绝对安全"
      ],
      "contentIdeas": [
        "展示“密码强度检查器”从想法到可运行版本的过程",
        "整理密码强度检查器的提示词和验收清单"
      ]
    },
    {
      "id": "project-051",
      "relatedTutorialIds": [
        "tutorial-012"
      ],
      "title": "客户线索管理 MVP",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "把客户姓名、来源、阶段和跟进记录放进一个轻量看板。",
      "finalProduct": "一个使用模拟数据的客户线索列表与详情 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "CRM",
        "销售"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“新增客户线索、切换跟进阶段”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“新增客户线索”所需字段",
        "新增客户线索",
        "切换跟进阶段",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“客户线索管理 MVP”MVP。目标是：把客户姓名、来源、阶段和跟进记录放进一个轻量看板。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括新增客户线索、切换跟进阶段、记录跟进备注。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“新增客户线索”可以正常使用",
        "“切换跟进阶段”可以正常使用",
        "“记录跟进备注”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "客户联系方式属于个人信息，真实使用时要限制访问并提供删除机制"
      ],
      "contentIdeas": [
        "展示“客户线索管理 MVP”从想法到可运行版本的过程",
        "整理客户线索管理 MVP的提示词和验收清单"
      ]
    },
    {
      "id": "project-052",
      "relatedTutorialIds": [
        "tutorial-012"
      ],
      "title": "轻量 CRM",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "用客户、联系人、商机和跟进任务组成最小 CRM。",
      "finalProduct": "一个可演示客户管理主流程的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "SaaS/MVP",
        "CRM",
        "团队工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“管理客户与联系人、维护商机阶段”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“管理客户与联系人”所需字段",
        "管理客户与联系人",
        "维护商机阶段",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“轻量 CRM”MVP。目标是：用客户、联系人、商机和跟进任务组成最小 CRM。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括管理客户与联系人、维护商机阶段、创建跟进任务。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“管理客户与联系人”可以正常使用",
        "“维护商机阶段”可以正常使用",
        "“创建跟进任务”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "真实上线前必须加入身份验证、最小权限、审计和数据导出删除能力"
      ],
      "contentIdeas": [
        "展示“轻量 CRM”从想法到可运行版本的过程",
        "整理轻量 CRM的提示词和验收清单"
      ]
    },
    {
      "id": "project-053",
      "relatedTutorialIds": [],
      "title": "教练排课系统 MVP",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "帮助教练展示可预约时段并管理课程安排。",
      "finalProduct": "一个使用本地数据的周排课与预约状态 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "预约",
        "排班"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“设置可预约时段、创建预约记录”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“设置可预约时段”所需字段",
        "设置可预约时段",
        "创建预约记录",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“教练排课系统 MVP”MVP。目标是：帮助教练展示可预约时段并管理课程安排。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括设置可预约时段、创建预约记录、查看周排课表。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“设置可预约时段”可以正常使用",
        "“创建预约记录”可以正常使用",
        "“查看周排课表”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "真实预约应说明取消规则，并保护学员联系方式和健康相关信息"
      ],
      "contentIdeas": [
        "展示“教练排课系统 MVP”从想法到可运行版本的过程",
        "整理教练排课系统 MVP的提示词和验收清单"
      ]
    },
    {
      "id": "project-054",
      "relatedTutorialIds": [],
      "title": "小店库存管理 MVP",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "记录商品库存、出入库和低库存状态。",
      "finalProduct": "一个带商品列表、库存变动和预警标签的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "库存",
        "商家工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“维护商品库存、登记出入库”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“维护商品库存”所需字段",
        "维护商品库存",
        "登记出入库",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“小店库存管理 MVP”MVP。目标是：记录商品库存、出入库和低库存状态。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括维护商品库存、登记出入库、提示低库存商品。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“维护商品库存”可以正常使用",
        "“登记出入库”可以正常使用",
        "“提示低库存商品”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "上线真实业务前补充权限、隐私说明和数据删除机制"
      ],
      "contentIdeas": [
        "展示“小店库存管理 MVP”从想法到可运行版本的过程",
        "整理小店库存管理 MVP的提示词和验收清单"
      ]
    },
    {
      "id": "project-055",
      "relatedTutorialIds": [
        "tutorial-012"
      ],
      "title": "售后工单管理 MVP",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "集中记录售后问题、负责人、优先级和处理状态。",
      "finalProduct": "一个支持创建、筛选和更新状态的工单 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "工单",
        "客服"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“创建售后工单、分配负责人”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“创建售后工单”所需字段",
        "创建售后工单",
        "分配负责人",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“售后工单管理 MVP”MVP。目标是：集中记录售后问题、负责人、优先级和处理状态。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括创建售后工单、分配负责人、更新处理状态。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“创建售后工单”可以正常使用",
        "“分配负责人”可以正常使用",
        "“更新处理状态”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "工单中的联系方式、订单与投诉内容只能向必要人员展示"
      ],
      "contentIdeas": [
        "展示“售后工单管理 MVP”从想法到可运行版本的过程",
        "整理售后工单管理 MVP的提示词和验收清单"
      ]
    },
    {
      "id": "project-056",
      "relatedTutorialIds": [],
      "title": "会议纪要管理器",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "保存会议主题、结论、行动项和负责人。",
      "finalProduct": "一个可创建会议记录并按项目筛选的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 3,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "会议",
        "团队协作"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“创建会议纪要、提取行动项”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“创建会议纪要”所需字段",
        "创建会议纪要",
        "提取行动项",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“会议纪要管理器”MVP。目标是：保存会议主题、结论、行动项和负责人。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括创建会议纪要、提取行动项、按项目筛选记录。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“创建会议纪要”可以正常使用",
        "“提取行动项”可以正常使用",
        "“按项目筛选记录”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "内部会议内容需控制访问范围；敏感会议不要发送到未批准的外部服务"
      ],
      "contentIdeas": [
        "展示“会议纪要管理器”从想法到可运行版本的过程",
        "整理会议纪要管理器的提示词和验收清单"
      ]
    },
    {
      "id": "project-057",
      "relatedTutorialIds": [],
      "title": "团队知识库 MVP",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "用分类、文章和关键词搜索搭建轻量内部知识库。",
      "finalProduct": "一个使用本地示例文档的知识库 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "进阶",
        "SaaS/MVP",
        "知识库",
        "团队工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“浏览文档分类、搜索知识文章”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“浏览文档分类”所需字段",
        "浏览文档分类",
        "搜索知识文章",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“团队知识库 MVP”MVP。目标是：用分类、文章和关键词搜索搭建轻量内部知识库。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括浏览文档分类、搜索知识文章、查看文章详情。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“浏览文档分类”可以正常使用",
        "“搜索知识文章”可以正常使用",
        "“查看文章详情”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "真实内部文档必须加入登录、权限、审计和离职回收机制"
      ],
      "contentIdeas": [
        "展示“团队知识库 MVP”从想法到可运行版本的过程",
        "整理团队知识库 MVP的提示词和验收清单"
      ]
    },
    {
      "id": "project-058",
      "relatedTutorialIds": [],
      "title": "订阅费用追踪器",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "记录软件订阅价格、续费日期和使用状态。",
      "finalProduct": "一个显示月度成本、续费列表和停用标记的 Web 工具。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "财务",
        "效率工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“添加订阅项目、计算月度成本”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“添加订阅项目”所需字段",
        "添加订阅项目",
        "计算月度成本",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“订阅费用追踪器”MVP。目标是：记录软件订阅价格、续费日期和使用状态。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括添加订阅项目、计算月度成本、查看即将续费项目。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“添加订阅项目”可以正常使用",
        "“计算月度成本”可以正常使用",
        "“查看即将续费项目”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "不要保存银行卡号、支付密码或完整账单凭证"
      ],
      "contentIdeas": [
        "展示“订阅费用追踪器”从想法到可运行版本的过程",
        "整理订阅费用追踪器的提示词和验收清单"
      ]
    },
    {
      "id": "project-059",
      "relatedTutorialIds": [
        "tutorial-015"
      ],
      "title": "社交媒体内容日历",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "按日期规划内容主题、平台、状态和负责人。",
      "finalProduct": "一个月历视图和内容卡片组成的运营 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "内容运营",
        "日历"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“创建内容计划、切换发布状态”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“创建内容计划”所需字段",
        "创建内容计划",
        "切换发布状态",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“社交媒体内容日历”MVP。目标是：按日期规划内容主题、平台、状态和负责人。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括创建内容计划、切换发布状态、按平台筛选。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“创建内容计划”可以正常使用",
        "“切换发布状态”可以正常使用",
        "“按平台筛选”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "MVP 不自动发布；正式内容必须经过人工审核和平台规则检查"
      ],
      "contentIdeas": [
        "展示“社交媒体内容日历”从想法到可运行版本的过程",
        "整理社交媒体内容日历的提示词和验收清单"
      ]
    },
    {
      "id": "project-060",
      "relatedTutorialIds": [],
      "title": "用户反馈看板",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "把用户反馈按来源、主题、优先级和状态整理起来。",
      "finalProduct": "一个使用模拟反馈数据的筛选与统计看板。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "产品管理",
        "看板"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“录入用户反馈、标记主题和优先级”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“录入用户反馈”所需字段",
        "录入用户反馈",
        "标记主题和优先级",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“用户反馈看板”MVP。目标是：把用户反馈按来源、主题、优先级和状态整理起来。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括录入用户反馈、标记主题和优先级、查看状态统计。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“录入用户反馈”可以正常使用",
        "“标记主题和优先级”可以正常使用",
        "“查看状态统计”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "展示反馈前需去除姓名、电话、账号等可识别信息"
      ],
      "contentIdeas": [
        "展示“用户反馈看板”从想法到可运行版本的过程",
        "整理用户反馈看板的提示词和验收清单"
      ]
    },
    {
      "id": "project-061",
      "relatedTutorialIds": [],
      "title": "个人财务看板",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "用本地示例数据展示收入、支出、预算和趋势。",
      "finalProduct": "一个有概览、分类明细和月度对比的个人财务 Web 看板。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "数据看板",
        "财务"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“查看收支概览、按分类筛选明细”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“查看收支概览”所需字段",
        "查看收支概览",
        "按分类筛选明细",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“个人财务看板”MVP。目标是：用本地示例数据展示收入、支出、预算和趋势。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括查看收支概览、按分类筛选明细、比较月度预算。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“查看收支概览”可以正常使用",
        "“按分类筛选明细”可以正常使用",
        "“比较月度预算”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "财务数据默认只存本地；所有分析均应标注为个人记录而非投资建议"
      ],
      "contentIdeas": [
        "展示“个人财务看板”从想法到可运行版本的过程",
        "整理个人财务看板的提示词和验收清单"
      ]
    },
    {
      "id": "project-062",
      "relatedTutorialIds": [],
      "title": "销售漏斗看板",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "展示线索从接触、沟通到成交的阶段和转化情况。",
      "finalProduct": "一个使用模拟商机数据的销售漏斗 Web 看板。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "SaaS/MVP",
        "数据看板",
        "销售"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“查看阶段数量、筛选销售负责人”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“查看阶段数量”所需字段",
        "查看阶段数量",
        "筛选销售负责人",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“销售漏斗看板”MVP。目标是：展示线索从接触、沟通到成交的阶段和转化情况。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括查看阶段数量、筛选销售负责人、计算示例转化率。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“查看阶段数量”可以正常使用",
        "“筛选销售负责人”可以正常使用",
        "“计算示例转化率”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "真实客户和销售数据需要权限隔离，不应出现在公开演示数据中"
      ],
      "contentIdeas": [
        "展示“销售漏斗看板”从想法到可运行版本的过程",
        "整理销售漏斗看板的提示词和验收清单"
      ]
    },
    {
      "id": "project-063",
      "relatedTutorialIds": [],
      "title": "网站健康检查面板",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "先用模拟检测结果展示页面状态、性能和待处理问题。",
      "finalProduct": "一个包含站点列表、状态标签和问题详情的 Web 面板。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "进阶",
        "SaaS/MVP",
        "运维",
        "数据看板"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“添加待检查站点、展示健康状态”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“添加待检查站点”所需字段",
        "添加待检查站点",
        "展示健康状态",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“网站健康检查面板”MVP。目标是：先用模拟检测结果展示页面状态、性能和待处理问题。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括添加待检查站点、展示健康状态、查看问题与建议。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“添加待检查站点”可以正常使用",
        "“展示健康状态”可以正常使用",
        "“查看问题与建议”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "只检查自己或已获授权的网站，不绕过登录或安全限制"
      ],
      "contentIdeas": [
        "展示“网站健康检查面板”从想法到可运行版本的过程",
        "整理网站健康检查面板的提示词和验收清单"
      ]
    },
    {
      "id": "project-064",
      "relatedTutorialIds": [],
      "title": "在线表单构建器",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "从预设字段中组合一张表单并预览提交效果。",
      "finalProduct": "一个支持添加字段、排序和本地预览的表单 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "SaaS/MVP",
        "表单",
        "无代码"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“添加常用字段、调整字段顺序”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“添加常用字段”所需字段",
        "添加常用字段",
        "调整字段顺序",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“在线表单构建器”MVP。目标是：从预设字段中组合一张表单并预览提交效果。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括添加常用字段、调整字段顺序、预览和测试表单。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“添加常用字段”可以正常使用",
        "“调整字段顺序”可以正常使用",
        "“预览和测试表单”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "真实收集数据前提供隐私说明、同意机制、导出和删除方式"
      ],
      "contentIdeas": [
        "展示“在线表单构建器”从想法到可运行版本的过程",
        "整理在线表单构建器的提示词和验收清单"
      ]
    },
    {
      "id": "project-065",
      "relatedTutorialIds": [],
      "title": "AI 邮件改写助手",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "粘贴邮件草稿并选择语气，先用模拟结果完成产品流程。",
      "finalProduct": "一个包含输入、语气选择、结果对比和复制的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "AI 工具",
        "办公"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“粘贴邮件草稿、选择改写语气”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“粘贴邮件草稿”所需字段",
        "粘贴邮件草稿",
        "选择改写语气",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“AI 邮件改写助手”MVP。目标是：粘贴邮件草稿并选择语气，先用模拟结果完成产品流程。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括粘贴邮件草稿、选择改写语气、对比并复制结果。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“粘贴邮件草稿”可以正常使用",
        "“选择改写语气”可以正常使用",
        "“对比并复制结果”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "不要上传包含客户机密、账号密码或未公开业务信息的邮件"
      ],
      "contentIdeas": [
        "展示“AI 邮件改写助手”从想法到可运行版本的过程",
        "整理AI 邮件改写助手的提示词和验收清单"
      ]
    },
    {
      "id": "project-066",
      "relatedTutorialIds": [
        "tutorial-019"
      ],
      "title": "AI 标题生成器",
      "type": "SaaS/MVP",
      "stage": "新手",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "输入主题和受众，先用模板生成多种标题方向。",
      "finalProduct": "一个支持选择平台、风格和复制标题的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "新手",
        "SaaS/MVP",
        "AI 工具",
        "内容运营"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“输入内容主题、选择平台与风格”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“输入内容主题”所需字段",
        "输入内容主题",
        "选择平台与风格",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“AI 标题生成器”MVP。目标是：输入主题和受众，先用模板生成多种标题方向。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括输入内容主题、选择平台与风格、生成并收藏标题。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“输入内容主题”可以正常使用",
        "“选择平台与风格”可以正常使用",
        "“生成并收藏标题”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "标题必须人工审核，不制造虚假事实、不夸大收益、不冒用他人身份"
      ],
      "contentIdeas": [
        "展示“AI 标题生成器”从想法到可运行版本的过程",
        "整理AI 标题生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-067",
      "relatedTutorialIds": [
        "tutorial-019"
      ],
      "title": "AI 商品描述生成器",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "输入商品卖点，生成适合不同渠道的描述草稿。",
      "finalProduct": "一个有商品字段、渠道选择和文案结果的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "AI 工具",
        "电商"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“填写商品卖点、选择销售渠道”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“填写商品卖点”所需字段",
        "填写商品卖点",
        "选择销售渠道",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“AI 商品描述生成器”MVP。目标是：输入商品卖点，生成适合不同渠道的描述草稿。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括填写商品卖点、选择销售渠道、生成描述草稿。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“填写商品卖点”可以正常使用",
        "“选择销售渠道”可以正常使用",
        "“生成描述草稿”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "不得生成虚假参数、功效或用户评价；食品、医疗等类目需额外审查"
      ],
      "contentIdeas": [
        "展示“AI 商品描述生成器”从想法到可运行版本的过程",
        "整理AI 商品描述生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-068",
      "relatedTutorialIds": [],
      "title": "AI 面试题生成器",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "按岗位、级别和能力维度整理面试题与追问。",
      "finalProduct": "一个可筛选题目、查看考察点并导出的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "AI 工具",
        "招聘"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“设置岗位和级别、生成题目与追问”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“设置岗位和级别”所需字段",
        "设置岗位和级别",
        "生成题目与追问",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“AI 面试题生成器”MVP。目标是：按岗位、级别和能力维度整理面试题与追问。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括设置岗位和级别、生成题目与追问、查看考察点。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“设置岗位和级别”可以正常使用",
        "“生成题目与追问”可以正常使用",
        "“查看考察点”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "避免年龄、性别、婚育、籍贯等歧视性问题；结果不能替代人工判断"
      ],
      "contentIdeas": [
        "展示“AI 面试题生成器”从想法到可运行版本的过程",
        "整理AI 面试题生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-069",
      "relatedTutorialIds": [],
      "title": "AI 学习计划生成器",
      "type": "SaaS/MVP",
      "stage": "接触过 AI 编程",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "输入目标、基础和可用时间，生成分周学习计划草稿。",
      "finalProduct": "一个有目标问答、计划时间线和打卡状态的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "接触过 AI 编程",
        "SaaS/MVP",
        "AI 工具",
        "学习"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“填写学习目标、生成分周计划”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“填写学习目标”所需字段",
        "填写学习目标",
        "生成分周计划",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“AI 学习计划生成器”MVP。目标是：输入目标、基础和可用时间，生成分周学习计划草稿。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括填写学习目标、生成分周计划、标记任务进度。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“填写学习目标”可以正常使用",
        "“生成分周计划”可以正常使用",
        "“标记任务进度”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "计划仅作学习参考，不承诺考试、升职或收入结果"
      ],
      "contentIdeas": [
        "展示“AI 学习计划生成器”从想法到可运行版本的过程",
        "整理AI 学习计划生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-070",
      "relatedTutorialIds": [
        "tutorial-020"
      ],
      "title": "AI 会议摘要助手",
      "type": "SaaS/MVP",
      "stage": "进阶",
      "persona": [
        "产品经理",
        "独立开发者",
        "小团队"
      ],
      "summary": "粘贴会议文字，整理摘要、决策和行动项。",
      "finalProduct": "一个支持文本输入、结构化结果和人工确认的 Web MVP。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Cursor"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON / Supabase 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "SaaS/MVP",
        "AI 工具",
        "会议"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“粘贴会议文字、整理决策和摘要”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“粘贴会议文字”所需字段",
        "粘贴会议文字",
        "整理决策和摘要",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“AI 会议摘要助手”MVP。目标是：粘贴会议文字，整理摘要、决策和行动项。 使用 Web 前端、本地 JSON / Supabase 预留，核心功能包括粘贴会议文字、整理决策和摘要、确认行动项。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用模拟数据验证流程",
        "不要一开始做复杂权限和计费",
        "关键操作要有确认和错误提示"
      ],
      "acceptance": [
        "“粘贴会议文字”可以正常使用",
        "“整理决策和摘要”可以正常使用",
        "“确认行动项”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "按月订阅",
        "团队版服务",
        "行业定制交付"
      ],
      "compliance": [
        "会议内容可能涉密；未经批准不要发送到外部模型，并在保存前脱敏"
      ],
      "contentIdeas": [
        "展示“AI 会议摘要助手”从想法到可运行版本的过程",
        "整理AI 会议摘要助手的提示词和验收清单"
      ]
    },
    {
      "id": "project-071",
      "relatedTutorialIds": [
        "tutorial-013"
      ],
      "title": "Chrome 网页收藏插件",
      "type": "插件",
      "stage": "接触过 AI 编程",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "一键保存当前网页标题、链接和自定义标签。",
      "finalProduct": "一个使用浏览器本地存储的网页收藏 Chrome 插件。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "插件",
        "Chrome",
        "效率工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“收藏当前网页、添加自定义标签”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“收藏当前网页”所需字段",
        "收藏当前网页",
        "添加自定义标签",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Chrome 网页收藏插件”MVP。目标是：一键保存当前网页标题、链接和自定义标签。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括收藏当前网页、添加自定义标签、搜索已收藏内容。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“收藏当前网页”可以正常使用",
        "“添加自定义标签”可以正常使用",
        "“搜索已收藏内容”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "明确说明读取的数据范围，不得静默采集网页或用户隐私"
      ],
      "contentIdeas": [
        "展示“Chrome 网页收藏插件”从想法到可运行版本的过程",
        "整理Chrome 网页收藏插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-072",
      "relatedTutorialIds": [],
      "title": "Chrome 划词翻译插件",
      "type": "插件",
      "stage": "进阶",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "选中网页文本后弹出模拟翻译结果，预留真实服务端接口。",
      "finalProduct": "一个包含划词入口、结果卡片和复制按钮的插件 MVP。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "进阶",
        "插件",
        "Chrome",
        "语言工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取选中文本、展示翻译结果”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取选中文本”所需字段",
        "读取选中文本",
        "展示翻译结果",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Chrome 划词翻译插件”MVP。目标是：选中网页文本后弹出模拟翻译结果，预留真实服务端接口。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括读取选中文本、展示翻译结果、复制译文。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“读取选中文本”可以正常使用",
        "“展示翻译结果”可以正常使用",
        "“复制译文”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "只处理用户主动选择的文本；接入翻译服务时不得把 API Key 放进插件"
      ],
      "contentIdeas": [
        "展示“Chrome 划词翻译插件”从想法到可运行版本的过程",
        "整理Chrome 划词翻译插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-073",
      "relatedTutorialIds": [],
      "title": "Chrome 长网页截图插件",
      "type": "插件",
      "stage": "进阶",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "为当前页面生成可下载的长截图，先完成普通页面演示。",
      "finalProduct": "一个可选择范围、显示进度并下载图片的插件 MVP。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 5,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "进阶",
        "插件",
        "Chrome",
        "图片工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“选择截图范围、拼接页面截图”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“选择截图范围”所需字段",
        "选择截图范围",
        "拼接页面截图",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Chrome 长网页截图插件”MVP。目标是：为当前页面生成可下载的长截图，先完成普通页面演示。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括选择截图范围、拼接页面截图、下载图片结果。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“选择截图范围”可以正常使用",
        "“拼接页面截图”可以正常使用",
        "“下载图片结果”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "不要截图支付、医疗、企业后台等敏感页面；尊重页面内容版权"
      ],
      "contentIdeas": [
        "展示“Chrome 长网页截图插件”从想法到可运行版本的过程",
        "整理Chrome 长网页截图插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-074",
      "relatedTutorialIds": [
        "tutorial-013"
      ],
      "title": "Chrome 标签页整理插件",
      "type": "插件",
      "stage": "接触过 AI 编程",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "按域名分组当前窗口标签页，并支持批量关闭前确认。",
      "finalProduct": "一个展示标签分组和整理建议的 Chrome 插件。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "插件",
        "Chrome",
        "效率工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取当前标签页、按域名自动分组”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取当前标签页”所需字段",
        "读取当前标签页",
        "按域名自动分组",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Chrome 标签页整理插件”MVP。目标是：按域名分组当前窗口标签页，并支持批量关闭前确认。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括读取当前标签页、按域名自动分组、确认后批量关闭。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“读取当前标签页”可以正常使用",
        "“按域名自动分组”可以正常使用",
        "“确认后批量关闭”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "关闭标签页属于破坏性操作，必须逐次确认并提供取消机会"
      ],
      "contentIdeas": [
        "展示“Chrome 标签页整理插件”从想法到可运行版本的过程",
        "整理Chrome 标签页整理插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-075",
      "relatedTutorialIds": [],
      "title": "Chrome 表单快捷填充插件",
      "type": "插件",
      "stage": "进阶",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "为重复填写的非敏感表单保存本地模板并手动填充。",
      "finalProduct": "一个可管理模板、识别字段和确认填充的插件 MVP。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "进阶",
        "插件",
        "Chrome",
        "办公工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“保存字段模板、匹配当前表单”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“保存字段模板”所需字段",
        "保存字段模板",
        "匹配当前表单",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Chrome 表单快捷填充插件”MVP。目标是：为重复填写的非敏感表单保存本地模板并手动填充。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括保存字段模板、匹配当前表单、确认后填充内容。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“保存字段模板”可以正常使用",
        "“匹配当前表单”可以正常使用",
        "“确认后填充内容”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "不得保存密码、银行卡、身份证等敏感字段；填充前必须由用户确认"
      ],
      "contentIdeas": [
        "展示“Chrome 表单快捷填充插件”从想法到可运行版本的过程",
        "整理Chrome 表单快捷填充插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-076",
      "relatedTutorialIds": [],
      "title": "VS Code 提示词片段插件",
      "type": "插件",
      "stage": "进阶",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "在编辑器里按分类查找和插入常用 AI Coding 提示词。",
      "finalProduct": "一个支持命令面板、分类列表和插入文本的 VS Code 插件。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "2 天",
      "difficulty": 4,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "进阶",
        "插件",
        "VS Code",
        "AI Coding"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“浏览提示词分类、搜索提示词”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“浏览提示词分类”所需字段",
        "浏览提示词分类",
        "搜索提示词",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“VS Code 提示词片段插件”MVP。目标是：在编辑器里按分类查找和插入常用 AI Coding 提示词。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括浏览提示词分类、搜索提示词、插入当前编辑器。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“浏览提示词分类”可以正常使用",
        "“搜索提示词”可以正常使用",
        "“插入当前编辑器”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "提示词模板不得默认包含密钥、客户代码或其他敏感数据"
      ],
      "contentIdeas": [
        "展示“VS Code 提示词片段插件”从想法到可运行版本的过程",
        "整理VS Code 提示词片段插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-077",
      "relatedTutorialIds": [],
      "title": "网页阅读进度插件",
      "type": "插件",
      "stage": "接触过 AI 编程",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "显示长文章阅读进度，并在本地记住上次位置。",
      "finalProduct": "一个带顶部进度条和阅读位置恢复的 Chrome 插件。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "插件",
        "Chrome",
        "阅读"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“显示滚动进度、保存阅读位置”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“显示滚动进度”所需字段",
        "显示滚动进度",
        "保存阅读位置",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“网页阅读进度插件”MVP。目标是：显示长文章阅读进度，并在本地记住上次位置。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括显示滚动进度、保存阅读位置、恢复上次位置。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“显示滚动进度”可以正常使用",
        "“保存阅读位置”可以正常使用",
        "“恢复上次位置”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "只保存页面地址和进度，不采集正文或用户输入"
      ],
      "contentIdeas": [
        "展示“网页阅读进度插件”从想法到可运行版本的过程",
        "整理网页阅读进度插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-078",
      "relatedTutorialIds": [],
      "title": "Figma 文案检查插件",
      "type": "插件",
      "stage": "进阶",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "读取用户选中的文本图层，检查空文案、长度和术语一致性。",
      "finalProduct": "一个列出文案问题并定位图层的 Figma 插件 MVP。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 5,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "插件",
        "Figma",
        "设计工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取选中文本图层、检查文案规则”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取选中文本图层”所需字段",
        "读取选中文本图层",
        "检查文案规则",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Figma 文案检查插件”MVP。目标是：读取用户选中的文本图层，检查空文案、长度和术语一致性。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括读取选中文本图层、检查文案规则、定位问题图层。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“读取选中文本图层”可以正常使用",
        "“检查文案规则”可以正常使用",
        "“定位问题图层”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "只读取用户主动选择的图层；不得上传未公开设计稿和客户文案"
      ],
      "contentIdeas": [
        "展示“Figma 文案检查插件”从想法到可运行版本的过程",
        "整理Figma 文案检查插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-079",
      "relatedTutorialIds": [
        "tutorial-013"
      ],
      "title": "浏览器专注模式插件",
      "type": "插件",
      "stage": "接触过 AI 编程",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "在用户主动开启时隐藏网页干扰区域并启动专注计时。",
      "finalProduct": "一个有站点规则、专注开关和计时状态的插件。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 3,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "插件",
        "Chrome",
        "效率工具"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“开启专注模式、隐藏指定页面元素”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“开启专注模式”所需字段",
        "开启专注模式",
        "隐藏指定页面元素",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“浏览器专注模式插件”MVP。目标是：在用户主动开启时隐藏网页干扰区域并启动专注计时。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括开启专注模式、隐藏指定页面元素、记录专注时间。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“开启专注模式”可以正常使用",
        "“隐藏指定页面元素”可以正常使用",
        "“记录专注时间”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "所有页面修改必须可随时恢复；不要在用户不知情时注入脚本"
      ],
      "contentIdeas": [
        "展示“浏览器专注模式插件”从想法到可运行版本的过程",
        "整理浏览器专注模式插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-080",
      "relatedTutorialIds": [],
      "title": "网页无障碍检查插件",
      "type": "插件",
      "stage": "进阶",
      "persona": [
        "效率工具用户",
        "职场人",
        "开发者"
      ],
      "summary": "检查图片替代文本、标题层级和表单标签等常见问题。",
      "finalProduct": "一个列出基础无障碍问题和定位建议的插件 MVP。",
      "tools": [
        "Claude Code",
        "Cursor",
        "OpenAI Codex"
      ],
      "techStack": [
        "Manifest V3 / 插件 API",
        "JavaScript"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 5,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "插件",
        "Chrome",
        "无障碍"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“扫描常见问题、按严重程度分类”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“扫描常见问题”所需字段",
        "扫描常见问题",
        "按严重程度分类",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“网页无障碍检查插件”MVP。目标是：检查图片替代文本、标题层级和表单标签等常见问题。 使用 Manifest V3 / 插件 API、JavaScript，核心功能包括扫描常见问题、按严重程度分类、定位页面元素。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "只申请必要权限",
        "先做本地处理版本",
        "发布前检查商店规范"
      ],
      "acceptance": [
        "“扫描常见问题”可以正常使用",
        "“按严重程度分类”可以正常使用",
        "“定位页面元素”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "付费插件",
        "高级功能订阅",
        "企业内部工具"
      ],
      "compliance": [
        "结果只作辅助检查，不能声称替代人工审计或完整合规认证"
      ],
      "contentIdeas": [
        "展示“网页无障碍检查插件”从想法到可运行版本的过程",
        "整理网页无障碍检查插件的提示词和验收清单"
      ]
    },
    {
      "id": "project-081",
      "relatedTutorialIds": [
        "tutorial-014"
      ],
      "title": "表格日报汇总 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "读取团队填写的示例表格，汇总进展、风险和明日计划。",
      "finalProduct": "一个先生成日报草稿、人工确认后再导出的工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "自动化 Agent",
        "日报",
        "表格自动化"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取日报行数据、汇总进展和风险”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取日报行数据”所需字段",
        "读取日报行数据",
        "汇总进展和风险",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“表格日报汇总 Agent”MVP。目标是：读取团队填写的示例表格，汇总进展、风险和明日计划。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括读取日报行数据、汇总进展和风险、人工确认后导出。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“读取日报行数据”可以正常使用",
        "“汇总进展和风险”可以正常使用",
        "“人工确认后导出”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "内部表格先脱敏；没有人工确认不得自动发送到群聊或邮箱"
      ],
      "contentIdeas": [
        "展示“表格日报汇总 Agent”从想法到可运行版本的过程",
        "整理表格日报汇总 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-082",
      "relatedTutorialIds": [
        "tutorial-020"
      ],
      "title": "客服问题分类 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "把示例客服消息分成咨询、售后、投诉和紧急问题。",
      "finalProduct": "一个输出分类、优先级和建议回复草稿的工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "自动化 Agent",
        "客服",
        "分类"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取客服消息、判断分类和优先级”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取客服消息”所需字段",
        "读取客服消息",
        "判断分类和优先级",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“客服问题分类 Agent”MVP。目标是：把示例客服消息分成咨询、售后、投诉和紧急问题。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括读取客服消息、判断分类和优先级、生成回复草稿。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“读取客服消息”可以正常使用",
        "“判断分类和优先级”可以正常使用",
        "“生成回复草稿”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "回复必须人工审核；投诉、退款和人身安全问题必须转人工处理"
      ],
      "contentIdeas": [
        "展示“客服问题分类 Agent”从想法到可运行版本的过程",
        "整理客服问题分类 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-083",
      "relatedTutorialIds": [
        "tutorial-014"
      ],
      "title": "邮件整理 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "用导入的示例邮件生成分类、摘要和待办，不直接操作真实邮箱。",
      "finalProduct": "一个展示邮件整理结果和人工确认动作的工作流演示。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "进阶",
        "自动化 Agent",
        "邮件",
        "办公自动化"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“导入示例邮件、分类并生成摘要”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“导入示例邮件”所需字段",
        "导入示例邮件",
        "分类并生成摘要",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“邮件整理 Agent”MVP。目标是：用导入的示例邮件生成分类、摘要和待办，不直接操作真实邮箱。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括导入示例邮件、分类并生成摘要、提取待办事项。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“导入示例邮件”可以正常使用",
        "“分类并生成摘要”可以正常使用",
        "“提取待办事项”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "不要读取未授权邮箱；发送、删除、归档均必须单独确认并保留日志"
      ],
      "contentIdeas": [
        "展示“邮件整理 Agent”从想法到可运行版本的过程",
        "整理邮件整理 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-084",
      "relatedTutorialIds": [],
      "title": "竞品信息监控 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "根据人工提供的公开页面样例，整理竞品更新和变化摘要。",
      "finalProduct": "一个包含监控清单、变化记录和周报草稿的工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 5,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "自动化 Agent",
        "竞品分析",
        "监控"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“维护公开信息清单、识别样例内容变化”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“维护公开信息清单”所需字段",
        "维护公开信息清单",
        "识别样例内容变化",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“竞品信息监控 Agent”MVP。目标是：根据人工提供的公开页面样例，整理竞品更新和变化摘要。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括维护公开信息清单、识别样例内容变化、生成变化周报。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“维护公开信息清单”可以正常使用",
        "“识别样例内容变化”可以正常使用",
        "“生成变化周报”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "只使用公开且允许访问的信息，遵守 robots、站点条款和版权规则"
      ],
      "contentIdeas": [
        "展示“竞品信息监控 Agent”从想法到可运行版本的过程",
        "整理竞品信息监控 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-085",
      "relatedTutorialIds": [],
      "title": "发票文件整理 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "对本地样例文件按日期、供应商和金额整理命名建议。",
      "finalProduct": "一个先预览重命名方案、确认后再执行的文件工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "进阶",
        "自动化 Agent",
        "文件整理",
        "财务"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取样例文件名、生成分类和命名建议”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取样例文件名”所需字段",
        "读取样例文件名",
        "生成分类和命名建议",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“发票文件整理 Agent”MVP。目标是：对本地样例文件按日期、供应商和金额整理命名建议。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括读取样例文件名、生成分类和命名建议、确认后执行整理。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“读取样例文件名”可以正常使用",
        "“生成分类和命名建议”可以正常使用",
        "“确认后执行整理”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "发票含税号和交易信息；默认本地处理，移动或重命名前必须预览确认"
      ],
      "contentIdeas": [
        "展示“发票文件整理 Agent”从想法到可运行版本的过程",
        "整理发票文件整理 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-086",
      "relatedTutorialIds": [],
      "title": "招聘简历初筛助手",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "按公开岗位标准整理候选人信息和待核实问题，不自动淘汰。",
      "finalProduct": "一个输出匹配依据、缺失信息和人工复核清单的工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 5,
      "businessValue": 5,
      "contentValue": 3,
      "tags": [
        "进阶",
        "自动化 Agent",
        "招聘",
        "人工复核"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取脱敏简历、对照岗位标准”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取脱敏简历”所需字段",
        "读取脱敏简历",
        "对照岗位标准",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“招聘简历初筛助手”MVP。目标是：按公开岗位标准整理候选人信息和待核实问题，不自动淘汰。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括读取脱敏简历、对照岗位标准、生成人工复核清单。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“读取脱敏简历”可以正常使用",
        "“对照岗位标准”可以正常使用",
        "“生成人工复核清单”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "不得按性别、年龄、婚育等敏感属性筛选；不能自动淘汰候选人，结果必须人工复核"
      ],
      "contentIdeas": [
        "展示“招聘简历初筛助手”从想法到可运行版本的过程",
        "整理招聘简历初筛助手的提示词和验收清单"
      ]
    },
    {
      "id": "project-087",
      "relatedTutorialIds": [],
      "title": "内容发布检查 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "发布前检查标题、链接、敏感表达、素材和 CTA 是否齐全。",
      "finalProduct": "一个输出问题列表和修改建议、不自动发布的检查工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "自动化 Agent",
        "内容运营",
        "审核"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取待发布内容、执行规则检查”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取待发布内容”所需字段",
        "读取待发布内容",
        "执行规则检查",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“内容发布检查 Agent”MVP。目标是：发布前检查标题、链接、敏感表达、素材和 CTA 是否齐全。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括读取待发布内容、执行规则检查、生成人工确认清单。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“读取待发布内容”可以正常使用",
        "“执行规则检查”可以正常使用",
        "“生成人工确认清单”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "只提供辅助检查；事实、版权、广告和平台规范仍需负责人最终确认"
      ],
      "contentIdeas": [
        "展示“内容发布检查 Agent”从想法到可运行版本的过程",
        "整理内容发布检查 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-088",
      "relatedTutorialIds": [
        "tutorial-020"
      ],
      "title": "会议行动项 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "从会议文字中提取任务、负责人、截止日期和待确认项。",
      "finalProduct": "一个先生成行动项草稿、确认后再导出的工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "自动化 Agent",
        "会议",
        "任务管理"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“读取会议文字、提取行动项”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“读取会议文字”所需字段",
        "读取会议文字",
        "提取行动项",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“会议行动项 Agent”MVP。目标是：从会议文字中提取任务、负责人、截止日期和待确认项。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括读取会议文字、提取行动项、确认负责人和日期。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“读取会议文字”可以正常使用",
        "“提取行动项”可以正常使用",
        "“确认负责人和日期”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "内部会议需脱敏；不能在未确认时自动分配任务或通知相关人员"
      ],
      "contentIdeas": [
        "展示“会议行动项 Agent”从想法到可运行版本的过程",
        "整理会议行动项 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-089",
      "relatedTutorialIds": [
        "tutorial-014"
      ],
      "title": "社群问答整理 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "把人工导出的社群问答整理为主题、FAQ 和待跟进问题。",
      "finalProduct": "一个输出 FAQ 草稿与来源编号的内容整理工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "进阶",
        "自动化 Agent",
        "社群",
        "知识整理"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“导入脱敏问答、按主题聚类”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“导入脱敏问答”所需字段",
        "导入脱敏问答",
        "按主题聚类",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“社群问答整理 Agent”MVP。目标是：把人工导出的社群问答整理为主题、FAQ 和待跟进问题。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括导入脱敏问答、按主题聚类、生成 FAQ 草稿。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“导入脱敏问答”可以正常使用",
        "“按主题聚类”可以正常使用",
        "“生成 FAQ 草稿”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "导入前去除昵称、手机号和私人对话；公开 FAQ 前获得必要授权"
      ],
      "contentIdeas": [
        "展示“社群问答整理 Agent”从想法到可运行版本的过程",
        "整理社群问答整理 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-090",
      "relatedTutorialIds": [],
      "title": "电商评论分析 Agent",
      "type": "自动化 Agent",
      "stage": "进阶",
      "persona": [
        "运营",
        "团队负责人",
        "效率工具玩家"
      ],
      "summary": "对公开或自有的脱敏评论样例做主题、情绪和需求归纳。",
      "finalProduct": "一个输出问题排行、正向卖点和产品建议的分析工作流。",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "自动化工作流",
        "本地样例数据 / Webhook 预留"
      ],
      "estimatedTime": "2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "进阶",
        "自动化 Agent",
        "电商",
        "评论分析"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“导入评论样例、归纳主题和情绪”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“导入评论样例”所需字段",
        "导入评论样例",
        "归纳主题和情绪",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“电商评论分析 Agent”MVP。目标是：对公开或自有的脱敏评论样例做主题、情绪和需求归纳。 使用 自动化工作流、本地样例数据 / Webhook 预留，核心功能包括导入评论样例、归纳主题和情绪、生成改进建议。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先用样例数据演练",
        "外发和删除动作必须人工确认",
        "保留失败日志和重试入口"
      ],
      "acceptance": [
        "“导入评论样例”可以正常使用",
        "“归纳主题和情绪”可以正常使用",
        "“生成改进建议”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "自动化模板",
        "企业提效咨询",
        "工作流定制服务"
      ],
      "compliance": [
        "只使用有权处理的数据；分析结论需抽样核对，不用于操纵或伪造评论"
      ],
      "contentIdeas": [
        "展示“电商评论分析 Agent”从想法到可运行版本的过程",
        "整理电商评论分析 Agent的提示词和验收清单"
      ]
    },
    {
      "id": "project-091",
      "relatedTutorialIds": [
        "tutorial-015"
      ],
      "title": "小红书选题库工具",
      "type": "内容运营",
      "stage": "接触过 AI 编程",
      "persona": [
        "内容创作者",
        "运营",
        "小团队"
      ],
      "summary": "按账号定位整理选题、受众、内容形式和发布状态。",
      "finalProduct": "一个可筛选、收藏和维护状态的本地选题库。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Kimi Code"
      ],
      "techStack": [
        "Web 页面",
        "本地内容模板"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "接触过 AI 编程",
        "内容运营",
        "选题",
        "小红书"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“新增选题卡片、按栏目和受众筛选”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“新增选题卡片”所需字段",
        "新增选题卡片",
        "按栏目和受众筛选",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“小红书选题库工具”MVP。目标是：按账号定位整理选题、受众、内容形式和发布状态。 使用 Web 页面、本地内容模板，核心功能包括新增选题卡片、按栏目和受众筛选、维护创作状态。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先做辅助生成而不是自动发布",
        "输出必须人工审核",
        "不要照搬他人内容"
      ],
      "acceptance": [
        "“新增选题卡片”可以正常使用",
        "“按栏目和受众筛选”可以正常使用",
        "“维护创作状态”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "内容服务",
        "模板售卖",
        "账号运营提效"
      ],
      "compliance": [
        "不抓取或洗稿他人笔记；标题和内容应遵守平台规则并人工审核"
      ],
      "contentIdeas": [
        "展示“小红书选题库工具”从想法到可运行版本的过程",
        "整理小红书选题库工具的提示词和验收清单"
      ]
    },
    {
      "id": "project-092",
      "relatedTutorialIds": [],
      "title": "短视频脚本生成器",
      "type": "内容运营",
      "stage": "接触过 AI 编程",
      "persona": [
        "内容创作者",
        "运营",
        "小团队"
      ],
      "summary": "输入主题、时长和受众，生成开场、主体和结尾脚本草稿。",
      "finalProduct": "一个可选择脚本结构、编辑和复制结果的 Web 工具。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Kimi Code"
      ],
      "techStack": [
        "Web 页面",
        "本地内容模板"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "接触过 AI 编程",
        "内容运营",
        "短视频",
        "脚本"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“填写视频主题、选择时长和结构”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“填写视频主题”所需字段",
        "填写视频主题",
        "选择时长和结构",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“短视频脚本生成器”MVP。目标是：输入主题、时长和受众，生成开场、主体和结尾脚本草稿。 使用 Web 页面、本地内容模板，核心功能包括填写视频主题、选择时长和结构、生成脚本草稿。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先做辅助生成而不是自动发布",
        "输出必须人工审核",
        "不要照搬他人内容"
      ],
      "acceptance": [
        "“填写视频主题”可以正常使用",
        "“选择时长和结构”可以正常使用",
        "“生成脚本草稿”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "内容服务",
        "模板售卖",
        "账号运营提效"
      ],
      "compliance": [
        "脚本必须核实事实和素材授权，不生成虚假承诺、侵权搬运或危险挑战"
      ],
      "contentIdeas": [
        "展示“短视频脚本生成器”从想法到可运行版本的过程",
        "整理短视频脚本生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-093",
      "relatedTutorialIds": [
        "tutorial-015"
      ],
      "title": "Newsletter 排版助手",
      "type": "内容运营",
      "stage": "接触过 AI 编程",
      "persona": [
        "内容创作者",
        "运营",
        "小团队"
      ],
      "summary": "把文章标题、摘要和链接整理成清晰的邮件通讯预览。",
      "finalProduct": "一个可编辑栏目、预览移动端并复制 HTML 的排版工具。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Kimi Code"
      ],
      "techStack": [
        "Web 页面",
        "本地内容模板"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "内容运营",
        "Newsletter",
        "排版"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“编辑通讯栏目、预览邮件布局”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“编辑通讯栏目”所需字段",
        "编辑通讯栏目",
        "预览邮件布局",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“Newsletter 排版助手”MVP。目标是：把文章标题、摘要和链接整理成清晰的邮件通讯预览。 使用 Web 页面、本地内容模板，核心功能包括编辑通讯栏目、预览邮件布局、复制排版结果。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先做辅助生成而不是自动发布",
        "输出必须人工审核",
        "不要照搬他人内容"
      ],
      "acceptance": [
        "“编辑通讯栏目”可以正常使用",
        "“预览邮件布局”可以正常使用",
        "“复制排版结果”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "内容服务",
        "模板售卖",
        "账号运营提效"
      ],
      "compliance": [
        "群发前需获得订阅同意，提供退订方式并检查引用内容版权"
      ],
      "contentIdeas": [
        "展示“Newsletter 排版助手”从想法到可运行版本的过程",
        "整理Newsletter 排版助手的提示词和验收清单"
      ]
    },
    {
      "id": "project-094",
      "relatedTutorialIds": [
        "tutorial-019"
      ],
      "title": "SEO 内容 Brief 生成器",
      "type": "内容运营",
      "stage": "进阶",
      "persona": [
        "内容创作者",
        "运营",
        "小团队"
      ],
      "summary": "输入主题和人工整理的关键词，生成文章结构与写作检查项。",
      "finalProduct": "一个输出搜索意图、提纲、FAQ 和验收清单的 Web 工具。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Kimi Code"
      ],
      "techStack": [
        "Web 页面",
        "本地内容模板"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "内容运营",
        "SEO",
        "内容策划"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“输入主题和关键词、生成文章提纲”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“输入主题和关键词”所需字段",
        "输入主题和关键词",
        "生成文章提纲",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“SEO 内容 Brief 生成器”MVP。目标是：输入主题和人工整理的关键词，生成文章结构与写作检查项。 使用 Web 页面、本地内容模板，核心功能包括输入主题和关键词、生成文章提纲、输出写作检查项。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先做辅助生成而不是自动发布",
        "输出必须人工审核",
        "不要照搬他人内容"
      ],
      "acceptance": [
        "“输入主题和关键词”可以正常使用",
        "“生成文章提纲”可以正常使用",
        "“输出写作检查项”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "内容服务",
        "模板售卖",
        "账号运营提效"
      ],
      "compliance": [
        "不要批量生成低质量内容或复制竞争页面；发布前核实信息和引用来源"
      ],
      "contentIdeas": [
        "展示“SEO 内容 Brief 生成器”从想法到可运行版本的过程",
        "整理SEO 内容 Brief 生成器的提示词和验收清单"
      ]
    },
    {
      "id": "project-095",
      "relatedTutorialIds": [],
      "title": "直播复盘看板",
      "type": "内容运营",
      "stage": "接触过 AI 编程",
      "persona": [
        "内容创作者",
        "运营",
        "小团队"
      ],
      "summary": "用手工录入的示例数据复盘流量、互动、商品和问题。",
      "finalProduct": "一个有核心指标、时间节点和改进项的直播复盘页面。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Kimi Code"
      ],
      "techStack": [
        "Web 页面",
        "本地内容模板"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "businessValue": 5,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "内容运营",
        "直播",
        "数据看板"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“录入直播指标、标记关键时间点”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“录入直播指标”所需字段",
        "录入直播指标",
        "标记关键时间点",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“直播复盘看板”MVP。目标是：用手工录入的示例数据复盘流量、互动、商品和问题。 使用 Web 页面、本地内容模板，核心功能包括录入直播指标、标记关键时间点、整理改进事项。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先做辅助生成而不是自动发布",
        "输出必须人工审核",
        "不要照搬他人内容"
      ],
      "acceptance": [
        "“录入直播指标”可以正常使用",
        "“标记关键时间点”可以正常使用",
        "“整理改进事项”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "内容服务",
        "模板售卖",
        "账号运营提效"
      ],
      "compliance": [
        "不得伪造销售或观看数据；展示案例前去除主播和用户个人信息"
      ],
      "contentIdeas": [
        "展示“直播复盘看板”从想法到可运行版本的过程",
        "整理直播复盘看板的提示词和验收清单"
      ]
    },
    {
      "id": "project-096",
      "relatedTutorialIds": [],
      "title": "品牌素材管理页",
      "type": "内容运营",
      "stage": "接触过 AI 编程",
      "persona": [
        "内容创作者",
        "运营",
        "小团队"
      ],
      "summary": "集中展示 Logo、颜色、字体、常用图片和使用说明。",
      "finalProduct": "一个可筛选素材、查看规范和复制色值的品牌资料页。",
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "Kimi Code"
      ],
      "techStack": [
        "Web 页面",
        "本地内容模板"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 4,
      "tags": [
        "接触过 AI 编程",
        "内容运营",
        "品牌",
        "素材管理"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“浏览素材分类、查看使用规范”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“浏览素材分类”所需字段",
        "浏览素材分类",
        "查看使用规范",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“品牌素材管理页”MVP。目标是：集中展示 Logo、颜色、字体、常用图片和使用说明。 使用 Web 页面、本地内容模板，核心功能包括浏览素材分类、查看使用规范、复制颜色和文案。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先做辅助生成而不是自动发布",
        "输出必须人工审核",
        "不要照搬他人内容"
      ],
      "acceptance": [
        "“浏览素材分类”可以正常使用",
        "“查看使用规范”可以正常使用",
        "“复制颜色和文案”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "内容服务",
        "模板售卖",
        "账号运营提效"
      ],
      "compliance": [
        "确认品牌素材的授权范围；客户未公开素材不得放入公开链接"
      ],
      "contentIdeas": [
        "展示“品牌素材管理页”从想法到可运行版本的过程",
        "整理品牌素材管理页的提示词和验收清单"
      ]
    },
    {
      "id": "project-097",
      "relatedTutorialIds": [
        "tutorial-016"
      ],
      "title": "海报设计稿转 H5",
      "type": "设计转代码",
      "stage": "接触过 AI 编程",
      "persona": [
        "设计师",
        "前端开发者",
        "独立开发者"
      ],
      "summary": "把竖版活动海报拆成适合手机滚动和点击的 H5。",
      "finalProduct": "一个保留视觉风格、补充按钮和响应式布局的活动 H5。",
      "tools": [
        "Claude Code",
        "Cursor",
        "Trae"
      ],
      "techStack": [
        "设计稿标注",
        "HTML/CSS 或小程序原生"
      ],
      "estimatedTime": "半天-1 天",
      "difficulty": 3,
      "businessValue": 4,
      "contentValue": 5,
      "tags": [
        "接触过 AI 编程",
        "设计转代码",
        "H5/网页",
        "活动页"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“拆解海报信息层级、还原视觉样式”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“拆解海报信息层级”所需字段",
        "拆解海报信息层级",
        "还原视觉样式",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“海报设计稿转 H5”MVP。目标是：把竖版活动海报拆成适合手机滚动和点击的 H5。 使用 设计稿标注、HTML/CSS 或小程序原生，核心功能包括拆解海报信息层级、还原视觉样式、补充可点击入口。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先拆布局和设计规范再写代码",
        "不要凭低清截图猜素材",
        "用多尺寸截图逐项对比"
      ],
      "acceptance": [
        "“拆解海报信息层级”可以正常使用",
        "“还原视觉样式”可以正常使用",
        "“补充可点击入口”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "设计稿还原服务",
        "组件模板交付",
        "前端外包"
      ],
      "compliance": [
        "确认设计稿、字体和图片素材拥有使用授权"
      ],
      "contentIdeas": [
        "展示“海报设计稿转 H5”从想法到可运行版本的过程",
        "整理海报设计稿转 H5的提示词和验收清单"
      ]
    },
    {
      "id": "project-098",
      "relatedTutorialIds": [],
      "title": "数据大屏设计稿转页面",
      "type": "设计转代码",
      "stage": "进阶",
      "persona": [
        "设计师",
        "前端开发者",
        "独立开发者"
      ],
      "summary": "把数据大屏设计稿还原为使用模拟数据的可运行页面。",
      "finalProduct": "一个有稳定网格、指标卡和简单图表占位的数据大屏。",
      "tools": [
        "Claude Code",
        "Cursor",
        "Trae"
      ],
      "techStack": [
        "设计稿标注",
        "HTML/CSS 或小程序原生"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 5,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "设计转代码",
        "数据看板",
        "可视化"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“拆解大屏网格、还原指标和图表”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“拆解大屏网格”所需字段",
        "拆解大屏网格",
        "还原指标和图表",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“数据大屏设计稿转页面”MVP。目标是：把数据大屏设计稿还原为使用模拟数据的可运行页面。 使用 设计稿标注、HTML/CSS 或小程序原生，核心功能包括拆解大屏网格、还原指标和图表、适配目标分辨率。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先拆布局和设计规范再写代码",
        "不要凭低清截图猜素材",
        "用多尺寸截图逐项对比"
      ],
      "acceptance": [
        "“拆解大屏网格”可以正常使用",
        "“还原指标和图表”可以正常使用",
        "“适配目标分辨率”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "设计稿还原服务",
        "组件模板交付",
        "前端外包"
      ],
      "compliance": [
        "演示数据必须虚构或脱敏；使用图表库和字体前检查许可证"
      ],
      "contentIdeas": [
        "展示“数据大屏设计稿转页面”从想法到可运行版本的过程",
        "整理数据大屏设计稿转页面的提示词和验收清单"
      ]
    },
    {
      "id": "project-099",
      "relatedTutorialIds": [
        "tutorial-016"
      ],
      "title": "移动端表单设计稿转小程序",
      "type": "设计转代码",
      "stage": "进阶",
      "persona": [
        "设计师",
        "前端开发者",
        "独立开发者"
      ],
      "summary": "把多步骤表单设计稿还原为原生小程序页面。",
      "finalProduct": "一个有字段校验、步骤进度和提交确认的小程序表单。",
      "tools": [
        "Claude Code",
        "Trae",
        "微信开发者工具"
      ],
      "techStack": [
        "微信小程序原生",
        "本地表单数据"
      ],
      "estimatedTime": "2 天",
      "difficulty": 4,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "设计转代码",
        "小程序",
        "表单"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“还原表单控件、切换多步骤表单”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“还原表单控件”所需字段",
        "还原表单控件",
        "切换多步骤表单",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“移动端表单设计稿转小程序”MVP。目标是：把多步骤表单设计稿还原为原生小程序页面。 使用 微信小程序原生、本地表单数据，核心功能包括还原表单控件、切换多步骤表单、校验并确认提交。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先拆布局和设计规范再写代码",
        "不要凭低清截图猜素材",
        "用多尺寸截图逐项对比"
      ],
      "acceptance": [
        "“还原表单控件”可以正常使用",
        "“切换多步骤表单”可以正常使用",
        "“校验并确认提交”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "设计稿还原服务",
        "组件模板交付",
        "前端外包"
      ],
      "compliance": [
        "真实表单只能收集必要信息，并提供隐私说明、同意和删除渠道"
      ],
      "contentIdeas": [
        "展示“移动端表单设计稿转小程序”从想法到可运行版本的过程",
        "整理移动端表单设计稿转小程序的提示词和验收清单"
      ]
    },
    {
      "id": "project-100",
      "relatedTutorialIds": [
        "tutorial-016"
      ],
      "title": "SaaS 管理后台设计稿转页面",
      "type": "设计转代码",
      "stage": "进阶",
      "persona": [
        "设计师",
        "前端开发者",
        "独立开发者"
      ],
      "summary": "把侧边栏、筛选区、表格和详情抽屉还原成可操作后台。",
      "finalProduct": "一个使用模拟数据、支持筛选和详情查看的后台页面。",
      "tools": [
        "Claude Code",
        "Cursor",
        "Trae"
      ],
      "techStack": [
        "设计稿标注",
        "HTML/CSS 或小程序原生"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 5,
      "businessValue": 5,
      "contentValue": 5,
      "tags": [
        "进阶",
        "设计转代码",
        "SaaS/MVP",
        "管理后台"
      ],
      "preparation": [
        "确认目标用户和使用场景",
        "准备“还原后台布局、筛选表格数据”所需样例内容",
        "准备本地测试数据"
      ],
      "steps": [
        "明确目标用户和最小功能",
        "整理“还原后台布局”所需字段",
        "还原后台布局",
        "筛选表格数据",
        "补充空状态、错误提示和本地保存",
        "用样例数据完成验收并整理展示"
      ],
      "starterPrompt": "请帮我做一个“SaaS 管理后台设计稿转页面”MVP。目标是：把侧边栏、筛选区、表格和详情抽屉还原成可操作后台。 使用 设计稿标注、HTML/CSS 或小程序原生，核心功能包括还原后台布局、筛选表格数据、打开记录详情。请先给出页面或工作流结构和数据结构，再生成最小可运行版本。先使用本地数据，不做登录、支付和复杂后台；每完成一步都给出人工验收方法。",
      "pitfalls": [
        "先拆布局和设计规范再写代码",
        "不要凭低清截图猜素材",
        "用多尺寸截图逐项对比"
      ],
      "acceptance": [
        "“还原后台布局”可以正常使用",
        "“筛选表格数据”可以正常使用",
        "“打开记录详情”可以正常使用",
        "异常或无数据时有清楚提示"
      ],
      "monetization": [
        "设计稿还原服务",
        "组件模板交付",
        "前端外包"
      ],
      "compliance": [
        "公开演示不得使用真实业务数据；正式上线需加入权限、审计和操作确认"
      ],
      "contentIdeas": [
        "展示“SaaS 管理后台设计稿转页面”从想法到可运行版本的过程",
        "整理SaaS 管理后台设计稿转页面的提示词和验收清单"
      ]
    }
  ],
  "tutorials": [
    {
      "id": "tutorial-001",
      "relatedProjectIds": [
        "project-001",
        "project-010",
        "project-002"
      ],
      "title": "用 AI 做个人主页",
      "category": "新手入门",
      "audience": "完全新手、学生、自由职业者",
      "finalProduct": "一个可部署的手机端个人主页",
      "tools": [
        "Bolt",
        "Cursor",
        "Claude Code"
      ],
      "techStack": [
        "HTML",
        "CSS",
        "JavaScript",
        "静态部署"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 1,
      "tags": [
        "新手",
        "H5/网页",
        "作品集"
      ],
      "preparation": [
        "准备头像或昵称",
        "准备 3 个作品或经历",
        "准备联系方式"
      ],
      "steps": [
        {
          "title": "让 AI 先问清楚你是谁",
          "desc": "不要直接让 AI 写页面。先让它问你定位、受众、作品和风格。",
          "prompt": "我想做一个手机端个人主页。请先问我 6 个问题，帮我确认个人定位、目标读者、展示内容、联系方式和页面风格。问题要简单，适合零基础回答。"
        },
        {
          "title": "生成一页式结构",
          "desc": "先做一页，包含介绍、作品、技能和联系按钮。",
          "prompt": "根据我的回答，请生成一个一页式个人主页结构。请列出每个区块的标题、内容建议和按钮，不要写成长文。"
        },
        {
          "title": "生成可运行代码",
          "desc": "让 AI 输出完整静态页面，手机端优先。",
          "prompt": "请用 HTML、CSS、JavaScript 生成一个可直接运行的个人主页。要求手机端优先、白底蓝色强调、卡片圆角、按钮明显，不引入复杂框架。"
        },
        {
          "title": "截图反馈改样式",
          "desc": "预览后截图给 AI，只要求它修改样式，不要重写全部代码。",
          "prompt": "这是页面截图。请只根据截图优化间距、字号、按钮和卡片层级，不要改变页面结构，也不要重写无关逻辑。"
        }
      ],
      "errorHandling": [
        "页面乱码：确认文件编码是 UTF-8",
        "手机端溢出：让 AI 检查宽度和长单词换行",
        "按钮没反应：检查链接是否为空"
      ],
      "acceptance": [
        "手机打开不横向滚动",
        "首屏能看懂你是谁",
        "作品和联系方式清楚"
      ],
      "deployment": "用 Vercel、Netlify 或 GitHub Pages 部署静态页面。",
      "extensions": [
        "加入作品详情页",
        "加入深色模式",
        "加入访客统计"
      ],
      "monetization": [
        "作为接单作品集",
        "售卖同款模板",
        "帮别人定制主页"
      ],
      "safety": [
        "公开联系方式前先确认风险，不要展示身份证、住址等敏感信息"
      ]
    },
    {
      "id": "tutorial-002",
      "relatedProjectIds": [
        "project-004",
        "project-003",
        "project-020"
      ],
      "title": "用 Trae 做记账小程序",
      "category": "小程序实战",
      "audience": "完全新手、学生、普通职场人",
      "finalProduct": "一个可在微信开发者工具预览的记账小程序",
      "tools": [
        "Trae",
        "微信开发者工具"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "tags": [
        "新手",
        "小程序",
        "工具类"
      ],
      "preparation": [
        "安装微信开发者工具",
        "准备小程序测试号",
        "确认收入/支出分类"
      ],
      "steps": [
        {
          "title": "确认字段",
          "desc": "先把账单字段说清楚，避免后面反复改数据结构。",
          "prompt": "我要做一个记账小程序。请帮我确认最小字段：收入/支出、金额、分类、备注、日期。请说明哪些字段必须有，哪些字段可以后续再加。"
        },
        {
          "title": "生成小程序结构",
          "desc": "让 AI 先给目录和文件职责。",
          "prompt": "请用微信小程序原生开发一个记账小程序 MVP。先输出目录结构，并说明每个 WXML、WXSS、JS、JSON 文件负责什么。不要登录、不要云开发。"
        },
        {
          "title": "实现新增记录",
          "desc": "先跑通新增一条账单，再做统计。",
          "prompt": "请先实现新增记账记录功能。页面包含类型、金额、分类、备注和保存按钮。保存后写入本地 storage，并在页面展示最新记录。"
        },
        {
          "title": "实现列表和统计",
          "desc": "展示历史记录、收入合计和支出合计。",
          "prompt": "请在现有代码基础上加入历史记录列表、收入合计、支出合计和空状态。要求只做最小修改，并说明改了哪些文件。"
        },
        {
          "title": "验收和修 bug",
          "desc": "用具体检查项让 AI 自测。",
          "prompt": "请帮我写一份记账小程序人工验收清单，覆盖新增、删除、统计、本地存储、空状态、异常金额和手机端显示。"
        }
      ],
      "errorHandling": [
        "本地存储无效：检查 key 是否一致",
        "金额变成字符串拼接：用 Number 转换",
        "页面不刷新：保存后调用 setData"
      ],
      "acceptance": [
        "可以新增记录",
        "可以查看历史",
        "关闭后数据还在",
        "统计金额正确"
      ],
      "deployment": "MVP 阶段在微信开发者工具预览；上线前再准备类目、隐私说明和审核资料。",
      "extensions": [
        "月度筛选",
        "分类图表",
        "云端同步"
      ],
      "monetization": [
        "广告流量主",
        "高级统计付费",
        "给小商家定制"
      ],
      "safety": [
        "金额属于敏感信息，默认只存本地；上云前要写隐私说明"
      ]
    },
    {
      "id": "tutorial-003",
      "relatedProjectIds": [
        "project-006",
        "project-007",
        "project-009"
      ],
      "title": "用 Claude Code 做 H5 心理测试页",
      "category": "H5/网页实战",
      "audience": "内容创作者、运营、课程讲师",
      "finalProduct": "一个有题目、计分和结果页的手机端 H5",
      "tools": [
        "Claude Code",
        "Vercel"
      ],
      "techStack": [
        "HTML",
        "CSS",
        "JavaScript",
        "本地题库"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "tags": [
        "H5/网页",
        "内容运营",
        "新手"
      ],
      "preparation": [
        "测试主题",
        "10-20 道题",
        "结果类型文案"
      ],
      "steps": [
        {
          "title": "确定测试主题",
          "desc": "先决定这个测试给谁玩，结果要让人愿意分享。",
          "prompt": "我想做一个手机端 H5 测试页。请先问我测试主题、目标用户、题目数量、结果类型、分享场景和免责声明。"
        },
        {
          "title": "生成 PRD",
          "desc": "把欢迎页、答题页、结果页写清楚。",
          "prompt": "请根据我的回答生成一份简短 PRD，包括页面结构、题库数据结构、计分逻辑、结果页内容和验收标准。"
        },
        {
          "title": "生成静态页面",
          "desc": "先不用后台，题库写在本地 JS 里。",
          "prompt": "请用 HTML、CSS、JavaScript 生成这个 H5 测试页。题库放在本地数组里，包含欢迎页、答题页、进度条、结果页和重新测试按钮。"
        },
        {
          "title": "补充合规提醒",
          "desc": "心理测试必须写清楚娱乐参考。",
          "prompt": "请帮我检查这个测试页的文案，把可能像医学诊断或心理治疗的表达改成娱乐参考，并补充醒目的免责声明。"
        }
      ],
      "errorHandling": [
        "结果不变化：检查选项分值是否写入",
        "题目跳过：检查当前题目索引",
        "手机端按钮太小：增大点击区域"
      ],
      "acceptance": [
        "答题流程完整",
        "结果和选项有关",
        "有娱乐参考提醒"
      ],
      "deployment": "静态 H5 可部署到 Vercel、Netlify、Cloudflare Pages 或腾讯云静态托管。",
      "extensions": [
        "分享海报",
        "结果文案 A/B 测试",
        "留资入口"
      ],
      "monetization": [
        "课程引流",
        "品牌测试定制",
        "社群裂变"
      ],
      "safety": [
        "不能把娱乐测试包装成医学诊断，不能收集无关隐私"
      ]
    },
    {
      "id": "tutorial-004",
      "relatedProjectIds": [
        "project-008",
        "project-009",
        "project-001"
      ],
      "title": "用 Bolt / Claude Code 做课程落地页",
      "category": "H5/网页实战",
      "audience": "知识博主、课程讲师、训练营运营",
      "finalProduct": "一个课程介绍和报名转化 H5",
      "tools": [
        "Bolt",
        "Claude Code"
      ],
      "techStack": [
        "HTML",
        "CSS",
        "JavaScript",
        "静态部署"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "tags": [
        "H5/网页",
        "变现",
        "内容运营"
      ],
      "preparation": [
        "课程名",
        "人群痛点",
        "课程目录",
        "报名方式"
      ],
      "steps": [
        {
          "title": "梳理课程卖点",
          "desc": "先讲清楚用户学完能得到什么。",
          "prompt": "我想做一个课程落地页。请问我课程名称、目标人群、用户痛点、学完结果、课程目录、价格和报名方式，并帮我把回答整理成卖点。"
        },
        {
          "title": "生成页面结构",
          "desc": "一页讲清楚课程，不做复杂 CMS。",
          "prompt": "请为这个课程生成手机端落地页结构，包括首屏、适合人群、课程目录、学完收获、常见问题和报名按钮。文案要普通人能看懂。"
        },
        {
          "title": "生成代码",
          "desc": "先做静态页，报名按钮跳转到微信或表单。",
          "prompt": "请生成一个静态课程落地页。要求白底、蓝色强调、卡片式布局、报名按钮明显，手机端阅读舒服，不接支付。"
        },
        {
          "title": "检查夸大表达",
          "desc": "商业页面要避免“保证收益”。",
          "prompt": "请检查落地页文案，把任何夸大收益、保证结果、制造焦虑的表达改成更稳妥的说法。"
        }
      ],
      "errorHandling": [
        "首屏太长：删掉次要信息",
        "按钮不明显：统一 CTA 样式",
        "文案太硬：让 AI 改成朋友式表达"
      ],
      "acceptance": [
        "首屏能看懂课程价值",
        "报名入口清楚",
        "没有夸大收益"
      ],
      "deployment": "部署为静态 H5，再放到公众号菜单、社群或私域资料页。",
      "extensions": [
        "报名表单",
        "支付链接",
        "学员案例区"
      ],
      "monetization": [
        "课程售卖",
        "训练营预售",
        "私域转化"
      ],
      "safety": [
        "涉及付费和个人信息时要补充隐私说明、退款规则和服务边界"
      ]
    },
    {
      "id": "tutorial-005",
      "relatedProjectIds": [
        "project-003",
        "project-004",
        "project-020"
      ],
      "title": "用 Cursor 做待办事项小程序",
      "category": "小程序实战",
      "audience": "完全新手、效率工具爱好者",
      "finalProduct": "一个可新增、完成和删除任务的小程序",
      "tools": [
        "Cursor",
        "微信开发者工具"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "tags": [
        "小程序",
        "新手",
        "工具类"
      ],
      "preparation": [
        "微信开发者工具",
        "任务字段设计"
      ],
      "steps": [
        {
          "title": "确认最小功能",
          "desc": "待办小程序只需要新增、完成、删除和保存。",
          "prompt": "请帮我把待办事项小程序的 MVP 功能压到最小，只保留新增任务、完成任务、删除任务、本地保存和空状态。"
        },
        {
          "title": "生成页面代码",
          "desc": "用原生小程序文件，不引入 UI 库。",
          "prompt": "请用微信小程序原生 WXML、WXSS、JavaScript 生成待办事项首页。要求输入框、添加按钮、任务列表、完成状态和删除按钮都可用。"
        },
        {
          "title": "加入本地存储",
          "desc": "关闭小程序后任务还在。",
          "prompt": "请在现有待办小程序中加入 wx.setStorageSync 和 wx.getStorageSync，让任务列表能本地保存和恢复。只做必要修改。"
        },
        {
          "title": "补空状态和验收",
          "desc": "没有任务时不要空白。",
          "prompt": "请加入空状态，并给我一份待办小程序验收清单，覆盖新增、完成、删除、刷新恢复和空输入提示。"
        }
      ],
      "errorHandling": [
        "输入为空也添加：保存前 trim 判断",
        "删除错任务：使用 id 而不是数组索引",
        "刷新丢失：检查读取 storage 的时机"
      ],
      "acceptance": [
        "可以新增任务",
        "完成状态可切换",
        "删除有效",
        "刷新后数据还在"
      ],
      "deployment": "先用微信开发者工具预览；上线前再补小程序信息和审核资料。",
      "extensions": [
        "日期提醒",
        "优先级",
        "分类清单"
      ],
      "monetization": [
        "效率工具模板",
        "习惯打卡扩展",
        "团队内部工具"
      ],
      "safety": [
        "不要默认上传用户任务内容"
      ]
    },
    {
      "id": "tutorial-006",
      "relatedProjectIds": [
        "project-012",
        "project-017",
        "project-018"
      ],
      "title": "用 Claude Code 做 Chrome 摘要插件",
      "category": "插件/SaaS",
      "audience": "职场人、研究者、效率工具爱好者",
      "finalProduct": "一个能读取网页标题和正文片段的 Chrome 插件 MVP",
      "tools": [
        "Claude Code",
        "Chrome"
      ],
      "techStack": [
        "Manifest V3",
        "JavaScript",
        "Chrome Extension"
      ],
      "estimatedTime": "1 天",
      "difficulty": 4,
      "tags": [
        "插件",
        "效率工具",
        "进阶"
      ],
      "preparation": [
        "Chrome 浏览器",
        "插件目录",
        "测试网页"
      ],
      "steps": [
        {
          "title": "定义插件边界",
          "desc": "先做读取和展示，不接真实 AI API。",
          "prompt": "请帮我设计一个 Chrome 摘要插件 MVP。先不要接真实 AI API，只实现读取当前网页标题和正文片段、popup 展示和模拟摘要。"
        },
        {
          "title": "生成 Manifest",
          "desc": "权限越少越好。",
          "prompt": "请生成 Chrome Extension Manifest V3 的文件结构，说明每个文件用途，并只申请完成当前功能所需的最少权限。"
        },
        {
          "title": "实现 Popup",
          "desc": "让用户点按钮后看到摘要占位。",
          "prompt": "请生成 popup.html、popup.css、popup.js，实现标题展示、摘要按钮、加载状态和模拟摘要结果。"
        },
        {
          "title": "规划真实 API",
          "desc": "API Key 不能写在插件前端。",
          "prompt": "请说明如果后续接入真实 AI 摘要服务，应该如何通过服务端中转，避免把 API Key 写进 Chrome 插件前端。"
        }
      ],
      "errorHandling": [
        "插件加载失败：检查 manifest JSON 格式",
        "读不到页面：检查 activeTab 权限",
        "popup 无响应：打开扩展页面查看报错"
      ],
      "acceptance": [
        "插件能加载",
        "popup 能打开",
        "能显示当前页面标题",
        "能生成模拟摘要"
      ],
      "deployment": "MVP 先本地加载未打包扩展；发布前再准备图标、隐私说明和商店资料。",
      "extensions": [
        "真实摘要 API",
        "历史记录",
        "划词总结"
      ],
      "monetization": [
        "效率工具订阅",
        "企业内部阅读助手",
        "付费插件"
      ],
      "safety": [
        "不要采集敏感网页，不要把 API Key 放前端"
      ]
    },
    {
      "id": "tutorial-007",
      "relatedProjectIds": [
        "project-016",
        "project-008",
        "project-001"
      ],
      "title": "用 Claude Code + Figma MCP 做设计稿转页面",
      "category": "设计转代码",
      "audience": "设计师、前端开发者、独立开发者",
      "finalProduct": "一个接近设计稿的可运行页面",
      "tools": [
        "Claude Code",
        "Figma MCP",
        "Cursor"
      ],
      "techStack": [
        "HTML/CSS 或小程序原生",
        "Figma MCP"
      ],
      "estimatedTime": "半天-1 天",
      "difficulty": 3,
      "tags": [
        "设计转代码",
        "进阶",
        "H5/网页"
      ],
      "preparation": [
        "Figma 文件权限",
        "截图",
        "素材导出"
      ],
      "steps": [
        {
          "title": "先让 AI 读设计",
          "desc": "不要直接生成代码，先拆布局。",
          "prompt": "请根据这个 Figma 设计稿或截图，先拆解页面结构、颜色、字号、间距、组件状态和素材清单，不要马上写代码。"
        },
        {
          "title": "确认实现范围",
          "desc": "MVP 只还原关键页面。",
          "prompt": "请帮我把这个设计稿压缩成 MVP 实现范围，只保留首屏、核心卡片、按钮和主要状态，并列出暂不实现的部分。"
        },
        {
          "title": "生成页面代码",
          "desc": "按设计系统实现，避免随意发挥。",
          "prompt": "请根据刚才的设计拆解生成可运行页面代码。要求严格匹配颜色、间距、圆角、字号和组件层级。"
        },
        {
          "title": "截图对比修正",
          "desc": "用截图逐项反馈。",
          "prompt": "这是实现截图和设计稿截图。请列出 5 个最明显差异，并只修改相关样式文件来靠近设计稿。"
        }
      ],
      "errorHandling": [
        "样式不像：让 AI 先列差异再改",
        "图片丢失：检查素材路径",
        "移动端溢出：检查固定宽度"
      ],
      "acceptance": [
        "主要布局一致",
        "颜色和间距接近",
        "关键按钮可点击"
      ],
      "deployment": "根据项目类型部署到静态托管、小程序或业务仓库。",
      "extensions": [
        "多页面还原",
        "组件库整理",
        "响应式版本"
      ],
      "monetization": [
        "设计稿切图服务",
        "模板交付",
        "设计师提效课程"
      ],
      "safety": [
        "确认设计稿和素材有授权，避免泄漏客户设计文件"
      ]
    },
    {
      "id": "tutorial-008",
      "relatedProjectIds": [
        "project-017",
        "project-018",
        "project-012"
      ],
      "title": "用 OpenClaw / Hermes 做飞书日报 Agent",
      "category": "自动化 Agent",
      "audience": "团队负责人、运营、效率工具玩家",
      "finalProduct": "一个先生成日报草稿、再人工确认发送的 Agent 流程",
      "tools": [
        "OpenClaw",
        "Hermes Agent",
        "飞书"
      ],
      "techStack": [
        "Webhook",
        "飞书 API",
        "自动化工作流"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "tags": [
        "自动化 Agent",
        "效率工具",
        "进阶"
      ],
      "preparation": [
        "日报模板",
        "信息来源",
        "飞书机器人或 Webhook"
      ],
      "steps": [
        {
          "title": "定义日报模板",
          "desc": "先确定输出长什么样。",
          "prompt": "请帮我设计一个飞书日报模板，包含今日完成、风险问题、明日计划、需要协助和备注。要求适合团队日常使用。"
        },
        {
          "title": "设计 Agent 流程",
          "desc": "把触发器、输入、处理、确认、发送写清楚。",
          "prompt": "请帮我设计飞书日报 Agent 工作流，明确触发器、输入来源、信息整理、日报生成、人工确认、发送到飞书和失败日志。"
        },
        {
          "title": "加入人工确认",
          "desc": "自动化不要直接群发。",
          "prompt": "请把这个工作流改成“先生成草稿，再等待人工确认，确认后才发送”。同时说明取消、重试和失败提醒怎么处理。"
        },
        {
          "title": "做安全检查",
          "desc": "内部信息要有边界。",
          "prompt": "请检查这个日报 Agent 的安全风险，列出哪些数据不能发送到外部模型，哪些动作必须人工确认，哪些日志需要保留。"
        }
      ],
      "errorHandling": [
        "Webhook 失败：检查地址和权限",
        "日报内容空：检查输入来源",
        "重复发送：加入消息 id 或确认状态"
      ],
      "acceptance": [
        "能生成日报草稿",
        "发送前必须人工确认",
        "失败可追踪"
      ],
      "deployment": "根据 OpenClaw、Hermes 或企业自动化平台的部署方式运行，先小范围测试。",
      "extensions": [
        "周报总结",
        "风险提醒",
        "项目看板同步"
      ],
      "monetization": [
        "企业内训",
        "自动化模板",
        "团队提效服务"
      ],
      "safety": [
        "企业代码、客户数据和内部文档不得随意发到外部模型"
      ]
    },
    {
      "id": "tutorial-009",
      "relatedProjectIds": [
        "project-021",
        "project-022",
        "project-023"
      ],
      "title": "用 Codex 做番茄专注钟小程序",
      "category": "小程序实战",
      "audience": "完全新手、学生、想练习状态管理的人",
      "finalProduct": "一个可设置时长、暂停并记录完成次数的番茄钟小程序",
      "tools": [
        "OpenAI Codex",
        "微信开发者工具"
      ],
      "techStack": [
        "微信小程序原生",
        "JavaScript 计时器",
        "本地存储"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "tags": [
        "小程序",
        "新手",
        "效率工具"
      ],
      "preparation": [
        "安装微信开发者工具",
        "准备小程序测试号",
        "确定默认专注和休息时长"
      ],
      "steps": [
        {
          "title": "先定义计时器状态",
          "desc": "把待开始、运行、暂停和完成四种状态说清楚。",
          "prompt": "我要做一个番茄专注钟小程序。请先帮我设计状态：待开始、运行中、已暂停、已完成，并列出每个状态可以点击的按钮和页面文案。"
        },
        {
          "title": "生成原生小程序结构",
          "desc": "只做一个首页，不加入登录和云开发。",
          "prompt": "请用微信小程序原生 WXML、WXSS、JavaScript 生成番茄钟首页。包含时间显示、时长选择、开始、暂停、重置按钮和今日完成次数。先给目录结构，再逐个文件输出。"
        },
        {
          "title": "实现可靠倒计时",
          "desc": "处理重复启动、暂停恢复和页面卸载。",
          "prompt": "请检查并完善倒计时逻辑：不能重复创建计时器；暂停后能继续；重置后回到初始时间；页面卸载时清理计时器。只修改必要代码并解释原因。"
        },
        {
          "title": "保存记录并验收",
          "desc": "完成一次专注后写入本地记录。",
          "prompt": "请用 wx.setStorageSync 保存今日完成次数，并给出人工验收清单，覆盖开始、暂停、恢复、重置、倒计时结束、重复点击和重新打开页面。"
        }
      ],
      "errorHandling": [
        "倒计时越来越快：检查是否重复创建 setInterval",
        "切换页面后仍计时：在生命周期中清理计时器",
        "记录不恢复：检查 storage key 和读取时机"
      ],
      "acceptance": [
        "四种状态显示正确",
        "暂停和恢复可用",
        "重复点击不会出现多个计时器",
        "重新打开后完成次数仍在"
      ],
      "deployment": "先在微信开发者工具和真机预览；上线前补充小程序介绍、类目和隐私说明。",
      "extensions": [
        "休息倒计时",
        "专注白名单",
        "周统计"
      ],
      "monetization": [
        "效率工具模板",
        "学习社群打卡工具",
        "个性主题付费"
      ],
      "safety": [
        "计时记录默认只保存在本地，不上传用户的使用习惯"
      ]
    },
    {
      "id": "tutorial-010",
      "relatedProjectIds": [
        "project-009",
        "project-038",
        "project-039"
      ],
      "title": "用 Bolt 做活动报名 H5",
      "category": "H5/网页实战",
      "audience": "活动运营、社群主理人、完全新手",
      "finalProduct": "一个展示活动信息和报名入口的手机端 H5",
      "tools": [
        "Bolt",
        "Claude Code"
      ],
      "techStack": [
        "HTML",
        "CSS",
        "JavaScript",
        "静态部署"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "tags": [
        "H5/网页",
        "活动",
        "新手"
      ],
      "preparation": [
        "活动主题与适合人群",
        "时间地点和流程",
        "嘉宾信息与报名方式"
      ],
      "steps": [
        {
          "title": "把活动信息问完整",
          "desc": "先补齐用户决定是否报名所需的信息。",
          "prompt": "我要做一个活动报名 H5。请先问我活动主题、适合人群、时间、地点、嘉宾、流程、费用、名额、报名方式和取消规则，问题要一次问清楚。"
        },
        {
          "title": "生成短页面结构",
          "desc": "首屏先讲活动价值，细节向下展开。",
          "prompt": "根据我的回答，生成手机端活动页结构：首屏、活动亮点、适合人群、嘉宾、流程、时间地点、常见问题和报名按钮。每个区块文案控制在可扫读长度。"
        },
        {
          "title": "生成可运行页面",
          "desc": "MVP 不接支付和真实后台表单。",
          "prompt": "请用 HTML、CSS、JavaScript 生成完整活动报名 H5。要求手机端优先、按钮明显、图片有固定比例、没有横向滚动。报名按钮先跳转到指定联系入口，不接支付和后台。"
        },
        {
          "title": "检查手机端与合规",
          "desc": "最后检查文案、按钮和个人信息说明。",
          "prompt": "请给这个活动页做发布前检查：首屏信息、字号、按钮点击、时间地点、费用说明、取消规则、图片版权和个人信息提示。按“必须修复/建议优化”输出。"
        }
      ],
      "errorHandling": [
        "手机端横向滚动：检查固定宽度和图片尺寸",
        "报名按钮无反应：检查链接和事件绑定",
        "首屏太长：只保留主题、价值、时间和 CTA"
      ],
      "acceptance": [
        "10 秒内能看懂活动内容",
        "时间地点和费用清楚",
        "报名入口可点击",
        "手机端不溢出"
      ],
      "deployment": "部署到 Vercel、Netlify 或静态托管，再把链接放入社群、公众号或海报二维码。",
      "extensions": [
        "真实报名表单",
        "名额状态",
        "报名成功页"
      ],
      "monetization": [
        "活动售票",
        "品牌活动页定制",
        "社群招募"
      ],
      "safety": [
        "收集姓名和联系方式前说明用途、保存期限和取消报名方式"
      ]
    },
    {
      "id": "tutorial-011",
      "relatedProjectIds": [
        "project-047",
        "project-048",
        "project-050"
      ],
      "title": "用 Cursor 做 JSON 格式化工具",
      "category": "新手入门",
      "audience": "编程新手、运营技术同学、想练习 JavaScript 的人",
      "finalProduct": "一个能格式化、压缩、校验和复制 JSON 的网页工具",
      "tools": [
        "Cursor",
        "Chrome"
      ],
      "techStack": [
        "HTML",
        "CSS",
        "JavaScript",
        "JSON.parse"
      ],
      "estimatedTime": "2-3 小时",
      "difficulty": 2,
      "tags": [
        "新手",
        "H5/网页",
        "开发工具"
      ],
      "preparation": [
        "准备 3 份正确 JSON",
        "准备 3 份错误 JSON",
        "确定输入和输出布局"
      ],
      "steps": [
        {
          "title": "定义输入和错误状态",
          "desc": "先决定用户粘贴后会看到什么。",
          "prompt": "请帮我设计 JSON 格式化工具的最小交互，包括输入区、格式化、压缩、清空、复制、错误提示和示例数据，并列出空输入与错误 JSON 的处理方式。"
        },
        {
          "title": "生成双栏页面",
          "desc": "桌面双栏、手机上下排列。",
          "prompt": "请用 HTML、CSS、JavaScript 生成 JSON 工具页面。桌面端输入输出双栏，手机端上下排列；按钮点击区域清楚，不引入框架。"
        },
        {
          "title": "加入解析和异常处理",
          "desc": "用浏览器原生 JSON API，不手写解析器。",
          "prompt": "请使用 JSON.parse、JSON.stringify 和 try/catch 实现格式化与压缩。错误时保留用户输入，显示普通人能看懂的错误提示，不让页面崩溃。"
        },
        {
          "title": "用边界样例验收",
          "desc": "测试空值、数组、中文和错误逗号。",
          "prompt": "请为 JSON 格式化工具生成 10 个测试样例，覆盖空输入、对象、数组、中文、嵌套结构、布尔值、末尾逗号、单引号和未闭合括号，并写出预期结果。"
        }
      ],
      "errorHandling": [
        "输入正确却报错：确认使用双引号和合法 JSON",
        "复制失败：检查剪贴板权限并提供手动选择",
        "长文本卡顿：限制演示版输入长度"
      ],
      "acceptance": [
        "正确 JSON 可格式化和压缩",
        "错误 JSON 有清楚提示",
        "复制按钮可用",
        "窄屏没有横向溢出"
      ],
      "deployment": "作为纯静态页面部署到 Vercel、Netlify 或 GitHub Pages。",
      "extensions": [
        "树形浏览",
        "折叠节点",
        "JSON 与 CSV 转换"
      ],
      "monetization": [
        "开发者工具集合",
        "无广告专业版",
        "企业内部工具页"
      ],
      "safety": [
        "提醒用户不要粘贴密钥、令牌或客户数据；所有内容只在本地处理"
      ]
    },
    {
      "id": "tutorial-012",
      "relatedProjectIds": [
        "project-051",
        "project-052",
        "project-055"
      ],
      "title": "用 Claude Code 做轻量 CRM MVP",
      "category": "插件/SaaS",
      "audience": "独立开发者、销售负责人、产品经理",
      "finalProduct": "一个能管理客户、阶段和跟进记录的 CRM Web MVP",
      "tools": [
        "Claude Code",
        "Supabase",
        "Vercel"
      ],
      "techStack": [
        "Web 前端",
        "本地 JSON",
        "Supabase 预留"
      ],
      "estimatedTime": "2-3 天",
      "difficulty": 4,
      "tags": [
        "SaaS/MVP",
        "CRM",
        "进阶"
      ],
      "preparation": [
        "定义客户和商机字段",
        "准备 10 条脱敏模拟数据",
        "画出列表与详情流程"
      ],
      "steps": [
        {
          "title": "先压缩 CRM 范围",
          "desc": "只保留客户、阶段和跟进，不做完整销售系统。",
          "prompt": "请把轻量 CRM 的 MVP 压缩为客户列表、客户详情、商机阶段、跟进记录和筛选五项。列出明确不做的登录、复杂权限、自动营销和计费功能。"
        },
        {
          "title": "设计数据与页面",
          "desc": "字段稳定后再写页面。",
          "prompt": "请设计客户、联系人、商机和跟进记录的数据结构，并生成页面清单、页面间跳转和 10 条脱敏模拟数据。字段不要过多。"
        },
        {
          "title": "先用本地数据实现",
          "desc": "跑通列表、筛选、详情和状态更新。",
          "prompt": "请根据现有结构实现 CRM Web MVP，先使用本地 JSON。要求客户列表可搜索筛选，详情页可查看跟进记录，商机阶段可以修改，并有空状态和操作反馈。"
        },
        {
          "title": "规划真实数据接入",
          "desc": "确认 MVP 后再接 Supabase。",
          "prompt": "请给出从本地 JSON 迁移到 Supabase 的最小方案，包含表结构、登录、行级权限、环境变量、数据导入和回滚。不要把 service role key 放到前端。"
        }
      ],
      "errorHandling": [
        "筛选结果不更新：检查状态与派生列表",
        "阶段修改后丢失：先确认本地保存再接数据库",
        "Supabase 无权限：检查 RLS 和当前用户"
      ],
      "acceptance": [
        "客户可搜索筛选",
        "能查看客户详情和跟进记录",
        "阶段修改有反馈",
        "模拟数据不包含真实个人信息"
      ],
      "deployment": "先部署仅含模拟数据的演示版；接入 Supabase 后再配置环境变量、登录和行级权限。",
      "extensions": [
        "任务提醒",
        "销售漏斗",
        "数据导入导出"
      ],
      "monetization": [
        "垂直行业 CRM",
        "团队订阅",
        "实施与数据迁移服务"
      ],
      "safety": [
        "客户数据必须最小化收集、按角色授权，并提供导出和删除机制"
      ]
    },
    {
      "id": "tutorial-013",
      "relatedProjectIds": [
        "project-071",
        "project-074",
        "project-079"
      ],
      "title": "用 Codex 做 Chrome 网页收藏插件",
      "category": "插件/SaaS",
      "audience": "职场人、研究者、想入门浏览器插件的开发者",
      "finalProduct": "一个可收藏当前网页、添加标签并本地搜索的 Chrome 插件",
      "tools": [
        "OpenAI Codex",
        "Chrome"
      ],
      "techStack": [
        "Manifest V3",
        "JavaScript",
        "chrome.storage"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "tags": [
        "插件",
        "Chrome",
        "效率工具"
      ],
      "preparation": [
        "Chrome 浏览器",
        "准备 5 个测试网页",
        "确定收藏字段"
      ],
      "steps": [
        {
          "title": "确定最少权限",
          "desc": "只读取用户主动收藏的当前标签页。",
          "prompt": "请设计网页收藏 Chrome 插件 MVP。字段包括标题、网址、标签、备注和收藏时间。请列出完成这些功能所需的最少 Manifest V3 权限，并解释每项用途。"
        },
        {
          "title": "生成插件骨架",
          "desc": "先让 popup 可以正常打开。",
          "prompt": "请生成 Manifest V3 插件结构，包括 manifest.json、popup.html、popup.css 和 popup.js。popup 显示当前网页标题和链接，并提供标签、备注和保存按钮。"
        },
        {
          "title": "保存与搜索收藏",
          "desc": "使用 chrome.storage.local，不接云端。",
          "prompt": "请加入 chrome.storage.local 保存、去重、删除和关键词搜索。网址相同时提示已收藏，不要静默覆盖用户备注。"
        },
        {
          "title": "本地加载和验收",
          "desc": "在扩展管理页加载未打包目录。",
          "prompt": "请给我 Chrome 插件本地加载步骤和人工验收清单，覆盖普通网页、重复收藏、标签搜索、删除、浏览器重启恢复和不支持页面。"
        }
      ],
      "errorHandling": [
        "插件无法加载：检查 manifest JSON 和文件路径",
        "读不到当前页面：检查 activeTab 权限与页面类型",
        "重启后丢失：确认使用 chrome.storage.local"
      ],
      "acceptance": [
        "插件可本地加载",
        "能保存当前网页",
        "标签搜索有效",
        "重启后收藏仍在"
      ],
      "deployment": "MVP 使用 Chrome 扩展管理页本地加载；发布前准备图标、隐私说明和商店截图。",
      "extensions": [
        "导入导出",
        "文件夹分组",
        "跨设备同步"
      ],
      "monetization": [
        "高级整理功能",
        "团队共享收藏夹",
        "付费插件"
      ],
      "safety": [
        "只读取用户主动收藏的标签页，不申请浏览历史等无关权限"
      ]
    },
    {
      "id": "tutorial-014",
      "relatedProjectIds": [
        "project-081",
        "project-083",
        "project-089"
      ],
      "title": "用 OpenClaw 做表格日报汇总 Agent",
      "category": "自动化 Agent",
      "audience": "运营负责人、项目经理、自动化进阶用户",
      "finalProduct": "一个读取样例表格、生成日报草稿并等待人工确认的工作流",
      "tools": [
        "OpenClaw",
        "Claude Code"
      ],
      "techStack": [
        "CSV / 表格",
        "自动化工作流",
        "人工确认节点"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "tags": [
        "自动化 Agent",
        "日报",
        "表格"
      ],
      "preparation": [
        "确定日报模板",
        "准备脱敏 CSV 样例",
        "明确输出位置和确认人"
      ],
      "steps": [
        {
          "title": "统一日报字段",
          "desc": "输入不统一，汇总结果就不稳定。",
          "prompt": "请设计一张团队日报表，字段只保留成员、日期、今日完成、风险、明日计划和需要协助，并给出 8 条脱敏样例数据。"
        },
        {
          "title": "画出工作流",
          "desc": "先明确读取、校验、汇总、确认和输出。",
          "prompt": "请设计表格日报汇总 Agent 工作流：手动触发、读取样例 CSV、检查空字段、按项目汇总、生成日报草稿、人工确认、导出结果和记录失败日志。"
        },
        {
          "title": "加入人工确认节点",
          "desc": "草稿不能自动发到团队群。",
          "prompt": "请把日报工作流改成确认制：展示汇总草稿和来源行；确认后才导出；退回时可修改；取消时不产生任何外发动作。"
        },
        {
          "title": "测试失败和重复运行",
          "desc": "同一天重复执行不能产生多份冲突日报。",
          "prompt": "请生成日报 Agent 的测试清单，覆盖空表、缺字段、重复成员、重复运行、人工取消、导出失败和敏感词提醒，并说明每种情况如何恢复。"
        }
      ],
      "errorHandling": [
        "读不到列：检查表头名称和编码",
        "同一记录重复汇总：增加日期与成员组合键",
        "输出失败：保留草稿并提供重试"
      ],
      "acceptance": [
        "能读取样例表格",
        "汇总结果可追溯到来源",
        "输出前必须人工确认",
        "失败和重复运行可处理"
      ],
      "deployment": "先在本机用脱敏 CSV 演练；连接真实表格或群聊前申请权限并小范围试运行。",
      "extensions": [
        "周报生成",
        "风险趋势",
        "项目负责人分发"
      ],
      "monetization": [
        "团队自动化模板",
        "企业流程咨询",
        "定制集成服务"
      ],
      "safety": [
        "内部信息先脱敏；发送、覆盖和删除动作必须单独确认并记录日志"
      ]
    },
    {
      "id": "tutorial-015",
      "relatedProjectIds": [
        "project-059",
        "project-091",
        "project-093"
      ],
      "title": "用 Claude Code 做内容日历",
      "category": "插件/SaaS",
      "audience": "自媒体人、内容运营、小型内容团队",
      "finalProduct": "一个可按日期规划选题、平台和发布状态的内容日历 Web MVP",
      "tools": [
        "Claude Code",
        "Cursor"
      ],
      "techStack": [
        "HTML/CSS/JavaScript",
        "本地存储",
        "日历视图"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 3,
      "tags": [
        "SaaS/MVP",
        "内容运营",
        "日历"
      ],
      "preparation": [
        "定义内容字段",
        "准备 12 条示例计划",
        "确定平台和状态选项"
      ],
      "steps": [
        {
          "title": "确定内容卡片字段",
          "desc": "先把日期、平台、栏目和状态统一。",
          "prompt": "请为内容日历设计最小字段：标题、日期、平台、栏目、负责人、状态和备注。请说明哪些必填，并给 12 条脱敏模拟数据。"
        },
        {
          "title": "设计月历与列表视图",
          "desc": "月历看安排，列表方便筛选。",
          "prompt": "请设计内容日历 MVP 的月历视图和列表视图，说明新建、编辑、筛选和状态切换流程。移动端优先，不做复杂拖拽。"
        },
        {
          "title": "实现本地可用版本",
          "desc": "先用 localStorage 跑通内容规划。",
          "prompt": "请生成可运行的内容日历 Web MVP，使用本地存储。支持创建和编辑计划、按平台筛选、切换状态、空状态和刷新恢复。"
        },
        {
          "title": "补充运营验收",
          "desc": "检查同日多条、过期内容和长标题。",
          "prompt": "请为内容日历生成验收清单，覆盖同一天多条计划、跨月、长标题、筛选、编辑、删除确认、刷新恢复和移动端显示。"
        }
      ],
      "errorHandling": [
        "日期错位：统一使用本地日期格式",
        "筛选后编辑错记录：使用稳定 id",
        "刷新丢失：检查 localStorage 序列化"
      ],
      "acceptance": [
        "月历和列表均可查看计划",
        "筛选与状态切换有效",
        "刷新后数据仍在",
        "移动端内容不重叠"
      ],
      "deployment": "先部署静态演示版；团队协作阶段再接数据库、登录和权限。",
      "extensions": [
        "团队协作",
        "内容素材附件",
        "数据复盘"
      ],
      "monetization": [
        "内容团队订阅",
        "运营模板",
        "账号陪跑服务"
      ],
      "safety": [
        "MVP 不自动发布；所有文案、素材和发布时间都由负责人最终确认"
      ]
    },
    {
      "id": "tutorial-016",
      "relatedProjectIds": [
        "project-097",
        "project-099",
        "project-100"
      ],
      "title": "用 Trae 把表单设计稿转成小程序",
      "category": "设计转代码",
      "audience": "UI 设计师、小程序开发者、独立产品人",
      "finalProduct": "一个接近设计稿、带校验和提交确认的原生小程序表单",
      "tools": [
        "Trae",
        "微信开发者工具",
        "Claude Code"
      ],
      "techStack": [
        "微信小程序原生",
        "设计稿标注",
        "本地表单数据"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "tags": [
        "设计转代码",
        "小程序",
        "表单"
      ],
      "preparation": [
        "清晰设计稿或截图",
        "页面尺寸与间距标注",
        "表单字段和错误状态"
      ],
      "steps": [
        {
          "title": "先拆设计而不是写代码",
          "desc": "列出布局、控件、状态和设计变量。",
          "prompt": "请根据这张移动端表单设计稿，先拆解页面结构、栅格、间距、字号、颜色、输入控件、按钮和错误状态，不要马上生成代码。"
        },
        {
          "title": "映射到小程序组件",
          "desc": "明确每个视觉元素对应的原生组件。",
          "prompt": "请把设计稿元素映射为微信小程序原生 WXML 组件，列出页面数据结构、字段校验规则、交互状态和文件目录。不要引入 UI 库。"
        },
        {
          "title": "实现页面与校验",
          "desc": "用本地数据完成填写、错误提示和确认。",
          "prompt": "请生成这个表单小程序的 WXML、WXSS、JavaScript 和 JSON。要求字段可填写、必填校验清楚、错误文案就近显示、提交前弹出确认，不接后台。"
        },
        {
          "title": "截图对比修正",
          "desc": "一次只改最明显的差异。",
          "prompt": "这是设计稿和实现截图。请按布局、字号、间距、颜色、控件高度和错误状态列出差异，按影响排序，只修改相关 WXSS 和必要结构。"
        }
      ],
      "errorHandling": [
        "组件高度不一致：明确输入框和按钮固定高度",
        "键盘遮挡按钮：检查页面滚动与安全区",
        "提交后无反馈：加入确认和结果状态"
      ],
      "acceptance": [
        "主要布局接近设计稿",
        "字段校验完整",
        "键盘和小屏幕下可操作",
        "提交前有人工确认"
      ],
      "deployment": "在微信开发者工具和至少一台真机验收；接真实接口前再补隐私说明和服务端校验。",
      "extensions": [
        "多步骤表单",
        "草稿保存",
        "云端提交"
      ],
      "monetization": [
        "设计稿还原服务",
        "行业表单模板",
        "小程序定制"
      ],
      "safety": [
        "只收集必要字段；设计稿和测试数据不得包含真实客户隐私"
      ]
    },
    {
      "id": "tutorial-017",
      "relatedProjectIds": [
        "project-023",
        "project-022",
        "project-024"
      ],
      "title": "用 Trae 做习惯打卡小程序",
      "category": "小程序实战",
      "audience": "完全新手、学生、效率工具爱好者",
      "finalProduct": "一个可创建习惯、每日打卡并统计连续天数的小程序",
      "tools": [
        "Trae",
        "微信开发者工具"
      ],
      "techStack": [
        "微信小程序原生",
        "本地存储",
        "日期处理"
      ],
      "estimatedTime": "半天-1 天",
      "difficulty": 2,
      "tags": [
        "小程序",
        "新手",
        "打卡"
      ],
      "preparation": [
        "准备 3 个示例习惯",
        "确定打卡规则",
        "安装微信开发者工具"
      ],
      "steps": [
        {
          "title": "定义习惯和打卡记录",
          "desc": "习惯信息与每天的记录分开保存。",
          "prompt": "请设计习惯打卡小程序的数据结构，包含习惯 id、名称、图标、创建日期，以及按日期保存的打卡记录。说明如何判断今天是否已经打卡。"
        },
        {
          "title": "生成首页和新增页",
          "desc": "首页显示今天要做什么。",
          "prompt": "请用微信小程序原生开发习惯打卡 MVP，包含习惯列表、新增习惯、今日打卡按钮、空状态和删除确认。不要登录和云开发。"
        },
        {
          "title": "计算连续天数",
          "desc": "日期处理要避免字符串直接比较。",
          "prompt": "请在现有项目中加入连续打卡天数计算。按自然日判断，重复点击同一天只能保留一次，并为昨天未打卡和跨月情况写测试。"
        },
        {
          "title": "保存和人工验收",
          "desc": "关闭小程序后习惯与记录仍在。",
          "prompt": "请用 wx.setStorageSync 保存习惯和记录，并生成验收清单，覆盖新增、打卡、重复打卡、删除、跨日、空状态和重新打开恢复。"
        }
      ],
      "errorHandling": [
        "重复打卡：用日期与习惯 id 组合判断",
        "连续天数错误：统一日期格式并逐日计算",
        "删除后记录残留：同步清理关联记录"
      ],
      "acceptance": [
        "能新增和删除习惯",
        "同一天不会重复计数",
        "连续天数计算正确",
        "刷新后数据还在"
      ],
      "deployment": "先使用微信开发者工具和真机预览；上架前补齐类目、图标和隐私说明。",
      "extensions": [
        "提醒通知",
        "周目标",
        "打卡日历"
      ],
      "monetization": [
        "主题皮肤",
        "习惯模板",
        "社群打卡定制"
      ],
      "safety": [
        "健康相关习惯只做个人记录，不提供医疗建议或结果保证"
      ]
    },
    {
      "id": "tutorial-018",
      "relatedProjectIds": [
        "project-037",
        "project-036",
        "project-038"
      ],
      "title": "用 Bolt 做婚礼邀请函 H5",
      "category": "H5/网页实战",
      "audience": "完全新手、婚礼策划、视觉内容创作者",
      "finalProduct": "一个展示新人故事、婚礼信息和导航入口的手机邀请函",
      "tools": [
        "Bolt",
        "Cursor"
      ],
      "techStack": [
        "HTML",
        "CSS",
        "JavaScript",
        "静态部署"
      ],
      "estimatedTime": "半天",
      "difficulty": 2,
      "tags": [
        "H5/网页",
        "邀请函",
        "新手"
      ],
      "preparation": [
        "新人称呼与婚礼信息",
        "获得授权的照片",
        "导航链接和联系人"
      ],
      "steps": [
        {
          "title": "整理邀请函内容",
          "desc": "先决定哪些信息公开，哪些只发给宾客。",
          "prompt": "请帮我整理婚礼邀请函所需内容：新人称呼、日期时间、地点、故事、流程、着装建议、导航、联系人和隐私边界，并指出不建议公开的信息。"
        },
        {
          "title": "生成移动端结构",
          "desc": "照片和信息穿插，避免长篇文字。",
          "prompt": "请生成婚礼邀请函 H5 结构，包括首屏、照片、故事、时间地点、流程、导航和联系入口。每屏只保留一个重点，文案简短。"
        },
        {
          "title": "实现稳定图片布局",
          "desc": "图片要有固定比例，加载失败有占位。",
          "prompt": "请用 HTML、CSS、JavaScript 生成邀请函页面。要求手机端优先、图片固定比例、文字不压图、按钮易点、没有复杂动画，并提供图片替换说明。"
        },
        {
          "title": "发布前隐私检查",
          "desc": "链接可能被转发，要重新审视公开信息。",
          "prompt": "请检查邀请函的隐私与发布风险，重点看家庭住址、手机号、人物照片、儿童信息、导航和链接分享，并给出更稳妥的替代写法。"
        }
      ],
      "errorHandling": [
        "图片变形：使用固定宽高比和 object-fit",
        "文字压住照片：移出绝对定位或增加遮罩对比",
        "导航打不开：检查地图链接是否支持手机浏览器"
      ],
      "acceptance": [
        "婚礼信息完整准确",
        "图片加载稳定",
        "导航和联系入口可用",
        "页面没有公开过多隐私"
      ],
      "deployment": "部署到静态托管，使用不可猜的链接，并仅在需要的宾客范围内分享。",
      "extensions": [
        "宾客回执",
        "照片墙",
        "婚礼日程提醒"
      ],
      "monetization": [
        "邀请函模板",
        "婚礼策划增值服务",
        "个性化定制"
      ],
      "safety": [
        "照片需获当事人同意，避免长期公开家庭住址、儿童和私人联系方式"
      ]
    },
    {
      "id": "tutorial-019",
      "relatedProjectIds": [
        "project-066",
        "project-067",
        "project-094"
      ],
      "title": "用 Claude Code 做 AI 标题生成器 MVP",
      "category": "插件/SaaS",
      "audience": "内容运营、独立开发者、AI 产品练习者",
      "finalProduct": "一个输入主题、选择平台和风格后展示标题结果的 Web MVP",
      "tools": [
        "Claude Code",
        "Vercel"
      ],
      "techStack": [
        "Web 前端",
        "本地模板",
        "服务端 API 预留"
      ],
      "estimatedTime": "1 天",
      "difficulty": 3,
      "tags": [
        "SaaS/MVP",
        "AI 工具",
        "内容运营"
      ],
      "preparation": [
        "准备 20 条合格标题样例",
        "定义平台和风格选项",
        "确定禁止表达"
      ],
      "steps": [
        {
          "title": "定义输入和结果标准",
          "desc": "先明确什么叫“好标题”。",
          "prompt": "请为 AI 标题生成器定义输入字段、平台选项、风格选项、结果卡片和质量检查标准，并列出夸大收益、虚假事实、歧视和低俗等禁止表达。"
        },
        {
          "title": "先做本地模板版本",
          "desc": "不接 API 也能验证完整交互。",
          "prompt": "请生成标题生成器 Web MVP，先使用本地模板和模拟结果。支持输入主题、选择平台和风格、生成 6 个标题、复制、收藏和重新生成。"
        },
        {
          "title": "加入结果检查",
          "desc": "生成后提示用户人工核实。",
          "prompt": "请为每个标题结果加入人工检查提示，包括事实、承诺、数字、敏感表达和平台规则。不要自动发布，也不要把“高点击”写成保证。"
        },
        {
          "title": "规划安全 API 接入",
          "desc": "真实模型调用必须走服务端。",
          "prompt": "请设计后续接入大模型的安全方案：服务端中转、环境变量、请求限流、输入长度、内容审核、失败回退和成本记录。API Key 不得进入前端代码。"
        }
      ],
      "errorHandling": [
        "结果重复：加入方向约束并过滤重复文本",
        "生成状态卡住：设置超时和重试",
        "部署后密钥泄漏：立即撤销并改为服务端环境变量"
      ],
      "acceptance": [
        "本地模板流程完整",
        "结果可复制收藏",
        "有人工审核提示",
        "代码中没有 API Key"
      ],
      "deployment": "先部署无真实模型的演示版；接入 API 时使用服务端函数、环境变量和调用限额。",
      "extensions": [
        "品牌语气库",
        "标题评分",
        "团队模板"
      ],
      "monetization": [
        "生成次数订阅",
        "品牌内容工作台",
        "运营模板与咨询"
      ],
      "safety": [
        "输出必须人工核实，不生成虚假承诺、侵权仿写或绕过平台规则的内容"
      ]
    },
    {
      "id": "tutorial-020",
      "relatedProjectIds": [
        "project-088",
        "project-070",
        "project-082"
      ],
      "title": "用 Hermes 做会议行动项 Agent",
      "category": "自动化 Agent",
      "audience": "项目经理、团队负责人、Agent 进阶用户",
      "finalProduct": "一个从脱敏会议文字中提取行动项并等待人工确认的 Agent 流程",
      "tools": [
        "Hermes Agent",
        "Claude Code"
      ],
      "techStack": [
        "结构化输出",
        "自动化工作流",
        "人工确认节点"
      ],
      "estimatedTime": "1-2 天",
      "difficulty": 4,
      "tags": [
        "自动化 Agent",
        "会议",
        "任务管理"
      ],
      "preparation": [
        "准备脱敏会议文字",
        "定义行动项字段",
        "明确确认人与输出位置"
      ],
      "steps": [
        {
          "title": "定义行动项结构",
          "desc": "任务、负责人和日期不确定时不能猜。",
          "prompt": "请定义会议行动项的数据结构，包含任务、负责人、截止日期、优先级、来源句子和待确认原因。信息缺失时必须标记待确认，不允许自行补全。"
        },
        {
          "title": "设计提取工作流",
          "desc": "输入先脱敏，输出要能回看来源。",
          "prompt": "请设计会议行动项 Agent：手动输入脱敏文字、分段、提取候选行动项、保留来源、合并重复项、标记不确定信息、展示确认页和导出结果。"
        },
        {
          "title": "加入逐项确认",
          "desc": "任务不能未经同意直接分配。",
          "prompt": "请把流程改成逐项确认：用户可以编辑任务、负责人和日期，也可以删除候选项；全部确认后才导出，不能自动通知或创建真实任务。"
        },
        {
          "title": "测试模糊和冲突表达",
          "desc": "重点测试“下周”“大家负责”和互相矛盾的日期。",
          "prompt": "请生成 10 段会议测试文本，覆盖明确任务、没有负责人、相对日期、多人负责、重复任务、否定句和日期冲突，并给出期望提取结果。"
        }
      ],
      "errorHandling": [
        "负责人被错误补全：缺失时强制标记待确认",
        "相对日期不准确：结合会议日期并要求确认",
        "重复行动项：按来源与语义合并后保留引用"
      ],
      "acceptance": [
        "行动项包含来源",
        "缺失信息不会被猜测",
        "每项都可编辑或删除",
        "确认前没有外发动作"
      ],
      "deployment": "先在本地使用脱敏文本演练；连接任务系统或通知工具前增加权限、确认和审计。",
      "extensions": [
        "同步任务系统",
        "周度行动项回顾",
        "逾期提醒"
      ],
      "monetization": [
        "会议效率模板",
        "企业 Agent 定制",
        "团队流程培训"
      ],
      "safety": [
        "会议内容可能涉密；外发、分配任务和通知必须由有权限的人逐项确认"
      ]
    }
  ],
  "prompts": [
    {
      "id": "prompt-001",
      "category": "需求澄清",
      "title": "让 AI 反问需求",
      "scene": "刚有一个想法，但还说不清楚时使用。",
      "content": "我想做一个项目，但需求还不完整。请你先不要写代码，先像产品经理一样问我 8 个关键问题，覆盖目标用户、最终成品、核心功能、平台、数据来源、限制条件、验收标准和上线方式。问题要用普通人能看懂的话。",
      "tags": [
        "反问",
        "需求"
      ]
    },
    {
      "id": "prompt-002",
      "category": "PRD 生成",
      "title": "生成 PRD",
      "scene": "需求已经说清楚，准备进入开发前使用。",
      "content": "请根据下面的项目想法生成一份轻量 PRD。包含：产品目标、目标用户、页面清单、功能清单、数据结构、用户流程、非功能要求、暂不做功能和验收标准。语言要简洁，不要写空话。",
      "tags": [
        "PRD",
        "产品"
      ]
    },
    {
      "id": "prompt-003",
      "category": "任务拆解",
      "title": "拆任务",
      "scene": "准备让 AI 逐步开发时使用。",
      "content": "请把这个项目拆成可以逐步完成的任务清单。要求每个任务只改少量文件，有明确输入、输出和验收方式。请按依赖顺序排序，并标出哪些任务适合新手先做。",
      "tags": [
        "拆解",
        "开发"
      ]
    },
    {
      "id": "prompt-004",
      "category": "代码生成",
      "title": "生成项目结构",
      "scene": "开始写代码前先定目录。",
      "content": "请先不要写完整代码。请根据 PRD 输出项目目录结构，并说明每个目录和文件的职责。要求结构简单，适合 MVP，不引入不必要的框架和依赖。",
      "tags": [
        "结构",
        "代码"
      ]
    },
    {
      "id": "prompt-005",
      "category": "代码生成",
      "title": "生成小程序首页",
      "scene": "开发微信小程序首页时使用。",
      "content": "请用微信小程序原生 WXML、WXSS、JavaScript、JSON 生成首页。要求手机端友好、白底、蓝色强调、卡片圆角、信息不要拥挤。请把页面结构、样式和交互分文件输出。",
      "tags": [
        "小程序",
        "首页"
      ]
    },
    {
      "id": "prompt-006",
      "category": "代码生成",
      "title": "生成 H5 页面",
      "scene": "开发静态网页或落地页时使用。",
      "content": "请生成一个手机端优先的 H5 页面。要求使用 HTML、CSS、JavaScript，不引入重型框架。页面要包含首屏、核心内容、行动按钮、空状态或错误提示，并保证小屏幕不横向滚动。",
      "tags": [
        "H5",
        "网页"
      ]
    },
    {
      "id": "prompt-007",
      "category": "代码生成",
      "title": "生成样式优化",
      "scene": "页面能跑但不好看时使用。",
      "content": "请根据我给的截图或描述，只优化样式，不改变功能逻辑。重点检查字号、间距、卡片层级、按钮状态、移动端换行和颜色统一。请说明每处修改原因。",
      "tags": [
        "样式",
        "UI"
      ]
    },
    {
      "id": "prompt-008",
      "category": "Bug 修复",
      "title": "修复报错",
      "scene": "运行时报错时使用。",
      "content": "下面是完整报错和相关代码。请先判断最可能原因，再给最小修改方案。不要重写整个项目。请说明要改哪个文件、哪几行、为什么这样改，以及改完后怎么验证。",
      "tags": [
        "报错",
        "调试"
      ]
    },
    {
      "id": "prompt-009",
      "category": "任务拆解",
      "title": "生成验收清单",
      "scene": "做完一个功能后自查。",
      "content": "请为这个项目生成一份人工验收清单，覆盖正常流程、异常输入、空状态、移动端显示、数据保存、复制/跳转、隐私和上线前检查。每条要能直接打勾。",
      "tags": [
        "验收",
        "测试"
      ]
    },
    {
      "id": "prompt-010",
      "category": "部署上线",
      "title": "生成部署步骤",
      "scene": "准备把作品发出去时使用。",
      "content": "请根据当前项目类型，生成最简单的部署或展示步骤。请说明需要准备什么账号、执行什么命令、常见失败原因、如何回滚，以及如何把链接发给别人看。",
      "tags": [
        "部署",
        "上线"
      ]
    },
    {
      "id": "prompt-011",
      "category": "商业化分析",
      "title": "分析商业价值",
      "scene": "判断项目值不值得做时使用。",
      "content": "请从普通人的角度分析这个项目的商业价值。包括目标用户、付费意愿、可卖什么、适合内容平台怎么发、第一版怎么验证需求、哪些收益不能夸大。",
      "tags": [
        "变现",
        "商业"
      ]
    },
    {
      "id": "prompt-012",
      "category": "商业化分析",
      "title": "生成内容标题",
      "scene": "做完项目准备发内容时使用。",
      "content": "请为这个 AI Coding 项目生成 20 个内容标题，适合小红书、公众号、视频号和朋友圈。标题要真实、有场景感，不要夸张承诺收益。",
      "tags": [
        "内容",
        "标题"
      ]
    },
    {
      "id": "prompt-013",
      "category": "部署上线",
      "title": "生成小程序审核避坑",
      "scene": "小程序上线前使用。",
      "content": "请帮我检查这个微信小程序可能遇到的审核风险。重点看类目、隐私、登录、支付、用户数据、内容安全、外链和夸大宣传。请给出修改建议。",
      "tags": [
        "小程序",
        "审核"
      ]
    },
    {
      "id": "prompt-014",
      "category": "部署上线",
      "title": "生成隐私政策提醒",
      "scene": "项目收集用户信息前使用。",
      "content": "这个项目可能收集用户信息。请帮我列出需要提醒用户的隐私事项，包括收集哪些信息、用途、保存位置、是否上传云端、如何删除，以及哪些信息不应该收集。",
      "tags": [
        "隐私",
        "合规"
      ]
    },
    {
      "id": "prompt-015",
      "category": "Agent 工作流",
      "title": "生成 Agent 工作流",
      "scene": "做自动化 Agent 前使用。",
      "content": "请帮我设计一个自动化 Agent 工作流。请明确触发器、输入、工具、判断条件、执行动作、人工确认点、失败重试、日志和安全边界。高风险动作必须人工确认。",
      "tags": [
        "Agent",
        "自动化"
      ]
    },
    {
      "id": "prompt-016",
      "category": "Agent 工作流",
      "title": "生成 OpenClaw Skill 思路",
      "scene": "想把流程沉淀成 Skill 时使用。",
      "content": "请把这个重复工作整理成一个 OpenClaw Skill 思路。请写清楚触发场景、输入要求、执行步骤、需要调用的工具、输出格式、失败处理和不允许做的事。",
      "tags": [
        "OpenClaw",
        "Skill"
      ]
    },
    {
      "id": "prompt-017",
      "category": "Agent 工作流",
      "title": "生成 Hermes /learn 学习内容",
      "scene": "让 Agent 学习你的工作方式时使用。",
      "content": "请把我下面的偏好和流程整理成适合 Hermes /learn 的内容。要求包含工作目标、常用步骤、判断标准、输出格式、禁区和示例，不要包含敏感账号和密钥。",
      "tags": [
        "Hermes",
        "学习"
      ]
    },
    {
      "id": "prompt-018",
      "category": "代码生成",
      "title": "生成 Figma 转代码提示词",
      "scene": "根据设计稿生成页面时使用。",
      "content": "我会提供 Figma 链接或截图。请先拆解布局、颜色、字号、间距、组件和素材，不要直接写代码。确认后再生成实现代码，并给出设计稿对照验收清单。",
      "tags": [
        "Figma",
        "设计转代码"
      ]
    },
    {
      "id": "prompt-019",
      "category": "代码生成",
      "title": "生成数据看板提示词",
      "scene": "做运营或业务看板时使用。",
      "content": "请帮我设计一个数据看板 MVP。先用本地模拟数据，包含核心指标、趋势、排行、筛选和空状态。请说明数据结构，并保证手机端也能看清楚。",
      "tags": [
        "数据看板",
        "MVP"
      ]
    },
    {
      "id": "prompt-020",
      "category": "代码生成",
      "title": "生成 Chrome 插件提示词",
      "scene": "做浏览器插件时使用。",
      "content": "请帮我做一个 Chrome Extension Manifest V3 插件 MVP。先实现最小功能，不接真实 API。请输出文件结构、权限说明、popup 页面、核心逻辑和本地加载测试步骤。",
      "tags": [
        "Chrome 插件",
        "效率工具"
      ]
    }
  ],
  "tools": [
    {
      "id": "claude-code",
      "name": "Claude Code",
      "url": "https://claude.com/product/claude-code",
      "shortDesc": "能读文件、改代码、运行和调试，适合较复杂的真实项目。",
      "bestFor": [
        "复杂项目",
        "代码重构",
        "MCP",
        "自动化工作流"
      ],
      "beginnerFriendly": 3,
      "recommendedProjects": [
        "H5 心理测试页",
        "Chrome 摘要插件",
        "Figma 设计稿转页面"
      ],
      "caution": "需要一定环境配置，新手不要一上来做复杂项目。"
    },
    {
      "id": "openai-codex",
      "name": "OpenAI Codex",
      "url": "https://openai.com/codex/",
      "shortDesc": "适合在本地代码库里读文件、改代码、跑命令和调试。",
      "bestFor": [
        "真实代码库",
        "小程序 MVP",
        "代码审查",
        "迭代修复"
      ],
      "beginnerFriendly": 3,
      "recommendedProjects": [
        "待办事项小程序",
        "数据可视化看板",
        "知识库问答助手"
      ],
      "caution": "给它清晰范围和验收标准，效果会明显更稳。"
    },
    {
      "id": "cursor",
      "name": "Cursor",
      "url": "https://cursor.com",
      "shortDesc": "适合在编辑器里边看代码边让 AI 帮你改。",
      "bestFor": [
        "小项目",
        "前端页面",
        "Bug 修复",
        "代码解释"
      ],
      "beginnerFriendly": 4,
      "recommendedProjects": [
        "个人主页",
        "待办事项小程序",
        "电商展示小程序"
      ],
      "caution": "不要一次选中太多文件让它大改。"
    },
    {
      "id": "trae",
      "name": "Trae",
      "url": "https://www.trae.ai",
      "shortDesc": "中文友好的 AI 编程工具，可用 Agent 模式读文件、改代码和运行项目。",
      "bestFor": [
        "微信小程序",
        "中文提示词",
        "Agent 模式",
        "设计转代码"
      ],
      "beginnerFriendly": 4,
      "recommendedProjects": [
        "记账小程序",
        "天气查询小程序",
        "电商展示小程序"
      ],
      "caution": "复杂工程还是要拆任务，别一次生成全部。"
    },
    {
      "id": "kimi-code",
      "name": "Kimi Code",
      "url": "https://www.kimi.com/code",
      "shortDesc": "适合中文需求理解、轻量代码和文档辅助。",
      "bestFor": [
        "中文 PRD",
        "轻量页面",
        "解释代码",
        "文案生成"
      ],
      "beginnerFriendly": 4,
      "recommendedProjects": [
        "BMI 计算器",
        "天气查询小程序",
        "MBTI 测试 H5"
      ],
      "caution": "用于复杂项目时要明确文件结构和边界。"
    },
    {
      "id": "openclaw",
      "name": "OpenClaw",
      "url": "https://openclaw.ai/",
      "shortDesc": "能把重复步骤串成自动流程，例如整理日报和运营素材。",
      "bestFor": [
        "自动化流程",
        "Skill",
        "日报",
        "内容运营"
      ],
      "beginnerFriendly": 2,
      "recommendedProjects": [
        "飞书日报 Agent",
        "公众号选题自动化工具"
      ],
      "caution": "高风险动作必须人工确认，不要自动群发或删除数据。"
    },
    {
      "id": "hermes-agent",
      "name": "Hermes Agent",
      "url": "https://github.com/NousResearch/hermes-agent",
      "shortDesc": "适合把个人或团队的固定做法整理成可重复执行的流程。",
      "bestFor": [
        "个人流程",
        "团队 SOP",
        "内容生产",
        "自动化助手"
      ],
      "beginnerFriendly": 2,
      "recommendedProjects": [
        "飞书日报 Agent",
        "公众号选题自动化工具"
      ],
      "caution": "不要把账号、密钥、客户隐私写进学习内容。"
    },
    {
      "id": "bolt",
      "name": "Bolt",
      "url": "https://bolt.new",
      "shortDesc": "适合快速生成网页、落地页和可预览的前端原型。",
      "bestFor": [
        "H5",
        "Landing Page",
        "原型",
        "新手项目"
      ],
      "beginnerFriendly": 5,
      "recommendedProjects": [
        "个人主页",
        "课程落地页",
        "H5 心理测试页"
      ],
      "caution": "适合快速起步，后续复杂维护要整理代码结构。"
    },
    {
      "id": "lovable",
      "name": "Lovable",
      "url": "https://lovable.dev",
      "shortDesc": "适合用自然语言快速生成 Web App 原型。",
      "bestFor": [
        "Web App",
        "SaaS 原型",
        "管理后台",
        "表单流程"
      ],
      "beginnerFriendly": 4,
      "recommendedProjects": [
        "预约系统 MVP",
        "AI 简历优化器",
        "数据可视化看板"
      ],
      "caution": "上线前要检查权限、数据和安全边界。"
    },
    {
      "id": "wechat-devtools",
      "name": "微信开发者工具",
      "url": "https://developers.weixin.qq.com",
      "shortDesc": "开发、预览和调试微信小程序的官方工具。",
      "bestFor": [
        "小程序预览",
        "真机调试",
        "上传审核",
        "本地调试"
      ],
      "beginnerFriendly": 3,
      "recommendedProjects": [
        "记账小程序",
        "待办事项小程序",
        "电商展示小程序"
      ],
      "caution": "测试号可以预览，正式上线需要准备主体和类目。"
    },
    {
      "id": "supabase",
      "name": "Supabase",
      "url": "https://supabase.com",
      "shortDesc": "适合给 Web MVP 快速接数据库、登录和文件存储。",
      "bestFor": [
        "SaaS MVP",
        "数据库",
        "登录",
        "后台数据"
      ],
      "beginnerFriendly": 3,
      "recommendedProjects": [
        "预约系统 MVP",
        "知识库问答助手",
        "AI 简历优化器"
      ],
      "caution": "数据库权限要认真配置，不要让用户读到别人的数据。"
    },
    {
      "id": "vercel",
      "name": "Vercel",
      "url": "https://vercel.com",
      "shortDesc": "适合快速部署 H5、Landing Page 和 Web MVP。",
      "bestFor": [
        "静态部署",
        "Next.js",
        "预览链接",
        "SaaS MVP"
      ],
      "beginnerFriendly": 4,
      "recommendedProjects": [
        "个人主页",
        "课程落地页",
        "数据可视化看板"
      ],
      "caution": "上线前要检查环境变量，不要把密钥提交到前端。"
    },
    {
      "id": "n8n",
      "name": "n8n",
      "url": "https://n8n.io",
      "shortDesc": "开源自动化工作流平台，适合把表单、表格和消息通知串成流程。",
      "bestFor": [
        "自动化流程",
        "Webhook",
        "数据同步",
        "自建工作流"
      ],
      "beginnerFriendly": 3,
      "recommendedProjects": [
        "飞书日报 Agent",
        "公众号选题自动化工具"
      ],
      "caution": "自部署要管好凭证和访问权限，高风险动作保留人工确认。"
    },
    {
      "id": "figma-mcp",
      "name": "Figma MCP",
      "url": "https://www.figma.com",
      "shortDesc": "让 AI 编程工具直接读取 Figma 设计稿的结构、样式和素材信息。",
      "bestFor": [
        "设计转代码",
        "Figma",
        "MCP",
        "样式还原"
      ],
      "beginnerFriendly": 3,
      "recommendedProjects": [
        "Figma 设计稿转页面"
      ],
      "caution": "需要 Figma 文件访问权限，不要把客户设计稿发给未授权服务。"
    }
  ],
  "toolChoices": [
    {
      "id": "mini-program",
      "goal": "想做微信小程序",
      "recommend": [
        "Trae",
        "Cursor",
        "Claude Code",
        "OpenAI Codex"
      ],
      "reason": "先用原生小程序跑通页面、交互和本地存储，后续再考虑云开发。"
    },
    {
      "id": "landing-page",
      "goal": "想做 H5 / Landing Page",
      "recommend": [
        "Bolt",
        "Claude Code",
        "Cursor"
      ],
      "reason": "落地页最重要的是快预览、快修改、快发给别人看。"
    },
    {
      "id": "saas-mvp",
      "goal": "想做可上线的 Web 工具",
      "recommend": [
        "Claude Code",
        "OpenAI Codex",
        "Supabase",
        "Vercel"
      ],
      "reason": "先做最小闭环：页面、数据、核心流程、部署链接。"
    },
    {
      "id": "automation-agent",
      "goal": "想做自动化助手",
      "recommend": [
        "OpenClaw",
        "Hermes Agent",
        "Claude Code",
        "n8n"
      ],
      "reason": "先做低风险流程，所有对外发布和删除动作都要人工确认。"
    },
    {
      "id": "design-to-code",
      "goal": "想做设计转代码",
      "recommend": [
        "Claude Code",
        "Figma MCP",
        "Trae",
        "Cursor"
      ],
      "reason": "先让 AI 拆设计，再用 Trae 的 Agent 模式或其他工具生成代码，最后按截图逐项修正。"
    }
  ],
  "homeStages": [
    {
      "id": "stage-new",
      "title": "完全新手",
      "desc": "先做一个能跑的小项目",
      "action": "从个人主页、BMI、待办开始"
    },
    {
      "id": "stage-builder",
      "title": "接触过 AI 编程",
      "desc": "开始做完整小程序 / H5 / 插件",
      "action": "练习 PRD、拆任务和验收"
    },
    {
      "id": "stage-advanced",
      "title": "进阶用户",
      "desc": "看工具选型、自动化工作流和项目模板",
      "action": "沉淀可复用 SOP"
    }
  ],
  "mainEntrances": [
    {
      "id": "what",
      "title": "我能做什么",
      "desc": "按难度、类型和工具找到项目",
      "icon": "项",
      "url": "/pages/projects/index"
    },
    {
      "id": "how",
      "title": "我该怎么做",
      "desc": "照着教程和提示词一步步做",
      "icon": "学",
      "url": "/pages/tutorials/index"
    }
  ],
  "projectCategories": [
    "全部",
    "已收藏",
    "新手",
    "小程序",
    "H5/网页",
    "SaaS/MVP",
    "插件",
    "自动化 Agent",
    "设计转代码",
    "内容运营"
  ],
  "tutorialCategories": [
    "全部",
    "已学完",
    "新手入门",
    "小程序实战",
    "H5/网页实战",
    "插件/SaaS",
    "自动化 Agent",
    "设计转代码"
  ],
  "stageQuestions": [
    {
      "id": "code",
      "question": "你有没有写过代码？",
      "options": [
        "完全没有",
        "看过一点",
        "能改简单代码",
        "能独立做小项目"
      ]
    },
    {
      "id": "product",
      "question": "你想做什么类型的成品？",
      "options": [
        "微信小程序",
        "H5/网页",
        "Web 工具 / SaaS",
        "浏览器插件",
        "自动化助手"
      ]
    },
    {
      "id": "install",
      "question": "你能接受安装开发工具吗？",
      "options": [
        "不想安装，越简单越好",
        "可以安装一个工具",
        "可以配置开发环境"
      ]
    },
    {
      "id": "time",
      "question": "你希望多久看到成果？",
      "options": [
        "1 小时内",
        "半天",
        "1-2 天",
        "一周内"
      ]
    },
    {
      "id": "goal",
      "question": "你的主要目标是什么？",
      "options": [
        "学习",
        "作品",
        "副业",
        "工作提效",
        "商业化"
      ]
    }
  ],
  "stageResults": {
    "beginner": {
      "stage": "完全新手",
      "path": "先做一个页面少、逻辑简单、能马上预览的项目。重点不是代码多厉害，而是完成第一个闭环。",
      "projectIds": [
        "project-001",
        "project-002",
        "project-003"
      ],
      "tools": [
        "Bolt",
        "Trae",
        "Cursor"
      ],
      "nextStep": "先复制首页的启动提示词，让 AI 反问你。"
    },
    "builder": {
      "stage": "项目练习者",
      "path": "你可以开始做完整小程序、H5 或插件。重点练习 PRD、任务拆解、逐步实现和人工验收。",
      "projectIds": [
        "project-004",
        "project-006",
        "project-020"
      ],
      "tools": [
        "Claude Code",
        "Cursor",
        "Trae"
      ],
      "nextStep": "去项目库选一个项目，先看详情里的 6 步流程。"
    },
    "advanced": {
      "stage": "进阶交付者",
      "path": "你适合做可上线的 Web 工具、浏览器插件或自动化助手。重点是安全边界、部署、数据和复用工作流。",
      "projectIds": [
        "project-012",
        "project-014",
        "project-017"
      ],
      "tools": [
        "Claude Code",
        "OpenAI Codex",
        "OpenClaw"
      ],
      "nextStep": "打开工具箱，先搭一个低风险自动化工作流。"
    }
  },
  "homePrompt": {
    "id": "home-starter-prompt",
    "title": "先复制这段提示词试试",
    "category": "需求澄清",
    "scene": "不知道从哪里开始时使用。",
    "content": "我想用 AI Coding 做出第一个可展示作品，但现在不知道选什么项目。请先问我 5 个问题，判断我适合做小程序、H5、浏览器插件、可上线的 Web 工具还是自动化助手。然后推荐 3 个最适合我的项目，并告诉我第一步该怎么做。",
    "tags": [
      "入门",
      "选项目"
    ]
  }
};
