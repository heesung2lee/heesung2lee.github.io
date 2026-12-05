/* zoom-scroll-restore */
(function(){
 document.addEventListener('click', function(e){
  var a=e.target.closest && e.target.closest('.leaflet-control-zoom a');
  if(!a) return;
  var y=window.scrollY;
  setTimeout(function(){ window.scrollTo({top:y, behavior:'instant'}); }, 0);
  setTimeout(function(){ window.scrollTo({top:y, behavior:'instant'}); }, 120);
 }, true);
})();
