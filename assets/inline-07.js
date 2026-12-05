
(function(){
 /* 과거 해시(#contact 등)로 첫 진입 시 문의페이지에 갇히는 문제 방지:
    로드 시 해시는 무시하고 홈으로, 해시 변경(사용자가 링크 클릭)에만 반응 */
 try{ if(location.hash) history.replaceState(null,'',location.pathname+location.search); }catch(e){}
 window.addEventListener('hashchange', function(){
  var h=(location.hash||'').replace('#','');
  if(!h) return;
  var map={about:'home-about',courses:'home-crs-preview',gallery:'gallery-showcase'};
  if(h==='contact'||h==='pricing'){ try{ nav(h); }catch(e){} return; }
  if(!(h in map)) return;
  if(typeof nav==='function'){ try{ nav('home'); }catch(e){} }
  var el=map[h]?document.getElementById(map[h]):null;
  if(el){ var y=el.getBoundingClientRect().top+window.scrollY-56; window.scrollTo({top:y,behavior:'smooth'}); }
 });
})();
