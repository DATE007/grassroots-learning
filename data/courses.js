/* =============================================================
   基层智治学习专栏 — 课程数据（五大栏目，80+ 门课）
   ============================================================= */

var CATEGORIES = {
  emergency:    { name:'应急处突', desc:'筑牢风险防线，提升实战本领', color:'#c0392b' },
  mass:         { name:'群众工作·老马带小马', desc:'传承"老马"精神，走好新时代群众路线', color:'#8e44ad' },
  digital:      { name:'数字化履职', desc:'锻造数字思维，提升用数能力', color:'#1a5276' },
  decision:     { name:'科学决策', desc:'树立正确政绩观，坚持依法行政', color:'#d35400' },
  reform:       { name:'改革攻坚', desc:'把握规律吃透精神，发扬斗争精神', color:'#27ae60' },
};

var GRADIENTS = {
  emergency: 'linear-gradient(135deg,#8b0000,#e74c3c)',
  mass:      'linear-gradient(135deg,#6c3483,#a569bd)',
  digital:   'linear-gradient(135deg,#0e3a5e,#2980b9)',
  decision:  'linear-gradient(135deg,#a04000,#e67e22)',
  reform:    'linear-gradient(135deg,#1e8449,#2ecc71)',
};

var COURSES = [

/* ========== 一、应急处突 (15) ========== */
{ id:1,  cat:'emergency', subcat:'risk', title:'风险识别（一）基础气象研判与预警信号解读', desc:'掌握气象预警等级划分标准及对应响应措施，做到准确识变。', duration:40, level:'beginner', author:'气象局 · 李研究员', views:3280, recommend:true },
{ id:2,  cat:'emergency', subcat:'risk', title:'风险识别（二）危岩地灾征兆识别与巡查要点', desc:'从裂缝、渗水到岩石脱落，识别地质灾害前兆信号。', duration:42, level:'intermediate', author:'自然资源局 · 王工程师', views:2950 },
{ id:3,  cat:'emergency', subcat:'risk', title:'风险识别（三）中小河流水位监测与险情预判', desc:'掌握水位警戒值、保证值的判定方法和巡查要点。', duration:38, level:'intermediate', author:'水利局 · 张科长', views:2760 },
{ id:4,  cat:'emergency', subcat:'risk', title:'风险识别（四）城市内涝风险辨识与应急启动条件', desc:'不同降雨等级下内涝风险点排查和响应级别判定。', duration:36, level:'beginner', author:'城管局 · 刘主任', views:2540 },
{ id:5,  cat:'emergency', subcat:'risk', title:'风险识别（五）森林火灾早期发现与报告规范', desc:'火情"早发现、早报告"机制和巡护路线规划方法。', duration:34, level:'beginner', author:'林业局 · 赵队长', views:2180 },
{ id:6,  cat:'emergency', subcat:'risk', title:'风险隐患全量落图实操', desc:'将辖区风险点逐一上图定位，实现分层分级分类分时段精准管控。', duration:45, level:'advanced', author:'应急管理部 · 周工', views:3120 },
{ id:7,  cat:'emergency', subcat:'disposal', title:'应急处置（一）预警"叫应"机制与操作流程', desc:'从触发到确认的完整"叫应"闭环，确保信息直达责任人。', duration:42, level:'intermediate', author:'防汛办 · 王主任', views:3560, recommend:true },
{ id:8,  cat:'emergency', subcat:'disposal', title:'应急处置（二）人员转移避险的组织方法', desc:'"六到户到人的转移法"和安置点管理实操。', duration:44, level:'intermediate', author:'民政局 · 张科长', views:3260 },
{ id:9,  cat:'emergency', subcat:'disposal', title:'应急处置（三）基层应急队伍动员与调度指挥', desc:'民兵、志愿者等应急力量的编组调用和现场指挥。', duration:48, level:'advanced', author:'人武部 · 李部长', views:2890 },
{ id:10, cat:'emergency', subcat:'disposal', title:'应急处置（四）现场封控与秩序维护', desc:'突发事件现场的警戒区划定、交通疏导和人员管控。', duration:36, level:'intermediate', author:'公安局 · 赵队长', views:2540 },
{ id:11, cat:'emergency', subcat:'followup', title:'善后处置（一）现场组织与资源调度', desc:'灾后物资调配、救援力量整合和后勤保障体系。', duration:40, level:'intermediate', author:'应急管理局 · 王队长', views:2340 },
{ id:12, cat:'emergency', subcat:'followup', title:'善后处置（二）受灾群众心理安抚与情绪疏导', desc:'创伤后应激干预（PTSD）的早期识别和基础疏导方法。', duration:38, level:'beginner', author:'卫健委 · 刘医师', views:2760 },
{ id:13, cat:'emergency', subcat:'followup', title:'善后处置（三）精准救助与灾后恢复重建', desc:'灾情评估标准、救助对象确定和重建资金申请流程。', duration:42, level:'intermediate', author:'农业农村局 · 陈科长', views:2180 },
{ id:14, cat:'emergency', subcat:'followup', title:'善后处置（四）综合协调与信息报送规范', desc:'突发事件信息报告的时效要求、格式模板和逐级上报机制。', duration:35, level:'beginner', author:'政府办 · 林主任', views:2980 },
{ id:15, cat:'emergency', subcat:'exercise', title:'防汛防台应急实战演练', desc:'从桌面推演到现场实操的全流程演练方案设计。', duration:46, level:'advanced', author:'应急管理局 · 周队长', views:3450, recommend:true },

/* ========== 二、群众工作·老马带小马 (18) ========== */
{ id:20, cat:'mass', subcat:'conflict', title:'老马带小马（一）理论渊源与精神实质', desc:'追溯"老马工作法"的时代背景，理解"三分两透""情理交融"核心要义。', duration:40, level:'beginner', author:'周导师 · 推广专班', views:5680, recommend:true },
{ id:21, cat:'mass', subcat:'conflict', title:'老马带小马（二）群众语言的艺术', desc:'学会用群众听得懂的语言做思想工作，架起连心桥。', duration:36, level:'beginner', author:'周导师 · 推广专班', views:4520 },
{ id:22, cat:'mass', subcat:'conflict', title:'老马带小马（三）情理交融沟通技巧', desc:'以情动人、以理服人，掌握群众沟通的"心"法门。', duration:42, level:'intermediate', author:'周导师 · 推广专班', views:3870 },
{ id:23, cat:'mass', subcat:'conflict', title:'老马带小马（四）矛盾排查化解实战', desc:'从真实案例学习矛盾纠纷排查化解完整流程。', duration:48, level:'advanced', author:'周导师 · 推广专班', views:3650 },
{ id:24, cat:'mass', subcat:'conflict', title:'老马带小马（五）信息收集与研判', desc:'用好"铁脚板 + 大数据"，精准发现群众诉求。', duration:38, level:'beginner', author:'周导师 · 推广专班', views:3120 },
{ id:25, cat:'mass', subcat:'conflict', title:'老马带小马（六）心理疏导与情绪管理', desc:'基层干部必备的心理调适能力，关爱自己也温暖群众。', duration:36, level:'intermediate', author:'周导师 · 推广专班', views:2890 },
{ id:26, cat:'mass', subcat:'conflict', title:'老马带小马（七）政策宣讲与引导技巧', desc:'用"翻译式""故事化""互动式"宣讲打通最后一公里。', duration:44, level:'intermediate', author:'周导师 · 推广专班', views:3260 },
{ id:27, cat:'mass', subcat:'conflict', title:'马善祥"24字接待规矩"实操解析', desc:'起立迎接→请坐倒水→倾听记录→交流引导→解决问题→出门相送，逐条拆解训练。', duration:50, level:'beginner', author:'司法局 · 赵指导员', views:6340 },
{ id:28, cat:'mass', subcat:'conflict', title:"法不离情、情不离法：调解理念与实务", desc:'将法治精神融入情感沟通，实现情理法的有机统一。', duration:42, level:'advanced', author:'法院 · 孙法官', views:3450 },
{ id:29, cat:'mass', subcat:'conflict', title:'家庭邻里纠纷调解技巧', desc:'噪音扰民、漏水纠纷、宠物饲养等高频冲突的化解方法。', duration:35, level:'beginner', author:'人民调解员 · 李大姐', views:4870 },
{ id:30, cat:'mass', subcat:'conflict', title:'物业矛盾化解路径与案例', desc:'物业服务纠纷、业委会选举争议的处理策略。', duration:38, level:'intermediate', author:'住建局 · 王科长', views:3560 },
{ id:31, cat:'mass', subcat:'conflict', title:'征地拆迁补偿协商方法', desc:'补偿标准解读、群众诉求回应和矛盾化解技巧。', duration:40, level:'advanced', author:'征收办 · 张主任', views:2890 },
{ id:32, cat:'mass', subcat:'conflict', title:'欠薪纠纷依法处置流程', desc:'农民工工资保障法规适用、取证和仲裁实操。', duration:36, level:'intermediate', author:'人社局 · 刘所长', views:4120 },
{ id:33, cat:'mass', subcat:'service', title:'为民服务（一）高频民生诉求识别与分类处置', desc:'群众办事"最多跑一次"需求图谱和分流转办规范。', duration:38, level:'intermediate', author:'政务服务中心 · 黄主任', views:3980 },
{ id:34, cat:'mass', subcat:'service', title:'为民服务（二）个性化需求发现与响应机制', desc:'从"坐等上门"到"主动问需"的工作方式转变。', duration:35, level:'beginner', author:'民政局 · 张主任', views:2760 },
{ id:35, cat:'mass', subcat:'service', title:'为民服务（三）辖区资源整合与精准匹配', desc:'社区资源底数摸排和供需对接的"共享地图"模式。', duration:42, level:'intermediate', author:'社工部 · 周科长', views:2340 },
{ id:36, cat:'mass', subcat:'service', title:'为民服务（四）民生项目全流程管理', desc:'从需求调研、方案设计到落地执行和效果评估。', duration:48, level:'advanced', author:'发改委 · 郑主任', views:2150 },
{ id:37, cat:'mass', subcat:'service', title:'"把群众放心里、把群众当亲人"案例集', desc:'基层服务群众的感人故事与可复制经验汇编。', duration:44, level:'beginner', author:'宣传部 · 整理组', views:5230, recommend:true },
{ id:38, cat:'mass', subcat:'enterprise', title:'助企兴业（一）常态化企业走访与诉求收集', desc:'"万企大调研"模式、走访记录模板和问题闭环处理流程。', duration:36, level:'beginner', author:'经信局 · 王科长', views:3670 },
{ id:39, cat:'mass', subcat:'enterprise', title:'助企兴业（二）营商环境优化路径', desc:'从企业办事体验出发的政务服务流程再造。', duration:42, level:'intermediate', author:'营商办 · 赵主任', views:3150 },
{ id:40, cat:'mass', subcat:'enterprise', title:'助企兴业（三）商事协调实务：工商/税务/金融', desc:'工商注册绿色通道、税费优惠申请和信贷政策对接实操。', duration:46, level:'advanced', author:'市场监管局 · 刘所长', views:2890 },

/* ========== 三、数字化履职 (14) ========== */
{ id:50, cat:'digital', subcat:'thinking', title:'数字化思维（一）大数据基本原理与治理应用场景', desc:'数据作为新型生产要素的底层逻辑和基层治理的应用场景。', duration:42, level:'beginner', author:'大数据局 · 李处长', views:3890, recommend:true },
{ id:51, cat:'digital', subcat:'thinking', title:'数字化思维（二）大语言模型在基层工作中的实操应用', desc:'DeepSeek 等 AI 工具在日常公文写作、数据分析和政策研判中的实战用法。', duration:48, level:'beginner', author:'信息中心 · 王工程师', views:7560 },
{ id:52, cat:'digital', subcat:'thinking', title:'数字化思维（三）区块链、具身智能等前沿技术概念解读', desc:'用通俗语言理解前沿技术，把握其在基层治理中的潜在应用。', duration:36, level:'intermediate', author:'大学计算机学院 · 赵教授', views:2760 },
{ id:53, cat:'digital', subcat:'thinking', title:'数字化改革在基层的探索实践', desc:'从"信息化"到"数字化"的理念更新和路径演进。', duration:40, level:'intermediate', author:'省委改革办 · 研究员', views:3260 },
{ id:54, cat:'digital', subcat:'ability', title:'数字化履职（一）核心业务梳理方法与 V 模型应用', desc:'用 V 模型将业务流程转化为数据流程的实操指南。', duration:46, level:'advanced', author:'大数据局 · 陈工', views:2980 },
{ id:55, cat:'digital', subcat:'ability', title:'数字化履职（二）数据归集及高质量数据集建设规范', desc:'数据采集标准、质量校验规则和清洗治理方法。', duration:44, level:'advanced', author:'数据局 · 周科长', views:2560 },
{ id:56, cat:'digital', subcat:'ability', title:'数字化履职（三）高频事项标准化流程（SOP）编制', desc:'政务服务事项的标准化编码和流程再造。', duration:40, level:'intermediate', author:'政务服务中心 · 王主任', views:3120 },
{ id:57, cat:'digital', subcat:'ability', title:'数字化履职（四）"141"基层智治平台操作实务', desc:'市域治理平台、基层治理平台和网格化管理平台的系统操作。', duration:48, level:'beginner', author:'政法委 · 张指导员', views:5230 },
{ id:58, cat:'digital', subcat:'ability', title:'数字化履职（五）特色场景搭建与综合场景应用', desc:'从单一事项到多跨场景的系统化设计和落地。', duration:42, level:'advanced', author:'大数据局 · 李处长', views:2340 },
{ id:59, cat:'digital', subcat:'insight', title:'数据洞察（一）结构化与非结构化数据治理', desc:'表格数据和文本、图片、视频等数据的清洗与融合。', duration:38, level:'intermediate', author:'信息中心 · 赵工', views:2180 },
{ id:60, cat:'digital', subcat:'insight', title:'数据洞察（二）多元数据融合与关联分析', desc:'跨部门、跨层级数据的打通和关联分析方法。', duration:40, level:'advanced', author:'大数据研究院 · 刘教授', views:1980 },
{ id:61, cat:'digital', subcat:'insight', title:'数据洞察（三）趋势预判与动态发现能力', desc:'基于历史数据和实时监测的风险预警和趋势预测。', duration:42, level:'advanced', author:'数据分析中心 · 王博士', views:2540 },
{ id:62, cat:'digital', subcat:'practice', title:'智慧社区建设实战（一）需求调研与功能规划', desc:'社区居民需求分析和系统功能模块设计。', duration:44, level:'intermediate', author:'数管局 · 陈主任', views:3560 },
{ id:63, cat:'digital', subcat:'practice', title:'智慧社区建设实战（二）"镇街书记人人讲"实战演练', desc:'基层干部用数据讲故事的业务比拼方法。', duration:46, level:'beginner', author:'组织部 · 林科长', views:4890, recommend:true },

/* ========== 四、科学决策 (14) ========== */
{ id:70, cat:'decision', subcat:'values', title:'正确政绩观（一）新发展理念与基层实践', desc:'创新、协调、绿色、开放、共享五大发展理念的落地解读。', duration:42, level:'beginner', author:'发改委 · 郑主任', views:3670, recommend:true },
{ id:71, cat:'decision', subcat:'values', title:'正确政绩观（二）以问题为导向的工作方法', desc:'从"找位置"到"找问题"的思维方式转变。', duration:38, level:'intermediate', author:'党校 · 王教授', views:2950 },
{ id:72, cat:'decision', subcat:'values', title:'正确政绩观（三）决策经得起历史检验的实践要求', desc:'如何确保每一项决策都经得起实践、人民和历史检验。', duration:44, level:'advanced', author:'研究室 · 李主任', views:2540 },
{ id:73, cat:'decision', subcat:'law', title:'依法行政（一）重大决策公众参与机制', desc:'听证会组织流程、意见征集渠道和反馈方法。', duration:36, level:'intermediate', author:'司法局 · 赵科长', views:2890 },
{ id:74, cat:'decision', subcat:'law', title:'依法行政（二）合法性审查要点', desc:'决策事项的合法性边界、审查流程和常见问题。', duration:40, level:'advanced', author:'司法局 · 周所长', views:3260 },
{ id:75, cat:'decision', subcat:'law', title:'依法行政（三）集体决策程序与议事规则', desc:'"三重一大"事项的范围界定和会议组织规范。', duration:42, level:'intermediate', author:'政府办 · 林主任', views:3150 },
{ id:76, cat:'decision', subcat:'law', title:'依法行政（四）决策实施效果评价方法', desc:'决策后评估的指标体系、数据采集和结果应用。', duration:38, level:'advanced', author:'统计局 · 王队长', views:2340 },
{ id:77, cat:'decision', subcat:'law', title:'依法行政（五）决策责任追究制度', desc:'终身责任追究的范围、程序和免责条件。', duration:36, level:'intermediate', author:'监察委 · 陈组长', views:2760 },
{ id:78, cat:'decision', subcat:'integrity', title:'廉洁自律（一）<中国共产党纪律处分条例>精解', desc:'核心条款逐条解析，筑牢思想防线。', duration:48, level:'beginner', author:'纪委监委 · 刘老师', views:5230 },
{ id:79, cat:'decision', subcat:'integrity', title:'廉洁自律（二）<党内监督条例>与基层落实', desc:'监督方式、监督重点和基层党组织的监督责任。', duration:40, level:'beginner', author:'纪委监委 · 张老师', views:3450 },
{ id:80, cat:'decision', subcat:'integrity', title:'廉洁自律（三）监察法解读与实务操作', desc:'监察对象、监察权限和基层监督流程。', duration:42, level:'intermediate', author:'监察委 · 李主任', views:2980 },
{ id:81, cat:'decision', subcat:'integrity', title:'廉洁自律（四）违纪违法典型案例警示教育', desc:'用身边事教育身边人，强化敬畏之心。', duration:46, level:'beginner', author:'廉政教育基地 · 整理组', views:4870 },
{ id:82, cat:'decision', subcat:'strategic', title:'战略眼光与全局意识培养', desc:'站在全局看问题、作决策的思维训练。', duration:38, level:'advanced', author:'党校 · 王教授', views:2540 },
{ id:83, cat:'decision', subcat:'political', title:'政治敏锐性与政治定力培养', desc:'从政治上想问题、作决策、办事情的方法论。', duration:40, level:'advanced', author:'党校 · 李院长', views:2150 },

/* ========== 五、改革攻坚 (9) ========== */
{ id:90, cat:'reform', subcat:'laws', title:'把握规律（一）基层治理规律的认识与把握', desc:'从实践中提炼经验、总结规律的方法论。', duration:42, level:'intermediate', author:'社科院 · 刘研究员', views:3450, recommend:true },
{ id:91, cat:'reform', subcat:'laws', title:'把握规律（二）城乡发展规律的认知与实践', desc:'城乡融合发展的阶段特征和关键节点。', duration:38, level:'intermediate', author:'农业农村局 · 郑教授', views:2560 },
{ id:92, cat:'reform', subcat:'laws', title:'把握规律（三）数字时代治理规律的探索', desc:'数字化背景下社会治理的新特点和新趋势。', duration:40, level:'advanced', author:'数字经济研究院 · 王教授', views:2340 },
{ id:93, cat:'reform', subcat:'spirit', title:'吃透精神（一）党中央重大决策部署的精准领会', desc:'从中央文件中把握方向、明确任务的解读方法。', duration:44, level:'intermediate', author:'政策研究室 · 林主任', views:3120 },
{ id:94, cat:'reform', subcat:'spirit', title:'吃透精神（二）上级政策与基层实际的有机结合', desc:'防止"上下一般粗"，精准对接本地实际。', duration:36, level:'beginner', author:'发改委 · 陈科长', views:2760 },
{ id:95, cat:'reform', subcat:'spirit', title:'吃透精神（三）政策落地的路径设计与推进方法', desc:'从"文件"到"行动"的转化机制和保障措施。', duration:42, level:'advanced', author:'改革办 · 周处长', views:2890 },
{ id:96, cat:'reform', subcat:'struggle', title:'斗争能力（一）敢于碰硬、善于破难的斗争精神', desc:'面对矛盾不退缩、遇到难题敢攻坚的心态建设。', duration:40, level:'intermediate', author:'组织部 · 赵部长', views:3670 },
{ id:97, cat:'reform', subcat:'struggle', title:'斗争能力（二）原则坚守与策略方法并重', desc:'在坚持底线思维的前提下灵活运用策略。', duration:44, level:'advanced', author:'党校 · 王教授', views:2540 },
{ id:98, cat:'reform', subcat:'struggle', title:'斗争能力（三）推动思想观念、生产方式变革创新', desc:'破除思维定势和路径依赖，激发改革内生动力。', duration:46, level:'advanced', author:'改革办 · 李主任', views:2180 },

// 子栏目映射表（用于展示）
var SUBCATE_MAP = {
  emergency: {
    risk:     '风险识别能力',
    disposal: '应急处置能力',
    followup: '善后处置能力'
  },
  mass: {
    conflict:   '矛盾纠纷化解',
    service:    '为民服务能力',
    enterprise: '助企兴业能力'
  },
  digital: {
    thinking: '数字化思维',
    ability:  '数字化履职能力',
    insight:  '数据洞察能力'
  },
  decision: {
    values:   '正确政绩观',
    law:      '依法行政能力',
    integrity:'廉洁自律能力',
    strategic:'战略眼光培养'
  },
  reform: {
    laws:     '把握规律能力',
    spirit:   '吃透精神能力',
    struggle: '坚持斗争能力'
  }
};

// 栏目顺序定义
var CAT_ORDER = ['emergency','mass','digital','decision','reform'];

// 当前视图状态
var APP = {
  view: 'home',
  catFilter: 'all',
  levelFilter: 'all',
  favorites: JSON.parse(localStorage.getItem('gl_favs') || '[]'),
  completed: JSON.parse(localStorage.getItem('gl_done') || '[]'),
  progress: JSON.parse(localStorage.getItem('gl_prog') || '{}'),
  lastVideo: parseInt(localStorage.getItem('gl_last') || '0'),
  weekCompleted: parseInt(localStorage.getItem('gl_week') || '0'),
};
