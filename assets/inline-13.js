/* vc-touch-delegate */
(function(){
 function go(a){
  var m=(a.getAttribute('onclick')||'').match(/crsScrollToCourse\('(\w+)',(\d+)\)/);
  if(!m) return false;
  try{ crsScrollToCourse(m[1], parseInt(m[2],10)); }catch(e){}
  try{ var p=a.closest('.leaflet-popup'); var x=p&&p.querySelector('.leaflet-popup-close-button'); if(x) x.click(); }catch(e){}
  return true;
 }
 document.addEventListener('touchend', function(e){
  var a=e.target.closest && e.target.closest('.leaflet-popup-content a');
  if(a && go(a)){ e.preventDefault(); e.stopPropagation(); }
 }, {passive:false, capture:true});
})();
