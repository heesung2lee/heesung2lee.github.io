/* __mapLangRebuild */
window.__mapLangRebuild = function(){
 try{
  if(window.__homeMap){ try{ window.__homeMap.remove(); }catch(e){} window.__homeMap=null; var h=document.getElementById('homeCrsMap'); if(h) h.replaceChildren(); if(typeof initHomeMap==='function') setTimeout(initHomeMap,80); }
  if(typeof crsMapUsa!=='undefined' && crsMapUsa){ try{ crsMapUsa.remove(); }catch(e){} crsMapUsa=null; }
  if(typeof crsMapCan!=='undefined' && crsMapCan){ try{ crsMapCan.remove(); }catch(e){} crsMapCan=null; }
  if(typeof crsMapKr!=='undefined' && crsMapKr){ try{ crsMapKr.remove(); }catch(e){} crsMapKr=null; }
  try{ if(typeof crsMapsInit!=='undefined') crsMapsInit=false; }catch(e){}
  if(typeof crsInitMaps==='function') setTimeout(crsInitMaps,80);
  if(typeof crsInitKrMap==='function') setTimeout(crsInitKrMap,120);
 }catch(e){}
};
