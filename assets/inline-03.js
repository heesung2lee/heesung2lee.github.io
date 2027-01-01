

var F_KAKAO='https://pf.kakao.com/_xkpxjmX';
var F_ITEMS=[{"cat": "golf", "ko": "오션뷰 코스", "en": "Ocean-View Course"}, {"cat": "golf", "ko": "산악 코스", "en": "Mountain Course"}, {"cat": "golf", "ko": "링크스 코스", "en": "Links Course"}, {"cat": "golf", "ko": "사막 코스", "en": "Desert Course"}, {"cat": "golf", "ko": "해안 절벽", "en": "Coastal Cliffs"}, {"cat": "golf", "ko": "산맥 파노라마", "en": "Mountain Panorama"}, {"cat": "golf", "ko": "도심 스카이라인", "en": "City Skyline"}, {"cat": "golf", "ko": "계곡 & 숲", "en": "Valley & Forest"}, {"cat": "golf", "ko": "부담 없는 초보", "en": "Beginner Friendly"}, {"cat": "golf", "ko": "균형 잡힌 중급", "en": "Balanced Intermediate"}, {"cat": "golf", "ko": "도전적인 상급", "en": "Challenging Advanced"}, {"cat": "golf", "ko": "챔피언십 난코스", "en": "Championship Test"}, {"cat": "dining", "ko": "나파 밸리 와이너리 투어", "en": "Napa Valley Winery Tour"}, {"cat": "dining", "ko": "파인다이닝 셰프 테이블", "en": "Fine Dining Chef Table"}, {"cat": "dining", "ko": "캘리포니아 해산물 레스토랑", "en": "California Seafood Dining"}, {"cat": "dining", "ko": "정통 BBQ 스모크하우스", "en": "Authentic BBQ Smokehouse"}, {"cat": "dining", "ko": "한인타운 & 퓨전 다이닝", "en": "Koreatown & Fusion Dining"}, {"cat": "landmark", "ko": "골든게이트 브릿지", "en": "Golden Gate Bridge"}, {"cat": "landmark", "ko": "요세미티 국립공원", "en": "Yosemite National Park"}, {"cat": "landmark", "ko": "PCH 해안 드라이브", "en": "Pacific Coast Highway Drive"}, {"cat": "landmark", "ko": "할리우드 · 비버리힐스", "en": "Hollywood & Beverly Hills"}, {"cat": "landmark", "ko": "그랜드 캐니언 (헬기 옵션)", "en": "Grand Canyon (helicopter option)"}, {"cat": "exp", "ko": "MLB · NBA 직관", "en": "MLB · NBA Live Game"}, {"cat": "exp", "ko": "MLS 직관 (LAFC · LA갤럭시)", "en": "MLS Live (LAFC · LA Galaxy)"}, {"cat": "exp", "ko": "라스베이거스 쇼", "en": "Las Vegas Show"}, {"cat": "exp", "ko": "프리미엄 아울렛 쇼핑", "en": "Premium Outlet Shopping"}, {"cat": "exp", "ko": "스파 & 웰니스", "en": "Spa & Wellness"}, {"cat": "exp", "ko": "PGA 프로 레슨 클리닉", "en": "PGA Pro Lesson Clinic"}, {"cat": "local", "ko": "현지인 추천 로컬 맛집", "en": "Locals Only Food Spots"}, {"cat": "local", "ko": "파머스 마켓 & 아침 산책", "en": "Farmers Market & Morning Walk"}, {"cat": "local", "ko": "헬리콥터 투어", "en": "Helicopter Tour"}, {"cat": "local", "ko": "선셋 비치 피크닉", "en": "Sunset Beach Picnic"}, {"cat": "local", "ko": "로컬 브루어리 & 와인바 투어", "en": "Local Brewery & Wine Bar Tour"}, {"cat": "local", "ko": "서핑 레슨", "en": "Surf Lesson"}, {"cat": "local", "ko": "산타모니카 비치 바이크", "en": "Santa Monica Beach Bike"}, {"cat": "local", "ko": "라이브 재즈 & 디너", "en": "Live Jazz & Dinner"}];
var F_PERSONA_EN={'E-S-J-S':'☀️ Sun Conqueror','E-S-J-R':'🛋️ Easy Socialite','E-S-P-S':'🎉 Spontaneous Adventurer','E-S-P-R':'🍷 Easy Pleasure Seeker','E-N-J-S':'🗺️ Trailblazer','E-N-J-R':'📸 Memory Collector','E-N-P-S':'🌈 Free Spirit','E-N-P-R':'☁️ Daydreamer','I-S-J-S':'🏃 Routine Traveler','I-S-J-R':'📚 Quiet Perfectionist','I-S-P-S':'🚶 Small Discoverer','I-S-P-R':'🐢 Restful Traveler','I-N-J-S':'🔭 Meaning Seeker','I-N-J-R':'🌙 Night Thinker','I-N-P-S':'🍃 Wanderer','I-N-P-R':'🛋️ Cozy Dreamer'};
var F_PERSONA={
'E-S-J-S':['☀️ 태양의 정복자','일출 러닝·검증 맛집·분단위 일정. 아침부터 밤까지 꽉 찬 하루가 행복. 체력은 액티비티로.','Sunrise runs, trusted lists, packed days.'],
'E-S-J-R':['🛋️ 여유로운 사교가','사람 만나는 건 좋아하지만 몸은 아끼기. 맛집·쇼핑·저녁 모임 중심, 낮엔 스파.','Social but rested. Food, shows, evenings.'],
'E-S-P-S':['🎉 즉흥 모험가','계획 없이 골목으로. 현지 친구와 서핑·마켓·밤거리까지.','No plans, all discovery. Surf, markets, nights.'],
'E-S-P-R':['🍷 노는 게 제일 쉬웠어요','먹고 마시고 쉬고. 검증된 곳 위주로 편하게, 무리 없이.','Eat, drink, rest. Trusted spots, zero strain.'],
'E-N-J-S':['🗺️ 탐험대장','새 골목·새 풍경 정복. 일정은 짜되 발견은 놓치지 않기. 인생샷 필수.','New alleys, new views. Planned but curious.'],
'E-N-J-R':['📸 추억 수집가','사진·기록·사람. 알차게 다니고 밤엔 정리하며 쉬기.','Photos, people, stories. Busy days, calm nights.'],
'E-N-P-S':['🌈 자유로운 영혼','바람 가는 대로. 하이킹·비치·로컬바, 내일이 없어도 오늘 즐기기.','Wherever the wind goes. Hike, beach, local bars.'],
'E-N-P-R':['☁️ 몽상가','골목 산책·카페·전망대. 뛰지 않고 느끼는 여행.','Wander, cafés, viewpoints. Feel, don\'t rush.'],
'I-S-J-S':['🏃 루틴 여행자','아침 운동·조식·일정대로. 흔들림 없는 나만의 리듬.','Morning workout, set routine, steady rhythm.'],
'I-S-J-R':['📚 조용한 완벽주의자','검증된 곳만, 조용히, 내 속도로. 스파·독서·룸서비스가 낙.','Only trusted spots, quietly, at my pace.'],
'I-S-P-S':['🚶 소소한 발견자','큰 틀만 잡고 산책하듯. 파머스 마켓·동네 빵집이 보물.','Loose plans, sidewalk discoveries.'],
'I-S-P-R':['🐢 쉼표 여행자','아무것도 안 하는 게 일정. 낮잠·전망·맛있는 거.','Doing nothing is the plan. Naps, views, food.'],
'I-N-J-S':['🔭 의미 탐구자','박물관·역사·풍경의 이유. 알고 보면 두 배로 보임.','Museums, history, why things look this way.'],
'I-N-J-R':['🌙 밤의 사색가','낮엔 조용히 충전, 해 질 녘부터 감성 산책·재즈바.','Quiet days, soulful evenings. Walks, jazz.'],
'I-N-P-S':['🍃 바람 같은旅人','발길 닿는 대로 자연 속으로. 요세미티·해안 트레일이 집.','Wherever feet wander. Trails feel like home.'],
'I-N-P-R':['🛋️ 포근한 몽상가','창밖 풍경·향긋한 커피·푹신한 침대. 숙소에서 행복 찾기.','Window views, good coffee, soft beds.']};
var F_CATS=[['golf','⛳ 골프 코스','Golf Courses'],['dining','🍷 와이너리 & 다이닝','Winery & Dining'],['landmark','🌉 랜드마크 & 관광','Landmarks & Sightseeing'],['exp','🎟️ 체험 & 엔터테인먼트','Experiences & Entertainment'],['local','🏘️ 로컬 라이프','Local Life']];

/* question banks: each {t:[ko,en], o:[[ko,en,free?],...]} free=true shows text input */
function F_el(id){var m=document.getElementById('finderModal');var e=m?m.querySelector('#'+id):null;return e||document.getElementById(id);}
var F_QBANK={
golf:[
 {t:['이번 여행, 골프 비중은?','How much golf?'],o:[['골프만 집중','Golf only'],['골프 70 + 관광 30','Golf 70 / Tour 30'],['골프 + 관광 반반','Half golf, half sights'],['골프 30 + 관광 70','Golf 30 / Tour 70'],['관광 중심 (골프 없이)','Sights only (no golf)']]},
 {t:['스코어 감각은?','Your scoring range?'],o:[['120대','120s'],['100대','100s'],['90대','90s'],['80대','80s'],['70대 이하','70s or better']],personaLabel:['플레이 성향 (복수 선택)','Play style (multi-select)'],persona:[['즐기는 게 최고','Fun first'],['스코어는 상관없어요','Don’t care about score'],['무난하게','Steady'],['코스 공략이 재미','Course strategy'],['제대로 도전','Championship test'],['동반자와의 시간이 중요','Time with companions']]},
 {t:['꼭 쳐보고 싶은 그림은? (복수 선택)','Must-play backdrops (multi)'],multi:true,o:[['🌊 바다 옆 링크스','🌊 Ocean links'],['🏜️ 사막 리조트','🏜️ Desert resort'],['🔑 프라이빗 클럽 (섭외 지원)','🔑 Private club (sourcing help)'],['🤷 잘 모르겠어요 — 추천받기','🤷 Surprise me']]},
 {t:['일정 감각은?','Trip length?'],o:[['5박 — 핵심만','5 nights — essentials'],['7박 — 여유 있게','7 nights — relaxed'],['10박 — 제대로','10 nights — full']]},
 {t:['마지막으로, 골프에서 꼭 챙기고 싶은 게 있다면? (복수 선택)','Any must-haves for golf? (multi)'],multi:true,o:[['PGA 레슨 받고 싶어요','Want a PGA lesson'],['특정 코스 지정 (아래에 적어주세요)','Specific course (write below)'],['없어요 — 결과 보기','Nothing — see results']],free:true}],
travel:[
 {t:['아침에 눈 뜨면 제일 먼저?','First thing in the morning?'],o:[['🌅 일출 러닝 나가기|E','🌅 Sunrise run|E'],['🥐 여유롭게 조식 즐기기|I','🥐 Slow breakfast|I']]},
 {t:['식당 고를 때 나는?','Picking a restaurant?'],o:[['⭐ 검증된 맛집 리스트대로|S','⭐ Trusted list|S'],['🗺️ 골목길 우연한 발견|N','🗺️ Wander & discover|N']]},
 {t:['일정은 어떻게?','How to plan days?'],o:[['📋 분 단위로 짜놓기|J','📋 Minute-by-minute|J'],['🎈 큰 틀만, 나머진 그때그때|P','🎈 Loose frame|P']]},
 {t:['저녁은 누구와?','Evenings with whom?'],o:[['🍻 현지에서 새 친구 만들기|E','🍻 Meet new people|E'],['🕯️ 일행끼리 조용히|I','🕯️ Quiet with my group|I']]},
 {t:['쇼핑 스타일은?','Shopping style?'],o:[['🛍️ 아울렛 정복형|S','🛍️ Outlet conqueror|S'],['🧺 로컬 마켓 구경형|N','🧺 Local market browser|N']]},
 {t:['몸 상태 관리는?','Body care?'],o:[['🏄 액티비티로 충전|PHY-S','🏄 Recharge active|PHY-S'],['💆 휴식으로 충전 (스파·낮잠)|PHY-R','💆 Recharge resting|PHY-R']]},
 {t:['사진 vs 눈?','Photos vs eyes?'],o:[['📸 인생샷은 건져야지|N','📸 Must get the shot|N'],['👀 눈에 담는 게 먼저|S','👀 Eyes first|S']]},
 {t:['예상치 못한 변경엔?','When plans change?'],o:[['😆 오히려 좋아, 가자|P','😆 Even better|P'],['😌 플랜B 있으니 괜찮아|J','😌 Plan B|J']]},
 {t:['마지막으로, 이번 여행에서 꼭 챙기고 싶은 게 있다면? (복수 선택)','Any must-haves for this trip? (multi)'],multi:true,o:[['기념일·이벤트 있어요 (아래에 적어주세요)','Anniversary/event (write below)'],['꼭 가고 싶은 곳 있어요 (아래에 적어주세요)','Must-visit place (write below)'],['없어요 — 결과 보기','Nothing — see results']],free:true}],
food:[
 {t:['해외에서 한식, 얼마나 필요해?','How much Korean food?'],o:[['매끼 필요해요','Every meal'],['2~3일에 한 번이면 돼요','Every few days'],['현지식만으로 좋아요','Local food only']]},
 {t:['아침은 어떻게 드세요?','Breakfast style?'],o:[['든든한 아침 필수','Big breakfast must'],['가볍게 (커피·빵)','Light (coffee & bread)'],['안 먹는 편','Usually skip']]},
 {t:['매운맛·향신료는?','Spicy food?'],o:[['매운 거 좋아함','Love spicy'],['조금만','Mild only'],['전혀 못 먹음','Cannot eat']]},
 {t:['새 음식 도전도는? (복수 선택)','Adventurous eating? (multi)'],multi:true,o:[['뭐든 먹어봐요','Eat anything'],['익숙한 것 위주','Familiar first'],['알레르기·못 먹는 것 있어요','Restrictions']]},
 {t:['고기 vs 해산물?','Meat vs seafood?'],o:[['고기파 (스테이크·BBQ)','Meat lover'],['해산물파','Seafood lover'],['둘 다 좋아요','Both']]},
 {t:['술은?','Drinks?'],o:[['와이너리·바 좋아함','Love wineries & bars'],['가볍게만','Light only'],['안 마셔요','No alcohol']]},
 {t:['카페·디저트파?','Café person?'],o:[['하루 1카페 필수','Daily café must'],['그때그때','Sometimes'],['관심 없어요','Not interested']]},
 {t:['식사 분위기는? (복수 선택)','Dining mood? (multi)'],multi:true,o:[['조용한 파인다이닝','Quiet fine dining'],['활기찬 로컬 맛집','Lively local spots'],['편한 캐주얼','Casual & easy']]}
]};

var F_flow=[],F_answers={theme:null,date:null,mix:null,air:null};
/* Strangler 3단계: F_fi/F_qi는 TourState 프록시 (직접 쓰기 금지, set 경유) */
Object.defineProperties(window, {
 F_fi: { get: function(){ return TourState.get('F_fi'); }, set: function(v){ TourState.set('F_fi', v); }, configurable: true },
 F_qi: { get: function(){ return TourState.get('F_qi'); }, set: function(v){ TourState.set('F_qi', v); }, configurable: true }
});
function F_modeToggle(el){el.classList.toggle('on');var n=document.querySelectorAll('#finderModal #modes .mod.on').length;F_el('startBtn').disabled=!n;}
function F_startFlow(){
 F_flow=[].slice.call(document.querySelectorAll('#finderModal #modes .mod.on')).map(function(e){return e.dataset.m});
 if(!F_flow.length)return;
 F_answers={theme:null,date:null,mix:null,air:null};
 F_fi=0;F_qi=0;
 F_show('squiz');F_renderNav();F_renderQ();
}
function F_show(id){document.querySelectorAll('#finderModal .step').forEach(function(e){e.classList.remove('act')});document.getElementById(id).classList.add('act');}
function F_modeName(m){return m==='golf'?(curLang==='ko'?'⛳ 골프':'⛳ Golf'):m==='travel'?(curLang==='ko'?'🧭 여행성향':'🧭 Persona'):(curLang==='ko'?'🍷 미식':'🍷 Food');}
function F_renderNav(){var n=F_el('stepnav');n.innerHTML='';F_flow.forEach(function(m,i){var d=document.createElement('div');d.className='chip'+(i===F_fi?' on':'');d.textContent=F_modeName(m);n.appendChild(d);});}






function F_gVal(m,i){var a=F_answers[m+'_'+i];return a?a.ko.split('|')[0]:'';}
function F_showResult(){F_renderAll();F_prefillFromQuiz();F_show('sresult');}
function F_selOpt(id,koFrag){var box=document.getElementById(id);if(!box)return;var btns=box.querySelectorAll('.opt');for(var i=0;i<btns.length;i++){var t=btns[i].textContent;if(koFrag&&t.indexOf(koFrag)>=0){btns[i].classList.add('sel');return btns[i].textContent.trim();}}return null;}
function F_prefillFromQuiz(){
 var L=curLang==='ko';
 var echo=[];
 if(F_flow.indexOf('golf')>=0){
  var qmix=F_gVal('golf',0);
  var map={'골프만 집중':'골프만 집중','골프 70':'골프 70','반반':'반반','골프 30':'골프 30','관광 중심':'관광 중심'};
  var mk=null;for(var k in map){if(qmix.indexOf(k)>=0){mk=map[k];break;}}
  if(mk){var v=F_selOpt('mixOpts',mk);if(v){F_answers.mix=v;var mb=document.getElementById('mixBlock');if(mb)mb.style.display='none';}}
  echo.push((L?'⛳ 골프 비중: ':'⛳ Golf mix: ')+qmix);
 }
 if(F_flow.indexOf('travel')>=0){var tr=F_travelTop5();echo.push((L?'🧭 성향: ':'🧭 Persona: ')+(tr.label||tr.name||tr.ko||''));}
 if(F_flow.indexOf('food')>=0){echo.push((L?'🍷 미식: ':'🍷 Food: ')+F_gVal('food',0)+' / '+F_gVal('food',4));}
 var e=F_el('quizEcho');
 if(e)e.innerHTML=echo.length?((L?'위 테스트에서 이미 답한 내용: ':'Already answered in quiz: ')+echo.join(' · ')) : '';
 F_updateKakao();
}
function F_partyInput(el){var n=parseInt(el.value,10);if(n>=1&&n<=99){F_answers.party=(curLang==='ko'?n+'명':n+' guests');}else{F_answers.party=null;}F_updateKakao();}
function F_backToStart(){var mb=document.getElementById('mixBlock');if(mb)mb.style.display='';F_show('s0');}
function F_themePick(el){el.classList.toggle('sel');var vals=[].slice.call(document.querySelectorAll('#finderModal #themes .theme.sel')).map(function(o){return o.dataset.v;});F_answers.theme=vals.join(', ');F_updateKakao();}
function F_airPick(el,v){var p=el.parentElement;p.querySelectorAll('.opt').forEach(function(o){o.classList.remove('sel')});el.classList.add('sel');F_answers.air=v==='with'?'항공 포함':'항공 제외';F_el('airDetail').style.display=v==='with'?'':'none';F_updateKakaoSafe();}
function F_singlePick(el,grp){var p=el.parentElement;p.querySelectorAll('.opt').forEach(function(o){o.classList.remove('sel')});el.classList.add('sel');var _k1=el.querySelector('.ko');F_answers[grp]=(_k1?_k1.textContent:el.textContent).trim();F_updateKakao();}
function F_multiPick(el,grp){var p=el.parentElement;var t=el.textContent;var isNone=t.indexOf('해당 없음')>=0||t.indexOf('None')>=0;if(isNone){var was=el.classList.contains('sel');p.querySelectorAll('.opt').forEach(function(o){o.classList.remove('sel')});if(!was)el.classList.add('sel');}else{el.classList.toggle('sel');p.querySelectorAll('.opt').forEach(function(o){var ot=o.textContent;if(ot.indexOf('해당 없음')>=0||ot.indexOf('None')>=0)o.classList.remove('sel');});}var vals=[].slice.call(p.querySelectorAll('.opt.sel')).map(function(o){var k=o.querySelector('.ko');return (k?k.textContent:o.textContent).trim();});F_answers[grp]=vals.join(', ');if(grp==='date')F_toggleAssist();F_updateKakao();}
function F_toggleAssist(){var w=F_el('assistWrap');if(!w)return;var txt=F_answers.date||'';var fam=txt.indexOf('6~8')>=0||txt.indexOf('Jun')>=0||txt.indexOf('여름')>=0||txt.indexOf('summer')>=0;w.style.display=fam?'':'none';if(!fam){F_answers.assist=null;var ao=F_el('assistOpts');if(ao)ao.querySelectorAll('.opt').forEach(function(o){o.classList.remove('sel')});}}
function F_actToggle(el){el.classList.toggle('on');var n=document.querySelectorAll('#finderModal .act-item.on').length;var e=F_el('cardCount');if(e)e.textContent=curLang==='ko'?n+'개 선택됨':n+' selected';F_updateKakao();}

function F_renderAll(){
 var host=F_el('resblocks');host.innerHTML='';
 var L=curLang==='ko';
 /* result cards (playing-card grid + expandable details) */
 var sec=document.createElement('div');
 sec.innerHTML='<div class="secttl" style="margin-top:4px">'+(L?'\uD83D\uDCCB 결과 카드':'\uD83D\uDCCB Results')+'</div><p class="secsub">'+(L?'카드를 누르면 추천 목록이 펼쳐지거나 접힙니다.':'Tap a card to expand or collapse its recommendations.')+'</p>';
 host.appendChild(sec);
 var grid=document.createElement('div');grid.className='rescards';host.appendChild(grid);
 var ncards=0;
 if(F_flow.indexOf('golf')>=0){
 ncards++;
 var gt=F_golfTitle();
 var gd=L?(F_gVal('golf',0)+' · '+F_gVal('golf',1)+' · '+F_gVal('golf',2)):F_golfSummaryEn();
 grid.appendChild(F_pcard('g','\uD83C\uDFCC\uFE0F',gt,gd,L?'일정 + 코스 TOP5 보기 \u25BE':'Itinerary + Top 5 \u25BE'));
 var dg=document.createElement('div');dg.className='pdetail';dg.id='pd-g';
 dg.innerHTML='<div class="dt">'+(L?'⛳ 추천 일정':'⛳ Itinerary')+'</div>';
 var gp=document.createElement('p');gp.style.cssText='font-size:13.5px;color:var(--mut);margin:0 0 6px;line-height:1.6';gp.textContent=gd;dg.appendChild(gp);
 var dh=document.createElement('div');dh.className='dt';dh.textContent=L?'성향 맞춤 코스 TOP5':'Top 5 courses';dg.appendChild(dh);
 var gg=document.createElement('div');gg.className='top5';
 F_golfTop5().forEach(function(it){gg.appendChild(F_cardEl(it,true));});
 dg.appendChild(gg);host.appendChild(dg);
 }
 if(F_flow.indexOf('travel')>=0){
 ncards++;
 var tr=F_travelTop5();
 var pp=F_PERSONA[tr.code[0]+'-'+tr.code[1]+'-'+tr.code[2]+'-R']||F_PERSONA['I-S-P-R'];
 var tcode=tr.code[0]+'-'+tr.code[1]+'-'+tr.code[2]+'-R';
 var pTitle=L?pp[0]:(F_PERSONA_EN[tcode]||'🧭 Travel Persona');
 var pEm=(pTitle.match(/^[\u2600-\u27BF\uD800-\uDBFF\uDC00-\uDFFF\uFE0F]+/)||['🧭'])[0];
 grid.appendChild(F_pcard('t',pEm,pTitle,L?pp[1]:pp[2],L?'액티비티 TOP5 보기 \u25BE':'Top 5 activities \u25BE'));
 var dt=document.createElement('div');dt.className='pdetail';dt.id='pd-t';
 dt.innerHTML='<div class="dt">'+(L?'✨ 성향 맞춤 액티비티 TOP5':'✨ Top 5 activities')+'</div>';
 var gg2=document.createElement('div');gg2.className='top5';
 tr.items.forEach(function(it){gg2.appendChild(F_cardEl(it,true));});
 dt.appendChild(gg2);host.appendChild(dt);
 }
 if(F_flow.indexOf('food')>=0){
 ncards++;
 var fitems=F_foodTop5();
 grid.appendChild(F_pcard('f','\uD83C\uDF77',L?'당신의 입맛 결과':'Your food profile',L?F_foodProfileKo():F_foodProfileEn(),L?'맛집 TOP5 보기 \u25BE':'Top 5 spots \u25BE'));
 var df=document.createElement('div');df.className='pdetail';df.id='pd-f';
 df.innerHTML='<div class="dt">'+(L?'\uD83C\uDF7D️ 입맛 맞춤 맛집 TOP5':'\uD83C\uDF7D️ Top 5 food spots')+'</div>';
 var gg3=document.createElement('div');gg3.className='top5';
 fitems.forEach(function(it){var c=F_cardEl(it,true);c.style.borderWidth='2px';gg3.appendChild(c);});
 df.appendChild(gg3);host.appendChild(df);
 }
 if(ncards===1)grid.style.gridTemplateColumns='1fr';
 var first=grid.querySelector('.F_pcard');
 if(first)F_pcardToggle(first.id.replace('pc-',''));
 F_renderCards();
 F_renderItinPreview(host,L);
 F_updateKakao();
}
 function F_renderItinPreview(host,L){var old=document.getElementById('pd-itin');if(old)old.remove();var mix=F_answers.mix||'';var party=F_answers.party||'';var themes=[];try{document.querySelectorAll('#themes .theme.on').forEach(function(t){themes.push(t.dataset.v||t.textContent.trim());});}catch(e){}var golfDays=3,tourDays=2;if(mix.indexOf('골프만')>=0){golfDays=5;tourDays=0;}else if(mix.indexOf('골프 70')>=0){golfDays=4;tourDays=1;}else if(mix.indexOf('반반')>=0){golfDays=3;tourDays=2;}else if(mix.indexOf('골프 30')>=0){golfDays=2;tourDays=3;}else if(mix.indexOf('관광 중심')>=0||mix.indexOf('Sights only')>=0){golfDays=0;tourDays=4;}var rows=[];var d=1;rows.push(['Day '+d,L?'인천 출발 → LA 도착 · 시차 적응 휴식':'ICN → LAX · rest day']);d++;for(var g=0;g<golfDays;g++){rows.push(['Day '+d,L?'골프 라운드 '+(g+1)+(party?' · '+party:''):'Golf round '+(g+1)]);d++;}for(var t=0;t<tourDays;t++){rows.push(['Day '+d,L?'맞춤 관광'+(themes.length&&t<themes.length?' · '+themes[t]:''):'Custom touring']);d++;}rows.push(['Day '+d,L?'LA 출발 → 인천 도착':'LAX → ICN']);var dv=document.createElement('div');dv.className='pdetail';dv.id='pd-itin';var h=document.createElement('div');h.className='dt';h.textContent=L?'🧭 맞춤 일정 미리보기':'🧭 Your itinerary preview';dv.appendChild(h);var note=document.createElement('p');note.style.cssText='font-size:13px;color:#5c5e62;margin:0 0 10px;line-height:1.6';note.textContent=L?'취향 테스트 답변으로 자동 생성된 뼈대입니다. 확정 일정은 상담 후 제안서로 보내드립니다.':'Auto-generated from your answers. Compare with the full schedule in the Plan tab. Final itinerary comes with your proposal.';dv.appendChild(note);rows.forEach(function(r){var line=document.createElement('div');line.style.cssText='display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #f0f0f0;font-size:13.5px';var dd=document.createElement('b');dd.style.cssText='min-width:52px;color:#1a3450';dd.textContent=r[0];var tx=document.createElement('span');tx.style.color='#393c41';tx.textContent=r[1];line.appendChild(dd);line.appendChild(tx);dv.appendChild(line);});host.appendChild(dv);}

function F_composeMsg(){
 var L=curLang==='ko';
 var lines=[L?'[여행 취향 테스트 견적 요청]':'[Taste Test Quote Request]'];
 if(F_flow.indexOf('golf')>=0)lines.push((L?'⛳ 골프: ':'⛳ Golf: ')+F_golfTitle()+' / '+F_gVal('golf',0)+' / '+F_gVal('golf',2));
 if(F_flow.indexOf('travel')>=0){var tr=F_travelTop5();lines.push((L?'🧭 성향: ':'🧭 Persona: ')+tr.code);}
 if(F_flow.indexOf('food')>=0)lines.push((L?'🍷 미식: ':'🍷 Food: ')+F_gVal('food',0)+' / '+F_gVal('food',2));
 if(F_answers.theme)lines.push((L?'테마: ':'Theme: ')+F_answers.theme);
 if(F_answers.date)lines.push((L?'시기: ':'Dates: ')+F_answers.date);
 if(F_answers.mix)lines.push((L?'비중: ':'Mix: ')+F_answers.mix);
 if(F_answers.air)lines.push((L?'항공: ':'Flights: ')+F_answers.air);
 if(F_answers.cabin)lines.push((L?'등급: ':'Cabin: ')+F_answers.cabin);
 if(F_answers.airline)lines.push((L?'항공사: ':'Airline: ')+F_answers.airline);
 var gs=F_answers['golf_1'];(function(){if(!gs)return;var a=F_answers['golf_1'];lines.push((L?'스코어: ':'Score: ')+a.ko);if(a.persona&&a.persona.length)lines.push((L?'성향: ':'Style: ')+a.persona.join(', '));})();
 if(F_answers.party)lines.push((L?'인원: ':'Party: ')+F_answers.party);
 if(F_answers.age)lines.push((L?'동반자: ':'Companions: ')+F_answers.age);
 if(F_answers.assist)lines.push((L?'이동지원: ':'Mobility: ')+F_answers.assist);
 var nm=F_el('qName').value.trim();if(nm)lines.push((L?'이름/연락: ':'Name: ')+nm);
 var ms=F_el('qMsg').value.trim();if(ms)lines.push((L?'요청: ':'Note: ')+ms);
 /* free texts from quiz */
 Object.keys(F_answers).forEach(function(k){var a=F_answers[k];if(a&&a.free)lines.push((L?'메모: ':'Note: ')+a.free);});
 return lines.join('\n');
}
var QUOTE_API='https://soccer-answering-charlotte-expansys.trycloudflare.com';
/* 서버 주소는 quote-api.json에서 갱신 (터널 재시작 대응) */
try{fetch('/quote-api.json',{cache:'no-store'}).then(function(r){return r.json();}).then(function(j){if(j&&j.api)QUOTE_API=j.api;}).catch(function(){});}catch(e){}
function F_quoteDetails(){
 var L=curLang==='ko', d=[];
 if(F_answers.theme)d.push([L?'테마':'Theme',F_answers.theme]);
 if(F_answers.date)d.push([L?'시기':'Dates',F_answers.date]);
 if(F_answers.mix)d.push([L?'골프 비중':'Golf mix',F_answers.mix]);
 if(F_answers.air)d.push([L?'항공':'Flights',F_answers.air]);
 if(F_answers.cabin)d.push([L?'좌석':'Cabin',F_answers.cabin]);
 if(F_answers.airline)d.push([L?'항공사':'Airline',F_answers.airline]);
 if(F_answers.party)d.push([L?'인원':'Party',F_answers.party]);
 if(F_answers.age)d.push([L?'동반자':'Companions',F_answers.age]);
 if(F_answers.assist)d.push([L?'이동지원':'Mobility',F_answers.assist]);
 return d;
}
function showToast(msg){
 var id='toastBox';
 var box=document.getElementById(id);
 if(!box){
 box=document.createElement('div');
 box.id=id;
 box.style.cssText='position:fixed;left:50%;bottom:28px;transform:translateX(-50%);max-width:86vw;padding:13px 18px;border-radius:10px;background:#16213e;color:#fff;font-size:13.5px;line-height:1.5;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.28);z-index:99999;opacity:0;transition:opacity .18s ease;text-align:center;pointer-events:none';
 document.body.appendChild(box);
 }
 box.textContent=msg;
 box.style.opacity='1';
 clearTimeout(box._t);
 box._t=setTimeout(function(){box.style.opacity='0';},2600);
}
/* 근본 수정: #finderModal 이 #pg-pricing(.page) 안에 있어 비활성 탭에서는
 모달 자체가 display:none 조상에 갇혀 렌더되지 않는다. body 로 옮겨 항상 뜨게 한다. */
function F_detachModal(){
 try{
 var m=document.getElementById('finderModal');
 if(m&&m.parentElement!==document.body){document.body.appendChild(m);}
 }catch(e){}
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',F_detachModal);}else{F_detachModal();}
/* 모달은 자체 스크롤 컨테이너 → window.scrollIntoView 대신 모달을 스크롤 */
function F_scrollInView(el){
 var box=document.getElementById('finderModal');
 if(!box||!el)return;
 try{
 var top=el.getBoundingClientRect().top-box.getBoundingClientRect().top+box.scrollTop-28;
 if(top<0)top=0;
 if(box.scrollTo){box.scrollTo({top:top,behavior:'smooth'});}else{box.scrollTop=top;}
 }catch(e){try{box.scrollTop=el.offsetTop-28;}catch(_e){}}
}
/* ---------- 로컬 PDF 생성 (서버/터널 무관, 여러 장 지원) ---------- */
function F_fmtDate(d){
 var h=d.getHours(), ap=h<12?'오전':'오후', h12=h%12; if(h12===0)h12=12;
 return d.getFullYear()+'년 '+(d.getMonth()+1)+'월 '+d.getDate()+'일 '+ap+' '+h12+'시'+d.getMinutes()+'분';
}
function F_pdfPages(payload){
 var W=1240,H=1754,FONT='-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
 var pages=[],c,x,y,i;
 function ctxOf(cv){return cv.getContext('2d');}
 function newPage(first){
  c=document.createElement('canvas');c.width=W;c.height=H;x=ctxOf(c);
  x.fillStyle='#ffffff';x.fillRect(0,0,W,H);
  x.fillStyle='#0d1b2a';x.fillRect(0,0,W,first?210:132);
  x.fillStyle='#d4af37';x.fillRect(0,first?210:132,W,6);
  if(first){
   x.fillStyle='#d4af37';x.font='700 46px '+FONT;x.fillText('견적 요청서',70,96);
   x.fillStyle='#9fb0c7';x.font='400 24px '+FONT;x.fillText('RESONATE TOUR · QUOTE REQUEST',70,140);
   x.fillStyle='#c9a96a';x.font='400 20px '+FONT;
   x.fillText('resonatetour.com',W-70-x.measureText('resonatetour.com').width,96);
   y=280;
  }else{
   x.fillStyle='#d4af37';x.font='700 30px '+FONT;x.fillText('견적 요청서',70,72);
   x.fillStyle='#9fb0c7';x.font='400 19px '+FONT;x.fillText((payload.ref||'')+' · resonatetour.com',70,104);
   y=190;
  }
  pages.push(c);
 }
 function need(h){ if(y+h>H-124) newPage(false); }
 function label(t){ need(52); x.fillStyle='#8a94a3';x.font='600 19px '+FONT;x.fillText(t,70,y);y+=30; }
 function wrap(t,size,color,weight,lh){
  x.fillStyle=color;x.font=weight+' '+size+'px '+FONT;
  var maxw=W-140,line='',words=String(t==null?'':t).split(' ');
  for(i=0;i<words.length;i++){
   var test=line?line+' '+words[i]:words[i];
   if(x.measureText(test).width>maxw&&line){need(lh+6);x.fillText(line,70,y);y+=lh;line=words[i];}
   else{line=test;}
  }
  if(line){need(lh+6);x.fillText(line,70,y);y+=lh;}
 }
 function value(t){ wrap(t,25,'#171a20','400',34); y+=10; }
 function rule(){ need(36); x.strokeStyle='#e3e6ec';x.lineWidth=2;x.beginPath();x.moveTo(70,y);x.lineTo(W-70,y);x.stroke();y+=32; }

 newPage(true);

 label('접수번호 / Reference'); value(payload.ref||'-'); rule();
 label('이름 / 연락처 · Name / Contact'); value(payload.raw||'-'); rule();
 label('요청 일시 / Requested at'); value(payload.when||'-'); rule();

 if(payload.details&&payload.details.length){
  label('요청 조건 / Details');
  payload.details.forEach(function(d){value(d[0]+' : '+d[1]);});
  rule();
 }
 if(payload.message){ label('추가 요청 / Notes'); value(payload.message); rule(); }

 if(payload.qa&&payload.qa.length){
  label('설문 문항 / Survey answers');
  payload.qa.forEach(function(pr,i2){
   need(84);
   wrap('Q'+(i2+1)+'. '+pr[0],21,'#5c5e62','600',30); y+=2;
   wrap(pr[1],24,'#171a20','400',32); y+=18;
  });
  rule();
 }

 x.fillStyle='#8a94a3';x.font='400 18px '+FONT;
 x.fillText('본 견적 요청서는 상담 접수용이며, 확정 견적은 별도 제안서로 발송됩니다.',70,H-96);
 x.fillText('레조네이트투어 · resonatetourclub@gmail.com · 0507-1457-9633',70,H-66);
 return pages;
}
function F_canvasToPdf(canvases){
 return new Promise(function(resolve,reject){
  var list=Array.isArray(canvases)?canvases:[canvases];
  var jpegs=[],done=0;
  if(!list.length){reject(new Error('empty'));return;}
  list.forEach(function(cv,idx){
   cv.toBlob(function(blob){
    if(!blob){reject(new Error('canvas'));return;}
    var fr=new FileReader();
    fr.onload=function(){
     jpegs[idx]=new Uint8Array(fr.result);
     done++;
     if(done===list.length){
      try{ resolve(F_buildPdf(list,jpegs)); }catch(e){ reject(e); }
     }
    };
    fr.onerror=function(){reject(new Error('read'));};
    fr.readAsArrayBuffer(blob);
   },'image/jpeg',0.92);
  });
 });
}
function F_buildPdf(canvases,jpegs){
 var pw=595.28, n=canvases.length, objs=[], kids=[];
 /* obj1 catalog, obj2 pages, then per page: page, image, content */
 for(var i=0;i<n;i++){
  var pageObj=3+i*3, imgObj=4+i*3, cntObj=5+i*3;
  kids.push(pageObj+' 0 R');
  var ph=pw*canvases[i].height/canvases[i].width;
  objs[pageObj-1]='<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pw.toFixed(2)+' '+ph.toFixed(2)+'] /Resources << /XObject << /Im0 '+imgObj+' 0 R >> >> /Contents '+cntObj+' 0 R >>';
  var jpg=jpegs[i], bin='', CH=0x8000;
  for(var k=0;k<jpg.length;k+=CH){bin+=String.fromCharCode.apply(null,jpg.subarray(k,k+CH));}
  objs[imgObj-1]='<< /Type /XObject /Subtype /Image /Width '+canvases[i].width+' /Height '+canvases[i].height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.length+' >>\nstream\n'+bin+'\nendstream';
  var content='q '+pw.toFixed(2)+' 0 0 '+ph.toFixed(2)+' 0 0 cm /Im0 Do Q';
  objs[cntObj-1]='<< /Length '+content.length+' >>\nstream\n'+content+'\nendstream';
 }
 objs[0]='<< /Type /Catalog /Pages 2 0 R >>';
 objs[1]='<< /Type /Pages /Kids ['+kids.join(' ')+'] /Count '+n+' >>';
 var out='%PDF-1.4\n', offs=[];
 for(var m=0;m<objs.length;m++){offs.push(out.length);out+=(m+1)+' 0 obj\n'+objs[m]+'\nendobj\n';}
 var xref=out.length;
 out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';
 for(var q=0;q<offs.length;q++){out+=('0000000000'+offs[q]).slice(-10)+' 00000 n \n';}
 out+='trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF';
 var bytes=new Uint8Array(out.length);
 for(var b2=0;b2<out.length;b2++)bytes[b2]=out.charCodeAt(b2)&0xFF;
 return new Blob([bytes],{type:'application/pdf'});
}
/* 설문 문항-답 목록 (PDF/메일에 사용) */
function F_cleanAns(t){
 return String(t||'')
 .replace(/\s*\((?:아래에?|아래|write below|enter below)[^)]*\)/gi,'')
  .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{1F1E6}-\u{1F1FF}]/gu,'')
  .replace(/\s{2,}/g,' ')
  .trim();
}
function F_quoteQA(){
 var out=[],L=curLang==='ko';
 try{
  F_flow.forEach(function(m){
   var bank=F_QBANK[m]||[];
   bank.forEach(function(q,i){
    var a=F_answers[m+'_'+i];
    if(!a)return;
    var ans=((L?a.ko:a.en)||a.ko||'').trim();
    ans=ans.split(', ').map(function(seg){return seg.replace(/\|[A-Za-z-]+\s*$/,'').trim();}).join(', ');
    ans=F_cleanAns(ans);
    if(a.persona&&a.persona.length){
     var _pm={'즐기는 게 최고':'Fun first','스코어는 상관없어요':'Don’t care about score','무난하게':'Steady','코스 공략이 재미':'Course strategy','제대로 도전':'Championship test','동반자와의 시간이 중요':'Time with companions'};
     var _pv=a.persona.map(function(x){ return L?x:(_pm[x]||x); });
     ans+=(L?' · 성향: ':' · style: ')+_pv.join(', ');
    }
    if(a.free){ans+=(L?' · 메모: ':' · note: ')+F_cleanAns(a.free);}
 out.push([F_cleanAns(L?q.t[0]:q.t[1]), ans]);
 });
 });
 }catch(e){}
 return out;
}
var F_lastRef=null, F_lastFp=null, F_lastTok=null;
/* 번호는 서버가 원자적으로 발급한다(여러 기기 동시 제출에도 중복 없음).
 서버 미응답·오프라인이면 로컬 4자리로 폴백해 PDF 발급은 계속된다. */
function F_reserveRef(payload,cb){
 var fp=F_fp(payload);
 if(F_lastFp===fp&&F_lastRef){cb(F_lastRef,F_lastTok);return;}
 var done=false;
 function finish(ref,tok){ if(done)return; done=true; F_lastRef=String(ref); F_lastTok=tok||null; F_lastFp=fp; cb(String(ref),tok||null); }
 var ctl=null;
 try{ ctl=new AbortController(); }catch(e){ ctl=null; }
 var to=setTimeout(function(){ try{ if(ctl)ctl.abort(); }catch(e){} finish(F_makeRef()); },6000);
 var host=location.hostname;
 var isLive=/(^|\.)resonatetour\.com$/.test(host)||host==='localhost'||host==='127.0.0.1';
 if(!isLive){ clearTimeout(to); finish(F_makeRef()); return; }
 fetch(QUOTE_API+'/api/ref',{cache:'no-store',headers:{'ngrok-skip-browser-warning':'1'},signal:ctl?ctl.signal:undefined})
  .then(function(r){return r.json();})
  .then(function(j){
   clearTimeout(to);
   if(j&&j.ok&&/^[1-9][0-9]{3}$/.test(String(j.ref||''))) finish(j.ref,j.tok);
   else{
    if(j&&j.error==='daily'){ try{showToast(curLang==='ko'?'오늘 접수 한도에 도달했어요 — 카카오톡 채널로 보내주세요':'Daily limit reached — please contact us on KakaoTalk');}catch(e){} }
    finish(F_makeRef());
   }
  })
  .catch(function(){ clearTimeout(to); finish(F_makeRef()); });
}
function F_fp(p){
 try{return JSON.stringify([p.raw,p.details,p.message,(p.lines||[]).join('|'),(p.qa||[]).map(function(q){return q.join('=');}).join('|')]);}catch(e){return '';}
}
/* 접수번호: 4자리 숫자.
 기기별로 localStorage 카운터를 1씩 증가시켜 재사용(중복)을 막는다.
 첫 값은 1000~8999 난수 시드라 기기 간 시작점이 겹치지 않는다. */
function F_makeRef(){
 var KEY='rt_qseq';
 var n=0;
 try{ n=parseInt(localStorage.getItem(KEY)||'0',10)||0; }catch(e){ n=0; }
 if(!n||n<1000||n>9999){ n=1000+Math.floor(Math.random()*8000); }
 n+=1;
 if(n>9999){ n=1000+Math.floor(Math.random()*8000); }
 try{ localStorage.setItem(KEY,String(n)); }catch(e){}
 if(!(n>=1000&&n<=9999)){ n=1000+(Date.now()%8000); }
 return String(n);
}
function F_quoteResult(payload,blob,pdfName,serverId){
 var sendrow=document.querySelector('#finderModal .sendrow');
 if(!sendrow)return;
 var host=document.getElementById('quoteResult');
 if(!host){host=document.createElement('div');host.id='quoteResult';sendrow.parentNode.insertBefore(host,sendrow.nextSibling);}
 sendrow.style.display='none';
 host.style.display='block';
 host.innerHTML='';
 var L=curLang==='ko';
 var card=document.createElement('div');
 card.style.cssText='border:1.5px solid #16213e;border-radius:14px;padding:20px;background:#f7f8fb;margin-top:16px';
 var h=document.createElement('div');
 h.style.cssText='font-size:16px;font-weight:800;color:#16213e;margin-bottom:6px';
 h.textContent=L?'✅ 접수 완료':'✅ Request received';
 card.appendChild(h);
 var meta=document.createElement('div');
 meta.style.cssText='font-size:13.5px;color:#5c5e62;margin-bottom:14px';
 meta.textContent=(L?'접수번호 ':'Ref. ')+payload.ref;
 card.appendChild(meta);
 var row=document.createElement('div');
 row.style.cssText='display:grid;gap:9px';
 function mkBtn(txt,bg,fg,border){
  var b=document.createElement('button');
  b.textContent=txt;
  b.style.cssText='width:100%;padding:14px;border-radius:10px;font-size:14.5px;font-weight:700;font-family:inherit;cursor:pointer;background:'+bg+';color:'+fg+';border:'+(border||'none');
  return b;
 }
 var saveBtn=mkBtn(L?'PDF 저장':'Save PDF','#16213e','#fff');
 saveBtn.onclick=function(){
  var a=document.createElement('a');var u=URL.createObjectURL(blob);
  a.href=u;a.download=pdfName;document.body.appendChild(a);a.click();document.body.removeChild(a);
  setTimeout(function(){URL.revokeObjectURL(u);},4000);
  showToast(L?'PDF가 저장됐어요':'PDF saved');
 };
 row.appendChild(saveBtn);

 /* 파일 공유는 지원되는 기기에서만 노출 (데스크톱에서 가짜 공유 금지) */
 var canFileShare=false, shareFile=null;
 try{
 shareFile=new File([blob],pdfName,{type:'application/pdf'});
  canFileShare=!!(navigator.canShare&&navigator.canShare({files:[shareFile]}));
 }catch(e){canFileShare=false;}
 if(canFileShare){
  var shareBtn=mkBtn(L?'공유 (카톡·문자·메일)':'Share (Kakao · SMS · Mail)','#fff','#16213e','1.5px solid #16213e');
  shareBtn.onclick=function(){
   navigator.share({files:[shareFile],title:L?'견적 요청서':'Quote request'})
    .catch(function(){showToast(L?'공유가 취소됐어요 — PDF 저장을 이용해 주세요':'Share cancelled — use Save PDF');});
  };
  row.appendChild(shareBtn);
 }else{
  var mailBtn=mkBtn(L?'이메일로 보내기':'Send by email','#fff','#16213e','1.5px solid #16213e');
  mailBtn.onclick=function(){
   var subj=L?'[견적요청] '+payload.ref:'[Quote] '+payload.ref;
   var body=(payload.lines||[]).join('\n')+'\n\n'+payload.ref;
   window.location.href='mailto:resonatetourclub@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);
  };
  row.appendChild(mailBtn);
 }
 var againBtn=mkBtn(L?'새 요청 작성':'New request','#eef1f6','#16213e','1px solid #d5dbe6');
 againBtn.onclick=function(){
  if(!confirm(L?'새로 작성할까요? 저장한 PDF는 그대로 남습니다.':'Start a new request? Saved PDFs stay.'))return;
  F_lastRef=null;F_lastFp=null;F_lastTok=null;
  host.style.display='none';host.innerHTML='';
  sendrow.style.display='';
  var qb=document.getElementById('quoteBtn');
  if(qb){qb.disabled=false;qb.style.opacity='1';qb.style.display='';qb.textContent=(curLang==='ko'?'견적 요청 접수 (PDF 발급)':'Submit quote request (PDF)');}
  F_show('sresult');
 };
 row.appendChild(againBtn);
 card.appendChild(row);
 host.appendChild(card);
 F_scrollInView(host);
}
var F_qRetry=0;
/* 서버 접수: 실패 시 2회 재시도, 최종 실패는 손님에게 알림 — 접수 유실 방지 */
function F_postQuote(payload,L,onOk){
 fetch(QUOTE_API+'/api/quote',{method:'POST',headers:{'Content-Type':'application/json','ngrok-skip-browser-warning':'1'},
  body:JSON.stringify({ref:payload.ref,refTok:payload.refTok,name:payload.name,contact:payload.contact,raw:payload.raw,lines:payload.lines,details:payload.details,message:payload.message,consent:payload.consent===true,consentAt:payload.consentAt||null,policyVersion:payload.policyVersion||null})})
 .then(function(r){if(!r.ok){var e=new Error('http '+r.status);e.status=r.status;throw e;}F_qRetry=0;try{if(onOk)onOk();}catch(e){}return r.json();})
 .catch(function(err){
  var st=err&&err.status;
  /* 4xx(토큰·용량·거부)는 재시도 무의미 — 재시도는 네트워크/5xx만 */
  if((!st||st>=500) && F_qRetry<2){F_qRetry++;setTimeout(function(){F_postQuote(payload,L);},1500);return;}
  F_qRetry=0;
  try{showToast(L?'서버 접수 실패 — PDF는 저장됐어요. 카톡으로 보내주세요':'Server save failed — PDF saved. Please send via Kakao');}catch{}
 });
}
function F_contactSubmit(){
 var L=curLang==='ko';
 var name=(F_el('cName')&&F_el('cName').value||'').trim();
 var contact=(F_el('cContact')&&F_el('cContact').value||'').trim();
 var msg=(F_el('cMsg')&&F_el('cMsg').value||'').trim();
 var agree=F_el('cAgree');
 if(agree && !agree.checked){ showToast(L?'개인정보 수집·이용에 동의해 주세요':'Please agree to the privacy terms'); return; }
 var intl=F_el('cIntl');
 if(intl && !intl.checked){ showToast(L?'국외 이전(해외 파트너 예약) 동의가 필요합니다':'Please agree to overseas transfer'); return; }
 var emailRe=/[^\s@]+@[^\s@]+\.[^\s@]+/, phoneRe=/\d[\d\s-]{6,}\d/, kakaoRe=/(카톡|카카오|kakao)\s*[:：]?\s*\S{2,}/i, tokRe=/^[A-Za-z0-9._-]{3,}$/;
 var idTok=contact.split(/[\s/·,]+/).some(function(t){return tokRe.test(t);});
 if(!contact || (!emailRe.test(contact) && !phoneRe.test(contact) && !kakaoRe.test(contact) && !idTok)){
  showToast(L?'연락 받으실 수단(카톡ID·이메일·전화)을 적어주세요':'Add one contact: Kakao ID, email, or phone'); return;
 }
 var raw=name?(name+' / '+contact):contact;
 F_reserveRef({raw:raw},function(ref,tok){
  showToast(L?'문의 접수 중…':'Sending…');
  F_postQuote({ref:ref,refTok:tok,name:name||('고객-'+ref),contact:contact,raw:raw,lines:[],details:[],message:msg,consent:(function(){var a=document.getElementById('cAgree');return !!(a&&a.checked);})(),consentAt:new Date().toISOString(),consentIntl:(function(){var a=document.getElementById('cIntl');return !!(a&&a.checked);})(),policyVersion:'2026-12-11'},L,function(){
   showToast(L?'문의가 접수됐어요 — 곧 연락드릴게요':'Received — we will contact you shortly');
   if(F_el('cMsg')) F_el('cMsg').value='';
  });
 });
}
function F_submitQuote(){
 var btn=F_el('quoteBtn');
 var nameEl=F_el('qName');
 var raw=(nameEl&&nameEl.value||'').trim();
 var L=curLang==='ko';
 var errEl=document.getElementById('qNameErr');
 /* 개인정보 수집·이용 동의 필수 (법정 고지) */
 var _agree=document.getElementById('qAgree');
 if(_agree && !_agree.checked){
  showToast(L?'개인정보 수집·이용에 동의해 주세요':'Please agree to the privacy terms');
  try{F_scrollInView(_agree);}catch(_e){}
  return;
 }
 var _intl=document.getElementById('qIntl');
 if(_intl && !_intl.checked){
  showToast(L?'국외 이전(해외 파트너 예약) 동의가 필요합니다':'Please agree to overseas transfer');
  try{F_scrollInView(_intl);}catch(_e){}
  return;
 }
 if(!raw){
  if(errEl)errEl.style.display='block';
  showToast(L?'이름 / 연락처를 입력해 주세요':'Please enter name / contact');
 if(nameEl){try{nameEl.focus();}catch(e){} F_scrollInView(nameEl);}
 return;
 }
 // 연락 수단: 전화 · 이메일 · 카톡ID 중 하나면 통과 (카톡ID 오탐 차단 방지)
 var emailRe=/[^\s@]+@[^\s@]+\.[^\s@]+/;
 var phoneRe=/\d[\d\s-]{6,}\d/;
 var kakaoRe=/(카톡|카카오|kakao)\s*[:：]?\s*\S{2,}/i;
 var tokRe=/^[A-Za-z0-9._-]{3,}$/;
 var idTok=raw.split(/[\s/·,]+/).some(function(t){return tokRe.test(t);});
 if(!emailRe.test(raw) && !phoneRe.test(raw) && !kakaoRe.test(raw) && !idTok){
 if(errEl){errEl.textContent=L?'연락 받으실 수단(카톡ID·이메일·전화)을 적어주세요':'Add one contact: Kakao ID, email, or phone';errEl.style.display='block';}
  showToast(L?'연락 받으실 수단(카톡ID·이메일·전화)을 적어주세요':'Add one contact: Kakao ID, email, or phone');
  if(nameEl){try{nameEl.focus();}catch(e){} F_scrollInView(nameEl);}
  return;
 }
 if(errEl)errEl.style.display='none';
 var parts=raw.split('/');
 var name=(parts[0]||'').trim();
 var contact=(parts.slice(1).join('/')||'').trim();
 if(!contact){contact=raw;}
 var payload={
  raw:raw,name:name,contact:contact,
  ref:null,
  consent:(function(){var a=document.getElementById('qAgree');return !!(a&&a.checked);})(),
  consentIntl:(function(){var a=document.getElementById('qIntl');return !!(a&&a.checked);})(),
  consentAt:new Date().toISOString(),
  policyVersion:'2026-12-11',
  when:F_fmtDate(new Date()),
  lines:(typeof F_composeMsg==='function'?F_composeMsg().split('\n'):[]),
  qa:(typeof F_quoteQA==='function'?F_quoteQA():[]),
  details:F_quoteDetails(),
  message:(F_el('qMsg')&&F_el('qMsg').value||'').trim()
 };
 if(btn){btn.disabled=true;btn.style.opacity='.6';btn.textContent=L?'번호 발급 중…':'Reserving number…';}
 F_reserveRef(payload,function(ref,tok){
  payload.ref=ref;
  payload.refTok=tok;
  /* 이름 없이도 접수되게: 가명(접수번호 기반) 자동 부여 — 입력 때문에 막히지 않게 */
  if(!payload.name){payload.name='고객-'+ref;}
  if(btn){btn.textContent=L?'PDF 생성 중…':'Generating PDF…';}
  var pdfName='ResonateTour-Quote-'+payload.ref+'.pdf';
  F_canvasToPdf(F_pdfPages(payload)).then(function(blob){
  pdfBlob=blob;
  F_quoteResult(payload,blob,pdfName,null);
  showToast(L?'접수 완료 — PDF가 생성됐어요':'Received — PDF generated');
 /* 서버 기록은 백그라운드 (실패해도 로컬 PDF는 유지) */
 try{
 var isLive=/(^|\.)resonatetour\.com$/.test(location.hostname);
 if(!isLive) throw new Error('skip-offsite');
   F_postQuote(payload,L);
  }catch(e){}
 }).catch(function(){
   if(btn){btn.disabled=false;btn.style.opacity='1';btn.textContent=L?'견적 요청 접수 (PDF 발급)':'Submit quote request (PDF)';}
   showToast(L?'PDF 생성 실패 — 다시 시도해 주세요':'PDF failed — please retry');
 });
 });
}
/* 카톡 전송: 설문 요약을 클립보드에 복사한 뒤 채널 채팅을 연다 */
function F_kakaoSend() {
 try{
 var txt='';
  try{ if(typeof F_composeMsg==='function') txt=F_composeMsg(); }catch(_e){}
  if(!txt) return;
  var done=function(){ try{ showToast(curLang==='ko'?'설문 요약이 복사됐어요 — 채팅창에 붙여넣어 주세요':'Survey copied — paste it into the chat'); }catch(_e){} };
  if(navigator.clipboard && navigator.clipboard.writeText){
   navigator.clipboard.writeText(txt).then(done).catch(function(){ F_legacyCopy(txt,done); });
  } else { F_legacyCopy(txt,done); }
 }catch(_e){}
}
function F_legacyCopy(txt,cb){
 try{
  var ta=document.createElement('textarea'); ta.value=txt; ta.setAttribute('readonly','');
  ta.style.cssText='position:fixed;top:0;left:0;opacity:0';
  document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
  document.execCommand('copy'); document.body.removeChild(ta); if(cb) cb();
 }catch(_e){}
}
/* 플래너로 이동 (테마/성향을 프리셋으로 전달) */
function F_openPlanner(){
 var p='scenic';
 try{
  var th=(F_answers&&F_answers.theme)||'';
  if(th.indexOf('사막')>=0||th.indexOf('Desert')>=0)p='active';
  else if(th.indexOf('프라이빗')>=0||th.indexOf('Private')>=0)p='calm';
  else if(th.indexOf('바다')>=0||th.indexOf('Ocean')>=0)p='scenic';
 }catch(e){}
 window.location.href='/planner.html?p='+encodeURIComponent(p);
}
function F_updateKakao(){F_updateKakaoSafe();}
function F_updateKakaoSafe(){try{var b=F_el('kakaoBtn2');if(b)b.href=F_KAKAO;}catch(e){}}
document.addEventListener('input',function(){F_updateKakaoSafe();});


 