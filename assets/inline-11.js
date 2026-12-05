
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
