/* =============================================================
   基层智治学习专栏 — 课程数据（80+ 门课）
   ============================================================= */

var CATEGORIES = {
  laoma:      { name:'老马带小马', color:'#8e44ad' },
  risk:       { name:'风险防控', color:'#c0392b' },
  conflict:   { name:'矛盾纠纷化解', color:'#d35400' },
  service:    { name:'为民服务', color:'#27ae60' },
  business:   { name:'助企兴业', color:'#2980b9' },
  party:      { name:'党建统领', color:'#c0392b' },
  platform:   { name:'平台支撑', color:'#1a5276' },
  digital:    { name:'数重建设', color:'#148f77' },
};

var GRADIENTS = {
  laoma:     'linear-gradient(135deg,#6c3483,#a569bd)',
  risk:      'linear-gradient(135deg,#8b0000,#e74c3c)',
  conflict:  'linear-gradient(135deg,#a04000,#e67e22)',
  service:   'linear-gradient(135deg,#1e8449,#2ecc71)',
  business:  'linear-gradient(135deg,#1f6f8b,#5dade2)',
  party:     'linear-gradient(135deg,#922b21,#e74c3c)',
  platform:  'linear-gradient(135deg,#0e3a5e,#2980b9)',
  digital:   'linear-gradient(135deg,#148f77,#48c9b0)',
};

var COURSES = [
/* ========== 老马带小马 (12) ========== */
{ id:1,  cat:'laoma', title:'老马带小马（一）理论渊源与精神实质', desc:'追溯老马工作法的时代背景，理解"三分两透""情理交融"核心要义。', duration:40, level:'beginner', author:'周导师 · 推广专班', views:5680, recommend:true },
{ id:2,  cat:'laoma', title:'老马带小马（二）群众语言的艺术', desc:'学会用群众听得懂的语言做思想工作，架起连心桥。', duration:36, level:'beginner', author:'周导师 · 推广专班', views:4520 },
{ id:3,  cat:'laoma', title:'老马带小马（三）情理交融沟通技巧', desc:'以情动人、以理服人，掌握群众沟通的"心"法门。', duration:42, level:'intermediate', author:'周导师 · 推广专班', views:3870 },
{ id:4,  cat:'laoma', title:'老马带小马（四）矛盾排查化解实战', desc:'从真实案例学习矛盾纠纷排查化解完整流程。', duration:48, level:'advanced', author:'周导师 · 推广专班', views:3650 },
{ id:5,  cat:'laoma', title:'老马带小马（五）信息收集与研判', desc:'用好"铁脚板 + 大数据"，精准发现群众诉求。', duration:38, level:'beginner', author:'周导师 · 推广专班', views:3120 },
{ id:6,  cat:'laoma', title:'老马带小马（六）心理疏导与情绪管理', desc:'基层干部必备的心理调适能力，关爱自己也温暖群众。', duration:36, level:'intermediate', author:'周导师 · 推广专班', views:2890 },
{ id:7,  cat:'laoma', title:'老马带小马（七）政策宣讲与引导技巧', desc:'用"翻译式""故事化""互动式"宣讲打通最后一公里。', duration:44, level:'intermediate', author:'周导师 · 推广专班', views:3260 },
{ id:8,  cat:'laoma', title:'老马带小马（八）组织动员群众方法', desc:'发挥党组织核心作用，激发群众自治内生动力。', duration:40, level:'advanced', author:'周导师 · 推广专班', views:2580 },
{ id:9,  cat:'laoma', title:'老马带小马（九）利益协调与平衡术', desc:'在多元诉求中寻找最大公约数，实现和谐共赢。', duration:42, level:'advanced', author:'周导师 · 推广专班', views:2340 },
{ id:10, cat:'laoma', title:'老马带小马（十）网络群众工作新阵地', desc:'将"老马方法"延伸到互联网，做好网络空间群众工作。', duration:35, level:'intermediate', author:'周导师 · 推广专班', views:2760 },
{ id:11, cat:'laoma', title:'老马带小马（十一）调解室里的智慧', desc:'从"民情茶馆""院坝会"看群众工作的场所创新。', duration:38, level:'beginner', author:'周导师 · 推广专班', views:2150 },
{ id:12, cat:'laoma', title:'老马带小马（十二）经验总结与推广路径', desc:'如何把好的做法固化为制度、推广为机制。', duration:46, level:'advanced', author:'周导师 · 推广专班', views:1980 },

/* ========== 风险防控 (12) ========== */
{ id:20, cat:'risk', title:'基层风险识别与预警（一）总体概述', desc:'基层常见风险类型、危害评估和预警机制建立方法。', duration:45, level:'intermediate', author:'王教授 · 应急管理部', views:3280, recommend:true },
{ id:21, cat:'risk', title:'基层风险识别与预警（二）防汛防台专项', desc:'"叫应机制"操作流程与转移安置要点，保障群众生命安全。', duration:42, level:'advanced', author:'周队长 · 应急管理局', views:3560 },
{ id:22, cat:'risk', title:'基层风险识别与预警（三）信访维稳基础', desc:'矛盾纠纷排查化解流程，防"民转刑""案结事不了"。', duration:48, level:'advanced', author:'司法局 · 李局长', views:3450 },
{ id:23, cat:'risk', title:'基层风险识别与预警（四）安全生产巡查', desc:'辖区企业、商铺、小区安全检查清单和隐患整改要点。', duration:36, level:'beginner', author:'安监办 · 张主任', views:2890 },
{ id:24, cat:'risk', title:'基层风险识别与预警（五）网络安全防范', desc:'电信诈骗防范宣传、网络谣言治理和舆情应对策略。', duration:38, level:'beginner', author:'网安支队 · 刘警官', views:4120 },
{ id:25, cat:'risk', title:'基层风险识别与预警（六）矛盾纠纷排查实务', desc:'"日排查、周研判、月通报"机制落地操作指南。', duration:40, level:'intermediate', author:'综治中心 · 赵科长', views:3780 },
{ id:26, cat:'risk', title:'基层风险识别与预警（七）群体性事件应对', desc:'突发群体事件的现场控制、信息上报和媒体沟通。', duration:44, level:'advanced', author:'公安局 · 周处长', views:2560 },
{ id:27, cat:'risk', title:'基层风险识别与预警（八）地质灾害防范', desc:'山体滑坡、泥石流等灾害的前兆识别和应急避险。', duration:35, level:'beginner', author:'自然资源局 · 郑站长', views:1980 },
{ id:28, cat:'risk', title:'基层风险识别与预警（九）消防隐患排查', desc:'老旧小区、群租房、"三合一"场所火灾风险防范。', duration:32, level:'beginner', author:'消防救援大队', views:3260 },
{ id:29, cat:'risk', title:'基层风险识别与预警（十）食品药品安全', desc:'校园周边、农贸市场食品安全检查和风险举报渠道。', duration:30, level:'beginner', author:'市场监管局 · 黄队长', views:2340 },
{ id:30, cat:'risk', title:'基层风险识别与预警（十一）金融风险排查', desc:'非法集资、P2P 网贷等金融风险的识别与防范。', duration:36, level:'intermediate', author:'地方金融监管局', views:2890 },
{ id:31, cat:'risk', title:'基层风险识别与预警（十二）应急预案编制', desc:'村级、社区级突发事件应急预案编写实操指南。', duration:46, level:'advanced', author:'应急管理部 · 王研究员', views:2150 },

/* ========== 矛盾纠纷化解 (10) ========== */
{ id:35, cat:'conflict', title:'新时代"枫桥经验"在基层的生动实践（上）', desc:'从"小事不出村、大事不出镇、矛盾不上交"谈起。', duration:42, level:'beginner', author:'刘研究员 · 综治中心', views:4890, recommend:true },
{ id:36, cat:'conflict', title:'新时代"枫桥经验"在基层的生动实践（下）', desc:'党建引领基层治理"四力"提升路径深度解析。', duration:46, level:'intermediate', author:'刘研究员 · 综治中心', views:3870 },
{ id:37, cat:'conflict', title:'矛盾纠纷调解实务与话术技巧', desc:'"拉家常式""背靠背式""面对面式"调解方法适用场景。', duration:40, level:'intermediate', author:'司法局 · 赵指导员', views:3560 },
{ id:38, cat:'conflict', title:'土地纠纷处理实务与案例解析', desc:'农村土地承包、宅基地划界等常见纠纷的法律依据和处理流程。', duration:38, level:'advanced', author:'农业农村局 · 吴站长', views:2890 },
{ id:39, cat:'conflict', title:'邻里纠纷调解实战演练', desc:'噪音扰民、漏水纠纷、物业矛盾等高频邻里冲突化解案例。', duration:40, level:'beginner', author:'法院 · 人民调解员', views:3670 },
{ id:40, cat:'conflict', title:'社区协商议事民主实践案例', desc:'"有事好商量"——全过程人民民主在社区落地的经验。', duration:36, level:'beginner', author:'林站长 · 民政局', views:2560 },
{ id:41, cat:'conflict', title:'家庭婚姻矛盾调解与心理疏导', desc:'夫妻矛盾、婆媳冲突、赡养纠纷的心理干预和法律指导。', duration:42, level:'intermediate', author:'妇联 · 张部长', views:2340 },
{ id:42, cat:'conflict', title:'征地拆迁矛盾化解经验交流', desc:'补偿安置方案协商、群众诉求回应和矛盾化解技巧。', duration:34, level:'advanced', author:'住建局 · 王科长', views:2180 },
{ id:43, cat:'conflict', title:'基层调解组织规范化建设', desc:'人民调解委员会设立、调解员选任和案件管理流程。', duration:38, level:'beginner', author:'司法局 · 李局长', views:3450 },
{ id:44, cat:'conflict', title:'"一站式"矛盾调处中心运营实践', desc:'整合信访、司法、人社等资源的综合调处模式探索。', duration:44, level:'intermediate', author:'政法委 · 赵处长', views:2890 },

/* ========== 为民服务 (12) ========== */
{ id:50, cat:'service', title:'民生政策解读（一）低保与救助', desc:'城乡低保申请门槛、标准调整、动态管理全流程解读。', duration:52, level:'intermediate', author:'民政局 · 王科长', views:3980, recommend:true },
{ id:51, cat:'service', title:'民生政策解读（二）医保报销新政', desc:'2024 年度缴费标准、报销比例变化重点提示。', duration:48, level:'intermediate', author:'医保局 · 李副主任', views:3260 },
{ id:52, cat:'service', title:'民生政策解读（三）养老服务指南', desc:'社区养老、居家养老政策和服务对接全攻略。', duration:34, level:'beginner', author:'民政局 · 张主任', views:5120 },
{ id:53, cat:'service', title:'民生政策解读（四）残疾人补贴政策', desc:'困难残疾人生活补贴和重度护理补贴申请条件与流程。', duration:30, level:'beginner', author:'残联 · 黄部长', views:6340 },
{ id:54, cat:'service', title:'群众接待"五步法"实战演练', desc:'迎—问—听—答—送——让来访群众感受到温暖与尊重。', duration:25, level:'beginner', author:'服务中心 · 黄主任', views:5640 },
{ id:55, cat:'service', title:'便民服务大厅窗口服务规范', desc:'首问负责制、一次性告知制、限时办结制落地实操。', duration:38, level:'beginner', author:'行政服务中心', views:2890 },
{ id:56, cat:'service', title:'特殊群体关爱服务体系', desc:'空巢老人、留守儿童、困难家庭的走访和帮扶机制。', duration:42, level:'intermediate', author:'民政科 · 刘科长', views:3560 },
{ id:57, cat:'service', title:'就业帮扶与技能培训政策', desc:'灵活就业人员参保、创业补贴和职业技能培训资源对接。', duration:36, level:'beginner', author:'人社局 · 赵科长', views:4120 },
{ id:58, cat:'service', title:'法律援助与公益服务指南', desc:'困难群众申请法律援助的流程和常见问题解答。', duration:46, level:'intermediate', author:'司法局 · 周律师', views:3780 },
{ id:59, cat:'service', title:'12345 热线工单处置实务', desc:'群众诉求分类、转办流程和回访反馈标准化操作。', duration:32, level:'beginner', author:'12345 热线管理中心', views:2460 },
{ id:60, cat:'service', title:'志愿服务组织培育与项目管理', desc:'注册、培训、激励和评估基层志愿服务团队的实操方法。', duration:40, level:'intermediate', author:'文明办 · 吴主任', views:2180 },
{ id:61, cat:'service', title:'"最多跑一次"改革在基层', desc:'政务服务向村（社区）延伸的路径和案例分享。', duration:38, level:'beginner', author:'大数据局 · 郑科长', views:2950 },

/* ========== 助企兴业 (14) ========== */
{ id:65, cat:'business', title:'惠企政策解读（一）减税降费实操', desc:'小微企业税收优惠政策汇总和申报流程指南。', duration:28, level:'beginner', author:'税务局 · 赵科长', views:6780, recommend:true },
{ id:66, cat:'business', title:'惠企政策解读（二）创业担保贷款', desc:'创业补贴、担保贷款条件和申请材料的详细解读。', duration:32, level:'beginner', author:'人社局 · 王主任', views:5920 },
{ id:67, cat:'business', title:'惠企政策解读（三）高新技术企业认定', desc:'企业资质认定的条件、流程和后续管理要求。', duration:30, level:'advanced', author:'科技局 · 刘处长', views:4860 },
{ id:68, cat:'business', title:'企业用工指导与劳动法实务', desc:'劳动合同签订、社保缴纳和劳动争议处理规范。', duration:45, level:'intermediate', author:'劳动监察大队 · 陈队长', views:7560 },
{ id:69, cat:'business', title:'小微企业安全生产规范化', desc:'安全生产标准化建设、隐患排查和应急演练指南。', duration:48, level:'advanced', author:'应急管理部 · 周队长', views:5230 },
{ id:70, cat:'business', title:'营商环境优化与政策宣讲', desc:'基层服务企业的创新做法和政策宣讲"最后一公里"经验。', duration:50, level:'beginner', author:'发改局 · 方主任', views:6180 },
{ id:71, cat:'business', title:'农村电商与农产品上行', desc:'直播带货、社区团购等新业态助农增收实操路径。', duration:35, level:'beginner', author:'电商办 · 小赵', views:5340 },
{ id:72, cat:'business', title:'个体工商户转型升级指导', desc:'个转企流程、政策支持和财务管理规范要点。', duration:40, level:'intermediate', author:'市场监管局 · 王科长', views:5890 },
{ id:73, cat:'business', title:'知识产权基础知识与维权', desc:'商标、专利、版权登记流程和企业知识产权保护策略。', duration:38, level:'intermediate', author:'知识产权局 · 陈主任', views:4120 },
{ id:74, cat:'business', title:'环保合规与排污许可管理', desc:'企业环评要求、排污许可证申请和日常监管要点。', duration:42, level:'advanced', author:'环保局 · 李局长', views:3890 },
{ id:75, cat:'business', title:'产业园区管理与服务创新', desc:'园区企业服务模式、政策对接和营商环境优化经验。', duration:36, level:'intermediate', author:'开发区管委会', views:3670 },
{ id:76, cat:'business', title:'外贸企业出口退税与合规', desc:'出口退（免）税申报流程和外经贸政策指南。', duration:44, level:'advanced', author:'税务局 · 张科长', views:2890 },
{ id:77, cat:'business', title:'乡村振兴产业扶持政策解读', desc:'农业项目补贴、合作社扶持和农业产业化专项资金申报。', duration:34, level:'beginner', author:'农业农村局 · 吴站长', views:4890 },
{ id:78, cat:'business', title:'"专精特新"企业培育指南', desc:'小巨人企业和专精特新企业的申报条件与培育路径。', duration:46, level:'advanced', author:'工信局 · 王主任', views:3260 },

/* ========== 党建统领 (10) ========== */
{ id:80, cat:'party', title:'党的二十大精神深度解读（一）', desc:'系统学习党的二十大报告核心要义，把握高质量发展主线。', duration:45, level:'intermediate', author:'王教授 · 中央党校', views:3280, recommend:true },
{ id:81, cat:'party', title:'党的二十大精神深度解读（二）', desc:'深入理解中国式现代化的五个重要特征与本质要求。', duration:42, level:'intermediate', author:'王教授 · 中央党校', views:2950 },
{ id:82, cat:'party', title:'新党章全文逐条解读', desc:'重点讲解党员权利与义务、基层组织建设的最新修改内容。', duration:55, level:'beginner', author:'李书记 · 市委组织部', views:4120 },
{ id:83, cat:'party', title:'基层党组织建设规范化指南', desc:'党支部标准化建设、"三会一课"制度落实实务操作。', duration:42, level:'intermediate', author:'吴书记 · 区委组织部', views:3150 },
{ id:84, cat:'party', title:'党纪学习教育：纪律处分条例精解', desc:'《中国共产党纪律处分条例》核心条款逐条解析，筑牢思想防线。', duration:48, level:'beginner', author:'陈老师 · 省纪委监委', views:5230 },
{ id:85, cat:'party', title:'党风廉政建设主体责任落实', desc:'压实党组织全面从严治党主体责任，抓好基层廉政建设。', duration:38, level:'advanced', author:'纪委监察室 · 张主任', views:2540 },
{ id:86, cat:'party', title:'党建引领"两新组织"覆盖新模式', desc:'新兴领域建强党组织，凝聚新就业群体力量的探索。', duration:38, level:'intermediate', author:'吴书记 · 两新工委', views:2890 },
{ id:87, cat:'party', title:'党建台账资料整理规范', desc:'支部记录本怎么记、活动照片怎么拍、档案怎么归。', duration:34, level:'beginner', author:'组织部 · 党建科', views:4890 },
{ id:88, cat:'party', title:'基层党组织选举工作实务', desc:'党支部委员会选举流程、选票制作和会场组织规范。', duration:40, level:'intermediate', author:'区委组织部 · 林科长', views:2760 },
{ id:89, cat:'party', title:'党员发展与教育管理', desc:'入党积极分子培养、预备党员考察和党员日常教育方法。', duration:36, level:'beginner', author:'县委组织部 · 周处长', views:3450 },

/* ========== 平台支撑 (10) ========== */
{ id:95, cat:'platform', title:'智慧社区建设实战分享（一）需求调研', desc:'社区居民需求分析、功能模块规划和实施路径设计。', duration:42, level:'intermediate', author:'数管局 · 陈主任', views:3890, recommend:true },
{ id:96, cat:'platform', title:'智慧社区建设实战分享（二）平台搭建', desc:'网格化管理系统、视频监控系统与指挥调度平台集成。', duration:46, level:'advanced', author:'数管局 · 赵处长', views:3560 },
{ id:97, cat:'platform', title:'基层治理"一网统管"体系建设', desc:'"多网合一"改革后基层治理效能提升案例与操作指南。', duration:40, level:'intermediate', author:'政法委 · 调研组', views:2890 },
{ id:98, cat:'platform', title:'社区治理信息平台运营维护', desc:'平台数据更新、用户培训和问题反馈处理机制。', duration:35, level:'beginner', author:'大数据局 · 孙科长', views:2180 },
{ id:99, cat:'platform', title:'网格化治理的"一网统管"实践', desc:'网格员工作平台操作实务和任务派发流程。', duration:44, level:'intermediate', author:'政法委 · 王指导员', views:3260 },
{ id:100,cat:'platform', title:'社区议事协商平台搭建指南', desc:'线上 + 线下协商平台的建立、运营和推广方法。', duration:38, level:'beginner', author:'民政局 · 林站长', views:2560 },
{ id:101,cat:'platform', title:'志愿服务信息平台应用实践', desc:'志愿时记录、活动发布和供需匹配的数字化管理。', duration:30, level:'beginner', author:'文明办 · 黄主任', views:2340 },
{ id:102,cat:'platform', title:'基层治理数据共享机制建设', desc:'打破部门信息壁垒，实现基层治理数据互通互认的路径。', duration:48, level:'advanced', author:'大数据局 · 李处长', views:1980 },
{ id:103,cat:'platform', title:'社区微治理平台创新应用', desc:'楼栋微信群、小程序等"微平台"在社区治理中的应用。', duration:36, level:'beginner', author:'高校研究团队', views:2760 },
{ id:104,cat:'platform', title:'基层治理数字化工具选型指南', desc:'开源与商业平台的对比分析和选型决策框架。', duration:42, level:'advanced', author:'信息中心 · 张工', views:2890 },

/* ========== 数重建设 (12) ========== */
{ id:110,cat:'digital', title:'数字乡村建设规划与实施（一）顶层设计', desc:'数字乡村建设的目标定位、实施路径和评估指标体系。', duration:50, level:'advanced', author:'农业农村局 · 郑教授', views:3450, recommend:true },
{ id:111,cat:'digital', title:'数字乡村建设规划与实施（二）基础设施', desc:'宽带网络、物联网传感器和视频监控等基础设施建设。', duration:46, level:'intermediate', author:'通管局 · 王科长', views:2980 },
{ id:112,cat:'digital', title:'数字乡村建设规划与实施（三）治理平台', desc:'"数字村务"平台的开发、运营和数据管理。', duration:44, level:'advanced', author:'大数据局 · 赵处长', views:2760 },
{ id:113,cat:'digital', title:'数字化改革在基层的探索实践', desc:'基层治理数字化转型的典型模式和可复制经验。', duration:42, level:'intermediate', author:'省委改革办 · 研究员', views:3260 },
{ id:114,cat:'digital', title:'数据驱动的社区治理模式创新', desc:'用数据说话、靠数据决策的基层治理新范式。', duration:38, level:'advanced', author:'大学公共管理学院 · 刘教授', views:2540 },
{ id:115,cat:'digital', title:'智慧网格管理系统操作实务', desc:'网格事件上报、分拨、处置和反馈全流程数字化管理。', duration:40, level:'beginner', author:'政法委 · 王指导员', views:4120 },
{ id:116,cat:'digital', title:'基层数字素养提升培训', desc:'办公软件使用、数据分析和新媒体技能的实用教程。', duration:35, level:'beginner', author:'数字办 · 小赵', views:5890 },
{ id:117,cat:'digital', title:'"互联网 + 政务服务"下沉指南', desc:'政务服务平台向村（社区）延伸的操作规范。', duration:36, level:'intermediate', author:'大数据局 · 周科长', views:3670 },
{ id:118,cat:'digital', title:'数字乡村典型案例精选', desc:'浙江"未来乡村"、贵州"数字农村"等模式的深度解读。', duration:48, level:'beginner', author:'农业农村部 · 调研组', views:3150 },
{ id:119,cat:'digital', title:'基层治理数字化转型路径图', desc:'从"信息化"到"数字化"的演进策略和实施步骤。', duration:52, level:'advanced', author:'工信部电子一所', views:2870 },
{ id:120,cat:'digital', title:'数字乡村人才培育与队伍建设', desc:'农村电商人才、数字工匠和基层治理数字人才的培养模式。', duration:40, level:'intermediate', author:'人社局 · 孙主任', views:2340 },
];

// 栏目顺序定义（用于渲染）
var CAT_ORDER = ['risk','laoma','service','business','party','platform','digital'];

// 当前视图状态
var APP = {
  view: 'home',
  catFilter: 'all',
  levelFilter: 'all',
  favorites: JSON.parse(localStorage.getItem('gl_favs') || '[]'),
  completed: JSON.parse(localStorage.getItem('gl_done') || '[]'),
  progress: JSON.parse(localStorage.getItem('gl_prog') || '{}'),   // {courseId: minutesWatched}
  lastVideo: parseInt(localStorage.getItem('gl_last') || '0'),
  weekCompleted: parseInt(localStorage.getItem('gl_week') || '0'),
};
