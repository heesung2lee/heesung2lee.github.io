
(function(){
 document.addEventListener('click', function(e){
  var a=e.target.closest && e.target.closest('.leaflet-control-zoom a');
  if(a){ e.preventDefault(); }
 }, true);
 document.addEventListener('mousedown', function(e){
  var a=e.target.closest && e.target.closest('.leaflet-control-zoom a');
  if(a) e.preventDefault();
 }, true);
})();

/* zoom-anchor-jump: href="#" 제거 → 모바일 탭 시 페이지 최상단 튕김 방지 (2026-12-18) */
(function(){
 function strip(){
  document.querySelectorAll('.leaflet-control-zoom a[href="#"]').forEach(function(a){
   a.removeAttribute('href'); a.setAttribute('tabindex','0'); a.setAttribute('role','button');
  });
 }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', strip); else strip();
 setTimeout(strip, 500); setTimeout(strip, 1500);
 document.addEventListener('keydown', function(e){
  if((e.key==='Enter'||e.key===' ') && e.target.closest && e.target.closest('.leaflet-control-zoom a')){ e.preventDefault(); e.target.click(); }
 });
})();
