
(function(){
 document.addEventListener('touchstart', function(e){
  if(e.target.closest && e.target.closest('.leaflet-control-zoom')) e.preventDefault();
 }, {passive:false});
 document.addEventListener('click', function(e){
  var a=e.target.closest && e.target.closest('.leaflet-popup-content a');
  if(!a) return;
  e.preventDefault(); e.stopPropagation();
  var m=(a.getAttribute('onclick')||'').match(/crsScrollToCourse\('(\w+)',(\d+)\)/);
  if(m){ try{ crsScrollToCourse(m[1], parseInt(m[2],10)); }catch(_){} try{ a.closest('.leaflet-popup').querySelector('.leaflet-popup-close-button').click(); }catch(_){} }
 }, true);
})();
