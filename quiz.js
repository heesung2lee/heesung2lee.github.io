/* quiz.js — ③ 퀴즈 모듈 (tour-base-quiz)
   F_퀴즈 6 + crs퀴즈 5. 외부의존은 호스트(index)가 제공: F_showResult F_renderAll F_el F_renderNav F_gVal F_selOpt F_travelTop5 F_updateKakao F_renderCards F_picks F_cardEl F_actToggle crsStartCarousel
   booking 연동점: F_picks() 결과가 견적 입력. */
function F_curQ(){return F_QBANK[F_flow[F_fi]][F_qi];}
var qsel=null;
/* Site-bundled static quiz options only — no user input.
   Parses bundled button markup via regex and builds DOM nodes
   (no HTML parsing, so no injection surface). */
function F_staticHtml(html){
 var frag=document.createDocumentFragment();
 var re=/onclick='pickAnswer\((\d+)\)'[^>]*>\s*<span class='ko'>(.*?)<\/span>\s*<span class='en'>(.*?)<\/span>/g;
 var m;
 while ((m = re.exec(String(html)))) {
  (function(idx, ko, en){
   var b=document.createElement('button'); b.className='quiz-opt';
   var s1=document.createElement('span'); s1.className='ko'; s1.textContent=ko;
   var s2=document.createElement('span'); s2.className='en'; s2.textContent=en;
   b.appendChild(s1); b.appendChild(s2);
   b.onclick=function(){ pickAnswer(idx); };
   frag.appendChild(b);
  })(parseInt(m[1],10), m[2], m[3]);
 }
 return frag;
}
/* XSS-safe span pair builder (lens no-inner-html-js) */
function F_koEn(ko, en){ var s1=document.createElement('span'); s1.className='ko'; s1.textContent=ko; var s2=document.createElement('span'); s2.className='en'; s2.textContent=en; return [s1, s2]; }
function F_renderQ(){
 F_renderNav();
 qsel=null;
 var host=F_el('qhost');host.textContent='';
 var bank=F_QBANK[F_flow[F_fi]];
 var bar=F_el('prog');bar.textContent='';
 bank.forEach(function(_,i){var b=document.createElement('i');if(i<F_qi)b.className='done';else if(i===F_qi)b.className='cur';bar.appendChild(b);});
 // 전체 진행 중 몇 번째인지 (모드 여러 개 선택 시 합산)
 var totalQ=0, doneQ=0;
 F_flow.forEach(function(m,mi){var bn=F_QBANK[m]||[];totalQ+=bn.length;if(mi<F_fi)doneQ+=bn.length;else if(mi===F_fi)doneQ+=F_qi;});
 var cnt=document.createElement('span');cnt.className='progcount';
 cnt.textContent=(doneQ+1)+' / '+totalQ;
 bar.appendChild(cnt);
 var q=F_curQ();
 var h=document.createElement('h2');h.style.cssText='font-size:17px;margin:6px 0 14px';
 F_koEn(q.t[0], q.t[1]).forEach(function(s){ h.appendChild(s); });host.appendChild(h);
 var box=document.createElement('div');box.className='opts';
 var prevAns=F_answers[F_ansKey()];
 q.o.forEach(function(o){
  var b=document.createElement('button');b.className='opt';
  F_koEn(o[0].split('|')[0], o[1].split('|')[0]).forEach(function(s){ b.appendChild(s); });
  if(prevAns && prevAns.ko===o[0]){b.classList.add('sel');qsel=o;}
  if(prevAns && prevAns.multi && prevAns.multi.indexOf(o[0])>=0){b.classList.add('sel');}
  b.onclick=function(){
   if(q.multi){
    b.classList.toggle('sel');
    var picked=[].slice.call(box.querySelectorAll('.opt.sel'));
    qsel=picked.map(function(x){var k=x.querySelector('.ko');return [k?k.textContent.trim():x.textContent.trim(), x.textContent.trim()];});
    F_el('qnext').disabled=picked.length===0;
   } else {
    box.querySelectorAll('.opt').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');qsel=o;F_el('qnext').disabled=false;
   }
  };box.appendChild(b);
 });
 host.appendChild(box);
 /* 성향 등 복수선택 보조 항목 */
 if(q.persona){
  var pw=document.createElement('div');pw.className='qfree';
  var pl=document.createElement('label');
  var plb=q.personaLabel||['추가 선택 (복수 가능)','Also pick (multi)'];
  F_koEn(plb[0],plb[1]).forEach(function(s){pl.appendChild(s);});
  pw.appendChild(pl);
  var pb=document.createElement('div');pb.className='opts';pb.id='personaOpts';
  q.persona.forEach(function(pp){
   var b=document.createElement('button');b.className='opt';b.type='button';
   F_koEn(pp[0],pp[1]).forEach(function(s){b.appendChild(s);});
   if(prevAns&&prevAns.persona&&prevAns.persona.indexOf(pp[0])>=0)b.classList.add('sel');
   b.onclick=function(){b.classList.toggle('sel');};
   pb.appendChild(b);
  });
  pw.appendChild(pb);host.appendChild(pw);
 }
 var _isLastQ=(F_qi===bank.length-1&&F_fi===F_flow.length-1);
 /* 옵션 문구에 '(아래에 적어주세요)'가 있거나 free:true 인 문항은 입력란을 반드시 노출 */
 var _needFree=!!q.free||_isLastQ;
 if(!_needFree){_needFree=q.o.some(function(o){return /적어\s*주세요|write below|enter below/i.test(o[0]+' '+o[1]);});}
 if(_needFree){var f=document.createElement('div');f.className='qfree';
  var ex=F_freeExample();
  var lab=document.createElement('label');
  F_koEn('✏️ 덧붙일 말 (선택 — '+ex[0]+')', '✏️ Add a note (optional — '+ex[1]+')').forEach(function(s){ lab.appendChild(s); });
  f.appendChild(lab);
  var ta=document.createElement('textarea');ta.id='qfree';ta.rows=2;ta.placeholder='없으면 비워두세요';ta.value=(prevAns&&prevAns.free)||'';ta.setAttribute('aria-label',curLang==='ko'?'추가 입력':'Additional note');f.appendChild(ta);
  host.appendChild(f);}
 var nav=document.createElement('div');nav.className='qnav';
 var bk=document.createElement('button');bk.className='backbtn';bk.textContent=curLang==='ko'?'← 돌아가기':'← Back';bk.disabled=!(F_qi>0||F_fi>0);bk.style.opacity=(F_qi>0||F_fi>0)?'1':'.4';bk.onclick=F_qback;nav.appendChild(bk);
 var _lastQ=(F_qi===bank.length-1&&F_fi===F_flow.length-1);
 var nx=document.createElement('button');nx.className='nextbtn';nx.id='qnext';nx.textContent=curLang==='ko'?(_lastQ?'결과 보기 →':'다음 →'):(_lastQ?'See results →':'Next →');nx.disabled=!qsel;nx.onclick=function(){if(qsel)F_qpick(qsel);};nav.appendChild(nx);
 host.appendChild(nav);
}
function F_freeExample(){
 var m=F_flow[F_fi];
 if(m==='golf')return ['예: 특정 코스명, 레슨 희망, 싫은 잔디·코스 타입','e.g. course name, lesson request'];
 if(m==='food')return ['예: 알레르기, 특정 식당, 싫은 음식','e.g. allergies, restaurant, dislikes'];
 return ['예: 기념일, 꼭 가고 싶은 곳, 싫은 일정','e.g. anniversary, must-visit, dislikes'];
}
function F_ansKey(){return F_flow[F_fi]+'_'+F_qi;}
function F_qpick(o){
 var fr=F_el('qfree');
 var pel=F_el('personaOpts');
 var persona=pel?[].slice.call(pel.querySelectorAll('.opt.sel')).map(function(x){var k=x.querySelector('.ko');return (k?k.textContent:x.textContent).trim();}):[];
 /* 2026-12-12 QA fix: 단일 선택지도 배열(['ko','en'])이라 이전엔 다중으로 오판됨
    → x[0]이 첫 글자만 남아 "골, G" 처럼 저장되던 버그.
    쌍(2개 문자열)은 단일로, 그 외 배열은 다중으로 구분한다. */
 var isPair = Array.isArray(o) && o.length===2 && typeof o[0]==='string' && typeof o[1]==='string';
 if(isPair){
  F_answers[F_ansKey()]={ko:o[0],en:o[1],free:fr?fr.value.trim():'',persona:persona};
 } else if(Array.isArray(o)){
  var kos=o.map(function(x){return Array.isArray(x)?x[0]:String(x);});
  var ens=o.map(function(x){return Array.isArray(x)?(x[1]||x[0]):String(x);});
  F_answers[F_ansKey()]={ko:kos.join(', '),en:ens.join(', '),multi:kos,free:fr?fr.value.trim():'',persona:persona};
 } else {
  F_answers[F_ansKey()]={ko:String(o),en:String(o),free:fr?fr.value.trim():'',persona:persona};
 }
 var bank=F_QBANK[F_flow[F_fi]];
 if(F_qi<bank.length-1){F_qi++;F_renderQ();}
 else if(F_fi<F_flow.length-1){F_fi++;F_qi=0;F_renderQ();}
 else{TourState.set('F_answers', Object.assign({}, F_answers)); TourState.set('quizDone', {flow:F_flow.slice(), at:Date.now()}); if (typeof F_showResult === 'function') F_showResult(); else document.dispatchEvent(new CustomEvent('tour:quiz-done', {detail:{flow:F_flow.slice()}}));}
 window.scrollTo({top:0,behavior:'smooth'});
}
function F_qback(){if(F_qi>0){F_qi--;}else if(F_fi>0){F_fi--;F_qi=F_QBANK[F_flow[F_fi]].length-1;}F_renderQ();}
/* ---- results ---- */
/* Quiz data (moved from maps.js — 함수와 같은 파일) */
/* ── Quiz ── */
var CRS_QUIZ = [{q_ko:"라운딩에서 가장 중요하게 생각하는 것은?",q_en:"What matters most in your round?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>⛰️ 경치</span><span class='en'>⛰️ Scenery</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>🏆 스코어</span><span class='en'>🏆 Score</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>😄 분위기</span><span class='en'>😄 Atmosphere</span></button><button class='quiz-opt' onclick='pickAnswer(3)'><span class='ko'>💪 도전</span><span class='en'>💪 Challenge</span></button>"},{q_ko:"자신의 실력 수준은?",q_en:"What's your skill level?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>초보</span><span class='en'>Beginner</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>중급 80~90대</span><span class='en'>Mid 80s–90s</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>상급 70대</span><span class='en'>Low 70s</span></button><button class='quiz-opt' onclick='pickAnswer(3)'><span class='ko'>프로급</span><span class='en'>Tour-level</span></button>"},{q_ko:"선호하는 코스 스타일?",q_en:"Preferred course style?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>🌊 오션뷰</span><span class='en'>🌊 Ocean views</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>🏔️ 산악</span><span class='en'>🏔️ Mountain</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>🌿 자연·숲</span><span class='en'>🌿 Nature & forest</span></button><button class='quiz-opt' onclick='pickAnswer(3)'><span class='ko'>🏛️ 클래식</span><span class='en'>🏛️ Classic</span></button>"},{q_ko:"라운딩 중 가장 싫은 것은?",q_en:"What do you hate most mid-round?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>🐢 느린 플레이</span><span class='en'>🐢 Slow play</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>💨 강풍</span><span class='en'>💨 Strong wind</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>🏠 주택가 뷰</span><span class='en'>🏠 Houses lining the fairway</span></button><button class='quiz-opt' onclick='pickAnswer(3)'><span class='ko'>👥 붐비는 코스</span><span class='en'>👥 Crowded course</span></button>"},{q_ko:"동반자 구성은?",q_en:"Who are you playing with?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>혼자·2인</span><span class='en'>Solo or a pair</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>4인 비슷한 실력</span><span class='en'>Foursome, similar skill</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>실력 편차 큼</span><span class='en'>Mixed skill levels</span></button><button class='quiz-opt' onclick='pickAnswer(3)'><span class='ko'>가족·비골퍼</span><span class='en'>Family / non-golfers</span></button>"},{q_ko:"라운드 후 원하는 것?",q_en:"What do you want after the round?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>🍷 와인·미식</span><span class='en'>🍷 Wine & dining</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>🌅 경치 감상</span><span class='en'>🌅 Scenery</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>📊 스코어 복기</span><span class='en'>📊 Score review</span></button><button class='quiz-opt' onclick='pickAnswer(3)'><span class='ko'>😴 휴식</span><span class='en'>😴 Rest</span></button>"},{q_ko:"여행 스타일은?",q_en:"Your travel style?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>🏃 액티브 36홀</span><span class='en'>🏃 Active, 36 holes</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>⚖️ 밸런스</span><span class='en'>⚖️ Balanced</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>🛌 릴랙스 여유</span><span class='en'>🛌 Relaxed pace</span></button>"},{q_ko:"골프 외에 즐기고 싶은 활동은?",q_en:"What non-golf experiences do you want?",opts:"<button class='quiz-opt' onclick='pickAnswer(0)'><span class='ko'>🍷 와인·미식</span><span class='en'>🍷 Wine & dining</span></button><button class='quiz-opt' onclick='pickAnswer(1)'><span class='ko'>🥾 하이킹·자연</span><span class='en'>🥾 Hiking & nature</span></button><button class='quiz-opt' onclick='pickAnswer(2)'><span class='ko'>🐋 고래·해양 관찰</span><span class='en'>🐋 Whale watching</span></button><button class='quiz-opt' onclick='pickAnswer(3)'><span class='ko'>🎯 사격 체험</span><span class='en'>🎯 Range shooting</span></button><button class='quiz-opt' onclick='pickAnswer(4)'><span class='ko'>🎈 열기구·일몰</span><span class='en'>🎈 Hot-air balloon</span></button><button class='quiz-opt' onclick='pickAnswer(5)'><span class='ko'>🏛️ 미술관·문화</span><span class='en'>🏛️ Museums & culture</span></button><button class='quiz-opt' onclick='pickAnswer(6)'><span class='ko'>🏖️ 해변·휴양</span><span class='en'>🏖️ Beach & relax</span></button><button class='quiz-opt' onclick='pickAnswer(7)'><span class='ko'>♨️ 온천·힐링</span><span class='en'>♨️ Hot springs</span></button>"}];
var crsQi = 0, crsQs = {views:0,skill:0,vibe:0,challenge:0,comfort:0};
var crsOM = [['views','skill','vibe','challenge'],['comfort','skill','skill','skill'],['views','challenge','comfort','comfort'],['comfort','views','views','comfort'],['comfort','skill','comfort','comfort'],['vibe','views','skill','comfort'],['challenge','skill','comfort',null],['vibe','views','views','challenge','views','vibe','comfort','comfort']];
var CRS_RES = {
views:{d_ko:'<b>경치형 골퍼</b> — 스코어보다 풍경! 티샷보다 배경부터 찾는 타입.',d_en:'<b>Scenery Golfer</b> — views over scores! You look for the backdrop before the tee shot.',rec:['Sandpiper','Trump National','Silvertip','Fairmont Banff Springs']},
challenge:{d_ko:'<b>도전형 골퍼</b> — 쉬우면 심심, 어려울수록 🔥.',d_en:'<b>Challenge Seeker</b> — easy is boring, the harder the better 🔥.',rec:['La Purisima','Trump National','Hacienda','Silvertip','Kananaskis']},
skill:{d_ko:'<b>실력파 골퍼</b> — 한 타 한 타 진지하게.',d_en:'<b>Purist Golfer</b> — every stroke, played seriously.',rec:['La Purisima','Friendly Hills','Golf Club of CA','Cross Creek','Kananaskis']},
vibe:{d_ko:'<b>분위기형 골퍼</b> — 웃고 떠들고 와인 한 잔!',d_en:'<b>Vibe Golfer</b> — laughs, chatter, and a glass of wine!',rec:['Alisal Ranch','Cross Creek','Stewart Creek','Canmore G&CC']},
comfort:{d_ko:'<b>힐링형 골퍼</b> — 골프는 휴식. 여유롭게 자연을.',d_en:'<b>Healing Golfer</b> — golf is rest. Nature, at an easy pace.',rec:['Alisal Ranch','The Crossings','Stewart Creek','Canmore G&CC']},
balanced:{d_ko:'<b>밸런스형 골퍼</b> — 경치·도전·분위기 두루!',d_en:'<b>Balanced Golfer</b> — scenery, challenge and atmosphere in equal measure!',rec:['Sandpiper','Hacienda','Golf Club of CA','The Crossings','Stewart Creek']}
};
function crsInitQuiz() { crsQi = 0; crsQs = {views:0,skill:0,vibe:0,challenge:0,comfort:0}; crsShowQuiz(); }
function crsRp() {
var h = '';
for (var i = 0; i < CRS_QUIZ.length; i++) h += '<div class="quiz-dot ' + (i < crsQi ? 'done' : (i === crsQi ? 'cur' : '')) + '"></div>';
var el = document.getElementById('quizProgress'); if (el) { el.textContent=''; for (var di=0; di<CRS_QUIZ.length; di++) { var dd=document.createElement('div'); dd.className='quiz-dot'+(di<crsQi?' done':(di===crsQi?' cur':'')); el.appendChild(dd); } }
}
function crsShowQuiz() {
if (crsQi >= CRS_QUIZ.length) { crsShowResult(); return; }
crsRp();
var q = CRS_QUIZ[crsQi];
var qEl = document.getElementById('quizQ');
if (qEl) { qEl.textContent=''; qEl.appendChild(document.createTextNode('Q' + (crsQi + 1) + '. ')); F_koEn(q.q_ko, q.q_en).forEach(function(s){ qEl.appendChild(s); }); }
var oEl = document.getElementById('quizOpts');
if (oEl) { oEl.textContent=''; oEl.appendChild(F_staticHtml(q.opts)); oEl.style.display = 'flex'; }
var rEl = document.getElementById('quizResult'); if (rEl) rEl.classList.remove('show');
}
window.pickAnswer = pickAnswer;
function pickAnswer(idx) {
var m = crsOM[crsQi];
if (m && m[idx]) crsQs[m[idx]] += 2;
if (crsQi === 1 && (idx === 2 || idx === 3)) crsQs.challenge++;
crsQi++;
crsShowQuiz();
}
function crsShowResult() {
crsRp();
var oEl = document.getElementById('quizOpts'); if (oEl) oEl.style.display = 'none';
var qEl = document.getElementById('quizQ'); if (qEl) qEl.textContent = '';
var res = document.getElementById('quizResult');
if (!res) return;
res.classList.add('show');
var top = Object.entries(crsQs).sort(function(a,b){ return b[1] - a[1]; });
var p = top[0][0];
var r = CRS_RES[p] || CRS_RES.balanced;
var L = curLang;
var qBody = encodeURIComponent((L==='ko' ? '골퍼 유형: ' : 'Golfer Profile: ') + p + '\n\n' + (L==='ko' ? '추천 코스:\n' : 'Recommended courses:\n') + r.rec.join('\n'));
var qHref = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Resonate Tour - Custom Quote Request') + '&body=' + qBody;
res.textContent='';
(function(){
 var h3=document.createElement('h3'); F_koEn('🎯 당신의 골퍼 유형','🎯 Your Golfer Profile').forEach(function(s){ h3.appendChild(s); }); res.appendChild(h3);
 var pp=document.createElement('p'); F_koEn(r.d_ko.replace(/<[^>]+>/g,''), r.d_en.replace(/<[^>]+>/g,'')).forEach(function(s){ pp.appendChild(s); }); res.appendChild(pp);
 var rec=document.createElement('div'); rec.className='rec-courses';
 var bb=document.createElement('b'); F_koEn('추천 코스:','Recommended courses:').forEach(function(s){ bb.appendChild(s); }); rec.appendChild(bb); rec.appendChild(document.createTextNode(' '));
 r.rec.forEach(function(x){ var sp=document.createElement('span'); sp.textContent=x; rec.appendChild(sp); });
 res.appendChild(rec);
 var rb=document.createElement('button'); rb.className='quiz-opt'; rb.style.cssText='margin-top:16px;text-align:center;width:100%'; rb.onclick=function(){ crsInitQuiz(); };
 F_koEn('🔄 다시 테스트하기','🔄 Retake the test').forEach(function(s){ rb.appendChild(s); }); res.appendChild(rb);
 var qa=document.createElement('a'); qa.className='quiz-opt'; qa.href=qHref; qa.style.cssText='margin-top:10px;text-align:center;width:100%;display:block;text-decoration:none;color:inherit';
 F_koEn('💬 이 결과로 맞춤 견적 요청','💬 Request a quote with this result').forEach(function(s){ qa.appendChild(s); }); res.appendChild(qa);
})();
}

/* ── Init carousels + reveal + quiz ──
   Runs on DOMContentLoaded (not immediately): quiz.js loads BEFORE
   index inline globals (curLang/SITE), so immediate crsShowQuiz would
   render into an unready host. Retry guard covers slow DOM. */
function crsBootQuiz() {
var cards = document.querySelectorAll('#pg-courses .course-card');
document.querySelectorAll('#pg-courses .course-carousel').forEach(function(el) { try { crsStartCarousel(el); } catch (err) { void err; } });
try {
var obs = new IntersectionObserver(function(entries) {
entries.forEach(function(entry) {
if (entry.isIntersecting) {
entry.target.classList.add('revealed');
obs.unobserve(entry.target);
}
});
}, {threshold:0.06, rootMargin:'0px 0px -40px 0px'});
cards.forEach(function(card) { obs.observe(card); });
} catch (err) { void err; }
var tries = 0;
(function tryQuiz() {
var qEl = document.getElementById('quizQ');
if (qEl && typeof CRS_QUIZ !== 'undefined' && CRS_QUIZ.length) { crsInitQuiz(); return; }
if (++tries < 20) setTimeout(tryQuiz, 250);
})();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', crsBootQuiz);
else crsBootQuiz();
