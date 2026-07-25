/* =============================================================
   基层智治学习专栏 — 应用主逻辑
   ============================================================= */
(function () {
  'use strict';

  /* ---------- 工具函数 ---------- */
  function $(s)        { return document.querySelector(s); }
  function $$(s)       { return document.querySelectorAll(s); }
  function filterCat(arr, cat) {
    var r = [];
    for (var i = 0; i < arr.length; i++) if (arr[i].cat === cat) r.push(arr[i]);
    return r;
  }
  function esc(t)       { var d=document.createElement('div'); d.textContent=t; return d.innerHTML; }

  /* ===================== 渲染函数 ===================== */

  /** 生成单张视频卡片 HTML */
  function cardHTML(c) {
    var grad     = GRADIENTS[c.cat] || 'linear-gradient(135deg,#999,#bbb)';
    var catName  = CATEGORIES[c.cat] ? CATEGORIES[c.cat].name : c.cat;
    var catColor = CATEGORIES[c.cat] ? CATEGORIES[c.cat].color : '#999';
    var levelMap = { beginner:'入门级', intermediate:'进阶级', advanced:'高级' };
    var levelCls = { beginner:'level-beginner', intermediate:'level-intermediate', advanced:'level-advanced' };
    var faved    = APP.favorites.indexOf(c.id) >= 0;

    /* 学习进度条 */
    var pct = 0;
    if (APP.completed.indexOf(c.id) >= 0) { pct = 100; }
    else if (APP.progress[c.id]) { pct = Math.min(100, Math.round(APP.progress[c.id] / c.duration * 100)); }

    return (
      '<div class="video-card" data-id="' + c.id + '">' +
        '<div class="card-thumb" style="background:' + grad + '">' +
          '<span class="card-duration">' + c.duration + 'min</span>' +
          '<button class="card-fav' + (faved ? ' faved' : '') + '" data-fav="' + c.id + '" title="收藏">' + (faved ? '&#10084;&#65039;' : '&#10084;') + '</button>' +
        '</div>' +
        '<div class="card-progress-bar"><div class="card-progress-fill" style="width:' + pct + '%;background:' + (pct >= 100 ? '#27ae60' : 'linear-gradient(90deg,var(--primary),var(--gold))') + '"></div></div>' +
        '<div class="card-body">' +
          '<span class="card-cat-tag" style="background:' + catColor + '">' + catName + '</span>' +
          '<div class="card-title">' + esc(c.title) + '</div>' +
          '<div class="card-desc">' + esc(c.desc) + '</div>' +
          '<div class="card-footer">' +
            '<span>' + esc(c.author || '—') + '</span>' +
            '<span class="card-level ' + levelCls[c.level] + '">' + levelMap[c.level] + '</span>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  /** 渲染全部区域 */
  function renderAll() {
    var hotGrid     = $('#hotGrid');
    var riskGrid    = $('#riskGrid');
    var laomaGrid   = $('#laomaGrid');
    var serviceGrid = $('#serviceGrid');
    var businessGrid= $('#businessGrid');
    var partyGrid   = $('#partyGrid');
    var platformGrid= $('#platformGrid');
    var digitalGrid = $('#digitalGrid');
    var allGrid     = $('#allGrid');
    var favGrid     = $('#favGrid');

    /* 热门课程（按 views 降序取前 6） */
    var hot = COURSES.slice().sort(function(a,b){ return b.views - a.views; }).slice(0,6);
    hotGrid.innerHTML = hot.map(function(c,i){
      var colors = ['#c0392b','#e67e22','#f1c40f','#27ae60','#2980b9','#8e44ad'];
      return '<div class="hot-item" data-id="' + c.id + '">' +
        '<span class="hot-rank" style="background:' + (i<3?colors[i]:'#dfe6e9') + '">' + (i+1) + '</span>' +
        '<span class="hot-name">' + esc(c.title) + '</span>' +
        '<span class="hot-views">' + c.views.toLocaleString() + '次学习</span>' +
      '</div>';
    }).join('');

    /* 各分类区域 */
    riskGrid.innerHTML   = filterCat(COURSES,'risk').slice(0,4).map(cardHTML).join('');
    laomaGrid.innerHTML  = filterCat(COURSES,'laoma').slice(0,4).map(cardHTML).join('');
    serviceGrid.innerHTML= filterCat(COURSES,'service').slice(0,3).map(cardHTML).join('');
    businessGrid.innerHTML= filterCat(COURSES,'business').slice(0,3).map(cardHTML).join('');
    partyGrid.innerHTML  = filterCat(COURSES,'party').slice(0,4).map(cardHTML).join('');
    platformGrid.innerHTML = filterCat(COURSES,'platform').map(cardHTML).join('');
    digitalGrid.innerHTML= filterCat(COURSES,'digital').map(cardHTML).join('');

    /* 全部课程（含筛选） */
    var pool = APP.levelFilter === 'all' ? COURSES : COURSES.filter(function(c){ return c.level === APP.levelFilter; });
    if (APP.catFilter !== 'all') pool = pool.filter(function(c){ return c.cat === APP.catFilter; });
    allGrid.innerHTML = pool.map(cardHTML).join('');
    $('#courseCount').textContent = '共 ' + pool.length + ' 门课程';

    /* 收藏 */
    var favCourses = COURSES.filter(function(c){ return APP.favorites.indexOf(c.id) >= 0; });
    if (favGrid) favGrid.innerHTML = favCourses.length ? favCourses.map(cardHTML).join('') : '';
    var favEmpty = $('#favEmpty');
    if (favEmpty) favEmpty.style.display = favCourses.length ? 'none' : 'block';

    /* 页脚统计 */
    $('#statCourses').textContent = COURSES.length;
    var totalMin = 0; for (var j=0;j<COURSES.length;j++) totalMin += COURSES[j].duration;
    $('#statHours').textContent = (totalMin/60).toFixed(1);

    /* 学习概览 */
    renderOverview();
    /* 每周挑战 */
    renderChallenge();
    /* 进度页 */
    if ($('#progressGrid')) renderProgressPage();
  }

  /** 渲染学习概览卡片 */
  function renderOverview() {
    var completed = APP.completed.length;
    $('#ovCompletedNum').textContent = completed;
    var mins = 0; for (var k in APP.progress) mins += APP.progress[k];
    $('#ovTotalMinNum').textContent = mins + 'min';

    /* 上周完成数 */
    $('#ovWeekNum').textContent = APP.weekCompleted + '/5';
    $('#ovWeekBar').style.width = Math.min(100, (APP.weekCompleted/5)*100) + '%';

    /* 继续上一课 */
    var lastId = APP.lastVideo;
    if (lastId && COURSES.find(function(c){ return c.id === lastId; })) {
      var lastCourse = COURSES.find(function(c){ return c.id === lastId; });
      $('#ovContinueName').textContent = lastCourse.title.length > 10 ? lastCourse.title.substring(0,10)+'...' : lastCourse.title;
    } else {
      $('#ovContinueName').textContent = '开始学习';
    }
  }

  /** 渲染每周挑战 */
  function renderChallenge() {
    var challenge = { title:'夯实理论基础，提升服务群众能力', desc:'本周完成风险防控或老马带小马栏目任意 5 节课，即可获得"理论学习标兵"徽章！', tags:['风险防控','老马带小马'] };
    $('#challengeTitle').textContent  = '本期主题：' + challenge.title;
    $('#challengeDesc').textContent   = challenge.desc;

    /* 计算已完成数 */
    var completedCount = APP.completed.length;
    var pct = Math.min(100, (completedCount / 5) * 100);
    $('#cpPct').textContent     = Math.round(pct) + '%';
    $('#cpBarFill').style.width = pct + '%';
    $('#cpDetail').textContent  = '完成 ' + completedCount + '/5 节课';

    var tagsHTML = '';
    for (var t=0; t<challenge.tags.length; t++) {
      tagsHTML += '<span class="ch-ttag">' + challenge.tags[t] + '</span>';
    }
    $('#challengeTags').innerHTML = tagsHTML;
  }

  /** 渲染学习进度页 */
  function renderProgressPage() {
    var grid = $('#progressGrid');
    if (!grid) return;
    var keys = ['risk','laoma','service','business','party','platform','digital'];
    var html = '';
    for (var i=0; i<keys.length; i++) {
      var key = keys[i];
      var cat = CATEGORIES[key];
      var total = filterCat(COURSES, key).length;
      var done  = 0;
      for (var j=0; j<COURSES.length; j++) {
        if (COURSES[j].cat === key && APP.completed.indexOf(COURSES[j].id) >= 0) done++;
      }
      var pct = total ? Math.round(done/total*100) : 0;
      html += '<div class="pgr-card">' +
        '<div class="pgr-cat-tag" style="background:' + cat.color + '">' + (cat.name.length > 2 ? cat.name.substring(0,2) : cat.name) + '</div>' +
        '<div class="pgr-info"><h4>' + cat.name + '</h4><p>共 ' + total + ' 节课，已完成 ' + done + ' 节</p>' +
          '<div class="pgr-bar"><div class="pgr-fill" style="width:' + pct + '%;background:' + cat.color + '"></div></div></div>' +
        '<div class="pgr-pct">' + pct + '%</div></div>';
    }
    grid.innerHTML = html;
  }

  /* ===================== 视图切换 ===================== */
  function switchView(view) {
    APP.view = view;
    $$('.view').forEach(function(v){ v.classList.remove('active'); });
    var map = { home:'homeView', all:'allView', favorite:'favView', plan:'planView', progress:'progressView' };
    $(map[view]).classList.add('active');

    /* 导航按钮高亮 */
    $$('.nav-btn').forEach(function(b){
      b.classList.toggle('active', b.getAttribute('data-view') === view);
    });

    if (view === 'plan') renderPlanChecks();
    renderAll();
  }

  /** 分类筛选 */
  function filterByCatNav(cat) {
    APP.catFilter = cat;
    $$('.cat-item').forEach(function(i){ i.classList.toggle('active', i.getAttribute('data-cat') === cat); });
    /* 同步全部课程视图的栏目筛选 */
    $$('.diff-btn[data-levcat]').forEach(function(b){
      b.classList.toggle('active', b.getAttribute('data-levcat') === cat);
    });
    switchView('all');
  }

  /* ===================== 搜索 ===================== */
  function doSearch(q) {
    var resEl = $('#searchResults');
    q = q.trim().toLowerCase();
    if (!q) { resEl.classList.remove('show'); return; }

    var hits = [];
    for (var i=0; i<COURSES.length; i++) {
      if (COURSES[i].title.toLowerCase().indexOf(q)>=0 || COURSES[i].desc.toLowerCase().indexOf(q)>=0) hits.push(COURSES[i]);
    }
    hits = hits.slice(0,8);

    if (!hits.length) {
      resEl.innerHTML = '<div style="padding:16px;color:#999">未找到相关课程</div>';
    } else {
      resEl.innerHTML = hits.map(function(c){
        var col = CATEGORIES[c.cat].color;
        return '<div class="sr-item" data-id="' + c.id + '">' +
          '<span class="sr-cat" style="background:'+col+'">'+CATEGORIES[c.cat].name+'</span>' +
          '<div><b>'+esc(c.title)+'</b><br><small style="color:#999">'+c.author+' · '+c.duration+'min</small></div></div>';
      }).join('');
    }
    resEl.classList.add('show');
  }

  /* ===================== 视频弹窗 ===================== */
  function openVideo(id) {
    var c = null;
    for (var i=0;i<COURSES.length;i++){ if(COURSES[i].id===id){c=COURSES[i];break;} }
    if (!c) return;

    APP.lastVideo = id;
    localStorage.setItem('gl_last', id);

    $('#modalTitle').textContent = c.title;
    updateFavBtn();
    updateCompleteBtn();

    var levelMap = { beginner:'入门级', intermediate:'进阶级', advanced:'高级' };
    $('#modalMeta').innerHTML =
      '<div class="meta-row"><span class="meta-label">栏目：</span>' + CATEGORIES[c.cat].name + '</div>' +
      '<div class="meta-row"><span class="meta-label">讲师：</span>' + esc(c.author||'—') + '</div>' +
      '<div class="meta-row"><span class="meta-label">时长：</span>' + c.duration + ' 分钟</div>' +
      '<div class="meta-row"><span class="meta-label">难度：</span>' + levelMap[c.level] + '</div>' +
      '<div class="meta-row"><span class="meta-label">简介：</span>' + esc(c.desc) + '</div>';

    /* 下一课 */
    var nextId = null;
    for (var p=0;p<COURSES.length;p++){
      if(COURSES[p].id > c.id){ nextId=COURSES[p].id; break; }
    }
    $('#modalNextBtn').setAttribute('data-next', nextId||'');

    $('#videoModal').classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeVideo() {
    $('#videoModal').classList.remove('show');
    document.body.style.overflow = '';
  }

  function updateFavBtn() {
    var c = COURSES.find(function(x){ return x.id === APP.lastVideo; });
    if (!c) return;
    var faved = APP.favorites.indexOf(c.id) >= 0;
    $('#modalFavBtn').innerHTML = faved ? '&#10084;&#65039; 已收藏' : '&#10084; 收藏';
    $('#modalFavBtn').classList.toggle('faved', faved);
  }

  function updateCompleteBtn() {
    var c = COURSES.find(function(x){ return x.id === APP.lastVideo; });
    if (!c) return;
    var done = APP.completed.indexOf(c.id) >= 0;
    $('#modalCompleteBtn').innerHTML = done ? '&#10003; 已完成' : '&#9998; 标记完成';
    $('#modalCompleteBtn').classList.toggle('done', done);
  }

  function toggleFav(id) {
    var idx = APP.favorites.indexOf(id);
    if (idx >= 0) APP.favorites.splice(idx,1); else APP.favorites.push(id);
    localStorage.setItem('gl_favs', JSON.stringify(APP.favorites));

    /* 更新所有卡片 */
    $$('.card-fav').forEach(function(btn){
      var bid = parseInt(btn.getAttribute('data-fav'),10);
      if (bid === id) {
        var faved = APP.favorites.indexOf(bid)>=0;
        btn.classList.toggle('faved', faved);
        btn.innerHTML = faved ? '&#10084;&#65039;' : '&#10084;';
      }
    });

    /* 更新进度 */
    renderAll();
    updateFavBtn();
  }

  function toggleComplete(id) {
    var idx = APP.completed.indexOf(id);
    if (idx >= 0) {
      APP.completed.splice(idx,1);
      if (APP.progress[id]) delete APP.progress[id];
    } else {
      APP.completed.push(id);
      APP.weekCompleted++;
      localStorage.setItem('gl_week', APP.weekCompleted);
    }
    localStorage.setItem('gl_done', JSON.stringify(APP.completed));
    localStorage.setItem('gl_prog', JSON.stringify(APP.progress));

    updateCompleteBtn();
    renderAll();
  }

  /* ===================== 学习计划 ===================== */
  function renderPlanChecks() {
    var catOrder = CAT_ORDER;
    var html = '';
    for (var i=0;i<catOrder.length;i++){
      var key = catOrder[i];
      var checked = true; /* 默认全选 */
      html += '<div class="plan-check-item'+(checked?' checked':'')+'" data-cat="'+key+'">' +
        '<span class="plan-check-dot"></span>'+CATEGORIES[key].name+'</div>';
    }
    $('#planChecks').innerHTML = html;
  }

  function generatePlan() {
    var checks = $$('.plan-check-item.checked');
    if (!checks.length) { alert('请先选择至少一个学习栏目'); return; }

    var selectedCats = [];
    for (var i=0;i<checks.length;i++) selectedCats.push(checks[i].getAttribute('data-cat'));

    /* 收集对应课程 */
    var selCourses = [];
    for (var j=0;j<COURSES.length;j++){
      if(selectedCats.indexOf(COURSES[j].cat)>=0) selCourses.push(COURSES[j]);
    }
    /* 打乱并取前21门（14天） */
    selCourses.sort(function(){ return Math.random()-0.5; });

    var speed = parseInt($('#planSpeed').value,10);
    var perDay = Math.max(1, Math.floor(speed/35));
    var html = '<h4 style="margin-bottom:12px;font-size:16px;">&#128203; 为您定制的 <b>14天</b> 学习计划（每日约'+speed+'分钟）</h4>';

    for (var d=0;d<14;d++){
      var chunk = [];
      for(var s=d*perDay;s<(d+1)*perDay && s<selCourses.length;s++) chunk.push(selCourses[s]);
      if(!chunk.length) break;
      html += '<div class="plan-day">' +
        '<span class="plan-day-num">第'+(d+1)+'天</span>' +
        '<div>';
      for(var ch=0;ch<chunk.length;ch++){
        var course = chunk[ch];
        html += '<div><b>'+CATEGORIES[course.cat].name+'</b>：'+esc(course.title)+'（'+course.duration+'min）</div>';
      }
      html += '</div></div>';
    }
    $('#planResult').innerHTML = html;
  }

  /* ===================== 轮播图 ===================== */
  function initBanner() {
    var slides = $('#bannerSlides');
    var dotsEl = $('#bannerDots');
    var count  = $$('.banner-slide').length;

    for(var d=0;d<count;d++){
      var dot = document.createElement('button');
      dot.className = 'banner-dot' + (d===0?' active':'');
      dot.setAttribute('data-idx', d);
      dotsEl.appendChild(dot);
    }

    function showSlide(idx){
      slides.style.transform = 'translateX(-'+(idx*100)+'%)';
      $$('.banner-dot').forEach(function(b,i){ b.classList.toggle('active',i===idx); });
    }

    var autoIdx = 0;
    setInterval(function(){ showSlide((autoIdx=(autoIdx+1)%count)); },5000);

    dotsEl.addEventListener('click', function(e){
      var dot = e.target.closest('.banner-dot');
      if(!dot) return;
      showSlide(parseInt(dot.getAttribute('data-idx'),10));
    });

    $$('.banner-btn').forEach(function(btn){
      btn.addEventListener('click',function(){
        filterByCatNav(btn.getAttribute('data-cat'));
      });
    });
  }

  /* ===================== 事件绑定 ===================== */
  function bindEvents() {
    /* 导航按钮 */
    $$('.nav-btn').forEach(function(btn){
      btn.addEventListener('click',function(){ switchView(btn.getAttribute('data-view')); });
    });

    /* 分类导航 */
    $$('.cat-item').forEach(function(item){
      item.addEventListener('click',function(){ filterByCatNav(item.getAttribute('data-cat')); });
    });

    /* "更多"链接 */
    $$('.more-link').forEach(function(link){
      link.addEventListener('click',function(e){
        e.preventDefault();
        var view = link.getAttribute('data-view');
        var filter = link.getAttribute('data-filter');
        switchView(view);
        if (filter) APP.catFilter = filter;
        $$('.cat-item').forEach(function(i){ i.classList.toggle('active',i.getAttribute('data-cat')===filter); });
        renderAll();
      });
    });

    /* 难度筛选 */
    $$('.diff-btn[data-level]').forEach(function(btn){
      btn.addEventListener('click',function(){
        APP.levelFilter = btn.getAttribute('data-level');
        $$('.diff-btn[data-level]').forEach(function(b){ b.classList.toggle('active',b.getAttribute('data-level')===APP.levelFilter); });
        renderAll();
      });
    });

    /* 栏目筛选（全部课程页） */
    $$('.diff-btn[data-levcat]').forEach(function(btn){
      btn.addEventListener('click',function(){
        APP.catFilter = btn.getAttribute('data-levcat');
        $$('.cat-item').forEach(function(i){ i.classList.toggle('active',i.getAttribute('data-cat')===APP.catFilter); });
        renderAll();
      });
    });

    /* 通用点击：卡片/收藏/搜索结果/学习计划 */
    document.addEventListener('click', function(e) {
      var favBtn = e.target.closest('[data-fav]');
      if(favBtn){ e.stopPropagation(); toggleFav(parseInt(favBtn.getAttribute('data-fav'),10)); return; }

      var card = e.target.closest('.video-card');
      if(card && !favBtn) { openVideo(parseInt(card.getAttribute('data-id'),10)); return; }

      var planCheck = e.target.closest('.plan-check-item');
      if(planCheck){
        var key = planCheck.getAttribute('data-cat');
        planCheck.classList.toggle('checked');
        return;
      }

      var srItem = e.target.closest('.sr-item');
      if(srItem){ openVideo(parseInt(srItem.getAttribute('data-id'),10)); $('#searchResults').classList.remove('show'); $('#searchInput').value=''; return; }

      /* 热门卡片 */
      var hotItem = e.target.closest('.hot-item');
      if(hotItem && !e.target.closest('.card-fav')){ openVideo(parseInt(hotItem.getAttribute('data-id'),10)); return; }
    });

    /* 搜索 */
    var searchTimer = null;
    $('#searchInput').addEventListener('input', function(){
      clearTimeout(searchTimer);
      var self = this;
      searchTimer = setTimeout(function(){ doSearch(self.value); },200);
    });
    document.addEventListener('click',function(e){ if(!e.target.closest('.search-box')) $('#searchResults').classList.remove('show'); });

    /* 弹窗 */
    $('#modalClose').addEventListener('click', closeVideo);
    $('#videoModal').addEventListener('click', function(e){ if(e.target===this) closeVideo(); });
    $('#modalFavBtn').addEventListener('click',function(){ toggleFav(APP.lastVideo); });
    $('#modalCompleteBtn').addEventListener('click',function(){ toggleComplete(APP.lastVideo); });
    $('#modalNextBtn').addEventListener('click',function(){
      var next = parseInt(this.getAttribute('data-next'),10);
      if(next) openVideo(next);
    });

    /* 学习计划 */
    $('#planGenerate').addEventListener('click', generatePlan);
    document.addEventListener('keydown', function(e){ if(e.key==='Escape') closeVideo(); });

    /* 概览"继续"按钮 */
    if($('#ovContinueBtn')){
      $('#ovContinueBtn').addEventListener('click',function(){
        var lastId = APP.lastVideo;
        if(lastId && COURSES.find(function(c){return c.id===lastId;})) openVideo(lastId);
      });
    }
  }

  /* ===================== 初始化 ===================== */
  function init() {
    initBanner();
    bindEvents();
    renderAll();
  }

  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();

})();
