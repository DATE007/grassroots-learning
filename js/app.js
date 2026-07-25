/* =============================================================
   基层智治学习专栏 — 应用主逻辑
   五大核心栏目：应急处突、群众工作·老马带小马、数字化履职、科学决策、改革攻坚
   每个一级栏目下显示二级子栏目和课程
   ============================================================= */
(function () {
  'use strict';

  function $(s) { return document.querySelector(s); }
  function $$(s) { return document.querySelectorAll(s); }
  function filterCat(arr, cat) {
    var r = [];
    for (var i = 0; i < arr.length; i++) if (arr[i].cat === cat) r.push(arr[i]);
    return r;
  }
  function esc(t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

  /** 生成视频卡片 HTML */
  function cardHTML(c) {
    var grad     = GRADIENTS[c.cat] || 'linear-gradient(135deg,#999,#bbb)';
    var catName  = CATEGORIES[c.cat] ? CATEGORIES[c.cat].name : c.cat;
    var catColor = CATEGORIES[c.cat] ? CATEGORIES[c.cat].color : '#999';
    var levelMap = { beginner:'入门级', intermediate:'进阶级', advanced:'高级' };
    var levelCls = { beginner:'level-beginner', intermediate:'level-intermediate', advanced:'level-advanced' };
    var faved    = APP.favorites.indexOf(c.id) >= 0;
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
          '<div class="card-footer"><span>' + esc(c.author || '—') + '</span>' +
            '<span class="card-level ' + levelCls[c.level] + '">' + levelMap[c.level] + '</span></div>' +
        '</div></div>'
    );
  }

  /** 渲染子栏目分组（一级栏目下的二级分类） */
  function renderSubCats(catKey, containerId) {
    var container = $('#' + containerId);
    if (!container || !SUBCATE_MAP[catKey]) return;
    var subcats = SUBCATE_MAP[catKey];
    var html = '';
    for (var key in subcats) {
      var subName = subcats[key];
      var subCourses = filterCat(COURSES, catKey).filter(function(c){ return c.subcat === key; });
      if (!subCourses.length) continue;
      html += '<div class="subcategory-block">' +
        '<h3 class="subcategory-title">' + esc(subName) + '</h3>' +
        '<div class="video-grid">' + subCourses.map(cardHTML).join('') + '</div></div>';
    }
    container.innerHTML = html;
  }

  /** 渲染五大栏目概览卡片 */
  function renderCatOverview() {
    var grid = $('#catOverviewGrid');
    if (!grid) return;
    var cats = ['emergency','mass','digital','decision','reform'];
    var iconMap = { emergency:'&#9888;', mass:'&#10070;', digital:'&#128427;', decision:'&#9851;', reform:'&#127942;' };
    var html = '';
    for (var i = 0; i < cats.length; i++) {
      var key = cats[i], cat = CATEGORIES[key], cnt = filterCat(COURSES, key).length;
      html += '<div class="cat-card-ov" style="--cat-color:' + cat.color + '" data-cat="' + key + "'>" +
        '<div class="cat-card-icon">' + iconMap[key] + '</div>' +
        '<div class="cat-card-name" style="color:' + cat.color + '">' + cat.name + '</div>' +
        '<span class="cat-card-count" style="background:' + cat.color + '">' + cnt + ' 门课</span>' +
        '<div class="cat-card-desc">' + cat.desc + '</div></div>';
    }
    grid.innerHTML = html;

    /* 点击跳转到对应栏目 */
    $$('.cat-card-ov').forEach(function (el) {
      el.addEventListener('click', function () {
        var catKey = el.getAttribute('data-cat');
        APP.catFilter = catKey;
        switchView('all');
        $$('.diff-btn[data-levcat]').forEach(function(b){ b.classList.toggle('active',b.getAttribute('data-levcat')===catKey); });
        $$('.cat-item').forEach(function(i){ i.classList.toggle('active',i.getAttribute('data-cat')===catKey); });
      });
    });
  }

  /** 渲染全部区域 */
  function renderAll() {
    var hotGrid    = $('#hotGrid');
    var allGrid    = $('#allGrid');
    var favGrid    = $('#favGrid');

    /* 热门课程 */
    var hot = COURSES.slice().sort(function(a,b){ return b.views - a.views; }).slice(0,6);
    hotGrid.innerHTML = hot.map(function(c,i){
      var colors = ['#c0392b','#e67e22','#f1c40f','#27ae60','#2980b9','#8e44ad'];
      return '<div class="hot-item" data-id="' + c.id + '">' +
        '<span class="hot-rank" style="background:' + (i<3?colors[i]:'#dfe6e9') + '">' + (i+1) + '</span>' +
        '<span class="hot-name">' + esc(c.title) + '</span><span class="hot-views">' + c.views.toLocaleString() + '次学习</span></div>';
    }).join('');

    /* 渲染各一级栏目下的子栏目 */
    renderSubCats('emergency', 'emergencySubCats');
    renderSubCats('mass',      'massSubCats');
    renderSubCats('digital',   'digitalSubCats');
    renderSubCats('decision',  'decisionSubCats');
    renderSubCats('reform',    'reformSubCats');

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

    renderOverview();
    renderChallenge();
    if ($('#progressGrid')) renderProgressPage();
    renderCatOverview();
  }

  /* ===== 学习概览卡片 ===== */
  function renderOverview() {
    $('#ovCompletedNum').textContent = APP.completed.length;
    var mins = 0; for (var k in APP.progress) mins += APP.progress[k];
    $('#ovTotalMinNum').textContent = mins + 'min';
    $('#ovWeekNum').textContent = APP.weekCompleted + '/5';
    $('#ovWeekBar').style.width = Math.min(100, (APP.weekCompleted/5)*100) + '%';
    var lastId = APP.lastVideo;
    if (lastId && COURSES.find(function(c){ return c.id === lastId; })) {
      var lc = COURSES.find(function(c){ return c.id === lastId; });
      $('#ovContinueName').textContent = lc.title.length > 10 ? lc.title.substring(0,10)+'...' : lc.title;
    } else {
      $('#ovContinueName').textContent = '开始学习';
    }
    var btn = $('#ovContinueBtn');
    if(btn){
      btn.onclick = function(){
        var lid = APP.lastVideo;
        if(lid && COURSES.find(function(c){return c.id===lid;})) openVideo(lid);
      };
    }
  }

  /* ===== 每周挑战 ===== */
  function renderChallenge() {
    var challenge = { title:'夯实应急处突能力，提升基层实战本领', desc:'本周完成应急处突栏目任意 5 节课学习，即可获得结业徽章！', tags:['风险识别','应急处置','善后处置'] };
    $('#challengeTitle').textContent  = '本期主题：' + challenge.title;
    $('#challengeDesc').textContent   = challenge.desc;
    var completedCount = APP.completed.length;
    var pct = Math.min(100, (completedCount / 5) * 100);
    $('#cpPct').textContent     = Math.round(pct) + '%';
    $('#cpBarFill').style.width = pct + '%';
    $('#cpDetail').textContent  = '完成 ' + completedCount + '/5 节课';
    var tagsHTML = '';
    for (var t=0; t<challenge.tags.length; t++) tagsHTML += '<span class="ch-ttag">' + challenge.tags[t] + '</span>';
    $('#challengeTags').innerHTML = tagsHTML;
  }

  /* ===== 学习进度页 ===== */
  function renderProgressPage() {
    var grid = $('#progressGrid');
    if (!grid) return;
    var keys = ['emergency','mass','digital','decision','reform'];
    var html = '';
    for (var i=0;i<keys.length;i++){
      var key = keys[i], cat = CATEGORIES[key];
      var total = filterCat(COURSES, key).length;
      var done  = 0;
      for (var j=0;j<COURSES.length;j++) if(COURSES[j].cat===key && APP.completed.indexOf(COURSES[j].id)>=0) done++;
      var pct = total ? Math.round(done/total*100) : 0;
      html += '<div class="pgr-card">' +
        '<div class="pgr-cat-tag" style="background:' + cat.color + '">' + (cat.name.length > 2 ? cat.name.substring(0,2) : cat.name) + '</div>' +
        '<div class="pgr-info"><h4>' + cat.name + '</h4><p>共 ' + total + ' 节课，已完成 ' + done + ' 节</p>' +
          '<div class="pgr-bar"><div class="pgr-fill" style="width:' + pct + '%;background:' + cat.color + '"></div></div></div>' +
        '<div class="pgr-pct">' + pct + '%</div></div>';
    }
    grid.innerHTML = html;
  }

  /* ===== 视图切换 ===== */
  function switchView(view) {
    APP.view = view;
    $$('.view').forEach(function(v){ v.classList.remove('active'); });
    var map = { home:'homeView', all:'allView', favorite:'favView', plan:'planView', progress:'progressView' };
    $(map[view]).classList.add('active');
    $$('.nav-btn').forEach(function(b){ b.classList.toggle('active',b.getAttribute('data-view')===view); });
    if(view==='plan') renderPlanChecks();
    renderAll();
  }

  function filterByCatNav(cat) {
    APP.catFilter = cat;
    $$('.cat-item').forEach(function(i){ i.classList.toggle('active',i.getAttribute('data-cat')===cat); });
    $$('.diff-btn[data-levcat]').forEach(function(b){ b.classList.toggle('active',b.getAttribute('data-levcat')===cat); });
    switchView('all');
  }

  /* ===== 搜索 ===== */
  function doSearch(q) {
    var resEl = $('#searchResults');
    q = q.trim().toLowerCase();
    if(!q){resEl.classList.remove('show');return;}
    var hits = [];
    for(var i=0;i<COURSES.length;i++){
      if(COURSES[i].title.toLowerCase().indexOf(q)>=0||COURSES[i].desc.toLowerCase().indexOf(q)>=0) hits.push(COURSES[i]);
    }
    hits = hits.slice(0,8);
    if(!hits.length){resEl.innerHTML='<div style="padding:16px;color:#999">未找到相关课程</div>';}
    else{
      resEl.innerHTML = hits.map(function(c){
        var col=CATEGORIES[c.cat].color;
        return '<div class="sr-item" data-id="'+c.id+'"><span class="sr-cat" style="background:'+col+'">'+CATEGORIES[c.cat].name+'</span><div><b>'+esc(c.title)+'</b><br><small style="color:#999">'+c.author+' · '+c.duration+'min</small></div></div>';
      }).join('');
    }
    resEl.classList.add('show');
  }

  /* ===== 视频弹窗 ===== */
  function openVideo(id) {
    var c=null; for(var i=0;i<COURSES.length;i++){if(COURSES[i].id===id){c=COURSES[i];break;}}
    if(!c)return;
    APP.lastVideo=id; localStorage.setItem('gl_last',id);
    $('#modalTitle').textContent=c.title; updateFavBtn(); updateCompleteBtn();
    var levelMap={beginner:'入门级',intermediate:'进阶级',advanced:'高级'};
    $('#modalMeta').innerHTML=
      '<div class="meta-row"><span class="meta-label">栏目：</span>'+CATEGORIES[c.cat].name+'</div>'+
      '<div class="meta-row"><span class="meta-label">讲师：</span>'+esc(c.author||'—')+'</div>'+
      '<div class="meta-row"><span class="meta-label">时长：</span>'+c.duration+' 分钟</div>'+
      '<div class="meta-row"><span class="meta-label">难度：</span>'+levelMap[c.level]+'</div>'+
      '<div class="meta-row"><span class="meta-label">简介：</span>'+esc(c.desc)+'</div>';
    var nextId=null; for(var p=0;p<COURSES.length;p++){if(COURSES[p].id>c.id){nextId=COURSES[p].id;break;}}
    $('#modalNextBtn').setAttribute('data-next',nextId||'');
    $('#videoModal').classList.add('show');document.body.style.overflow='hidden';
  }

  function closeVideo(){$('#videoModal').classList.remove('show');document.body.style.overflow='';}
  function updateFavBtn(){var c=COURSES.find(function(x){return x.id===APP.lastVideo;});if(!c)return;var f=APP.favorites.indexOf(c.id)>=0;$('#modalFavBtn').innerHTML=f?'&#10084;&#65039; 已收藏':'&#10084; 收藏';$('#modalFavBtn').classList.toggle('faved',f);}
  function updateCompleteBtn(){var c=COURSES.find(function(x){return x.id===APP.lastVideo;});if(!c)return;var d=APP.completed.indexOf(c.id)>=0;$('#modalCompleteBtn').innerHTML=d?'&#10003; 已完成':'&#9998; 标记完成';$('#modalCompleteBtn').classList.toggle('done',d);}

  function toggleFav(id){
    var idx=APP.favorites.indexOf(id); if(idx>=0)APP.favorites.splice(idx,1);else APP.favorites.push(id);
    localStorage.setItem('gl_favs',JSON.stringify(APP.favorites));
    $$('.card-fav').forEach(function(btn){var bid=parseInt(btn.getAttribute('data-fav'),10);if(bid===id){var f=APP.favorites.indexOf(bid)>=0;btn.classList.toggle('faved',f);btn.innerHTML=f?'&#10084;&#65039;':'&#10084;';}});
    renderAll();updateFavBtn();
  }

  function toggleComplete(id){
    var idx=APP.completed.indexOf(id);
    if(idx>=0){APP.completed.splice(idx,1);if(APP.progress[id])delete APP.progress[id];}
    else{APP.completed.push(id);APP.weekCompleted++;localStorage.setItem('gl_week',APP.weekCompleted);}
    localStorage.setItem('gl_done',JSON.stringify(APP.completed));localStorage.setItem('gl_prog',JSON.stringify(APP.progress));
    updateCompleteBtn();renderAll();
  }

  /* ===== 学习计划 ===== */
  function renderPlanChecks(){
    var html='';
    for(var i=0;i<CAT_ORDER.length;i++){var key=CAT_ORDER[i];html+='<div class="plan-check-item checked" data-cat="'+key+'"><span class="plan-check-dot"></span>'+CATEGORIES[key].name+'</div>';}
    $('#planChecks').innerHTML=html;
  }

  function generatePlan(){
    var checks=$$('.plan-check-item.checked');
    if(!checks.length){alert('请先选择至少一个学习栏目');return;}
    var selectedCats=[];for(var i=0;i<checks.length;i++)selectedCats.push(checks[i].getAttribute('data-cat'));
    var selCourses=[];for(var j=0;j<COURSES.length;j++)if(selectedCats.indexOf(COURSES[j].cat)>=0)selCourses.push(COURSES[j]);
    selCourses.sort(function(){return Math.random()-.5;});
    var speed=parseInt($('#planSpeed').value,10),perDay=Math.max(1,Math.floor(speed/35));
    var html='<h4 style="margin-bottom:12px;font-size:16px;">&#128203; 为您定制的 <b>14天</b> 学习计划（每日约'+speed+'分钟）</h4>';
    for(var d=0;d<14;d++){
      var chunk=[];for(var s=d*perDay;s<(d+1)*perDay&&s<selCourses.length;s++)chunk.push(selCourses[s]);
      if(!chunk.length)break;
      html+='<div class="plan-day"><span class="plan-day-num">第'+(d+1)+'天</span><div>';
      for(var ch=0;ch<chunk.length;ch++){var course=chunk[ch];html+='<div><b>'+CATEGORIES[course.cat].name+'</b>：'+esc(course.title)+'（'+course.duration+'min）</div>';}
      html+='</div></div>';
    }
    $('#planResult').innerHTML=html;
  }

  /* ===== 轮播图 ===== */
  function initBanner(){
    var slides=$('#bannerSlides'),dotsEl=$('#bannerDots'),count=$$('.banner-slide').length;
    for(var d=0;d<count;d++){var dot=document.createElement('button');dot.className='banner-dot'+(d===0?' active':'');dot.setAttribute('data-idx',d);dotsEl.appendChild(dot);}
    function showSlide(idx){slides.style.transform='translateX(-'+(idx*100)+'%)';$$('.banner-dot').forEach(function(b,i){b.classList.toggle('active',i===idx);});}
    var ai=0;setInterval(function(){showSlide((ai=(ai+1)%count));},5000);
    dotsEl.addEventListener('click',function(e){var dot=e.target.closest('.banner-dot');if(!dot)return;showSlide(parseInt(dot.getAttribute('data-idx'),10));});
    $$('.banner-btn').forEach(function(btn){btn.addEventListener('click',function(){filterByCatNav(btn.getAttribute('data-cat'));});});
  }

  /* ===== 事件绑定 ===== */
  function bindEvents(){
    $$('.nav-btn').forEach(function(b){b.addEventListener('click',function(){switchView(b.getAttribute('data-view'));});});
    $$('.cat-item').forEach(function(item){item.addEventListener('click',function(){filterByCatNav(item.getAttribute('data-cat'));});});
    $$('.more-link').forEach(function(link){link.addEventListener('click',function(e){e.preventDefault();var v=link.getAttribute('data-view'),f=link.getAttribute('data-filter');switchView(v);if(f)APP.catFilter=f;$$('.cat-item').forEach(function(i){i.classList.toggle('active',i.getAttribute('data-cat')===f);});renderAll();});});
    $$('.diff-btn[data-level]').forEach(function(btn){btn.addEventListener('click',function(){APP.levelFilter=btn.getAttribute('data-level');$$('.diff-btn[data-level]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-level')===APP.levelFilter);});renderAll();});});
    $$('.diff-btn[data-levcat]').forEach(function(btn){btn.addEventListener('click',function(){APP.catFilter=btn.getAttribute('data-levcat');$$('.cat-item').forEach(function(i){i.classList.toggle('active',i.getAttribute('data-cat')===APP.catFilter);});renderAll();});});
    document.addEventListener('click',function(e){
      var favBtn=e.target.closest('[data-fav]');if(favBtn){e.stopPropagation();toggleFav(parseInt(favBtn.getAttribute('data-fav'),10));return;}
      var card=e.target.closest('.video-card');if(card&&!favBtn){openVideo(parseInt(card.getAttribute('data-id'),10));return;}
      var pc=e.target.closest('.plan-check-item');if(pc){pc.classList.toggle('checked');return;}
      var sr=e.target.closest('.sr-item');if(sr){openVideo(parseInt(sr.getAttribute('data-id'),10));$('#searchResults').classList.remove('show');$('#searchInput').value='';return;}
      var hi=e.target.closest('.hot-item');if(hi&&!e.target.closest('.card-fav')){openVideo(parseInt(hi.getAttribute('data-id'),10));return;}
    });
    var st=null;$('#searchInput').addEventListener('input',function(){clearTimeout(st);var s=this;st=setTimeout(function(){doSearch(s.value);},200);});
    document.addEventListener('click',function(e){if(!e.target.closest('.search-box'))$('#searchResults').classList.remove('show');});
    $('#modalClose').addEventListener('click',closeVideo);
    $('#videoModal').addEventListener('click',function(e){if(e.target===this)closeVideo();});
    $('#modalFavBtn').addEventListener('click',function(){toggleFav(APP.lastVideo);});
    $('#modalCompleteBtn').addEventListener('click',function(){toggleComplete(APP.lastVideo);});
    $('#modalNextBtn').addEventListener('click',function(){var n=parseInt(this.getAttribute('data-next'),10);if(n)openVideo(n);});
    $('#planGenerate').addEventListener('click',generatePlan);
    document.addEventListener('keydown',function(e){if(e.key==='Escape')closeVideo();});
  }

  function init(){initBanner();bindEvents();renderAll();}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
  else init();
})();
