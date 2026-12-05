
(function(){
 if(window.lcTouchBound) return; window.lcTouchBound=true;
 function bind(){
  var btn=document.getElementById('lcBtn');
  if(btn && !btn.dataset.touchBound){
   btn.dataset.touchBound='1';
   btn.addEventListener('touchend', function(e){ e.preventDefault(); e.stopPropagation(); try{ toggleLangCurrency(e); }catch(_){} }, {passive:false});
  }
  document.querySelectorAll('#lcDropdown .lc-option').forEach(function(o){
   if(o.dataset.touchBound) return; o.dataset.touchBound='1';
   o.addEventListener('touchend', function(e){ e.preventDefault(); e.stopPropagation(); o.click(); }, {passive:false});
  });
 }
 if(document.readyState!=='loading') bind(); else document.addEventListener('DOMContentLoaded', bind);
})();
