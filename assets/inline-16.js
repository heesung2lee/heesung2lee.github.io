/* region-tabs-spy */
(function(){
 var bar=document.getElementById('regionTabs'); if(!bar) return;
 var tabs=Array.prototype.slice.call(bar.querySelectorAll('.region-tab'));
 function activate(region){
  var changed=false;
  tabs.forEach(function(t){ var on=t.dataset.region===region; if(t.classList.contains('act')!==on){ t.classList.toggle('act',on); changed=true; } });
  if(!changed) return;
  var a=bar.querySelector('.region-tab.act'); if(!a) return;
  var br=bar.getBoundingClientRect(), ar=a.getBoundingClientRect();
  if(ar.left < br.left+8 || ar.right > br.right-8){
   bar.scrollTo({left: bar.scrollLeft + (ar.left-br.left) - 24, behavior:'smooth'});
  }
 }
 var timer=null;
 function onScroll(){
  var pg=document.getElementById('pg-courses');
  if(!pg || !pg.classList.contains('act')) return;
  if(timer) return;
  timer=setTimeout(function(){
   timer=null;
   var hs=Array.prototype.slice.call(document.querySelectorAll('#pg-courses .region-header'))
     .filter(function(h){ return h.offsetParent!==null; });
   var best=null;
   hs.forEach(function(h){ if(h.getBoundingClientRect().top<=150) best=h; });
   if(!best && hs.length) best=hs[0];
   if(best && best.dataset.region) activate(best.dataset.region);
  }, 70);
 }
 window.addEventListener('scroll', onScroll, {passive:true});
})();
