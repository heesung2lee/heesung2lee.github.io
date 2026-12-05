
 function finderOpen(){var m=document.getElementById('finderModal');if(m){m.style.display='block';document.body.style.overflow='hidden';}var k=document.getElementById('kakaoBtn2');if(k)k.href=F_KAKAO;}
 function finderClose(){var m=document.getElementById('finderModal');if(m){m.style.display='none';}document.body.style.overflow='';try{window.scrollTo({top:0,behavior:'instant'});void document.body.offsetHeight;requestAnimationFrame(function(){(document.querySelectorAll('.page.act')||[]).forEach(function(pg){pg.style.transform='translateZ(0)';requestAnimationFrame(function(){pg.style.transform='';});});});}catch(e){}}
 document.addEventListener('touchend',function(e){
  var el=e.target;
  /* 버튼·링크·입력요소는 네이티브 클릭을 방해하지 않는다 (닫기 X 등) */
  if(el&&el.closest&&el.closest('button,a,input,textarea,select,label,summary'))return;
  var t=el&&el.closest?el.closest('#finderModal .theme,#finderModal #startBtn'):null;
  if(!t)return;e.preventDefault();t.click();
},{passive:false});
 