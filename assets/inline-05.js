
'use strict';
const imgs = {
 'golfpic2': 'golfpic2.webp',
 'golfpic1': 'golfpic1.webp',
 'golfpic2_ph': 'images/golfpic2_ph.webp',
 'golfpic1_ph': 'images/golfpic1_ph.webp',
 'hero-img-1': 'images/hero-img-1.webp',
 'hero-img-2': 'images/hero-img-2.webp',
 'hero-img-3': 'images/hero-img-3.jpg',
 'split-img-1': 'images/split-img-1.webp',
 'split-img-2': 'images/split-img-2.webp',
 'sb-coast': 'images/sb-coast.webp',
 'solvang': 'images/solvang.webp',
 'sunrise': 'images/sunrise.webp',
 'elim': 'images/elim.webp',
 'carlsbad': 'images/carlsbad.webp',
 'neighborhood': 'images/neighborhood.webp'
,
 // Course gallery images — Alisal River Course (arr)
 'g-arr-1': 'arr1.webp','g-arr-2': 'arr2.webp','g-arr-3': 'arr3.webp','g-arr-4': 'arr4.webp',
 'g-arr-5': 'arr5.webp','g-arr-6': 'arr6.webp','g-arr-7': 'arr7.webp','g-arr-8': 'arr8.webp',
 // Cross Creek GC (cc)
 'g-cc-1': 'cc1.webp','g-cc-2': 'cc2.webp','g-cc-3': 'cc3.webp',
 // Golf Club of California (gcc)
 'g-gcc-1': 'gcc1.webp','g-gcc-2': 'gcc2.webp','g-gcc-3': 'gcc3.webp','g-gcc-4': 'gcc4.webp',
 'g-gcc-5': 'gcc5.webp','g-gcc-6': 'gcc6.webp','g-gcc-7': 'gcc7.webp','g-gcc-8': 'gcc8.webp',
 'g-gcc-9': 'gcc9.webp','g-gcc-10': 'gcc10.webp','g-gcc-11': 'gcc11.webp','g-gcc-12': 'gcc12.webp',
 'g-gcc-13': 'gcc13.webp','g-gcc-14': 'gcc14.webp',
 // Sandpiper GC (sp)
 'g-sp-1': 'sp1.webp','g-sp-2': 'sp2.webp','g-sp-3': 'sp3.webp','g-sp-4': 'sp4.webp',
 'g-sp-5': 'sp5.webp','g-sp-6': 'sp6.webp','g-sp-7': 'sp7.webp','g-sp-8': 'sp8.webp',
 'g-sp-9': 'sp9.webp','g-sp-10': 'sp10.webp','g-sp-11': 'sp11.webp','g-sp-12': 'sp12.webp',
 'g-sp-13': 'sp13.webp','g-sp-14': 'sp14.webp','g-sp-15': 'sp15.webp','g-sp-16': 'sp16.webp',
 'g-sp-17': 'sp17.webp',
 // The Crossings at Carlsbad (tc)
 'g-tc-1': 'tc1.webp','g-tc-2': 'tc2.webp','g-tc-3': 'tc3.webp','g-tc-4': 'tc4.webp',
 'g-tc-5': 'tc5.webp','g-tc-6': 'tc6.webp','g-tc-7': 'tc7.webp','g-tc-8': 'tc8.webp',
 'g-tc-9': 'tc9.webp','g-tc-10': 'tc10.webp',
 // Palm Springs desert course (ps 1-11)
 'g-ps-1': 'images/palm11/palm11_01.webp','g-ps-2': 'images/palm11/palm11_02.webp',
 'g-ps-3': 'images/palm11/palm11_03.webp','g-ps-4': 'images/palm11/palm11_04.webp',
 'g-ps-5': 'images/palm11/palm11_05.webp','g-ps-6': 'images/palm11/palm11_06.webp',
 'g-ps-7': 'images/palm11/palm11_07.webp','g-ps-8': 'images/palm11/palm11_08.webp',
 'g-ps-9': 'images/palm11/palm11_09.webp','g-ps-10': 'images/palm11/palm11_10.webp',
 'g-ps-11': 'images/palm11/palm11_11.webp'
};
 
/* ── PLAN DATA ── */
const PLAN_DATA = [
 {usd:0, pp:0, pax:1,
 pax_ko:'1인 · 개별 여정', pax_en:'1 GUEST · SOLO JOURNEY', hot:false,
 items_ko:['항공권 (예약 지원)','숙박 (맞춤 일정)','골프 전 라운드','현지 인기 맛집 식사 큐레이션','전용 차량 (일부 구간)','한국어 가이드'],
 items_en:['Flight booking service','Custom lodging','Golf rounds','Curated local restaurant dining','Transport (select legs)','Korean-speaking guide']},
 {usd:0, pp:0, pax:2,
 pax_ko:'2인 · 듀오 익스피리언스', pax_en:'2 GUESTS · DUO EXPERIENCE', hot:true,
 items_ko:['항공권 (예약 지원)','숙박 (맞춤 일정, 2인)','골프 전 라운드 (2인)','차량 & 이동비 전체','한국어 가이드 & 오리엔테이션','현지 인기 맛집 식사 큐레이션'],
 items_en:['Flight booking service (2)','Custom lodging (2)','Golf rounds (2 guests)','All transport & driving costs','Korean guide & pre-departure brief','Curated local restaurant dining']},
 {usd:0, pp:0, pax:4,
 pax_ko:'4인 · 그룹 이스케이프', pax_en:'4 GUESTS · GROUP ESCAPE', hot:false,
 items_ko:['항공권 (예약 지원)','숙박 (맞춤 일정, 4인)','골프 전 라운드 (4인)','전용 밴 & 전 구간 이동비','한국어 전담 가이드','현지 맛집 & 스파 혜택'],
 items_en:['Flight booking service (4)','Custom lodging (4)','Golf rounds (4 guests)','Private van & all transport','Dedicated Korean guide','Local dining & spa perks']},
];;
 
const DAYS = [];
 
let curLang = (function(){try{var v=localStorage.getItem('resonate_lang');return (v==='en'||v==='ko')?v:'ko';}catch(e){return 'ko';}})();
let curPage = 'home';
let schedBuilt = false;
let curDay = 0;
 
/* ── SET IMAGES ── */
(function(){
 function runInitImages() {
 var A = document.getElementById('hero-layer-a');
 var B = document.getElementById('hero-layer-b');
 if (!A || !B) return;
 
 var PH = [imgs['golfpic2_ph'] || '', imgs['golfpic1_ph'] || ''];
 var REAL = ['golfpic2.webp', 'golfpic1.webp'];
 var cur = 0; // 0=A on top, 1=B on top
 
 // Ken Burns keyframe steps via JS
 var KB = [
 {fromScale:1.00, toScale:1.14, tx:-1.5, ty:-1},
 {fromScale:1.12, toScale:1.00, tx:1.5, ty:1},
 ];
 
 function applyBg(el, src) {
 if (!el||!src) return;
 el.style.backgroundImage = "url('" + src + "')";
 el.style.backgroundSize = 'cover';
 el.style.backgroundPosition = 'center';
 }
 
 // Animate Ken Burns on an element over duration ms
 function startKB(el, kb, duration) {
 var start = null;
 function step(ts) {
 if (!start) start = ts;
 var p = Math.min((ts-start)/duration, 1);
 var s = kb.fromScale + (kb.toScale - kb.fromScale) * p;
 var tx = kb.tx * p;
 var ty = kb.ty * p;
 el.style.transform = 'scale('+s+') translate('+tx+'%,'+ty+'%)';
 if (p < 1) requestAnimationFrame(step);
 }
 requestAnimationFrame(step);
 }
 
 // Show element (fade in over 1s)
 function fadeIn(el) {
 el.style.transition = 'opacity 1.0s ease';
 el.style.opacity = '1';
 }
 
 // Hide element (fade out over 1s)
 function fadeOut(el) {
 el.style.transition = 'opacity 1.0s ease';
 el.style.opacity = '0';
 }
 
 // 갤러리 사진 풀 (영상 제외) — 랜덤 백그라운드용
 var POOL = [];
 try {
 if (typeof GAL_ITEMS !== 'undefined' && GAL_ITEMS.length && typeof imgs !== 'undefined') {
 GAL_ITEMS.forEach(function(it){ var u = imgs[it.key]; if (u) POOL.push(u); });
 }
 } catch(e){}
 if (POOL.length < 2) { POOL = PH.slice(); }
 var lastIdx = -1;
 function rndPool() {
 if (POOL.length <= 1) return 0;
 var i; do { i = Math.floor(Math.random()*POOL.length); } while (i === lastIdx);
 lastIdx = i; return i;
 }

 // Init layer A on top, layer B behind
 A.style.opacity = '1';
 A.style.zIndex = '2';
 B.style.opacity = '0';
 B.style.zIndex = '1';
 applyBg(A, POOL[rndPool()]);
 applyBg(B, POOL[rndPool()]);
 startKB(A, KB[0], 8000);

 // 배경 자동 전환 중지 (요청): 고정 배경 유지
 if (false) setInterval(function() {
 cur = 1 - cur; // toggle 0/1
 var top = cur===0 ? A : B;
 var bot = cur===0 ? B : A;

 // Bring bottom layer to front with a random gallery photo
 var next = POOL[rndPool()];
 bot.style.zIndex = '3';
 bot.style.transform = 'scale(1) translate(0,0)';
 applyBg(bot, next);
 startKB(bot, KB[cur], 8000);
 fadeIn(bot);

 // Fade out old top layer
 setTimeout(function(){
 top.style.zIndex = '1';
 fadeOut(top);
 // Reset transform after hidden, prime next random photo on hidden layer
 setTimeout(function(){
 top.style.transform = 'scale(1) translate(0,0)';
 applyBg(top, POOL[rndPool()]);
 }, 1200);
 }, 100);

 }, 8000);
 
 // Other split images
 var map = { h2: imgs['sb-coast'], h3: imgs['elim'] };
 for (var id in map) {
 var el = document.getElementById(id);
 if (el && map[id]) el.src = map[id];
 }
 } // end runInitImages
 if (document.readyState === 'loading') {
 document.addEventListener('DOMContentLoaded', runInitImages);
 } else {
 runInitImages();
 }
})();
 
/* ══════════════════════════════
 ROUTER
══════════════════════════════ */

/* 별도 페이지(/courses/ 등)에서 첫 화면 지정 */
try{
 if (window.__DEFAULT_PAGE) {
 var _dp = window.__DEFAULT_PAGE;
 document.addEventListener('DOMContentLoaded', function(){
 setTimeout(function(){ try { nav(_dp); } catch(e){} }, 30);
 });
 }
}catch(e){}
function nav(page, dayIdx) {
 if (page === 'about' && document.getElementById('local')) {
 page = 'home';
 setTimeout(function(){
 var a = document.getElementById('local');
 if (a) a.scrollIntoView({ behavior:'smooth', block:'start' });
 if (window.__secNavSync) window.__secNavSync('about');
 }, 90);
 }
 document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('act','as-cont'); });
 var el = document.getElementById('pg-' + page);
 if (!el) {
 /* 별도 페이지로 분리된 섹션은 실제 URL 로 이동 */
 if (page === 'courses' || page === 'gallery') { location.href = '/' + page + '/'; }
 return;
 }
 el.classList.add('act');


 /* spa-history-push (2026-12-19): 홈 내부 페이지 전환(?go=)을 history에 반영 → Back이 사이트를 이탈하지 않게 */
 try{
  if(location.pathname === '/' && history && history.pushState){
   if(page === 'home'){
    /* 2027-01-01 감사: ?go= 딥링크 보존 — 초기 nav('home')가 쿼리를 지워
       inline-15 go-param 핸들러가 빈 값을 읽던 문제 (딥링크 전부 홈으로 착지) */
    if(location.search && !/[?&]go=/.test(location.search)) history.pushState({go:'home'}, '', location.pathname);
   } else if(page === 'contact' || page === 'planner' || page === 'pricing'){
    var q = '?go=' + page;
    if(location.search !== q) history.pushState({go:page}, '', location.pathname + q);
   }
  }
 }catch(e){}
 curPage = page;
 try{ if(window.__secNavSync) window.__secNavSync(page); if(window.__secNavVis) window.__secNavVis(); }catch(e){}
 document.querySelectorAll('.nav-tab').forEach(function(t){
 t.classList.toggle('act', t.dataset.page === page);
 });
 closeHam();
 var _dd = document.getElementById('pc-dropdown');
 if (_dd) _dd.classList.remove('show');
 updateNavMode();
 window.scrollTo({ top: 0, behavior: 'instant' });
 
 // Schedule sticky header
 var sh = document.querySelector('.sched-sticky-header');
 if (sh) {
 sh.classList.toggle('visible', page === 'pricing');
 }
 // Bookmarks
 if (page === 'pricing') setTimeout(function(){ if(typeof addHearts==='function') addHearts(); }, 150);
 
 // Page inits
 if (page === 'gallery') buildGallery();
 if (page === 'pricing') {
 renderPlans();
 schedBuilt = false;
 buildSchedule();
 if (dayIdx !== undefined) setTimeout(function(){ switchDay(dayIdx); }, 60);
 setTimeout(function(){
 if(typeof addMapLinks==='function') addMapLinks();
 }, 200);
 }
 if (page === 'courses') { setTimeout(function(){ crsOnShow(); }, 50); }
 
 // Scroll reveal for new pages
 if (['contact'].indexOf(page) > -1) {
 setTimeout(function(){
 var obs2 = new IntersectionObserver(function(entries){
 entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('revealed'); obs2.unobserve(e.target); }});
 }, { threshold: 0.08 });
 document.querySelectorAll('#pg-'+page+'.rv-card,#pg-'+page+'.cs-box,#pg-'+page+'.faq-item,#pg-'+page+'.reviews-summary').forEach(function(el){
 if(!el.classList.contains('scroll-reveal')){ el.classList.add('scroll-reveal'); obs2.observe(el); }
 });
 }, 150);
 }
 
 if (window.innerWidth <= 860) el.style.paddingBottom = '70px';
}
 
function updateNavMode() {
 const n = document.getElementById('mainNav');
 if (curPage === 'home' && window.scrollY < 80) {
 n.classList.add('hero-mode');
 } else {
 n.classList.remove('hero-mode');
 }
}
 
window.addEventListener('scroll', updateNavMode, { passive: true });
 
function closeMob() {
 closeHam();
}
 
/* ══════════════════════════════
 SCHEDULE
══════════════════════════════ */
/* ── Journey rail metadata (icons/types per day + phases) ── */
const DAY_META = [
 {ic:'✈️',tyk:'도착',tye:'Arrival'},
 {ic:'☀️',tyk:'자유',tye:'Free'},
 {ic:'⛳',tyk:'골프',tye:'Golf'},
 {ic:'⛳',tyk:'골프',tye:'Golf'},
 {ic:'☀️',tyk:'자유',tye:'Free'},
 {ic:'⛳',tyk:'골프',tye:'Golf'},
 {ic:'⛳',tyk:'골프',tye:'Golf'},
 {ic:'⛳',tyk:'골프',tye:'Golf'},
 {ic:'♨️',tyk:'골프·스파',tye:'Golf·Spa'},
 {ic:'🌊',tyk:'골프·드라이브',tye:'Golf·Drive'},
 {ic:'⛳',tyk:'골프',tye:'Golf'},
 {ic:'☀️',tyk:'자유',tye:'Free'},
 {ic:'✈️',tyk:'귀국',tye:'Departure'}
];
const JPHASES = [
 {ko:'도착·적응',en:'Arrival',s:0,e:1},
 {ko:'골프 여정',en:'Golf Journey',s:2,e:10},
 {ko:'마무리·귀국',en:'Farewell',s:11,e:12}
];

function syncDayVisuals(i) {
 document.querySelectorAll('.jnode').forEach((n, j) => n.classList.toggle('act', j === i));
 for (let j = 1; j < DAYS.length; j++) {
 const lk = document.getElementById('jlk' + j);
 if (lk) lk.classList.toggle('done', j <= i);
 }
 document.querySelectorAll('.jphase').forEach((p, pi) => {
 const ph = JPHASES[pi];
 if (ph) p.classList.toggle('on', i >= ph.s && i <= ph.e);
 });
 const pt = document.getElementById('jProgTxt');
 const pbar = document.getElementById('jProgBar');
 if (pt) pt.textContent = DAYS[i].n + ' / ' + DAYS.length;
 if (pbar) pbar.style.width = ((i + 1) / DAYS.length * 100) + '%';
}


function dayImg(i) {
 const map = ['sunrise','neighborhood','hero-img-3','hero-img-3','hero-img-3',
 'sb-coast','solvang','hero-img-2','elim','carlsbad',
 'split-img-1','hero-img-3','hero-img-1'];
 const key = map[i] || 'hero-img-1';
 return imgs[key] || '';
}




var FLAG_KR='<svg viewBox="0 0 18 12" width="14" height="10" style="vertical-align:-1px;border-radius:2px"><rect width="18" height="12" fill="#fff"/><circle cx="9" cy="6" r="3" fill="#cd2e3a"/><path d="M9 3a3 3 0 0 1 0 6z" fill="#0047a0"/><g fill="#0b0b0b"><rect x="3.2" y="1.6" width="2.4" height=".4"/><rect x="12.4" y="10" width="2.4" height=".4"/></g></svg>';
var FLAG_US='<svg viewBox="0 0 18 12" width="14" height="10" style="vertical-align:-1px;border-radius:2px"><rect width="18" height="12" fill="#fff"/><g fill="#b22234"><rect width="18" height="1"/><rect y="2" width="18" height="1"/><rect y="4" width="18" height="1"/><rect y="6" width="18" height="1"/><rect y="8" width="18" height="1"/><rect y="10" width="18" height="1"/></g><rect width="8" height="6.5" fill="#3c3b6e"/></svg>';
function updateLCButton() {
 var curLabel = (curLang === 'en') ? 'EN' : 'KO';
 var el = document.getElementById('lcLabel');
 if (el) el.textContent = curLabel;
 var flag = document.getElementById('lcFlag');
 if (flag) flag.innerHTML = (curLang === 'en') ? FLAG_US : FLAG_KR;
}
function toggleLangCurrency(e) {
 e.stopPropagation();
 var dd = document.getElementById('lcDropdown');
 if (dd) dd.classList.toggle('show');
}
function setLang(lang, btn) {
 /* EN_EXIT: /en/ 페이지에서 한국어를 고르면 한국어 URL로 이동 */
 try{
 if(lang==='ko' && /^\/en(\/|$)/.test(location.pathname)){
 location.href = location.pathname.replace(/^\/en/, '') + location.search; return;
 }
 }catch(e){}
 try{ localStorage.setItem('resonate_lang', lang); document.documentElement.lang = lang; }catch(e){}
 if (curLang !== lang) _applyLang(lang);
 var dd = document.getElementById('lcDropdown');
 if (dd) {
 dd.querySelectorAll('.lc-section:first-child.lc-option').forEach(function(b,i){
 b.classList.toggle('active', (i===0 && lang==='en') || (i===1 && lang==='ko'));
 });
 dd.classList.remove('show');
 }
 updateLCButton();
 if (window.refreshReview) window.refreshReview();
}


// Close dropdown on outside click
document.addEventListener('click', function(e) {
 var dd = document.getElementById('lcDropdown');
 var btn = document.getElementById('lcBtn');
 if (dd && btn && !btn.contains(e.target) && !dd.contains(e.target)) {
 dd.classList.remove('show');
 }
});
// iOS/터치: 빈 영역 탭 시 click 이벤트가 안 오는 환경 대응 — touchstart로 닫기
document.addEventListener('touchstart', function(e) {
 var dd = document.getElementById('lcDropdown');
 var btn = document.getElementById('lcBtn');
 if (dd && btn && dd.classList.contains('show') && !btn.contains(e.target) && !dd.contains(e.target)) {
 dd.classList.remove('show');
 }
}, {passive:true});
/* 페이지 전환 시 스크롤 초기화 (상단바가 제목을 덮지 않게) */
try{
  var _navOrig = window.nav;
  if (typeof _navOrig === 'function' && !window.__navScrollPatched) {
    window.__navScrollPatched = 1;
    window.nav = function(){ var r = _navOrig.apply(this, arguments); try{ window.scrollTo({top:0,behavior:'instant'}); }catch(e){} return r; };
  }
}catch(e){}
function _applyLang(lang) {
 const _sy = window.scrollY;
 curLang = lang;
 document.documentElement.setAttribute('data-lang', curLang);
 try{ var _pf=document.getElementById('plannerFrame');
 if(_pf){ if(_pf.contentWindow) _pf.contentWindow.postMessage({type:'planner-lang',lang:curLang}, location.origin);
 _pf.setAttribute('src','/planner.html?embed=1&lang='+encodeURIComponent(curLang)); } }catch(e){}
 // Re-render dynamic text WITHOUT resetting the page
 if (curPage === 'schedule') {
 const scrollY = window.scrollY;
 schedBuilt = false;
 buildSchedule();
 requestAnimationFrame(function() { window.scrollTo({ top: scrollY, behavior: 'instant' }); window.scrollTo({ top: _sy, behavior: 'instant' }); });
 }
 if (curPage === 'pricing') {
 document.getElementById('planGrid').dataset.lang = '';
 renderPlans();
 }
 if (curPage === 'gallery') {
 document.querySelectorAll('.gal-item').forEach(function(el, i) {
 var item = GAL_ITEMS[i];
 if (!item) return;
 var day = el.querySelector('.gal-item-day');
 var name = el.querySelector('.gal-item-name');
 if (day) day.textContent = curLang === 'ko' ? item.day_ko : item.day_en;
 if (name) name.textContent = curLang === 'ko' ? item.name_ko : item.name_en;
 });
 }
 updateLCButton();
}
function toggleLang() {
 _applyLang(curLang === 'ko' ? 'en' : 'ko');
}
/* SITE CONTACT (single source — 이메일·전화 변경은 여기만) */
var SITE = {
 phone: '0507-1457-9633',
 email: 'resonatetourclub@gmail.com',
 bizNo: '496-16-02952'
};
// SITE 바인딩: data-site-email 링크/표시 일괄 적용
document.addEventListener('DOMContentLoaded', function() {
 try {
 document.querySelectorAll('[data-site-email]').forEach(function(a){ a.setAttribute('href', 'mailto:' + SITE.email); });
 document.querySelectorAll('[data-site-email-val]').forEach(function(el){ el.textContent = SITE.email; });
 } catch(e){}
});
/* ══════════════════════════════
 MODAL (Terms / Privacy)
══════════════════════════════ */
const MODAL_TEXTS = {
 terms: {
 ko: '<h2>이용약관</h2><h3>제1조 목적</h3><p>본 약관은 레조네이트투어가 제공하는 맞춤형 여행 서비스의 이용에 관한 권리, 의무 및 책임사항을 규정합니다.</p><h3>제2조 예약 및 취소</h3><p>① 예약은 상담 후 계약금 납부로 확정됩니다.<br>② 취소 및 환불은 관광진흥법 및 각 서비스 제공자의 약관을 따릅니다. 여행 서비스(숙박·골프·차량 등)는 관광진흥법 기준을, 항공권은 해당 항공사 환불 규정을 적용합니다. 구체적인 환불 조건은 상담 시 안내드리며, 계약서에 명시됩니다.<br>③ 천재지변, 항공사 결항 등 불가항력적 사유 발생 시 쌍방 협의 후 처리합니다.</p><h3>제3조 포함 및 불포함</h3><p>포함: 숙박, 포함 식사, 전용 차량, 한국어 가이드, 골프 라운드.<br>불포함: 항공권(별도 안내), 개인 경비, 여행자 보험, 비포함 식사, 추가 액티비티.</p><h3>제4조 가격 정책</h3><p>모든 가격은 USD 기준이며, 원화 결제액은 결제일 서울외국환중개 고시 매매기준율로 환산합니다. 잔금 결제일 환율이 계약 시 기준 대비 3% 이상 변동하면 차액을 정산합니다.</p><h3>제5조 문의</h3><p>' + SITE.email + ' · KakaoTalk @resonatetour</p>',
 en: '<h2>Terms of Service</h2><h3>Article 1 Purpose</h3><p>These Terms govern the rights, obligations, and responsibilities related to the customized travel services provided by Resonate Tour.</p><h3>Article 2 Booking & Cancellation</h3><p>① Bookings are confirmed upon deposit payment after consultation.<br>② Cancellation and refunds are governed by the Korea Tourism Promotion Act and individual service provider policies. Travel services (accommodation, golf, transportation, etc.) follow the Tourism Promotion Act; flights follow the respective airline refund policy. Specific refund terms are provided during consultation and specified in your service agreement.<br>③ In cases of force majeure (natural disasters, flight cancellations, etc.), resolution is handled by mutual agreement.</p><h3>Article 3 Inclusions & Exclusions</h3><p>Included: Accommodations, included meals, private vehicle, Korean guide, golf rounds.<br>Excluded: Flights (advised separately), personal expenses, travel insurance, non-included meals, additional activities.</p><h3>Article 4 Pricing</h3><p>All prices in USD. KRW conversion uses the Seoul FX Center rate on the payment day. Differences of 3%+ vs the contract rate are settled.</p><h3>Article 5 Contact</h3><p>' + SITE.email + ' · KakaoTalk @resonatetour</p>'
 },
 privacy: {
 ko: '<h2>개인정보처리방침 (요약)</h2><p>전체 내용은 <a href="privacy.html" style="text-decoration:underline">개인정보처리방침 전문</a>에서 확인하실 수 있습니다.</p><h3>1. 수집 항목</h3><p>성명, 연락처(전화번호·카카오 ID), 이메일, 희망 일정·인원, 동반자·요청사항(선택), 계약 시 영문 성명·생년월일·성별, 결제 승인 결과.</p><h3>2. 수집 목적</h3><p>① 상담·견적<br>② 일정 제안<br>③ 계약·예약 이행<br>④ 결제·환불<br>⑤ 안전·긴급 연락</p><h3>3. 보유 기간</h3><p>거래기록 5년, 분쟁기록 3년, 상담기록 3년. 목적 달성 시 지체 없이 파기.</p><h3>4. 제3자 제공·국외 이전</h3><p>현지 숙박·골프·차량 업체에 최소 정보(미국·캐나다). 예약 확정 시 별도 동의. <a href="privacy.html#s4" style="text-decoration:underline">자세히 보기</a></p><h3>5. 위탁</h3><p>외부 위탁 없음(결제는 계좌이체). 카카오톡 상담 시 카카오 약관 병행.</p><h3>6. 권리 행사</h3><p>열람·정정·삭제·처리정지·철회: ' + SITE.email + ' · 0507-1457-9633 (10일 이내 조치)</p><h3>7. 보호책임자</h3><p>이희성 (대표) · ' + SITE.email + ' · 0507-1457-9633</p>',
 en: '<h2>Privacy Policy (Summary)</h2><p>Full text: <a href="privacy.html" style="text-decoration:underline">Privacy Policy</a>.</p><h3>1. Data</h3><p>Name, contact (phone, KakaoTalk ID), email, preferences, companions/requests (optional), legal name/DOB/gender at booking, payment confirmation.</p><h3>2. Purpose</h3><p>Consultation, quotes, proposals, fulfillment, payments, safety contact.</p><h3>3. Retention</h3><p>Transactions 5 years, disputes 3 years, consultations 3 years.</p><h3>4. Third-Party & Cross-Border</h3><p>Local partners (USA, Canada) — separate consent at booking.</p><h3>5. Processors</h3><p>No external processors (payment by bank transfer). KakaoTalk subject to Kakao terms.</p><h3>6. Rights</h3><p>Access, correction, deletion, suspension, withdrawal: ' + SITE.email + ' · 0507-1457-9633</p><h3>7. Officer</h3><p>Hee Sung Lee · ' + SITE.email + ' · 0507-1457-9633</p>'
 },
 travelterms: {
 ko: '<h2>여행표준약관(국내·국외여행) 안내</h2><h3>제1조 적용</h3><p>본 약관은 레조네이트투어의 국내·국외 맞춤여행(개별 알선)에 적용되며, 공정거래위원회 국내·국외여행표준약관을 준용합니다. 당사는 고정형 기획여행 상품을 취급하지 않습니다.</p><h3>제2조 여행자 취소와 위약금</h3><p>① 여행 개시 30일 전까지 취소: 계약금 200,000원 전액 환급<br>② 29~20일 전: 여행요금의 10%<br>③ 19~10일 전: 여행요금의 15%<br>④ 8일 전까지: 여행요금의 20%<br>⑤ 1일 전까지: 여행요금의 30%<br>⑥ 여행 당일 취소: 여행요금의 50%<br>예약금은 계약금으로서 위 표에 따라 정산되며, 실제 발생 손해(발권·호텔 위약금 등) 증빙 시 해당 실비를 공제하고 정산합니다. 잔금은 출발 7일 전까지 납부합니다 계좌이체. 출발이 7일 이내로 임박한 경우 잔금은 계약과 동시에 전액 납부합니다. 요금이 확정 후 변동되면 잔금에 반영합니다. 미납 시 계약이 해제될 수 있습니다.</p><h3>제2조의2 국내여행 취소와 위약금 (숙박)</h3><p>① 20~10일 전: 여행요금의 10%<br>② 9~8일 전: 20%<br>③ 7~6일 전: 30%<br>④ 5~4일 전: 40%<br>⑤ 3~2일 전: 50%<br>⑥ 1일 전: 70%<br>⑦ 여행 당일 취소·불참: 100%</p><h3>제2조의3 국내 당일여행 취소</h3><p>1일 전까지 취소: 위약금 없음. 여행 당일 개시 전 취소: 10%. 개시 후: 100%.</p><h3>제3조 영업보증</h3><p>관광진흥법에 따라 영업보증보험 3,000만원에 가입되어 있습니다.</p><h3>제4조 개인정보보호책임자</h3><p>성명: 이희성 (대표) · 연락처: ' + SITE.email + ' · 전화: 0507-1457-9633</p><h3>제5조 여행자보험 안내</h3><p>여행자보험은 포함되어 있지 않습니다. 미국 의료비가 매우 높으므로 충분한 보장 범위의 해외여행자보험 가입을 권해드립니다. 보유 신용카드의 해외여행자보험(카드 부대보험)은 항공권 카드결제 등 개시조건 충족 시 자동 적용될 수 있으니 카드사에 확인해 주세요.</p><h3>제6조 결제 안내</h3><p>결제는 계좌이체로 진행하며, 입금 계좌는 견적서와 계약서에 안내합니다. 회사는 카드 결제를 받지 않으며, 카드번호 등 결제 정보를 수집·보관하지 않습니다. 계좌이체 등 현금성 선지급 결제는 금액 제한 없이 구매안전서비스(에스크로) 대상이며, 이용 방법은 결제 전에 안내드립니다.</p>',
 en: '<h2>Standard Terms (Domestic & Outbound Travel)</h2><h3>Article 1 Application</h3><p>These terms apply to Resonate Tour domestic & outbound custom travel services, following the Korea Fair Trade Commission standard terms for domestic & outbound travel. We do not operate fixed package tours.</p><h3>Article 2 Cancellation by Traveler</h3><p>① Prepaid golf tee times & activities: full refund until 3 days before use, non-refundable within 3 days (local direct charges follow vendor rules)<br>② Lodging & flights: each vendor\'s own cancellation policy applies<br>③ Other costs: already-spent costs and prepaid penalties are deducted on settlement<br>The deposit is KRW 200,000. Balance is due 7 days before departure by bank transfer. For bookings within 7 days of departure, full payment is due at signing. Non-payment may void the contract.</p><h3>Article 2-2 Domestic Cancellation</h3><p>Same basis as Article 2 (vendor rules first + actual-cost deduction). See the Cancellation & Refund Policy for details.</p><h3>Article 3 Surety</h3><p>Covered by KRW 30M business guarantee insurance under the Tourism Promotion Act.</p><h3>Article 4 Privacy Officer</h3><p>Name: Hee Sung Lee (Representative) · Contact: ' + SITE.email + ' · Tel: 0507-1457-9633</p><h3>Article 5 Travel Insurance</h3><p>Travel insurance is not included. US medical costs are very high — comprehensive overseas travel insurance is strongly advised. Your credit card\'s travel insurance may apply automatically if its conditions (e.g. full airfare payment by card) are met — please check with your card issuer.</p><h3>Article 6 Payment</h3><p>Payment is by bank transfer; the account is shown on your quote and contract. We do not accept card payments and never collect or store card details. For cash (transfer) payments of KRW 50,000 or more, escrow is available on request.</p>'
 },
};
 
function openModal(type) {
 const L = document.documentElement.getAttribute('data-lang') || 'ko';
 document.getElementById('modal-body').innerHTML = MODAL_TEXTS[type]?.[L] || '';
 const m = document.getElementById('modal');
 m.style.display = 'flex';
 // wire bg tap
 const bg = document.getElementById('modal-bg-tap');
 if (bg) { bg.ontouchend = function(e){e.stopPropagation();closeModal();}; bg.onclick = closeModal; }
 const btn = document.getElementById('modal-close-btn');
 if (btn) btn.style.display = 'flex';
 requestAnimationFrame(() => requestAnimationFrame(() => {
 const bx = document.getElementById('modal-box');
 bx.style.transform = 'scale(1)';
 bx.style.opacity = '1';
 }));
 document.body.style.overflow = 'hidden';
}
 
function closeModal() {
 const bx = document.getElementById('modal-box');
 bx.style.transform = 'scale(.92)';
 bx.style.opacity = '0';
 const btn = document.getElementById('modal-close-btn');
 if (btn) btn.style.display = 'none';
 setTimeout(() => {
 document.getElementById('modal').style.display = 'none';
 document.body.style.overflow = '';
 }, 350);
}
 
// Touch/swipe support for lightbox
let touchStartX = 0, touchStartY = 0, touchMoved = false;
document.addEventListener('touchstart', e => {
 const lb = document.getElementById('lightbox');
 if (!lb || !lb.classList.contains('open')) return;
 touchStartX = e.touches[0].clientX;
 touchStartY = e.touches[0].clientY;
 touchMoved = false;
}, { passive: true });
document.addEventListener('touchmove', e => {
 const lb = document.getElementById('lightbox');
 if (!lb || !lb.classList.contains('open')) return;
 touchMoved = true;
 const dx = e.touches[0].clientX - touchStartX;
 const dy = e.touches[0].clientY - touchStartY;
 // Prevent page scroll when swiping horizontally in lightbox
 if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) {
 e.preventDefault();
 }
}, { passive: false });
document.addEventListener('touchend', e => {
 const lb = document.getElementById('lightbox');
 if (!lb || !lb.classList.contains('open') || !touchMoved) return;
 const dx = e.changedTouches[0].clientX - touchStartX;
 const dy = e.changedTouches[0].clientY - touchStartY;
 if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
 lbNav(dx > 0 ? -1 : 1);
 }
});
 
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
 
/* ══════════════════════════════
 FORM
══════════════════════════════ */
function submitForm() {
 const name = (document.getElementById('f-name') || {}).value || '';
 const email = (document.getElementById('f-email') || {}).value || '';
 const msg = (document.getElementById('f-msg') || {}).value || '';
 if (!name.trim() || !email.trim() || !msg.trim()) {
 showToast(curLang==='ko' ? '모든 항목을 입력해주세요' : 'Please fill in all fields'); return;
 }
 if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
 showToast(curLang==='ko' ? '올바른 이메일을 입력해주세요' : 'Valid email required'); return;
 }
 const sub = encodeURIComponent('[레조네이트투어] ' + name);
 const bod = encodeURIComponent(msg + ' | ' + email);
 window.location.href = 'mailto:' + SITE.email + '?subject=' + sub + '&body=' + bod;
 showToast(curLang === 'ko' ? '메일 앱이 열립니다 ✓' : 'Opening mail app ✓');
}
 
/* ══════════════════════════════
 TOAST
══════════════════════════════ */
function toast(msg, type) {
 const t = document.getElementById('toast');
 t.textContent = msg;
 t.style.background = type === 'err' ? '#c62828' : '#171a20';
 t.style.opacity = '1';
 t.style.transform = 'translateX(-50%) translateY(0)';
 clearTimeout(t._t);
 t._t = setTimeout(() => {
 t.style.opacity = '0';
 t.style.transform = 'translateX(-50%) translateY(70px)';
 }, 3800);
}
 
/* ══════════════════════════════
 INIT
══════════════════════════════ */
updateNavMode();
updateLCButton();
nav('home');
// Ensure schedule header hidden on load
const _sh = document.querySelector('.sched-sticky-header');
if (_sh) _sh.classList.remove('visible');
 
/* ═══════════════════════════════════════════════════
 DRAG-TRACK BUTTON INTERACTION
 - Touch down: highlight element under finger
 - Drag: highlight follows finger in real time
 - Touch up: fires action on element under finger
 - Like iOS button/tab bar behavior
═══════════════════════════════════════════════════ */
(function(){
 const SEL = '.dtab,.jnode,.nav-tab,.nav-logo-btn,.mob-menu li button,.btn-book,.btn-w,.btn-d,.btn-sm,.btn-lang,.plan-btn,.f-submit,.day-nav-btn,.soc-btn,.footer-links button,.c-info-row,.rate-refresh,.btn-outline,#modal-close-btn,.ham-item,.mob-btn,.ham-close,.ham-cta,.course-tab,.lc-option,.pd-item,.tee-btn,.faq-q,.faq-cat,.country-tab,.region-tab,.act-item,.lb-close,.lb-prev,.lb-next';;
 
 let activeEl = null;
 let _tx0 = undefined, _ty0 = undefined, _moved = false;
 
 function getElAt(x, y) {
 // Get topmost element at coordinates, then find closest matching selector
 const els = document.elementsFromPoint(x, y);
 for (const el of els) {
 const match = el.closest(SEL);
 if (match) return match;
 }
 return null;
 }
 
 function activate(el, x, y) {
 if (activeEl === el) return;
 deactivate();
 activeEl = el;
 el.classList.add('pressing');
 spawnRipple(el, x, y);
 }
 
 function deactivate() {
 if (!activeEl) return;
 activeEl.classList.remove('pressing');
 activeEl = null;
 }
 
 function spawnRipple(el, x, y) {
 const rect = el.getBoundingClientRect();
 const dot = document.createElement('span');
 dot.className = 'ripple-dot';
 dot.style.left = (x - rect.left) + 'px';
 dot.style.top = (y - rect.top) + 'px';
 // ensure el can contain the ripple
 const cs = getComputedStyle(el);
 if (cs.position === 'static') el.style.position = 'relative';
 if (cs.overflow !== 'hidden') el.style.overflow = 'hidden';
 el.appendChild(dot);
 setTimeout(() => dot.remove(), 520);
 }
 
 function fireClick(el) {
 if (!el) return;
 var a = el.closest ? el.closest('a[href]') : null; // 링크 내부 요소를 눌러도 이동
 var t = a || el;
 if (typeof t.click === 'function') t.click();
 }
 
 /* ── TOUCH EVENTS ── */
 document.addEventListener('touchstart', function(e) {
 const t = e.touches[0];
 const el = getElAt(t.clientX, t.clientY);
 if (el) {
 activate(el, t.clientX, t.clientY);
 }
 _tx0 = t.clientX; _ty0 = t.clientY; _moved = false;
 }, { passive: true });

 document.addEventListener('touchmove', function(e) {
 const t = e.touches[0];
 if (t && (_tx0 !== undefined) && (Math.abs(t.clientX - _tx0) > 12 || Math.abs(t.clientY - _ty0) > 12)) _moved = true;
 const el = getElAt(t.clientX, t.clientY);
 if (el !== activeEl) {
 // Finger dragged to a different button — switch highlight
 deactivate();
 if (el) activate(el, t.clientX, t.clientY);
 }
 }, { passive: true });

 document.addEventListener('touchend', function(e) {
 const t = e.changedTouches[0];
 // 링크는 getElAt 대상이 아니므로 여기서 직접 처리 (터치에서 링크가 죽는 문제)
 var _tgt = e.target, _link = (_tgt && _tgt.closest) ? _tgt.closest('a[href]') : null;
 if (_link && !_moved) {
 var _href = _link.getAttribute('href');
 e.preventDefault();
 _moved = false;
 deactivate();
 setTimeout(function(){
 if (_link.target === '_blank') window.open(_link.href, '_blank', 'noopener');
 else if (_href) window.location.href = _href;
 }, 60);
 return;
 }
 const el = getElAt(t.clientX, t.clientY);
 deactivate();
 // 스와이프/드래그(이동량 > 12px)였다면 클릭을 발화하지 않음 — 버거메뉴 열린 채 오른쪽 스와이프해도 메뉴 동작이 일어나지 않도록
 if (!_moved && el) {
 var a = el.closest ? el.closest('a[href]') : null;
 if (a) {
 // 터치에서 링크가 안 열리는 환경 대비: 직접 이동
 setTimeout(function(){
 var href = a.getAttribute('href');
 if (a.target === '_blank') { window.open(a.href, '_blank', 'noopener'); }
 else if (href) { window.location.href = href; }
 }, 60);
 } else {
 setTimeout(() => fireClick(el), 60);
 }
 }
 // 처리한 경우에만 고스트 클릭 차단 (처리 못 한 요소는 네이티브 클릭 허용)
 if (el || _link) e.preventDefault();
 _moved = false;
 }, { passive: false });
 
 document.addEventListener('touchcancel', function() {
 deactivate();
 }, { passive: true });
 
 /* ── MOUSE EVENTS (desktop fallback) ── */
 document.addEventListener('mousedown', function(e) {
 const el = e.target.closest(SEL);
 if (el) activate(el, e.clientX, e.clientY);
 });
 
 document.addEventListener('mousemove', function(e) {
 if (!activeEl) return;
 // If button is held and mouse moves off, deactivate
 const el = e.target.closest(SEL);
 if (el !== activeEl) deactivate();
 });
 
 document.addEventListener('mouseup', function(e) {
 deactivate();
 // Normal click will fire naturally on mouse — no need to re-fire
 });
 
 document.addEventListener('mouseleave', function() {
 deactivate();
 }, true);
 
})();
 
 
/* ── HAMBURGER SHEET ── */
function openHam() {
 var hs = document.getElementById('ham-sheet'), ho = document.getElementById('ham-overlay');
 if (hs) hs.removeAttribute('inert');
 if (ho) ho.removeAttribute('inert');
 hs.classList.add('open');
 ho.classList.add('open');
 document.body.style.overflow = 'hidden';
 document.addEventListener('keydown', hamEsc);
 var firstBtn = hs.querySelector('button:not(.ham-item-disabled)');
 if (firstBtn) { try { firstBtn.focus(); } catch (e) {} }
 
 // Overlay — tap outside to close (bypass drag-track preventDefault)
 var ov = document.getElementById('ham-overlay');
 ov.ontouchend = function(e) { e.stopPropagation(); closeHam(); };
 ov.onclick = closeHam;
 
 // ham-items, close, cta — all get native touch handlers
 document.querySelectorAll('#ham-sheet button:not(.ham-item-disabled)').forEach(function(btn) {
 btn.ontouchend = function(e) {
 e.stopPropagation();
 try { btn.click(); } catch(err) {}
 };
 });
}
function hamEsc(e) { if (e.key === 'Escape') { e.preventDefault(); closeHam(); } }
function closeHam() {
 var hs = document.getElementById('ham-sheet'), ho = document.getElementById('ham-overlay');
 hs.classList.remove('open');
 ho.classList.remove('open');
 /* 닫힌 드로어로 키보드 포커스가 들어가지 않게 (WCAG 2.4.7) */
 hs.setAttribute('inert', '');
 ho.setAttribute('inert', '');
 document.body.style.overflow = '';
 document.removeEventListener('keydown', hamEsc);
}
 
 
/* ═══ AUTO-ROTATING REVIEWS ═══ (제거됨 — 고객 후기 페이지 삭제) */

 
 
 
/* ═══ DIRECT IMAGE LIGHTBOX ═══ */
function showDirectImage(key) {
 var src = imgs[key] || '';
 if (!src || src.indexOf('data:') !== 0) return;
 var lb = document.getElementById('lightbox');
 var img = document.getElementById('lb-img');
 if (img) {
 img.src = src;
 img.style.cursor = 'pointer';
 }
 // Hide prev/next buttons for single-image mode
 var prev = document.querySelector('.lb-prev');
 var next = document.querySelector('.lb-next');
 var info = document.querySelector('.lb-info');
 if (prev) prev.style.display = 'none';
 if (next) next.style.display = 'none';
 if (info) info.style.display = 'none';
 lb.classList.add('open');
 lb.setAttribute('data-single', '1');
 document.body.style.overflow = 'hidden';
}
 
// Also make schedule day images open in lightbox
function showDayImage(dayIdx) {
 if (typeof dayImg === 'function') {
 showDirectImageBySrc(dayImg(dayIdx));
 }
}
function showDirectImageBySrc(src) {
 if (!src || src.indexOf('data:') !== 0) return;
 var lb = document.getElementById('lightbox');
 var img = document.getElementById('lb-img');
 if (img) {
 img.src = src;
 img.style.cursor = 'pointer';
 }
 var prev = document.querySelector('.lb-prev');
 var next = document.querySelector('.lb-next');
 var info = document.querySelector('.lb-info');
 if (prev) prev.style.display = 'none';
 if (next) next.style.display = 'none';
 if (info) info.style.display = 'none';
 lb.classList.add('open');
 lb.setAttribute('data-single', '1');
 document.body.style.overflow = 'hidden';
}
 
function showDirectVideo(vidId) {
 if (!vidId) return;
 // 통합 연속 뷰어: 이 영상을 라이트박스에서 자동 이어보기 시작
 var idx = -1;
 for (var i=0; i<HOME_VIDEOS.length; i++){ if (HOME_VIDEOS[i].id === vidId) { idx = i; break; } }
 if (idx >= 0) {
 openLightbox((typeof GAL_ITEMS !== 'undefined' ? GAL_ITEMS.length : 0) + idx);
 return;
 }
 // fallback: 단일 영상 직접 재생
 var lb = document.getElementById('lightbox');
 var vwrap = document.getElementById('lb-vid');
 var frame = document.getElementById('lb-frame');
 var img = document.getElementById('lb-img');
 if (vwrap) vwrap.style.display = 'block';
 if (frame) frame.src = ytEmbed(vidId);
 if (img) img.style.display = 'none';
 lb.classList.add('open');
 lb.setAttribute('data-single', '1');
 document.body.style.overflow = 'hidden';
}
 
// Restore nav buttons when lightbox is closed (for gallery page)
var _origCloseLightbox = closeLightbox;
closeLightbox = function() {
 var prev = document.querySelector('.lb-prev');
 var next = document.querySelector('.lb-next');
 var info = document.querySelector('.lb-info');
 if (prev) prev.style.display = '';
 if (next) next.style.display = '';
 if (info) info.style.display = '';
 var lb = document.getElementById('lightbox');
 if (lb) lb.removeAttribute('data-single');
 _origCloseLightbox();
};

/* ── 취향 선택 (구성 탭) ── */
function actToggle(el){ el.classList.toggle('on'); actCount(); }
(function(){
 var _tx=0,_ty=0,_drag=false;
 document.addEventListener('touchstart',function(e){var t=e.touches[0];if(t){_tx=t.clientX;_ty=t.clientY;}_drag=false;},{passive:true});
 document.addEventListener('touchmove',function(e){if(!_drag){var t=e.touches[0];if(t&&(Math.abs(t.clientX-_tx)>10||Math.abs(t.clientY-_ty)>10)){_drag=true;}}},{passive:true});
 document.addEventListener('click',function(e){if(_drag){if(e.target.closest&&e.target.closest('#finderModal')){_drag=false;return;}e.stopPropagation();e.preventDefault();_drag=false;}},true);
})();
function actCount(){
 var n = document.querySelectorAll('.act-item.on').length;
 var el = document.getElementById('act-count');
 if (el) el.textContent = n + ' ' + (curLang === 'ko' ? '개 선택됨' : 'selected');
}
function actSend(){
 var items = [].slice.call(document.querySelectorAll('.act-item.on')).map(function(el){
 return curLang === 'ko' ? el.getAttribute('data-ko') : el.getAttribute('data-en');
 });
 if (!items.length){ alert(curLang === 'ko' ? '먼저 관심 있는 항목을 선택해 주세요' : 'Please select your interests first'); return; }
 var L = curLang === 'ko';
 var body = (L ? '관심 항목:\n' : 'Interested in:\n') + items.map(function(s){ return '- ' + s; }).join('\n') + '\n\n' + (L ? '이름 / 연락처: ' : 'Name / Contact: ');
 window.location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(L ? '[레조네이트투어] 맞춤 여행 문의' : '[Resonate Tour] Custom Tour Inquiry') + '&body=' + encodeURIComponent(body);
}

 
/* ═══ GALLERY SHOWCASE ROTATION ═══ */
/* ── 여정 영상 목록 (YouTube) ── */
var HOME_VIDEOS = [
 {id:'togOf_PZG14', type:'shorts'},
 {id:'26eA6_mfd28', type:'shorts'},
 {id:'LuDAOPw8esI', type:'shorts'},
 {id:'IIDC7TaCBz4', type:'shorts'},
 {id:'PpZXIidJng0', type:'shorts'},
 {id:'lh4tyRGT9Eg', type:'shorts'},
 {id:'mKIF8rCz7C4', type:'shorts'},
 {id:'133fE5fKb8Y', type:'shorts'},
 {id:'1EoqSikjT0w', type:'shorts'},
 {id:'mcv_nloRK6Q', type:'shorts'},
 {id:'q-pih3bqyhU', type:'video'},
 {id:'SLgqcaJqGCI', type:'video'},
 {id:'Lbe-ddLf4y8', type:'shorts'},
 {id:'vvejrrQDKyw', type:'shorts'},
 {id:'Gxyfgru2wRg', type:'shorts'},
 {id:'1kwijddhy5g', type:'shorts'}
];
function ytUrl(v) { return v.type === 'shorts' ? 'https://www.youtube.com/shorts/' + v.id : 'https://www.youtube.com/watch?v=' + v.id; }
function ytPoster(v) { return 'https://i.ytimg.com/vi/' + v.id + (v.type === 'shorts' ? '/oardefault.jpg' : '/hqdefault.jpg'); }

(function(){
 var GALLERY_ITEMS = [];
 var poolReady = false;
 function buildPool() {
 if (poolReady) return;
 // 사진: 갤러리 페이지에 직접 업로드된 사진들(GAL_ITEMS)을 그대로 사용
 var photos = [];
 if (typeof GAL_ITEMS !== 'undefined' && GAL_ITEMS.length) {
 photos = GAL_ITEMS.map(function(p) {
 return {key: p.key, type: 'img', day_ko: p.day_ko || '', day_en: p.day_en || '', name_ko: p.name_ko || '', name_en: p.name_en || '', tag: p.tag || ''};
 });
 }
 // 영상: HOME_VIDEOS 전체
 GALLERY_ITEMS = photos.concat(HOME_VIDEOS.map(function(v, i) {
 return {key:'yt-v-' + i, type:'video', url: ytUrl(v), poster: ytPoster(v), day_ko:'영상', day_en:'Video', name_ko:'여정 영상 ' + (i + 1), name_en:'Journey Film ' + (i + 1), tag:'YouTube'};
 }));
 poolReady = true;
 }
 
 // 영상 항목은 {key, type:'video', url:'<YouTube URL>', poster:'<이미지파일>'} 형식으로 추가하면
 // 카드에 재생 버튼이 뜨고 클릭 시 새 탭에서 영상이 열립니다. (poster 생략 시 imgs[key] 사용)
 var lastIdx0 = -1, lastIdx1 = -1, lastIdx2 = -1;

 function openShowcaseCard(slot) {
 var slotEl = document.getElementById('gal-slot-'+slot);
 if (!slotEl) return;
 if (slotEl.getAttribute('data-type') === 'video' && slotEl.getAttribute('data-url')) {
 var vurl = slotEl.getAttribute('data-url');
 var m2 = vurl.match(/(?:shorts\/|watch\?v=)([A-Za-z0-9_-]{6,})/);
 if (m2) { showDirectVideo(m2[1]); } else if (/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(vurl)) { window.open(vurl, '_blank', 'noopener'); }
 return;
 }
 var img = document.getElementById('gal-img-'+slot);
 var key = img ? (img.getAttribute('data-key') || '') : '';
 if (key) {
 for (var i = 0; i < LB_POOL.length; i++) {
 if (LB_POOL[i].type === 'img' && LB_POOL[i].key === key) { openLightbox(i); return; }
 }
 }
 if (img && img.src) showDirectImageBySrc(img.src);
 }
 window.openShowcaseCard = openShowcaseCard; // 인라인 onclick에서 사용

 function updateCard(slot, item) {
 var img = document.getElementById('gal-img-'+slot);
 var slotEl = document.getElementById('gal-slot-'+slot);
 var play = document.getElementById('gal-play-'+slot);
 if (!img) return;
 var isVideo = item.type === 'video' && item.url;
 img.style.opacity='0';
 img.onerror = function(){ this.onerror = null; if (this.getAttribute('data-fallback') !== '1') { this.setAttribute('data-fallback','1'); this.src = 'golfpic1.webp'; } };
 setTimeout(function(){
 img.setAttribute('data-fallback','0');
 img.src = isVideo ? (item.poster || imgs[item.key] || '') : (imgs[item.key] || '');
 if (!img.alt) img.alt = item.title || item.caption || (document.documentElement.lang==='en' ? 'Golf course photo' : '골프코스 갤러리 사진');
 img.setAttribute('data-key', item.key);
 if (slotEl) {
 slotEl.setAttribute('data-type', isVideo ? 'video' : 'img');
 slotEl.setAttribute('data-url', isVideo ? item.url : '');
 }
 if (play) play.style.display = isVideo ? 'flex' : 'none';
 img.style.opacity='1';
 }, 350);
 }

 function rotate() {
 var pool = [];
 for (var i=0;i<GALLERY_ITEMS.length;i++) if (GALLERY_ITEMS[i].type === 'img') pool.push(i);
 if (pool.length === 0) { for (var k=0;k<GALLERY_ITEMS.length;k++) pool.push(k); }
 if (pool.length === 1) {
 lastIdx0 = pool[0]; updateCard(0, GALLERY_ITEMS[pool[0]]); updateCard(1, GALLERY_ITEMS[pool[0]]); updateCard(2, GALLERY_ITEMS[pool[0]]); return;
 }
 function pick(exclude){
 var avail = pool.filter(function(i){ return exclude.indexOf(i) === -1; });
 if (!avail.length) avail = pool.filter(function(i){ return i !== exclude[0]; });
 if (!avail.length) avail = pool;
 return avail[Math.floor(Math.random()*avail.length)];
 }
 var idx0 = pick([lastIdx0, lastIdx1, lastIdx2]);
 var idx1 = pick([idx0, lastIdx0, lastIdx1, lastIdx2]);
 var idx2 = pick([idx0, idx1, lastIdx0, lastIdx1, lastIdx2]);
 lastIdx0 = idx0; lastIdx1 = idx1; lastIdx2 = idx2;
 updateCard(0, GALLERY_ITEMS[idx0]);
 updateCard(1, GALLERY_ITEMS[idx1]);
 updateCard(2, GALLERY_ITEMS[idx2]);
 }

 function initGallery() {
 if (!document.getElementById('gal-img-0')) return;
 buildPool();
 rotate();
 setInterval(rotate, 5000);
 }
 
 setTimeout(initGallery, 150);
})();

/* ── 홈 시네마틱 필름 (HOME_FILM_URL 지정 시 고정 영상, 아니면 여정 영상 중 랜덤 재생) ── */
var HOME_FILM_URL = ''; // 예: 'https://www.youtube.com/watch?v=XXXX'
function playFilm() {
 if (HOME_FILM_URL && /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(HOME_FILM_URL)) { window.open(HOME_FILM_URL, '_blank', 'noopener'); return; }
 if (HOME_VIDEOS.length) {
 var v = HOME_VIDEOS[Math.floor(Math.random() * HOME_VIDEOS.length)];
 var filmUrl = ytUrl(v);
 if (/^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(filmUrl)) window.open(filmUrl, '_blank', 'noopener');
 return;
 }
 nav('gallery');
}
 
 
/* ═══ JS PARALLAX FALLBACK for hero backgrounds ═══ */
(function(){
 var heroes = document.querySelectorAll('.hero-slide');
 if (!heroes.length) return;
 
 // Only apply on desktop where performance is fine
 var isMobile = /Mobi|Android/i.test(navigator.userAgent);
 if (isMobile) return;
 
 function applyParallax() {
 heroes.forEach(function(hero) {
 var rect = hero.getBoundingClientRect();
 var visible = rect.bottom > 0 && rect.top < window.innerHeight;
 if (!visible) return;
 var bg = hero.querySelector('.hero-bg');
 if (!bg) return;
 // How far scrolled through the hero (0 = top, 1 = bottom)
 var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
 // Move bg at 40% of scroll speed = parallax depth
 var offset = (progress - 0.5) * 120;
 bg.style.transform = 'translateY(' + offset + 'px) scale(1.18)';
 });
 }
 
 window.addEventListener('scroll', applyParallax, { passive: true });
 applyParallax();
})();
 
 
/* ═══ GALLERY PAGE ═══ */
const GAL_ITEMS = [
 // Alisal River Course (arr 1-8)
 {key:'g-arr-1',day_ko:'Alisal',day_en:'Alisal',name_ko:'River Course — 알리살 ①',name_en:'River Course — Alisal ①',tag:'Alisal Ranch',tall:true},
 {key:'g-arr-2',day_ko:'Alisal',day_en:'Alisal',name_ko:'알리살 코스 전경 ②',name_en:'Alisal Course View ②',tag:'Alisal Ranch',tall:false},
 {key:'g-arr-3',day_ko:'Alisal',day_en:'Alisal',name_ko:'알리살 페어웨이 ③',name_en:'Alisal Fairway ③',tag:'Alisal Ranch',tall:false},
 {key:'g-arr-4',day_ko:'Alisal',day_en:'Alisal',name_ko:'알리살 그린 ④',name_en:'Alisal Green ④',tag:'Alisal Ranch',tall:false},
 {key:'g-arr-5',day_ko:'Alisal',day_en:'Alisal',name_ko:'알리살 클럽하우스 ⑤',name_en:'Alisal Clubhouse ⑤',tag:'Alisal Ranch',tall:false},
 {key:'g-arr-6',day_ko:'Alisal',day_en:'Alisal',name_ko:'알리살 마운틴뷰 ⑥',name_en:'Alisal Mountain View ⑥',tag:'Alisal Ranch',tall:false},
 {key:'g-arr-7',day_ko:'Alisal',day_en:'Alisal',name_ko:'알리살 티박스 ⑦',name_en:'Alisal Tee Box ⑦',tag:'Alisal Ranch',tall:false},
 {key:'g-arr-8',day_ko:'Alisal',day_en:'Alisal',name_ko:'알리살 시그니처홀 ⑧',name_en:'Alisal Signature Hole ⑧',tag:'Alisal Ranch',tall:false},
 // Cross Creek GC (cc 1-3)
 {key:'g-cc-1',day_ko:'Temecula',day_en:'Temecula',name_ko:'크로스 크릭 GC ①',name_en:'Cross Creek GC ①',tag:'Cross Creek',tall:true},
 {key:'g-cc-2',day_ko:'Temecula',day_en:'Temecula',name_ko:'CC 페어웨이 ②',name_en:'CC Fairway ②',tag:'Cross Creek',tall:false},
 {key:'g-cc-3',day_ko:'Temecula',day_en:'Temecula',name_ko:'CC 클럽하우스 ③',name_en:'CC Clubhouse ③',tag:'Cross Creek',tall:false},
 // Golf Club of California (gcc 1-14)
 {key:'g-gcc-1',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'골프클럽 오브 캘리포니아 ①',name_en:'Golf Club of California ①',tag:'Golf Club CA',tall:true},
 {key:'g-gcc-2',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 시그니처홀 ②',name_en:'GCC Signature Hole ②',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-3',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 페어웨이 ③',name_en:'GCC Fairway ③',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-4',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 그린 ④',name_en:'GCC Green ④',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-5',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 벙커샷 ⑤',name_en:'GCC Bunker ⑤',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-6',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 티박스 ⑥',name_en:'GCC Tee Box ⑥',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-7',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 워터해저드 ⑦',name_en:'GCC Water Hazard ⑦',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-8',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 파노라마 ⑧',name_en:'GCC Panorama ⑧',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-9',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 코스전경 ⑨',name_en:'GCC Course View ⑨',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-10',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 선셋 ⑩',name_en:'GCC Sunset ⑩',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-11',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 드라이빙레인지 ⑪',name_en:'GCC Driving Range ⑪',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-12',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 클럽하우스 ⑫',name_en:'GCC Clubhouse ⑫',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-13',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 마운틴뷰 ⑬',name_en:'GCC Mountain View ⑬',tag:'Golf Club CA',tall:false},
 {key:'g-gcc-14',day_ko:'Fallbrook',day_en:'Fallbrook',name_ko:'GCC 에어리얼 ⑭',name_en:'GCC Aerial ⑭',tag:'Golf Club CA',tall:false},
 // Sandpiper GC (sp 1-17)
 {key:'g-sp-1',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'샌드파이퍼 GC ①',name_en:'Sandpiper GC ①',tag:'Sandpiper',tall:true},
 {key:'g-sp-2',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 오션뷰 홀 ②',name_en:'SP Ocean View Hole ②',tag:'Sandpiper',tall:false},
 {key:'g-sp-3',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 페어웨이 ③',name_en:'SP Fairway ③',tag:'Sandpiper',tall:false},
 {key:'g-sp-4',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 그린사이드 ④',name_en:'SP Greenside ④',tag:'Sandpiper',tall:false},
 {key:'g-sp-5',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 티박스 ⑤',name_en:'SP Tee Box ⑤',tag:'Sandpiper',tall:false},
 {key:'g-sp-6',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 클리프사이드 ⑥',name_en:'SP Cliffside ⑥',tag:'Sandpiper',tall:false},
 {key:'g-sp-7',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 코스전경 ⑦',name_en:'SP Course View ⑦',tag:'Sandpiper',tall:false},
 {key:'g-sp-8',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 선셋뷰 ⑧',name_en:'SP Sunset View ⑧',tag:'Sandpiper',tall:false},
 {key:'g-sp-9',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 번커 ⑨',name_en:'SP Bunker ⑨',tag:'Sandpiper',tall:false},
 {key:'g-sp-10',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 시그니처홀 ⑩',name_en:'SP Signature ⑩',tag:'Sandpiper',tall:false},
 {key:'g-sp-11',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 그린 ⑪',name_en:'SP Green ⑪',tag:'Sandpiper',tall:false},
 {key:'g-sp-12',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 에어리얼 ⑫',name_en:'SP Aerial ⑫',tag:'Sandpiper',tall:false},
 {key:'g-sp-13',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 클럽하우스 ⑬',name_en:'SP Clubhouse ⑬',tag:'Sandpiper',tall:false},
 {key:'g-sp-14',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 파노라마 ⑭',name_en:'SP Panorama ⑭',tag:'Sandpiper',tall:false},
 {key:'g-sp-15',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 워터뷰 ⑮',name_en:'SP Water View ⑮',tag:'Sandpiper',tall:false},
 {key:'g-sp-16',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 드라이빙 ⑯',name_en:'SP Driving ⑯',tag:'Sandpiper',tall:false},
 {key:'g-sp-17',day_ko:'StBarbara',day_en:'StBarbara',name_ko:'SP 마운틴배경 ⑰',name_en:'SP Mountain Backdrop ⑰',tag:'Sandpiper',tall:false},
 // The Crossings at Carlsbad (tc 1-10)
 {key:'g-tc-1',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'더 크로싱스 ①',name_en:'The Crossings ①',tag:'The Crossings',tall:true},
 {key:'g-tc-2',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 코스 파노라마 ②',name_en:'TC Panorama View ②',tag:'The Crossings',tall:false},
 {key:'g-tc-3',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 페어웨이 ③',name_en:'TC Fairway ③',tag:'The Crossings',tall:false},
 {key:'g-tc-4',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 그린 ④',name_en:'TC Green ④',tag:'The Crossings',tall:false},
 {key:'g-tc-5',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 오션뷰 ⑤',name_en:'TC Ocean View ⑤',tag:'The Crossings',tall:false},
 {key:'g-tc-6',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 티박스 ⑥',name_en:'TC Tee Box ⑥',tag:'The Crossings',tall:false},
 {key:'g-tc-7',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 클럽하우스 ⑦',name_en:'TC Clubhouse ⑦',tag:'The Crossings',tall:false},
 {key:'g-tc-8',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 선셋 ⑧',name_en:'TC Sunset ⑧',tag:'The Crossings',tall:false},
 {key:'g-tc-9',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 벙커 ⑨',name_en:'TC Bunker ⑨',tag:'The Crossings',tall:false},
 {key:'g-tc-10',day_ko:'Carlsbad',day_en:'Carlsbad',name_ko:'TC 에어리얼 ⑩',name_en:'TC Aerial ⑩',tag:'The Crossings',tall:false},
 // Palm Springs desert course (ps 1-11)
 {key:'g-ps-1',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'팜스프링스 데저트 코스 ①',name_en:'Palm Springs Desert Course ①',tag:'Palm Springs',tall:false},
 {key:'g-ps-2',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 마운틴뷰 페어웨이 ②',name_en:'PS Mountain View Fairway ②',tag:'Palm Springs',tall:false},
 {key:'g-ps-3',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 팜트리 그린 ③',name_en:'PS Palm Tree Green ③',tag:'Palm Springs',tall:false},
 {key:'g-ps-4',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 빌라뷰 홀 ④',name_en:'PS Villa View Hole ④',tag:'Palm Springs',tall:false},
 {key:'g-ps-5',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 데저트 페어웨이 ⑤',name_en:'PS Desert Fairway ⑤',tag:'Palm Springs',tall:false},
 {key:'g-ps-6',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 시그니처홀 ⑥',name_en:'PS Signature Hole ⑥',tag:'Palm Springs',tall:false},
 {key:'g-ps-7',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 코스 파노라마 ⑦',name_en:'PS Course Panorama ⑦',tag:'Palm Springs',tall:false},
 {key:'g-ps-8',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 록가든 그린 ⑧',name_en:'PS Rock Garden Green ⑧',tag:'Palm Springs',tall:false},
 {key:'g-ps-9',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 선셋 페어웨이 ⑨',name_en:'PS Sunset Fairway ⑨',tag:'Palm Springs',tall:false},
 {key:'g-ps-10',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 리조트뷰 홀 ⑩',name_en:'PS Resort View Hole ⑩',tag:'Palm Springs',tall:false},
 {key:'g-ps-11',day_ko:'PalmSprings',day_en:'PalmSprings',name_ko:'PS 데저트 전경 ⑪',name_en:'PS Desert Vista ⑪',tag:'Palm Springs',tall:false},
];
let lbIndex = 0;
 
function buildGallery() {
 const grid = document.getElementById('galGrid');
 if (!grid) return;
 var gver = (typeof GAL_ITEMS !== 'undefined' ? GAL_ITEMS.length : 0);
 if (grid.dataset.built === String(gver)) return;
 grid.dataset.built = String(gver);
 const L = curLang;

 
 /* 2027-01-01: 사진 창 — 셔플 큐(루프 전 중복 없음) 2초마다 좌우 슬라이드, 클릭 시 라이트박스 */
 grid.classList.add('gal-single');
 grid.innerHTML = '<div class="gal-photowin" id="galPhotoWin" role="button" tabindex="0" aria-label="갤러리 사진 보기">'
  + '<img class="gp-slide" id="galPhotoWinA" alt="" decoding="async">'
  + '<img class="gp-slide" id="galPhotoWinB" alt="" decoding="async">'
  + '</div>';
 var pwWin = document.getElementById('galPhotoWin');
 var pslides = [document.getElementById('galPhotoWinA'), document.getElementById('galPhotoWinB')];
 var pActive = 0, pwIdx = -1, pwQueue = [], pwQi = 0;
 function pwShuffle(){
  pwQueue = GAL_ITEMS.map(function(_, k){ return k; });
  for (var k = pwQueue.length - 1; k > 0; k--) { var r = Math.floor(Math.random() * (k + 1)); var t = pwQueue[k]; pwQueue[k] = pwQueue[r]; pwQueue[r] = t; }
  if (pwQueue.length > 1 && pwQueue[0] === pwIdx) { var t2 = pwQueue[0]; pwQueue[0] = pwQueue[1]; pwQueue[1] = t2; }
  pwQi = 0;
 }
 function pwShow(n){
  pwIdx = n;
  var it = GAL_ITEMS[n]; if (!it) return;
  var cur = pslides[pActive], nxt = pslides[1 - pActive];
  nxt.style.transition = 'none';
  nxt.style.transform = 'translateX(100%)';
  nxt.src = imgs[it.key] || '';
  nxt.alt = (curLang === 'ko' ? it.name_ko : it.name_en) || '';
  var run = function(){
   requestAnimationFrame(function(){
    nxt.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';
    cur.style.transition = 'transform .5s cubic-bezier(.4,0,.2,1)';
    nxt.style.transform = 'translateX(0)';
    cur.style.transform = 'translateX(-100%)';
   });
   pActive = 1 - pActive;
  };
  if (nxt.complete && nxt.naturalWidth) run(); else nxt.onload = run;
 }
 function pwNext(force){
  if (GAL_ITEMS.length < 2) return;
  if (!force) {
   var page = document.getElementById('pg-gallery');
   if (page && !page.classList.contains('act')) return;
  }
  if (pwQi >= pwQueue.length) pwShuffle();
  pwShow(pwQueue[pwQi++]);
 }
 pwShuffle();
 pwNext(true);
 if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
  if (window.__galPhotoTimer) clearInterval(window.__galPhotoTimer);
  window.__galPhotoTimer = setInterval(pwNext, 2000);
 }
 if (pwWin) {
  pwWin.onclick = function(){ if (pwIdx >= 0) openLightbox(pwIdx); };
  pwWin.onkeydown = function(e){ if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); pwWin.click(); } };
 }

 // Hero parallax
 initGalHeroParallax();
 // 여정 영상 rail
 buildGalleryVideos();
}

function buildGalleryVideos() {
 var rail = document.getElementById('galVideoRail');
 if (!rail) return;
 var ver = (typeof HOME_VIDEOS !== 'undefined' ? HOME_VIDEOS.length : 0) + ':' + (typeof GAL_ITEMS !== 'undefined' ? GAL_ITEMS.length : 0);
 if (rail.dataset.built === ver) return;
 rail.dataset.built = ver;
 if (!HOME_VIDEOS.length) return;
 /* 2027-01-01: 영상도 한 창으로 — muted 자동재생(셔플 shorts loop), 화면 근접 시 로드, 클릭 → 라이트박스 */
 var list = HOME_VIDEOS.map(function(v, i){ return {v:v, i:i}; }).filter(function(o){ return o.v.type !== 'video'; });
 if (!list.length) list = HOME_VIDEOS.map(function(v, i){ return {v:v, i:i}; });
 for (var gi = list.length - 1; gi > 0; gi--) { var gj = Math.floor(Math.random() * (gi + 1)); var gt = list[gi]; list[gi] = list[gj]; list[gj] = gt; }
 var first = list[0];
 var ids = list.map(function(o){ return o.v.id; });
 var vsrc = 'https://www.youtube.com/embed/' + encodeURIComponent(first.v.id)
  + '?autoplay=1&mute=1&loop=1&playlist=' + ids.map(encodeURIComponent).join(',')
  + '&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3';
 rail.innerHTML = '<div class="gal-vwin" id="galVideo">'
  + '<iframe class="gal-vframe" title="Journey films" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen tabindex="-1"></iframe>'
  + '<button type="button" class="gal-vhit" aria-label="영상 전체 화면으로 보기"><span class="gal-vplay" aria-hidden="true"></span></button>'
  + '</div>';
 var winEl = document.getElementById('galVideo');
 var ifr = winEl.querySelector('iframe');
 ifr.src = 'about:blank';
 var hit = winEl.querySelector('.gal-vhit');
 if (hit) hit.onclick = function(){ if (typeof openLightbox === 'function') openLightbox(GAL_ITEMS.length + first.i); };
 if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ ifr.src = vsrc; io.disconnect(); } }); }, {rootMargin:'200px'});
  io.observe(winEl);
 } else { ifr.src = vsrc; }
}

 /* ── 홈 시네마틱 저니 영상 (연속 자동재생) ──
 YouTube IFrame API(YT.Player)를 단일 인스턴스로만 사용해 영상을 연속 재생한다.
 iframe의 src를 통째로 재로딩하거나 postMessage 커맨드에 의존하면 모바일에서
 두 번째 영상부터 자동재생이 차단된다. 같은 플레이어를 유지한 채 loadVideoById로
 전환하고 onStateChange(ENDED)가 다음 영상으로 진행시키므로, muted 자동재생이
 계속 허용된다. 예비 타이머(watchdog)는 종료 신호 누락 환경의 백업이다. */
 var _landingTimer = null, _landingDur = 0;
 function _clearLandingTimer(){ if (_landingTimer){ clearTimeout(_landingTimer); _landingTimer = null; } }
 function _armLandingWatchdog(sec){
 _clearLandingTimer();
 if (!sec || sec <= 0) sec = 45; // 알 수 없으면 45초 후 전환
 _landingTimer = setTimeout(function(){ _landingTimer = null; advanceLandingVideo(); }, sec * 1000 + 1500);
 }
 var ytPlayer = null, ytReady = false;
 function initYTPlayer() {
 var pod = document.getElementById('journeyPlayer');
 if (!pod || ytPlayer) return;
 /* 2026-12-12 QA: 화면에 보이지 않는(0x0) 플레이어에 1.4MB 자동재생하던 문제.
    보이는 크기가 없으면 초기화하지 않는다. */
 try{ var _r = pod.getBoundingClientRect(); if (_r.height < 80 || _r.width < 80) return; }catch(e){}
 if (typeof HOME_VIDEOS === 'undefined' || !HOME_VIDEOS.length) return;
 /* 2026-12-22: 첫 영상도 랜덤 + 첫 프레임부터 영상 비율에 맞는 크기 (9:16 short는 380px, 16:9는 920px) */
 _landingOrder = HOME_VIDEOS.map(function(_, i){ return i; });
 for (var si = _landingOrder.length - 1; si > 0; si--) { var sj = Math.floor(Math.random() * (si + 1)); var st = _landingOrder[si]; _landingOrder[si] = _landingOrder[sj]; _landingOrder[sj] = st; }
 _landingPos = 0;
 landingVideoIdx = _landingOrder[_landingPos++];
 setCinematicPlayer();
 updateJourneyCounter();
 try {
 ytPlayer = new YT.Player('journeyPlayer', {
 width: '100%', height: '100%',
 videoId: HOME_VIDEOS[landingVideoIdx].id,
 playerVars: { autoplay:1, mute:1, controls:0, rel:0, modestbranding:1, iv_load_policy:3, playsinline:1, enablejsapi:1, origin: encodeURIComponent(location.origin) },
 events: {
 onReady: function(e){ ytReady = true; try{ e.target.mute(); e.target.playVideo(); }catch(_){} var d = e.target.getDuration && e.target.getDuration(); if (d > 0) _armLandingWatchdog(d); },
 onStateChange: function(e){
 if (typeof YT === 'undefined') return;
 if (e.data === YT.PlayerState.ENDED){ advanceLandingVideo(); }
 else if (e.data === YT.PlayerState.PLAYING){ var d = e.target.getDuration && e.target.getDuration(); if (d > 0) _armLandingWatchdog(d); }
 else if (e.data === YT.PlayerState.UNSTARTED && e.target.playVideo){ try{ e.target.playVideo(); }catch(_){} }
 }
 }
 });
 } catch(e){}
 }
 function setCinematicPlayer() {
 var wrap = document.getElementById('cinematic-player');
 if (!wrap) return;
 var v = (typeof HOME_VIDEOS !== 'undefined') ? HOME_VIDEOS[landingVideoIdx] : null;
 if (v && v.type === 'shorts') { wrap.style.maxWidth = '380px'; wrap.style.aspectRatio = '9 / 16'; }
 else { wrap.style.maxWidth = '920px'; wrap.style.aspectRatio = '16 / 9'; }
 }
 function updateJourneyCounter() {
 var el = document.getElementById('journeyCounter');
 if (el && typeof HOME_VIDEOS !== 'undefined') el.textContent = 'Journey Film ' + (landingVideoIdx + 1) + ' / ' + HOME_VIDEOS.length;
 }
 function playVideoById(id) {
 if (ytReady && ytPlayer) {
 try { ytPlayer.mute(); ytPlayer.loadVideoById(id); ytPlayer.playVideo(); } catch(e){}
 _armLandingWatchdog(_landingDur);
 setCinematicPlayer();
 updateJourneyCounter();
 }
 }
 var _landingOrder = [], _landingPos = 0;
 function advanceLandingVideo() {
 if (typeof HOME_VIDEOS === 'undefined' || !HOME_VIDEOS.length) return;
 _clearLandingTimer();
 // 랜덤 재생 — 방문마다 다른 순서 (Fisher-Yates 초기 셔플 + 소진 시 재셔플)
 if (!_landingOrder.length || _landingPos >= _landingOrder.length) {
 _landingOrder = HOME_VIDEOS.map(function(_, i){ return i; });
 for (var si = _landingOrder.length - 1; si > 0; si--) {
 var sj = Math.floor(Math.random() * (si + 1));
 var st = _landingOrder[si]; _landingOrder[si] = _landingOrder[sj]; _landingOrder[sj] = st;
 }
 _landingPos = 0;
 }
 landingVideoIdx = _landingOrder[_landingPos++];
 _landingDur = 0;
 playVideoById(HOME_VIDEOS[landingVideoIdx].id);
 }
 var landingVideoIdx = Math.floor(Math.random() * (typeof HOME_VIDEOS !== 'undefined' ? HOME_VIDEOS.length : 1));
 // 유튜브 플레이어(~2.4MB)는 첫 화면에 큰 부담 → 시네마틱 영상이 뷰포트 가까이 올 때만 초기화.
 // (이미 화면 근처면 즉시. 필요 시 되돌리기 가능: IntersectionObserver 부분만 제거하고
 // window.onYouTubeIframeAPIReady에서 곧바로 initYTPlayer() 호출하면 이전 동작으로 복귀)
 var _ytViewObs = null;
 function deferInitLandingVideo(){
 var wrap = document.getElementById('cinematic-player');
 if (!wrap) return;
 var r = wrap.getBoundingClientRect();
 if (r.top < (window.innerHeight || 900) * 1.2) { initYTPlayer(); return; }
 if (_ytViewObs) return;
 _ytViewObs = new IntersectionObserver(function(en){
 en.forEach(function(e){ if (e.isIntersecting){ _ytViewObs.disconnect(); _ytViewObs = null; initYTPlayer(); } });
 }, { rootMargin: '300px 0px' });
 _ytViewObs.observe(wrap);
 }
/* 2026-12-27: 영상 창 클릭 → 전체 화면 라이트박스 (YT 초기화 지연과 무관하게 즉시 바인딩) */
(function(){
 function bindFilmClick(){
  var wrap = document.getElementById('cinematic-player');
  if (!wrap || wrap.__filmBound) return;
  wrap.__filmBound = 1;
  wrap.style.cursor = 'pointer';
  wrap.addEventListener('click', function(){
   if (typeof openLightbox === 'function' && typeof GAL_ITEMS !== 'undefined' && typeof landingVideoIdx === 'number' && landingVideoIdx >= 0) openLightbox(GAL_ITEMS.length + landingVideoIdx);
  });
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindFilmClick); else bindFilmClick();
})();
 window.onYouTubeIframeAPIReady = function(){ deferInitLandingVideo(); };
 if (window.YT && window.YT.Player){ deferInitLandingVideo(); }

 function initGalHeroParallax() {
 const bg = document.getElementById('gal-hero-bg');
 if (!bg) return;
 if (!bg) return;
 let heroImgIdx = 0;
 const heroKeys = ['hero-img-1','sb-coast','hero-img-2','solvang','carlsbad'];
 
 // Rotate hero bg every 4s
 setInterval(() => {
 heroImgIdx = (heroImgIdx + 1) % heroKeys.length;
 bg.style.opacity = '0';
 setTimeout(() => {
 bg.style.backgroundImage = "url('" + (imgs[heroKeys[heroImgIdx]] || '') + "')";
 bg.style.opacity = '1';
 }, 400);
 }, 4000);
 
 bg.style.transition = 'opacity.5s ease, transform.1s linear';
 
 // Parallax on scroll
 function galParallax() {
 const page = document.getElementById('pg-gallery');
 if (!page || !page.classList.contains('act')) return;
 const scrollY = window.scrollY;
 bg.style.transform = 'translateY(' + (scrollY * 0.45) + 'px) scale(1.2)';
 }
 window.addEventListener('scroll', galParallax, { passive: true });
}
 
/* LIGHTBOX */
/* ── 라이트박스 통합 풀: 사진(GAL_ITEMS) + 여정 영상(HOME_VIDEOS) ── */
const LB_POOL = (function(){
 var photos = (typeof GAL_ITEMS !== 'undefined' ? GAL_ITEMS : []).map(function(p){
 return {type:'img', key:p.key, name_ko:p.name_ko||'', name_en:p.name_en||''};
 });
 var vids = (typeof HOME_VIDEOS !== 'undefined' ? HOME_VIDEOS : []).map(function(v, i){
 return {type:'video', id:v.id, name_ko:'여정 영상 ' + (i+1), name_en:'Journey Film ' + (i+1)};
 });
 return photos.concat(vids);
})();
function ytEmbed(id){ return 'https://www.youtube.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1&enablejsapi=1&loop=1&playlist=' + id + '&controls=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0'; }

function openLightbox(idx) {
 lbIndex = idx;
 updateLightbox();
 document.getElementById('lightbox').classList.add('open');
 document.body.style.overflow = 'hidden';
 // Reset touch state
 touchStartX = 0; touchStartY = 0; touchMoved = false;
}
 
function closeLightbox() {
 var f = document.getElementById('lb-frame');
 if (f) f.src = 'about:blank';
 var vw = document.getElementById('lb-vid');
 if (vw) vw.style.display = 'none';
 var im = document.getElementById('lb-img');
 if (im) im.style.display = '';
 document.getElementById('lightbox').classList.remove('open');
 document.body.style.overflow = '';
}
 
function lbNav(dir) {
 lbIndex = (lbIndex + dir + LB_POOL.length) % LB_POOL.length;
 updateLightbox();
}
 
function updateLightbox() {
 const L = curLang;
 const item = LB_POOL[lbIndex];
 const img = document.getElementById('lb-img');
 const vid = document.getElementById('lb-vid');
 const frame = document.getElementById('lb-frame');
 const name = document.getElementById('lb-name');
 if (!item) return;
 if (item.type === 'video') {
 if (vid) vid.style.display = 'block';
 var isShort = (function(){ try { for (var k=0;k<HOME_VIDEOS.length;k++){ if (HOME_VIDEOS[k].id === item.id) return HOME_VIDEOS[k].type !== 'video'; } } catch(e){} return false; })();
 if (vid) { if (isShort) vid.classList.add('tall'); else vid.classList.remove('tall'); }
 if (frame) frame.src = ytEmbed(item.id);
 if (img) img.style.display = 'none';
 if (name) name.textContent = L === 'ko' ? item.name_ko : item.name_en;
 var vi = -1;
 for (var vi2=0; vi2<HOME_VIDEOS.length; vi2++){ if (HOME_VIDEOS[vi2].id === item.id){ vi=vi2; break; } }
 if (vi >= 0) journeyVideoIdx = vi;
 var prog = document.getElementById('lb-progress');
 if (prog) prog.textContent = (vi >= 0) ? ((L==='ko' ? '여정 영상 ' : 'Journey Film ') + (vi+1) + ' / ' + HOME_VIDEOS.length) : '';
 } else {
 if (vid) { vid.style.display = 'none'; vid.classList.remove('tall'); }
 if (frame) frame.src = 'about:blank';
 if (img) {
 img.style.display = '';
 img.style.opacity='0';
 setTimeout(() => { img.src = imgs[item.key]||''; img.style.opacity='1'; img.style.transition='opacity.3s'; }, 80);
 }
 if (name) name.textContent = '';
 }
}
 
/* 여정 영상 자동 이어보기: 한 창에서 다음 영상 자동 재생 */
var journeyVideoIdx = -1;
function advanceJourneyVideo(){
 if (typeof HOME_VIDEOS === 'undefined' || !HOME_VIDEOS.length) return;
 var lb = document.getElementById('lightbox');
 if (!lb || !lb.classList.contains('open')) return;
 var cur = LB_POOL[lbIndex];
 if (!cur || cur.type !== 'video') return;
 var n = (journeyVideoIdx + 1) % HOME_VIDEOS.length;
 if (journeyVideoIdx < 0) n = 0;
 openLightbox((typeof GAL_ITEMS !== 'undefined' ? GAL_ITEMS.length : 0) + n);
}
window.addEventListener('message', function(e){
 try {
 /* 2026-12-26: YouTube iframe origin만 신뢰 */
 if (e.origin !== 'https://www.youtube.com' && e.origin !== 'https://www.youtube-nocookie.com') return;
 var d = JSON.parse(e.data);
 if (d && d.event === 'infoDelivery' && d.info) {
 if (d.info.playerState === 0) {
 var vid = d.info.videoData && d.info.videoData.video_id;
 var lb = document.getElementById('lightbox');
 var lbOpen = lb && lb.classList.contains('open');
 if (lbOpen && LB_POOL && LB_POOL[lbIndex] && LB_POOL[lbIndex].id === vid) {
 advanceJourneyVideo();
 }
 // 랜딩 시네마틱 영상은 YT.Player onStateChange(ENDED)가 진행을 담당 —
 // 여기서 advanceLandingVideo를 또 부르면 이중 진행(영상 건너뜀)이 되므로 제외
 }
 }
 } catch(_){}
});

document.addEventListener('keydown', e => {
 if (document.getElementById('lightbox')?.classList.contains('open')) {
 if (e.key === 'ArrowRight') lbNav(1);
 if (e.key === 'ArrowLeft') lbNav(-1);
 if (e.key === 'Escape') closeLightbox();
 }
});
 
 
 
 
/* ═══════════════════════════════════════════
 GALLERY PRELOAD — runs on landing page load
 Preloads all images + pre-builds gallery DOM
 silently in the background
═══════════════════════════════════════════ */
(function(){
 function preloadGallery() {
 try{
 var c=navigator.connection||{};
 if(c.saveData||/2g/.test(c.effectiveType||'')) return;
 }catch(e){}
 // 1. Preload all images into browser cache
 const allKeys = ['hero-img-1','golfpic2'];
 
 allKeys.forEach(function(key) {
 var src = (key.indexOf('.') > -1) ? key : (imgs[key] || '');
 if (!src) return;
 var img = new Image();
 img.src = src;
 // Store preloaded image object to keep in memory
 img._preloaded = true;
 });
 
 // 2. Pre-build gallery DOM silently (hidden off-screen)
 // so when user taps Gallery it renders instantly
 if (typeof buildGallery === 'function') {
 // Create a temporary hidden container to trigger buildGallery
 var tmpPage = document.getElementById('pg-gallery');
 if (tmpPage && !tmpPage.dataset.prebuilt) {
 // Temporarily make it exist in layout without showing
 var prevDisplay = tmpPage.style.display;
 var hadAct = tmpPage.classList.contains('act'); // 사용자가 이미 이 페이지에 있으면 유지
 tmpPage.style.visibility = 'hidden';
 tmpPage.style.position = 'absolute';
 tmpPage.style.pointerEvents = 'none';
 tmpPage.classList.add('act');
 buildGallery();
 if (!hadAct) tmpPage.classList.remove('act');
 tmpPage.style.visibility = '';
 tmpPage.style.position = '';
 tmpPage.style.pointerEvents = '';
 tmpPage.dataset.prebuilt = '1';
 }
 }
 
 // 3. Prefetch hero rotate images for slide 2
 var ROTATE_PREFETCH = ['sb-coast','carlsbad','split-img-1','solvang',
 'sunrise','elim','hero-img-2','neighborhood',
 'split-img-2','hero-img-3'];
 ROTATE_PREFETCH.forEach(function(key) {
 var src = imgs[key] || '';
 if (!src) return;
 var lnk = document.createElement('link');
 lnk.rel = 'prefetch';
 lnk.as = 'image';
 lnk.href = src;
 document.head.appendChild(lnk);
 });
 }
 
 // Run after page is interactive — don't block initial render
 if (document.readyState === 'loading') {
 document.addEventListener('DOMContentLoaded', function() {
 // Small delay so landing page renders first
 (window.requestIdleCallback ? requestIdleCallback(preloadGallery, {timeout: 2500}) : setTimeout(preloadGallery, 800));
 });
 } else {
 (window.requestIdleCallback ? requestIdleCallback(preloadGallery, {timeout: 2500}) : setTimeout(preloadGallery, 800));
 }
})();
 
 
 
 
/* NATURE CANVAS JS removed 2026-10-01 */
 
 
/* ── LOGO MAGNIFIER ── */
(function(){
 function init() {
 var btn = document.querySelector('.nav-logo-svg');
 var preview = document.getElementById('logo-preview');
 if (!btn || !preview) { setTimeout(init, 300); return; }
 function show(){ preview.classList.add('show'); }
 function hide(){ preview.classList.remove('show'); }
 btn.addEventListener('mouseenter', show);
 btn.addEventListener('mouseleave', hide);
 btn.addEventListener('touchstart', function(){ show(); }, { passive:true });
 btn.addEventListener('touchend', function(e){
 e.preventDefault(); e.stopPropagation();
 hide();
 setTimeout(function(){ nav('home'); }, 60);
 }, { passive:false });
 btn.addEventListener('touchcancel', function(){ hide(); }, { passive:true });
 }
 document.readyState==='loading'
 ? document.addEventListener('DOMContentLoaded', init)
 : init();
})();
 
 
 
/* ═══════════════════════════════════════
 SCROLL REVEAL — IntersectionObserver
 Elements animate in as they enter viewport
═══════════════════════════════════════ */
(function(){
 function initScrollReveal() {
 // Add scroll-reveal class to target elements
 var selectors = [
 { sel: '.stat', cls: '' },
 { sel: '.why-c', cls: '' },
 { sel: '.plan', cls: '' },
 { sel: '.testi-card', cls: '' },
 { sel: '#gal-card-0', cls: 'from-left' },
 { sel: '#gal-card-1', cls: 'from-right' },
 { sel: '.inc-item', cls: '' },
 { sel: '.gal-item', cls: '' },
 ];
 
 var obs = new IntersectionObserver(function(entries) {
 entries.forEach(function(e) {
 if (e.isIntersecting) {
 e.target.classList.add('revealed');
 obs.unobserve(e.target);
 }
 });
 }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
 
 selectors.forEach(function(item) {
 document.querySelectorAll(item.sel).forEach(function(el) {
 el.classList.add('scroll-reveal');
 if (item.cls) el.classList.add(item.cls);
 obs.observe(el);
 });
 });
 }
 
 // Re-run when new pages are navigated to
 
 if (document.readyState === 'loading') {
 document.addEventListener('DOMContentLoaded', function(){
 setTimeout(initScrollReveal, 200);
 });
 } else {
 setTimeout(initScrollReveal, 200);
 }
})();
 
/* Remove fixed background on mobile (iOS Safari bug) */
(function(){
 var isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
 if (isMobile) {
 document.querySelectorAll('.hero-bg').forEach(function(el) {
 el.style.backgroundAttachment = 'scroll';
 });
 }
})();
 
/* ═══════════════════════════════════════════════
 iOS-STYLE DRAG SELECTION
 Day tabs — tap to select, swipe to scroll
 (Touch-drag highlight on tab bar, lift to select)
═══════════════════════════════════════════════ */
(function(){
 /* ── DAY TAB BAR drag-select ── */
 var activeTab = null;
 var startY = 0;
 var startX = 0;
 var didScroll = false;
 
 function getTabBar() {
 return document.getElementById('dayTabBar');
 }
 
 function getTabAt(x, y) {
 var els = document.elementsFromPoint(x, y);
 for (var i = 0; i < els.length; i++) {
 if (els[i].classList && els[i].classList.contains('dtab')) return els[i];
 }
 return null;
 }
 
 function highlightTab(tab) {
 if (activeTab === tab) return;
 if (activeTab) {
 activeTab.style.background = '';
 activeTab.style.transform = '';
 activeTab.style.boxShadow = '';
 }
 activeTab = tab;
 if (tab) {
 tab.style.background = 'rgba(26,52,80,0.15)';
 tab.style.transform = 'scale(0.94)';
 tab.style.boxShadow = '0 0 0 3px rgba(212,175,55,0.25)';
 tab.style.transition = 'all 0.1s ease';
 }
 }
 
 function clearTabHighlight() {
 if (activeTab) {
 activeTab.style.background = '';
 activeTab.style.transform = '';
 activeTab.style.boxShadow = '';
 }
 activeTab = null;
 }
 
 document.addEventListener('touchstart', function(e) {
 var bar = getTabBar();
 if (!bar) return;
 didScroll = false;
 startX = e.touches[0].clientX;
 startY = e.touches[0].clientY;
 var tab = getTabAt(startX, startY);
 if (tab) highlightTab(tab);
 // Don't preventDefault — allow native scroll
 }, { passive: true });
 
 document.addEventListener('touchmove', function(e) {
 if (!activeTab) return;
 var dx = Math.abs(e.touches[0].clientX - startX);
 var dy = Math.abs(e.touches[0].clientY - startY);
 if (dx > 8 || dy > 8) didScroll = true;
 if (didScroll) {
 clearTabHighlight();
 return;
 }
 var tab = getTabAt(e.touches[0].clientX, e.touches[0].clientY);
 highlightTab(tab);
 }, { passive: true });
 
 document.addEventListener('touchend', function(e) {
 if (!activeTab) return;
 var tab = activeTab;
 clearTabHighlight();
 if (!didScroll && tab) {
 if (tab.onclick) tab.onclick();
 else tab.click();
 }
 didScroll = false;
 }, { passive: true });
 
 document.addEventListener('touchcancel', function() {
 clearTabHighlight();
 didScroll = false;
 }, { passive: true });
 
 
 /* ── HAM MENU drag-select ── */
 var activeHam = null;
 
 function getHamItem(x, y) {
 var els = document.elementsFromPoint(x, y);
 for (var i = 0; i < els.length; i++) {
 var el = els[i];
 if (el.classList && el.classList.contains('ham-item') &&
 !el.classList.contains('ham-item-disabled')) return el;
 }
 return null;
 }
 
 function highlightHam(item) {
 if (activeHam === item) return;
 if (activeHam) {
 activeHam.style.background = '';
 activeHam.style.transform = '';
 }
 activeHam = item;
 if (item) {
 item.style.background = '#f0f0f0';
 item.style.transform = 'translateX(4px)';
 item.style.transition = 'all 0.1s ease';
 }
 }
 
 function clearHamHighlight() {
 if (activeHam) {
 activeHam.style.background = '';
 activeHam.style.transform = '';
 }
 activeHam = null;
 }
 
 var hamSheet = null;
 
 function ensureHamSheet() {
 hamSheet = document.getElementById('ham-sheet');
 return hamSheet;
 }
 
 function isTouchInHam(x, y) {
 if (!ensureHamSheet()) return false;
 var r = hamSheet.getBoundingClientRect();
 return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
 }
 
 document.addEventListener('touchstart', function(e) {
 if (!ensureHamSheet() || !hamSheet.classList.contains('open')) return;
 var t = e.touches[0];
 if (!isTouchInHam(t.clientX, t.clientY)) return;
 var item = getHamItem(t.clientX, t.clientY);
 highlightHam(item);
 }, { passive: true });
 
 document.addEventListener('touchmove', function(e) {
 if (!hamSheet || !hamSheet.classList.contains('open')) return;
 var t = e.touches[0];
 if (!isTouchInHam(t.clientX, t.clientY)) {
 clearHamHighlight();
 return;
 }
 var item = getHamItem(t.clientX, t.clientY);
 highlightHam(item);
 }, { passive: true });
 
 document.addEventListener('touchend', function(e) {
 if (!activeHam) return;
 var item = activeHam;
 var t = e.changedTouches[0];
 var landed = getHamItem(t.clientX, t.clientY);
 clearHamHighlight();
 if (landed && landed === item) {
 // Fire the onclick (direct click — no eval)
 try { landed.click(); } catch(err) {}
 }
 }, { passive: true });
 
 document.addEventListener('touchcancel', function() {
 clearHamHighlight();
 }, { passive: true });
 
})();
 
/* ═══ iOS TOUCH RIPPLE SPAWNER ═══ */
(function(){
 function spawnTouchRipple(x, y, size, light) {
 var r = document.createElement('div');
 r.className = 'ios-ripple' + (light ? ' light' : '');
 var s = size || 52;
 r.style.width = s + 'px';
 r.style.height = s + 'px';
 r.style.left = (x - s/2) + 'px';
 r.style.top = (y - s/2) + 'px';
 document.body.appendChild(r);
 setTimeout(function(){ r.remove(); }, 550);
 }
 
 // Wire into Day tab touchstart
 document.addEventListener('touchstart', function(e) {
 var t = e.touches[0];
 var x = t.clientX, y = t.clientY;
 var els = document.elementsFromPoint(x, y);
 
 for (var i = 0; i < els.length; i++) {
 var el = els[i];
 
 // Day tabs
 if (el.classList && el.classList.contains('dtab')) {
 spawnTouchRipple(x, y, 48, false);
 break;
 }
 
 // Ham menu items
 if (el.classList && el.classList.contains('ham-item') &&
 !el.classList.contains('ham-item-disabled')) {
 spawnTouchRipple(x, y, 56, false);
 break;
 }
 
 // Nav tabs
 if (el.classList && el.classList.contains('nav-tab')) {
 spawnTouchRipple(x, y, 44, true);
 break;
 }
 
 // Primary buttons
 if (el.classList && (
 el.classList.contains('btn-book') ||
 el.classList.contains('btn-w') ||
 el.classList.contains('btn-d') ||
 el.classList.contains('plan-btn') ||
 el.classList.contains('f-submit') ||
 el.classList.contains('ham-cta')
 )) {
 spawnTouchRipple(x, y, 60, false);
 break;
 }
 }
 }, { passive: true });
})();
 
/* ════════════════════════════════════════════
 UI/UX FEATURES #41 – #65
════════════════════════════════════════════ */
 
/* ── #41 Sticky CTA: show only on pricing page ── */
 
/* ── #42 Scroll hint: hide once user scrolls ── */
(function(){
 window.addEventListener('scroll', function() {
 var hint = document.querySelector('.hero-scroll-hint');
 if (hint && window.scrollY > 60) {
 hint.style.opacity = '0';
 hint.style.pointerEvents = 'none';
 }
 }, { passive: true, once: true });
})();
 
/* ── #43 Google Maps links in day panels ── */



function showPcDrop() {
 if (window.innerWidth <= 860) return;
 clearTimeout(_dropTimer);
 var d = document.getElementById('pc-dropdown');
 if (d) d.classList.add('show');
}
function hidePcDrop() {
 if (window.innerWidth <= 860) return;
 _dropTimer = setTimeout(function() {
 var d = document.getElementById('pc-dropdown');
 if (d) d.classList.remove('show');
 }, 150);
}
function togglePcDrop() {
 if (window.innerWidth <= 860) {
 // Mobile: open ham sheet as before
 openHam();
 return;
 }
 // PC: toggle dropdown
 var d = document.getElementById('pc-dropdown');
 if (d) {
 if (d.classList.contains('show')) {
 d.classList.remove('show');
 } else {
 d.classList.add('show');
 }
 }
}
// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
 var wrapper = e.target.closest('[onmouseenter="showPcDrop()"]');
 if (!wrapper) {
 var d = document.getElementById('pc-dropdown');
 if (d) d.classList.remove('show');
 }
});
function toggleFaq(btn) {
 var item = btn.closest('.faq-item');
 var wasOpen = item.classList.contains('open');
 document.querySelectorAll('.faq-item.open').forEach(function(el){ el.classList.remove('open'); });
 if (!wasOpen) item.classList.add('open');
}
function filterFaq(cat) {
 document.querySelectorAll('.faq-cat').forEach(function(b){
 b.classList.toggle('act', b.getAttribute('onclick').indexOf("'"+cat+"'")>-1);
 });
 document.querySelectorAll('.faq-item').forEach(function(item){
 item.style.display=(cat==='all'||item.getAttribute('data-cat')===cat)?'':'none';
 });
}
/* ═══ NA COURSE GUIDE (pg-courses) ═══ */
var CRS_USA = [
{num:1,name:"Trump National LA",loc:"Rancho Palos Verdes, CA",lat:33.73,lng:-118.35},
{num:2,name:"Friendly Hills CC",loc:"Whittier, CA",lat:33.98,lng:-117.97},
{num:3,name:"Hacienda GC",loc:"La Habra Heights, CA",lat:33.96,lng:-117.94},
{num:4,name:"Industry Hills Ike",loc:"City of Industry, CA",lat:34.01,lng:-117.92},
{num:5,name:"Industry Hills Babe",loc:"City of Industry, CA",lat:34.01,lng:-117.92},
{num:6,name:"Hidden Valley GC",loc:"Norco, CA",lat:33.93,lng:-117.55},
{num:7,name:"The Crossings",loc:"Carlsbad, CA",lat:33.11,lng:-117.28},
{num:8,name:"Aviara GC",loc:"Carlsbad, CA",lat:33.1,lng:-117.27},
{num:9,name:"Golf Club of CA",loc:"Fallbrook, CA",lat:33.385,lng:-117.2},
{num:10,name:"Cross Creek GC",loc:"Temecula, CA",lat:33.5,lng:-117.1},
{num:11,name:"Journey at Pechanga",loc:"Temecula, CA",lat:33.45,lng:-117.08},
{num:12,name:"PGA West Stadium",loc:"La Quinta, CA",lat:33.66,lng:-116.3},
{num:13,name:"PGA West Mountain",loc:"La Quinta, CA",lat:33.662,lng:-116.305},
{num:14,name:"PGA West Nicklaus",loc:"La Quinta, CA",lat:33.664,lng:-116.295},
{num:15,name:"Rams Hill GC",loc:"Borrego Springs, CA",lat:33.21,lng:-116.35},
{num:16,name:"Sandpiper GC",loc:"Santa Barbara, CA",lat:34.43,lng:-119.898},
{num:17,name:"La Purisima",loc:"Lompoc, CA",lat:34.665,lng:-120.428},
{num:18,name:"Alisal Ranch River",loc:"Solvang, CA",lat:34.595,lng:-120.14},
{num:19,name:"Rustic Canyon",loc:"Moorpark, CA",lat:34.3,lng:-118.9},
{num:20,name:"Torrey Pines South",loc:"La Jolla, CA",lat:32.905,lng:-117.25},
{num:21,name:"Torrey Pines North",loc:"La Jolla, CA",lat:32.905,lng:-117.25},
{num:22,name:"Wynn Golf Club",loc:"Las Vegas, NV",lat:36.125,lng:-115.165},
{num:23,name:"Paiute Sun Mountain",loc:"Las Vegas, NV",lat:36.38,lng:-115.32},
{num:24,name:"Paiute Snow Mountain",loc:"Las Vegas, NV",lat:36.382,lng:-115.322},
{num:25,name:"Paiute Wolf",loc:"Las Vegas, NV",lat:36.384,lng:-115.324}
];
var CRS_CAN = [
{num:1,name:"Canmore G&CC",loc:"Canmore, AB",lat:51.09,lng:-115.35},
{num:2,name:"Silvertip Resort",loc:"Canmore, AB",lat:51.07,lng:-115.355},
{num:3,name:"Stewart Creek Golf & Country Club",loc:"Canmore, AB",lat:51.08,lng:-115.33},
{num:4,name:"Banff Springs",loc:"Banff, AB",lat:51.17,lng:-115.55},
{num:5,name:"Kananaskis Country",loc:"Kananaskis Valley, AB",lat:50.9,lng:-115.15}
];
var crsMapUsa = null, crsMapCan = null, crsMapKr = null, crsUsaBounds = null, crsCanBounds = null, crsKrBounds = null, crsMapsInit = false, crsCur = 'usa';











function _ci(ko,en){return '<span class="ko">'+ko+'</span><span class="en">'+en+'</span>';}
function _courseInfoChips(d) {
  var chips = '';
  function chip(lbl, val){ chips += '<div class="ci-chip"><div class="ci-lbl">'+lbl+'</div><div class="ci-val">'+val+'</div></div>'; }
 if (d.par) chip(_ci('파','Par'), d.par);
 if (d.yards) chip(_ci('야드','Yards'), d.yards + ' yd');
 if (d.slope) chip(_ci('슬로프','Slope'), d.slope);
 if (d.rating) chip(_ci('레이트','Rating'), d.rating);
 if (d.designer) chip(_ci('설계자','Designer'), _ci(d.designer.ko, d.designer.en));
 return chips;
}
function renderAllCourseInfo() {
 var cards = document.querySelectorAll('.course-card');
 cards.forEach(function(card) {
 var key = (card.getAttribute('data-country')||'') + '-' + (card.getAttribute('data-course')||'');
 var d = (typeof COURSE_INFO!=='undefined'?COURSE_INFO:{})[key];
 if (!d) return;
 if (card.querySelector('.crs-info')) return;
 var wrap = document.createElement('div');
 wrap.className = 'crs-info';
 wrap.innerHTML = '<div class="crs-info-badge">' + (d.diff ? _ci(d.diff.ko, d.diff.en) : '') + '</div><div class="ci-grid">' + _courseInfoChips(d) + '</div>';
    var car = card.querySelector('.course-carousel');
    if (car) car.insertAdjacentElement('afterend', wrap);
    else card.appendChild(wrap);
  });
}
(function(){
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderAllCourseInfo);
  else renderAllCourseInfo();
})();




/* 초기 상태: 닫힌 드로어는 포커스 대상에서 제외 */
document.addEventListener('DOMContentLoaded', function () {
 var hs = document.getElementById('ham-sheet'), ho = document.getElementById('ham-overlay');
 if (hs && !hs.classList.contains('open')) hs.setAttribute('inert', '');
 if (ho && !ho.classList.contains('open')) ho.setAttribute('inert', '');
});

/* 저장된 언어 복원 (2026-12-12): EN 선택 후 새로고침해도 영어 유지.
   /en/ 경로는 URL이 언어를 결정하므로 건드리지 않는다. */
document.addEventListener('DOMContentLoaded', function () {
 try {
  var isEnPath = /^\/en(\/|$)/.test(location.pathname);
  if (curLang === 'en' && !isEnPath) {
   document.documentElement.setAttribute('data-lang', 'en');
   if (typeof _applyLang === 'function') _applyLang('en');
  }
 } catch (e) {}
});

/* alt 누락 이미지 보정 — 장식/JS 주입/지도 타일까지 지속 감시 (2026-12-14) */
document.addEventListener('DOMContentLoaded', function () {
  function fill(root) {
    (root || document).querySelectorAll('img:not([alt])').forEach(function (i) { i.setAttribute('alt', ''); });
  }
  fill();
  new MutationObserver(function (ms) {
    ms.forEach(function (mu) {
      mu.addedNodes.forEach(function (n) {
        if (n.nodeType !== 1) return;
        if (n.tagName === 'IMG' && !n.hasAttribute('alt')) n.setAttribute('alt', '');
        else if (n.querySelectorAll) fill(n);
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
});


/* spa-history-pop (2026-12-19) */
(function(){
 window.addEventListener('popstate', function(){
  try{
   if(location.pathname !== '/') return;
   var g = new URLSearchParams(location.search).get('go');
   var allow={about:1,courses:1,gallery:1,contact:1,pricing:1,planner:1};
   if(g && allow[g]){
    if(g==='planner'){ nav('planner'); try{ window.ensurePlannerFrame&&window.ensurePlannerFrame(); }catch(e){} }
    else if(g==='contact'||g==='pricing'){ nav(g); }
    else { nav('home'); setTimeout(function(){ try{ window.secJump&&window.secJump(g); }catch(e){} },150); }
   } else {
    nav('home');
   }
  }catch(e){}
 });
})();
