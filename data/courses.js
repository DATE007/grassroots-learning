/* =============================================================
   基层智治学习专栏 — 课程数据（80+ 门课）
   ============================================================= */

var CATEGORIES = {
  political:{ name:'政治理论', color:'#c0392b' },
  laoma:    { name:'老马工作法', color:'#8e44ad' },
  practice: { name:'基层实践论坛', color:'#27ae60' },
  policy:   { name:'政策解读', color:'#2980b9' },
  skill:    { name:'工作小技能', color:'#d35400' },
  case:     { name:'典型案例', color:'#16a085' },
};

var GRADIENTS = {
  political: 'linear-gradient(135deg,#c0392b,#e74c3c)',
  laoma:     'linear-gradient(135deg,#6c3483,#a569bd)',
  practice:  'linear-gradient(135deg,#1e8449,#27ae60)',
  policy:    'linear-gradient(135deg,#1f6f8b,#5dade2)',
  skill:     'linear-gradient(135deg,#a04000,#e67e22)',
  case:      'linear-gradient(135deg,#148f77,#48c9b0)',
};

var COURSES = [
/* ========== 政治理论 (12) ========== */
{ id:1,  cat:'political', title:'党的二十大精神深度解读（一）', desc:'系统学习党的二十大报告核心要义，把握高质量发展主线。', duration:45, level:'intermediate', author:'王教授 · 中央党校', views:3280, recommend:true },
{ id:2,  cat:'political', title:'党的二十大精神深度解读（二）', desc:'深入理解中国式现代化的五个重要特征与本质要求。', duration:42, level:'intermediate', author:'王教授 · 中央党校', views:2950 },
{ id:3,  cat:'political', title:'新党章全文逐条解读', desc:'重点讲解党员权利与义务、基层组织建设的最新修改内容。', duration:55, level:'beginner', author:'李书记 · 市委组织部', views:4120, recommend:true },
{ id:4,  cat:'political', title:'深入学习新时代党的创新理论', desc:'马克思主义中国化时代化最新成果解读，增强基层执政能力。', duration:50, level:'advanced', author:'张研究员 · 省社科院', views:3680 },
{ id:5,  cat:'political', title:'中国式现代化与基层治理路径', desc:'探索中国式现代化在基层的实践路径与方法论。', duration:38, level:'intermediate', author:'赵教授 · 大学公共管理学院', views:2150 },
{ id:6,  cat:'political', title:'党纪学习教育：纪律处分条例精解', desc:'《中国共产党纪律处分条例》核心条款逐条解析，筑牢思想防线。', duration:48, level:'beginner', author:'陈老师 · 省纪委监委', views:5230, recommend:true },
{ id:7,  cat:'political', title:'党纪学习教育：以案促改警示教育', desc:'通过典型案例剖析，强化党员干部纪律意识和规矩意识。', duration:40, level:'beginner', author:'陈老师 · 省纪委监委', views:4870 },
{ id:8,  cat:'political', title:'党的群众路线与基层工作方法', desc:'传承党的优良传统，新时代群众路线的实践与创新。', duration:35, level:'beginner', author:'周导师 · 省委党校', views:2980 },
{ id:9,  cat:'political', title:'基层党组织建设规范化指南', desc:'党支部标准化建设、"三会一课"制度落实实务操作。', duration:42, level:'intermediate', author:'吴书记 · 区委组织部', views:3150 },
{ id:10, cat:'political', title:'社会主义核心价值观在基层的践行', desc:'如何将核心价值观融入基层治理和日常管理。', duration:30, level:'beginner', author:'林研究员', views:1860 },
{ id:11, cat:'political', title:'乡村振兴战略政策解读（政治篇）', desc:'从政治高度理解乡村振兴战略的重大意义和实施路径。', duration:46, level:'intermediate', author:'郑教授 · 三农问题研究专家', views:2760 },
{ id:12, cat:'political', title:'党风廉政建设主体责任落实', desc:'压实党组织全面从严治党主体责任，抓好基层廉政建设。', duration:38, level:'advanced', author:'纪委监察室 张主任', views:2540 },

/* ========== 老马工作方法 (12) ========== */
{ id:20, cat:'laoma', title:'老马工作法（一）理论渊源与精神实质', desc:'追溯老马工作法的时代背景，理解"三分两透""情理交融"核心要义。', duration:40, level:'beginner', author:'周导师 · 推广专班', views:5680, recommend:true },
{ id:21, cat:'laoma', title:'老马工作法（二）群众语言的艺术', desc:'学会用群众听得懂的语言做思想工作，架起连心桥。', duration:36, level:'beginner', author:'周导师 · 推广专班', views:4520 },
{ id:22, cat:'laoma', title:'老马工作法（三）情理交融沟通技巧', desc:'以情动人、以理服人，掌握群众沟通的"心"法门。', duration:42, level:'intermediate', author:'周导师 · 推广专班', views:3870 },
{ id:23, cat:'laoma', title:'老马工作法（四）矛盾排查化解实战', desc:'从真实案例学习矛盾纠纷排查化解完整流程。', duration:48, level:'advanced', author:'周导师 · 推广专班', views:3650 },
{ id:24, cat:'laoma', title:'老马工作法（五）信息收集与研判', desc:'用好"铁脚板+大数据"，精准发现群众诉求。', duration:38, level:'beginner', author:'周导师 · 推广专班', views:3120 },
{ id:25, cat:'laoma', title:'老马工作法（六）心理疏导与情绪管理', desc:'基层干部必备的心理调适能力，关爱自己也温暖群众。', duration:36, level:'intermediate', author:'周导师 · 推广专班', views:2890 },
{ id:26, cat:'laoma', title:'老马工作法（七）政策宣讲与引导技巧', desc:'用"翻译式""故事化""互动式"宣讲打通最后一公里。', duration:44, level:'intermediate', author:'周导师 · 推广专班', views:3260 },
{ id:27, cat:'laoma', title:'老马工作法（八）组织动员群众方法', desc:'发挥党组织核心作用，激发群众自治内生动力。', duration:40, level:'advanced', author:'周导师 · 推广专班', views:2580 },
{ id:28, cat:'laoma', title:'老马工作法（九）利益协调与平衡术', desc:'在多元诉求中寻找最大公约数，实现和谐共赢。', duration:42, level:'advanced', author:'周导师 · 推广专班', views:2340 },
{ id:29, cat:'laoma', title:'老马工作法（十）网络群众工作新阵地', desc:'将"老马方法"延伸到互联网，做好网络空间群众工作。', duration:35, level:'intermediate', author:'周导师 · 推广专班', views:2760 },
{ id:30, cat:'laoma', title:'老马工作法（十一）调解室里的智慧', desc:'从"民情茶馆""院坝会"看群众工作的场所创新。', duration:38, level:'beginner', author:'周导师 · 推广专班', views:2150 },
{ id:31, cat:'laoma', title:'老马工作法（十二）经验总结与推广路径', desc:'如何把好的做法固化为制度、推广为机制。', duration:46, level:'advanced', author:'周导师 · 推广专班', views:1980 },

/* ========== 基层实践论坛 (10) ========== */
{ id:35, cat:'practice', title:'新时代"枫桥经验"在基层的生动实践（上）', desc:'从"小事不出村、大事不出镇、矛盾不上交"谈起。', duration:42, level:'beginner', author:'刘研究员 · 综治中心', views:4890, recommend:true },
{ id:36, cat:'practice', title:'新时代"枫桥经验"在基层的生动实践（下）', desc:'党建引领基层治理"四力"提升路径深度解析。', duration:46, level:'intermediate', author:'刘研究员 · 综治中心', views:3870 },
{ id:37, cat:'practice', title:'智慧社区建设实战分享', desc:'某街道数字化转型经验：从网格化管理到数字孪生社区。', duration:40, level:'advanced', author:'陈主任 · 数管局', views:3560 },
{ id:38, cat:'practice', title:'党建引领"两新组织"覆盖新模式', desc:'新兴领域建强党组织，凝聚新就业群体力量的探索。', duration:38, level:'intermediate', author:'吴书记 · 两新工委', views:2890 },
{ id:39, cat:'practice', title:'积分制管理激发乡村治理新动能', desc:'用"小积分"撬动乡村治理"大效能"的探索与实践。', duration:40, level:'beginner', author:'杨镇长 · 镇政府', views:3670 },
{ id:40, cat:'practice', title:'社区协商议事民主实践案例', desc:'"有事好商量"——全过程人民民主在社区落地的经验。', duration:36, level:'beginner', author:'林站长 · 民政局', views:2560 },
{ id:41, cat:'practice', title:'党建引领物业治理的创新探索', desc:'把党支部建在小区里，破解物业管理难题的路径。', duration:42, level:'intermediate', author:'张书记 · 住建局', views:2340 },
{ id:42, cat:'practice', title:'志愿服务在社区治理中的角色与路径', desc:'建立"群众点单、支部派单、志愿者接单"的闭环机制。', duration:34, level:'beginner', author:'王主任 · 文明办', views:2180 },
{ id:43, cat:'practice', title:'基层减负：给干部松绑的实践探索', desc:'破除形式主义官僚主义，让基层干部有更多时间服务群众。', duration:38, level:'intermediate', author:'区委办 调研室', views:3450 },
{ id:44, cat:'practice', title:'网格化治理的"一网统管"实践', desc:'"多网合一"改革后基层治理效能提升案例。', duration:44, level:'advanced', author:'政法委 调研组', views:2890 },

/* ========== 政策解读 (12) ========== */
{ id:50, cat:'policy', title:'乡村振兴资金管理办法解读（一）', desc:'明确资金使用范围、审批流程与绩效评估要求。', duration:52, level:'intermediate', author:'财政局 · 王科长', views:3980, recommend:true },
{ id:51, cat:'policy', title:'乡村振兴资金管理办法解读（二）', desc:'项目库管理、报账制操作实务与审计要点。', duration:48, level:'intermediate', author:'财政局 · 王科长', views:3260 },
{ id:52, cat:'policy', title:'城乡低保最新政策速通', desc:'低保申请门槛、标准调整、动态管理全流程解读。', duration:34, level:'beginner', author:'民政局 · 张主任', views:5120 },
{ id:53, cat:'policy', title:'城乡居民医保缴费与报销新政', desc:'2024年度缴费标准、报销比例变化重点提示。', duration:30, level:'beginner', author:'医保局 · 李副主任', views:6340, recommend:true },
{ id:54, cat:'policy', title:'网格化管理工作规范（试行）解读', desc:'网格员职责边界、工作流程、考核评价标准说明。', duration:44, level:'intermediate', author:'政法委 · 赵处长', views:4230 },
{ id:55, cat:'policy', title:'农村人居环境整治政策要点', desc:'厕所革命、垃圾污水处理、村容村貌提升资金申报指南。', duration:40, level:'beginner', author:'农业农村局 · 孙科长', views:2890 },
{ id:56, cat:'policy', title:'基层防汛防台应急预案解读', desc:'"叫应机制"操作流程与转移安置要点，保障群众生命安全。', duration:42, level:'advanced', author:'应急管理局 · 周队长', views:3560 },
{ id:57, cat:'policy', title:'灵活就业人员社保政策指南', desc:'新业态从业者、外出务工人员参保渠道与补贴政策详解。', duration:36, level:'beginner', author:'人社局 · 刘科长', views:4120 },
{ id:58, cat:'policy', title:'农村宅基地审批管理新规解读', desc:'申请流程、审批权限"一表申请"全流程指南。', duration:46, level:'intermediate', author:'自然资源局 · 郑主任', views:3780 },
{ id:59, cat:'policy', title:'残疾人两项补贴申请指南', desc:'困难残疾人生活补贴和重度护理补贴申请条件与流程。', duration:32, level:'beginner', author:'残联 · 黄部长', views:2460 },
{ id:60, cat:'policy', title:'农村土地承包经营权流转政策', desc:'土地流转形式、合同规范、风险防范全流程指导。', duration:40, level:'intermediate', author:'农业农村局 · 吴站长', views:2180 },
{ id:61, cat:'policy', title:'社区养老服务体系政策解读', desc:'居家养老、日间照料、助餐服务等政策与服务对接指南。', duration:38, level:'beginner', author:'民政局 · 养老科', views:2950 },

/* ========== 工作小技能 (14) ========== */
{ id:65, cat:'skill', title:'公文写作基本功（一）通知类文书', desc:'学习各类通知公文的格式要求与写作技巧，避免常见错误。', duration:28, level:'beginner', author:'办公大楼 · 科长', views:6780, recommend:true },
{ id:66, cat:'skill', title:'公文写作基本功（二）报告请示类', desc:'报告和请示的写法区别与注意事项，掌握格式规范。', duration:32, level:'beginner', author:'办公大楼 · 科长', views:5920 },
{ id:67, cat:'skill', title:'公文写作基本功（三）会议纪要撰写', desc:'简明扼要记录会议要点，形成可执行的纪要文本。', duration:30, level:'beginner', author:'办公大楼 · 科长', views:4860 },
{ id:68, cat:'skill', title:'Excel台账管理高效应用（一）基础', desc:'数据录入规范、公式计算、条件格式一键生成报表。', duration:45, level:'beginner', author:'数字办 · 小赵', views:7560, recommend:true },
{ id:69, cat:'skill', title:'Excel台账管理高效应用（二）进阶', desc:'数据透视表、VLOOKUP函数、多表联动分析实战。', duration:48, level:'intermediate', author:'数字办 · 小赵', views:5230 },
{ id:70, cat:'skill', title:'短视频制作与政务新媒体运营', desc:'用剪映做出专业级政务宣传视频，涨粉小技巧。', duration:50, level:'beginner', author:'宣传部 · 方老师', views:6180 },
{ id:71, cat:'skill', title:'群众接待话术"五步法"', desc:'迎—问—听—答—送——让来访群众感受到温暖与尊重。', duration:25, level:'beginner', author:'服务中心 · 黄主任', views:5640 },
{ id:72, cat:'skill', title:'PPT制作——汇报材料美化指南', desc:'模板选择、配色搭配、动画适度，让你的汇报脱颖而出。', duration:40, level:'intermediate', author:'组织部 · 刘老师', views:5890 },
{ id:73, cat:'skill', title:'网格日志撰写规范与技巧', desc:'如何写好每天的工作日志，让日志成为工作台账。', duration:26, level:'beginner', author:'政法委 · 张指导员', views:4120 },
{ id:74, cat:'skill', title:'手机拍摄——群众工作的"镜头语言"', desc:'用手机记录基层好故事，构图、光线、后期全攻略。', duration:35, level:'beginner', author:'融媒体中心 · 陈记者', views:5340 },
{ id:75, cat:'skill', title:'信访接待实务——法律与技巧并重', desc:'信访条例解读+接访话术演练+案例实操，化解心结。', duration:42, level:'intermediate', author:'信访局 · 李局长', views:3890 },
{ id:76, cat:'skill', title:'基层应急处理"第一响应"指南', desc:'突发事件先期处置流程：报告—疏散—救援—善后。', duration:38, level:'advanced', author:'应急管理局 · 赵队长', views:4560 },
{ id:77, cat:'skill', title:'党建台账资料整理规范', desc:'支部记录本怎么记、活动照片怎么拍、档案怎么归。', duration:34, level:'beginner', author:'组织部 · 党建科', views:4890 },
{ id:78, cat:'skill', title:'群众诉求分类处置流程SOP', desc:'"受理—转办—办理—反馈—回访"五步闭环标准化流程。', duration:30, level:'beginner', author:'12345热线管理中心', views:3670 },

/* ========== 典型案例 (10) ========== */
{ id:80, cat:'case', title:'"金牌调解员"老李的100件民事案件', desc:'从邻里纠纷到土地争议，学习基层调解员的破局思路。', duration:48, level:'intermediate', author:'案例中心整理', views:4870, recommend:true },
{ id:81, cat:'case', title:'防汛救灾中"硬核"社区书记的生死时刻', desc:'某省洪涝灾害中，社区书记带领群众转移的真实记录。', duration:36, level:'beginner', author:'应急管理部报道组', views:5340 },
{ id:82, cat:'case', title:'"空壳村"变身"示范村"的逆袭路', desc:'一个贫困村通过党建+产业实现蝶变的完整记录。', duration:42, level:'beginner', author:'农业农村厅调研团', views:4230 },
{ id:83, cat:'case', title:'网格员的"深夜电话"', desc:'网格员深夜接到群众反映，成功化解一起群体性事件的故事。', duration:32, level:'intermediate', author:'政法委案例组', views:5120 },
{ id:84, cat:'case', title:'十年坚守——驻村书记的脱贫答卷', desc:'一位驻村第一书记用实干赢得民心的感人事迹。', duration:50, level:'beginner', author:'组织部 · 先锋访谈', views:3890 },
{ id:85, cat:'case', title:'从"上访户"到"调解员"的转变', desc:'一位群众从矛盾制造者变成矛盾化解者的故事。', duration:38, level:'intermediate', author:'司法局 · 案例室', views:3450 },
{ id:86, cat:'case', title:'老旧小区加装电梯——最难的事怎么成？', desc:'三层楼高的民意协调术，28户居民的共识之路。', duration:40, level:'intermediate', author:'住建局 · 社区科', views:4560 },
{ id:87, cat:'case', title:'"板凳课堂"里的基层治理智慧', desc:'村头大树下开"讲堂"，把党的政策送到群众心坎上。', duration:30, level:'beginner', author:'宣传部 · 基层调研', views:2980 },
{ id:88, cat:'case', title:'返乡青年创办合作社带动村民致富', desc:'一个85后返乡创业者的产业扶贫之路与集体经济发展。', duration:44, level:'intermediate', author:'农业农村局', views:3670 },
{ id:89, cat:'case', title:'"红黑榜"制度——积分制治理的生动实践', desc:'用一面红黑榜激发村民参与环境治理的内生动力。', duration:36, level:'beginner', author:'文明办 · 推广组', views:2870 },
];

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
