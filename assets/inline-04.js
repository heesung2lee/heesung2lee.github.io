
 var F_prevPage=null, F_prevScroll=0, F_finderOpener=null, F_finderKey=null, F_finderHist=0, F_finderPop=null, F_finderFromPop=0;
 function finderOpen(){var m=document.getElementById('finderModal');if(!m)return;try{F_prevPage=(document.querySelector('.page.act')||{}).id||null;F_prevScroll=window.scrollY||0;}catch(e){F_prevPage=null;F_prevScroll=0;}F_finderOpener=document.activeElement;m.style.display='block';document.body.style.overflow='hidden';var k=document.getElementById('kakaoBtn2');if(k)k.href=F_KAKAO;
  /* 접근성(2026-12-12 QA round5): 모달은 dialog로 노출하고 포커스를 안으로 옮긴다.
     Esc는 어느 요소에 포커스가 있어도 닫히도록 document 캡처 단계에서 처리. */
  try{m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');}catch(e){}
  setTimeout(function(){try{var f=m.querySelector('button:not([disabled]),a[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])');(f||m).focus();}catch(e){}},30);
  if(!F_finderKey){F_finderKey=function(ev){
    if(ev.key==='Escape'||ev.key==='Esc'){ev.preventDefault();ev.stopPropagation();finderClose();return;}
    /* 포커스 트랩: 마지막 요소에서 Tab → 첫 요소, 첫 요소에서 Shift+Tab → 마지막 */
    if(ev.key==='Tab'){
      var f=m.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])');
      if(!f.length)return;
      var first=f[0], last=f[f.length-1];
      if(ev.shiftKey && document.activeElement===first){ev.preventDefault();last.focus();}
      else if(!ev.shiftKey && document.activeElement===last){ev.preventDefault();first.focus();}
    }
  };document.addEventListener('keydown',F_finderKey,true);}
  /* 모바일 뒤로가기 = 모달 닫기 (페이지 이탈 방지) */
  if(!F_finderHist){try{history.pushState({finder:1},'');F_finderHist=1;}catch(e){}}
  if(!F_finderPop){F_finderPop=function(){var mm=document.getElementById('finderModal');if(mm&&mm.style.display==='block'){F_finderFromPop=1;finderClose();F_finderFromPop=0;}};window.addEventListener('popstate',F_finderPop);}
 }
 function finderClose(){var m=document.getElementById('finderModal');if(m){m.style.display='none';m.removeAttribute('aria-modal');}document.body.style.overflow='';if(F_finderKey){document.removeEventListener('keydown',F_finderKey,true);F_finderKey=null;}document.body.style.position='';document.body.style.top='';try{var cur=(document.querySelector('.page.act')||{}).id||null;if(F_prevPage&&cur!==F_prevPage){var id=F_prevPage.replace(/^pg-/,'');try{nav(id);}catch(e){}}window.scrollTo({top:F_prevScroll||0,behavior:'instant'});void document.body.offsetHeight;requestAnimationFrame(function(){(document.querySelectorAll('.page.act')||[]).forEach(function(pg){pg.style.transform='translateZ(0)';requestAnimationFrame(function(){pg.style.transform='';});});});}catch(e){}
  /* 포커스를 열기 전 요소로 돌려준다 (모달 닫힌 뒤 키보드 사용자 위치 유지) */
  try{if(F_finderOpener&&F_finderOpener.focus)F_finderOpener.focus();}catch(e){}
  F_finderHist=0;
  if(!F_finderFromPop){try{if(history.state&&history.state.finder)history.back();}catch(e){}}
}
 document.addEventListener('touchend',function(e){
  var el=e.target;
  /* 버튼·링크·입력요소는 네이티브 클릭을 방해하지 않는다 (닫기 X 등) */
  if(el&&el.closest&&el.closest('button,a,input,textarea,select,label,summary'))return;
  var t=el&&el.closest?el.closest('#finderModal .theme,#finderModal #startBtn'):null;
  if(!t)return;e.preventDefault();t.click();
},{passive:false});
 