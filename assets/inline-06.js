
(function(){
 function initHomeMap(){
  var el=document.getElementById('homeCrsMap');
  if(!el||window.__homeMap||typeof L==='undefined'||typeof crsCreateMap!=='function'||typeof CRS_USA==='undefined') return;
  var list=CRS_USA.map(function(c){ var o={}; for(var k in c) o[k]=c[k]; o.country='usa'; return o; });
  try{
   var r=crsCreateMap('homeCrsMap', list);
   window.__homeMap=r.map;
   setTimeout(function(){ try{ r.map.invalidateSize(); r.map.fitBounds(r.bounds,{padding:[30,30]}); }catch(e){} },150);
  }catch(e){}
 }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initHomeMap);
 else initHomeMap();
 window.addEventListener('load', function(){ setTimeout(initHomeMap,300); });
})();
