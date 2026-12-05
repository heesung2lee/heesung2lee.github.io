
 var F_prevPage=null, F_prevScroll=0;
 function finderOpen(){var m=document.getElementById('finderModal');if(!m)return;try{F_prevPage=(document.querySelector('.page.act')||{}).id||null;F_prevScroll=window.scrollY||0;}catch(e){F_prevPage=null;F_prevScroll=0;}m.style.display='block';document.body.style.overflow='hidden';var k=document.getElementById('kakaoBtn2');if(k)k.href=F_KAKAO;}
 function finderClose(){var m=document.getElementById('finderModal');if(m){m.style.display='none';}document.body.style.overflow='';document.body.style.position='';document.body.style.top='';try{var cur=(document.querySelector('.page.act')||{}).id||null;if(F_prevPage&&cur!==F_prevPage){var id=F_prevPage.replace(/^pg-/,'');try{nav(id);}catch(e){}}window.scrollTo({top:F_prevScroll||0,behavior:'instant'});void document.body.offsetHeight;requestAnimationFrame(function(){(document.querySelectorAll('.page.act')||[]).forEach(function(pg){pg.style.transform='translateZ(0)';requestAnimationFrame(function(){pg.style.transform='';});});});}catch(e){}}
 document.addEventListener('touchend',function(e){
  var el=e.target;
  /* 버튼·링크·입력요소는 네이티브 클릭을 방해하지 않는다 (닫기 X 등) */
  if(el&&el.closest&&el.closest('button,a,input,textarea,select,label,summary'))return;
  var t=el&&el.closest?el.closest('#finderModal .theme,#finderModal #startBtn'):null;
  if(!t)return;e.preventDefault();t.click();
},{passive:false});
 