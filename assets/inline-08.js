
(function(){
 function initSpot(){
  document.querySelectorAll('.mf-item').forEach(function(el){
   if(el.querySelector('.mf-spot')) return;
   var sp=document.createElement('span'); sp.className='mf-spot'; el.appendChild(sp);
   el.addEventListener('pointermove',function(e){
    var r=el.getBoundingClientRect();
    el.style.setProperty('--mx',(e.clientX-r.left)+'px');
    el.style.setProperty('--my',(e.clientY-r.top)+'px');
   });
   el.addEventListener('pointerleave',function(){ el.style.setProperty('--mx','50%'); el.style.setProperty('--my','50%'); });
  });
 }
 if(document.readyState!=='loading') initSpot(); else document.addEventListener('DOMContentLoaded',initSpot);
})();
