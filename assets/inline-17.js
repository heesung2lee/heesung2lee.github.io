/* planner-height */
window.addEventListener('message', function(e){
 var d=e.data||{};
 if(d.type==='planner-height' && d.height){
  var f=document.getElementById('plannerFrame');
  if(f) f.style.height=Math.max(600, Math.min(20000, d.height))+'px';
  var pg=document.getElementById('pg-planner'); if(pg) pg.style.paddingTop='52px';
 }
});
