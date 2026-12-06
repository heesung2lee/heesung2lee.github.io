
(function(){
 var bar=document.querySelector('#mainNav .nav-mid'); if(!bar) return;
 function sync(page){ var cs=bar.querySelectorAll('.sec-chip'); for(var i=0;i<cs.length;i++){ cs[i].classList.toggle('act', cs[i].dataset.page===page); } }
 window.__secNavSync=sync;

 function jump(key){
 /* 다른 문서에 있는 섹션이면 실제 페이지로 이동 */
 try{
 if(key==='home' && (window.__DEFAULT_PAGE || !document.getElementById('pg-home'))){ location.href='/'; return; }
   if(key==='courses' && !document.getElementById('pg-courses')){ location.href='/courses/'; return; }
   if(key==='gallery' && !document.getElementById('pg-gallery')){ location.href='/'; return; }
  }catch(e){}
  var now=Date.now();
  if(window.__lastSecJump && now-window.__lastSecJump < 400) return;
  window.__lastSecJump=now;
  var map={about:'home-about',courses:'home-crs-preview',gallery:'gallery-showcase'};
  var go=function(){
   if(key==='home'){ window.scrollTo({top:0,behavior:'smooth'}); return; }
   var el=document.getElementById(map[key]);
   if(!el) return;
   var off=56;
   window.scrollTo({top:Math.max(0, el.getBoundingClientRect().top+window.scrollY-off), behavior:'smooth'});
  };
  /* 코스(별도 문서)에서는 다른 섹션을 내부 전환하지 않고 실제 URL 로 이동 */
  if(window.__DEFAULT_PAGE === 'courses'){
   if(key==='home'){ location.href='/'; return; }
   if(key==='about'){ location.href='/?go=about'; return; }
   if(key==='gallery'){ location.href='/?go=gallery'; return; }
   if(key==='contact'){ location.href='/?go=contact'; return; }
  }

  if(key==='contact'){ nav(key); return; }
  /* 이미 코스 페이지라면 홈으로 되돌리지 말고 코스 화면 상단으로 */
  if(key==='courses' && document.getElementById('pg-courses')){ window.scrollTo({top:0,behavior:'smooth'}); sync(key); return; }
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
 try{ if(typeof nav==='function'){ nav('planner'); window.ensurePlannerFrame(); return; } }catch(e){}
 window.location.href='/planner.html';
};

 bar.addEventListener('touchend', function(e){
  var t=e.target, chip=t && t.closest ? t.closest('.sec-chip') : null;
  if(!chip) return;
  e.preventDefault();
  if(chip.dataset.page==='planner'){ window.goPlanner(); return; }
  jump(chip.dataset.page);
 }, {passive:false});
 bar.addEventListener('touchstart', function(){ window.__lastSecJump=0; }, {passive:true});

 var SPY=[['home','pg-home'],['about','home-about'],['courses','home-crs-preview'],['gallery','gallery-showcase']];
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
