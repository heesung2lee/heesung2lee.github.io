
(function(){
 var bar=document.querySelector('#mainNav .nav-mid'); if(!bar) return;
 function sync(page){ var cs=bar.querySelectorAll('.sec-chip'); for(var i=0;i<cs.length;i++){ cs[i].classList.toggle('act', cs[i].dataset.page===page); } }
 window.__secNavSync=sync;
 /* 내부 경로만 이동 (외부 URL 주입 차단) */
 function goPath(p){ try{ if(typeof p==='string' && p.charAt(0)==='/' && p.charAt(1)!=='/') location.assign(p); }catch{} }

 function jump(key){
 /* 다른 문서에 있는 섹션이면 실제 페이지로 이동 */
 try{
 /* EN 페이지: 코스는 전용 페이지로 이동 (숨김 #pg-courses 때문에 무반응이던 문제, 2026-12-12 QA) */
 if(key==='courses' && /^\/en(\/|$)/.test(location.pathname)){ goPath('/courses/'); return; }
 if(key==='home' && (window.__DEFAULT_PAGE || !document.getElementById('pg-home'))){ goPath('/'); return; }
   if(key==='courses' && !document.getElementById('pg-courses')){ goPath('/courses/'); return; }
   if(key==='gallery' && !document.getElementById('pg-gallery')){ goPath('/'); return; }
  }catch{}
  var now=Date.now();
  if(window.__lastSecJump && now-window.__lastSecJump < 400) return;
  window.__lastSecJump=now;
  var map={about:'local',courses:'courses',gallery:'gallery'};
  var go=function(){
   if(key==='home'){ window.scrollTo({top:0,behavior:'smooth'}); return; }
   var el=document.getElementById(map[key]);
   if(!el) return;
   var off=56;
   window.scrollTo({top:Math.max(0, el.getBoundingClientRect().top+window.scrollY-off), behavior:'smooth'});
  };
  /* 코스(별도 문서)에서는 다른 섹션을 내부 전환하지 않고 실제 URL 로 이동 */
  if(window.__DEFAULT_PAGE === 'courses'){
   if(key==='home'){ goPath('/'); return; }
   if(key==='about'){ goPath('/?go=about'); return; }
   if(key==='gallery'){ goPath('/?go=gallery'); return; }
   if(key==='contact'){ goPath('/?go=contact'); return; }
  }

  if(key==='contact'){ nav(key); return; }
  /* 이미 코스 페이지라면 홈으로 되돌리지 말고 코스 화면 상단으로 */
  /* 이미 코스 페이지면 아무 것도 하지 않음 (튀는 현상 방지) */
  if(key==='courses' && document.getElementById('pg-courses')){ sync(key); return; }
  /* 코스 페이지에서 다른 섹션을 누르면 홈으로 이동해야 함 (아래 분기 유지) */
  if(typeof curPage!=='undefined' && curPage!=='home'){ nav('home'); setTimeout(go,120); }
  else { go(); }
  sync(key);
 }
 window.secJump=jump;
 window.ensurePlannerFrame=function(){
 var f=document.getElementById('plannerFrame'); if(!f) return;
 var want='/planner.html?embed=1&lang='+encodeURIComponent(typeof curLang!=='undefined'?curLang:'ko');
 if(f.getAttribute('src')!==want) f.setAttribute('src', want);
};
window.goPlanner=function(){
 try{ if(typeof nav==='function'){ nav('planner'); window.ensurePlannerFrame(); return; } }catch{}
 goPath('/planner.html');
};

 bar.addEventListener('touchend', function(e){
  var t=e.target, chip=t && t.closest ? t.closest('.sec-chip') : null;
  if(!chip) return;
  e.preventDefault();
  if(chip.dataset.page==='planner'){ window.goPlanner(); return; }
  jump(chip.dataset.page);
 }, {passive:false});
 bar.addEventListener('touchstart', function(){ window.__lastSecJump=0; }, {passive:true});

 var SPY=[['home','pg-home'],['about','local'],['courses','courses'],['gallery','gallery']];
 var tick=false;
 window.addEventListener('scroll', function(){
  if(tick) return; tick=true;
  requestAnimationFrame(function(){
   tick=false;
   if(typeof curPage!=='undefined' && curPage!=='home'){ return; }
   if(typeof curPage!=='undefined' && curPage!=='home') return;
   var mid=window.innerHeight*0.35, cur='home';
   for(var i=0;i<SPY.length;i++){
    var el=document.getElementById(SPY[i][1]);
    if(!el) continue;
    if(el.getBoundingClientRect().top<=mid) cur=SPY[i][0];
   }
   sync(cur);
  });
 }, {passive:true});
 sync(typeof curPage!=='undefined'?curPage:'home');
})();

/* 2027-01-01: 내비 — 아래로 스크롤하면 숨김, 위로 올리면 등장 + 스크롤 진행 바 */
(function(){
 var navEl=document.getElementById('mainNav'); if(!navEl) return;
 var bar=document.querySelector('.scroll-progress');
 var last=window.scrollY||0, ticking=false;
 window.addEventListener('scroll', function(){
  if(ticking) return; ticking=true;
  requestAnimationFrame(function(){
   ticking=false;
   var y=window.scrollY||0;
   if(bar){ var max=document.documentElement.scrollHeight-window.innerHeight; bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')'; }
   if(y<80){ navEl.classList.remove('nav-hide'); last=y; return; }
   if(y>last+6) navEl.classList.add('nav-hide');
   else if(y<last-6) navEl.classList.remove('nav-hide');
   last=y;
  });
 }, {passive:true});
})();
/* 2027-01-01: reveal on scroll (tv3 섹션) */
(function(){
 if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 var els=document.querySelectorAll('.tv3 .sechead, .tv3 .pcard, .tv3 .set, .tv3 .step, .tv3 .ccard');
 if(!els.length) return;
 for(var i=0;i<els.length;i++){ els[i].classList.add('reveal'); els[i].style.transitionDelay=(Math.min(i%6,5)*100)+'ms'; }
 if(!('IntersectionObserver' in window)){ for(var j=0;j<els.length;j++) els[j].classList.add('in'); return; }
 var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px', threshold:0.05});
 for(var k=0;k<els.length;k++) io.observe(els[k]);
})();
