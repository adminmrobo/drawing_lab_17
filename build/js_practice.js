/* ===================== 실전 연습장 (17 감정 지도 편) ===================== */
function practice(){tpl();var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'assemble');
  assemble();guessDesk();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 감정 지도대: 목표 표정마다 판정 규칙 */
var ASM={irrit:['짜증','irrit','doctor',function(v){return [['눈썹 머리 내림(−0.3 ~ −0.85)',v.bIn<=-0.3&&v.bIn>-0.85],['한쪽 입꼬리만',v.asym],['시선 옆으로(0.4 이상)',v.gx>=0.4],['입은 거의 닫음(0.2 이하)',v.mO<=0.2]];},'짜증은 참는 분노야. 한쪽만 움직이고 입은 닫아.'],
 wail:['통곡','wail','sia',function(v){return [['눈썹 머리 올림(0.7 이상)',v.bIn>=0.7],['눈을 질끈 감음(0.3 이하)',v.open<=0.3],['입을 크게(0.7 이상)',v.mO>=0.7],['눈물 많이',v.tear2]];},'울음에서 통곡으로 가면 눈이 감기고 입이 열려. 눈물도 줄기가 돼.'],
 shock:['쇼크','shock','moa',function(v){return [['눈 크게(1.15 이상)',v.open>=1.15],['하이라이트 없음',v.hl0],['창백',v.pale],['땀은 없이',!v.sweat]];},'쇼크는 빛을 빼는 표정이야. 땀을 흘리면 동요가 돼.'],
 loathe:['혐오','loathe','teacher',function(v){return [['눈썹 머리 내림(−0.3 이하)',v.bIn<=-0.3],['코 주름',v.noseWr],['한쪽 입꼬리만',v.asym],['눈 가늘게(0.7 이하)',v.open<=0.7]];},'혐오는 얼굴 가운데가 한쪽으로 구겨져. 코 주름부터.']};
function assemble(){var S=document.getElementById('assemble');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,A=ASM[tk];var v={};['bIn','bGap','open','gx','mC','mO'].forEach(function(n){v[n]=+q(n).value;});['teeth','tear','tear2','sweat','pale','gloom','hl0','vein','shake','noseWr','asym'].forEach(function(n){v[n]=q(n).checked;});
    var it=A[3](v);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;
    board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'맞음':'아직',x[1]];}));
    var p={bIn:v.bIn,bOut:v.bIn<0?0.3:-0.3,bGap:v.bGap,open:v.open,cc:0,gx:v.gx,mC:v.mC,mO:v.mO,teeth:v.teeth?1:0,tear:v.tear2?2:v.tear?1:0,sweat:v.sweat?2:0,pale:v.pale?0.8:0,gloom:v.gloom?0.6:0,hl:v.hl0?0:1,vein:v.vein?1:0,shake:v.shake?1:0,noseWr:v.noseWr?0.9:0,mAsym:v.asym?0.6:0};
    var s=sv(S,'.g1',430,320,'내 얼굴');face(s,215,140,80,p,{mark:MK[A[2]]});lab(s,215,312,'내가 지도한 얼굴');
    var s2=sv(S,'.g2',360,320,'목표 견본');face(s2,180,140,80,FP(NAMED[A[1]][1]),{mark:MK[A[2]]});lab(s2,180,312,'목표: '+A[0]+(hit[tk]?' ✓':''));
    var M=[!!hit.irrit,!!hit.wail,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','박사','목표: '+A[0]+'('+ACT[A[2]][0]+'). 맞은 항목 '+it.filter(function(x){return x[1];}).length+' / 4.'],['x1','e09','X1',all?'눈썹·눈 준비 끝!':'위 판에서 빨간 줄을 보세요.'],['fruitfly','e09','초파리',A[4]]]);}
  wire(S,upd);upd();}

/* 표정 감별대 */
var BRIGHT=['joyb','smile','happy','laugh','bigl','surpb','surp2','shaken','shock'];
function guessDesk(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+3);var cur=null,streak=0,s1={},s2={},wrong=0,touched=false;var POOL=B26;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+POOL.map(function(e){return '<button type="button" data-e="'+e+'">'+NAMED[e][0].replace('(기본)',' 기본')+'</button>';}).join('')+'</div>';
  function next(){var k;do{k=POOL[Math.floor(r()*POOL.length)];}while(k===cur);cur=k;box.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',430,300,'맞힐 얼굴');face(s,215,130,80,FP(NAMED[cur][1]),{mark:MK[GOF[cur][2]]});S.querySelector('.g1').setAttribute('data-ans',cur);upd();}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=b.dataset.e===cur;if(ok){streak++;if(BRIGHT.indexOf(cur)>=0)s1[cur]=1;else s2[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}
    upd('정답: '+NAMED[cur][0]+' ('+GOF[cur][0]+' 계열)');if(ok)setTimeout(next,600);});});
  function upd(said){var n1=Object.keys(s1).length,n2=Object.keys(s2).length;board(S.querySelector('.board'),[['연속 정답',streak,streak>=3],['밝은 계열(기쁨·놀람)',n1+' / 5',n1>=5],['어두운 계열(분노·슬픔·싫음·두려움)',n2+' / 5',n2>=5],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n1>=5,n2>=5];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2v=sv(S,'.g2',360,260,'맞힌 표정');POOL.forEach(function(e,i){var x=6+(i%5)*70,y=8+Math.floor(i/5)*42;var ok=s1[e]||s2[e];el('rect',{x:x,y:y,width:66,height:36,rx:6,fill:ok?'#e8f6ec':'#f2f4f7',stroke:ok?C.green:'#d5dbe2'},s2v);ktxt(s2v,x+33,y+23,NAMED[e][0].replace('(기본)','')+(ok?'✓':''),{size:10.5,anchor:'middle',fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','박사',said||'표정 하나를 고르세요. 계열 → 세기 → 눈썹·눈 → 입·기호 순서로 보세요.'],['moa','e10','모아','같은 계열은 크기로 갈라요. 눈이 감기고 입이 열릴수록 큰 쪽이에요.'],['x2','e09','X2','하이라이트가 없고 창백하면 쇼크, 땀이 많으면 동요나 초조예요.']]);}
  next();}

/* 감정 지시문 공방 — 여섯 줄 + 구도 */
var XK=['emo','level','upper','lower','body','who','frame'],XN={emo:'감정 이름',level:'세기',upper:'눈썹·눈(X1)',lower:'입·기호(X2)',body:'몸·각도(X3)',who:'인물·고정값',frame:'구도·배경'};
var XS={emo:[['','(고르기)'],['smile','미소'],['irrit','짜증'],['lonely','쓸쓸함'],['hurry','초조']],
 level:[['','(고르기)'],['2','2 / 10 (작게)'],['5','5 / 10 (보통)'],['9','9 / 10 (크게)']],
 upper:[['','(고르기)'],['soft','눈썹 편안히, 아래 눈꺼풀이 살짝 올라감'],['low1','눈썹 머리 내림, 한쪽만 더, 눈 가늘게'],['hachi','눈썹 머리만 올림(八자), 시선 먼 곳'],['wide','눈썹 올림, 눈 크게, 시선 이리저리']],
 lower:[['','(고르기)'],['closed','입 닫고 입꼬리만 살짝'],['side','한쪽 입꼬리만 내림 + 핏대 하나'],['flat','입꼬리 살짝 내림, 기호 없음'],['sweat','입 반쯤 열림 + 땀 셋'],['many','땀, 눈물, 홍조(개수 없이)']],
 body:[['','(고르기)'],['still','몸짓 없음, 정면'],['arms','팔짱, 고개를 살짝 돌림'],['window','창밖을 보는 옆얼굴(비스듬)'],['watch','손목시계를 봄, 몸이 앞으로']],
 who:[['','(고르기)'],['fix','인물 + 고정값 + 기준 얼굴 첨부(성인)'],['name','이름만']],frame:[['','(고르기)'],['bust','가슴 위, 흰 배경'],['none','(적지 않음)']]};
var XE={smile:{level:['2'],upper:['soft'],lower:['closed'],body:['still']},irrit:{level:['5'],upper:['low1'],lower:['side'],body:['arms']},lonely:{level:['5'],upper:['hachi'],lower:['flat'],body:['window']},hurry:{level:['5','9'],upper:['wide'],lower:['sweat'],body:['watch']}};
var XT={emo:{smile:'Emotion: a quiet smile (joy family).',irrit:'Emotion: irritation (anger family, held back).',lonely:'Emotion: loneliness (sadness family).',hurry:'Emotion: anxious hurry (fear family).'},
 level:{'2':'Intensity: 2 out of 10, very subtle.','5':'Intensity: 5 out of 10, clear but controlled.','9':'Intensity: 9 out of 10, strong.'},
 upper:{soft:'Brows and eyes: brows relaxed, lower eyelids slightly raised, eyes softly narrowed.',low1:'Brows and eyes: inner brows pulled down, one brow lower than the other, eyes narrowed.',hachi:'Brows and eyes: only the inner ends of the brows raised, gaze drifting far away.',wide:'Brows and eyes: brows raised, eyes wide, gaze darting to the side.'},
 lower:{closed:'Mouth and symbols: lips closed, corners lifted slightly; no symbols.',side:'Mouth and symbols: ONLY one mouth corner pulled down, ONE small anger vein mark; no other symbols.',flat:'Mouth and symbols: mouth corners slightly down; no symbols.',sweat:'Mouth and symbols: mouth half open, ONLY three sweat drops; no other symbols.',many:'Mouth and symbols: sweat, tears, blush.'},
 body:{still:'Body and angle: no gesture, front view.',arms:'Body and angle: arms crossed, head turned slightly away.',window:'Body and angle: three-quarter view looking out of a window.',watch:'Body and angle: glancing at a wristwatch, leaning forward.'}};
function wsPrompt(o){var L=[],score=0,miss=[],warn=[];var ex=XE[o.emo];
  if(o.emo){score++;L.push(XT.emo[o.emo]);}else miss.push('감정 이름');
  if(o.level){score++;L.push(XT.level[o.level]);if(ex&&ex.level.indexOf(o.level)<0)warn.push(o.emo==='smile'?'미소에 큰 세기 — 웃음이나 크게 웃음으로 넘어갑니다(9부 ②).':o.emo==='irrit'&&o.level==='9'?'짜증에 큰 세기 — 격노로 넘어갑니다(9부 ②).':'세기가 표정 이름과 맞지 않습니다(9부 ②).');}else miss.push('세기');
  if(o.upper){score++;L.push(XT.upper[o.upper]);if(ex&&ex.upper.indexOf(o.upper)<0)warn.push('눈썹·눈이 감정과 맞지 않습니다(9부 ③).');}else miss.push('눈썹·눈');
  if(o.lower){score++;L.push(XT.lower[o.lower]);if(o.lower==='many')warn.push('기호 개수를 적지 않아 AI가 기호를 덧붙입니다(8부 2단계).');else if(ex&&ex.lower.indexOf(o.lower)<0)warn.push('입·기호가 감정과 부딪힙니다(9부 ④).');}else miss.push('입·기호');
  if(o.body){score++;L.push(XT.body[o.body]);if(ex&&ex.body.indexOf(o.body)<0)warn.push('몸·각도가 감정과 맞지 않습니다(9부 ⑤).');}else miss.push('몸·각도');
  if(o.who){score++;L.push(o.who==='fix'?'Character: Sia, adult woman in her twenties with adult proportions — long straight jet-black hair, NO hair accessory, gray eyes; attach her reference face.':'Character: Sia.');if(o.who==='name')warn.push('이름만 적으면 고정값과 나이가 흔들립니다(9부 ⑤).');}else miss.push('인물');
  if(o.frame){score++;L.push(o.frame==='bust'?'Bust portrait, plain white background, no text.':'(framing not set)');}else miss.push('구도');
  return {text:L.join('\n'),score:score,miss:miss,warn:warn};}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var box=S.querySelector('.ow');
  box.innerHTML=XK.map(function(k){return '<label>'+XN[k]+' <select name="'+k+'">'+XS[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  var job=S.querySelector('[name=job]');var hitA=false,hitB=false;
  function get(){var o={};XK.forEach(function(k){o[k]=S.querySelector('[name='+k+']').value;});return o;}
  function upd(e){if(e)touched=true;var o=get(),r=wsPrompt(o);var add=job.value==='edit'?'\nEdit ONLY the face (brows, eyes, mouth, cheeks); keep the hair, clothes and framing of the attached image unchanged.':job.value==='lib'?'\nSame framing, size and white background as the attached base face (expression library card).':'';S.querySelector('.g1 pre').textContent=r.text+add;
    var need={key:o.who==='fix'&&o.frame==='bust',edit:o.who==='fix'&&!!o.upper&&!!o.lower,lib:o.who==='fix'&&o.frame==='bust'&&!!o.level&&o.lower!=='many'}[job.value];
    if(touched&&o.emo==='smile'&&o.level==='2'&&o.upper==='soft'&&o.lower==='closed')hitA=true;
    if(touched&&o.emo==='irrit'&&o.level==='5'&&o.upper==='low1'&&o.lower==='side')hitB=true;
    board(S.querySelector('.board'),[['점검표',r.score+' / 7',r.score===7],['요청 상황 맞춤',need?'맞음':'부족',need],['충돌 경고',r.warn.length+'개',r.warn.length===0],['미소·짜증',(hitA?'미소 ✓ ':'미소 · ')+(hitB?'짜증 ✓':'짜증'),hitA&&hitB]]);
    var s=sv(S,'.g2',360,300,'문장대로 그린 견본');var p=o.emo?FP(NAMED[o.emo][1]):FP();
    if(o.level){var lv=+o.level/5;var n=FP();SCK.forEach(function(j){p[j]=n[j]+lv*(p[j]-n[j]);var L=LIM[j];if(L)p[j]=Math.max(L[0],Math.min(L[1],p[j]));});}
    if(o.lower==='many'){p.blush=0.8;p.lines=4;p.sweat=2;p.tear=1;}if(o.body==='window'){p.gx=0.8;}if(o.body==='watch'){p.gy=0.6;}
    face(s,180,130,74,p,{mark:''});
    var M=[r.score===7&&r.warn.length===0,hitA,hitB];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','박사','요청 상황: '+job.options[job.selectedIndex].text+'. '+(need?'필요한 줄이 들어 있다.':'이 상황에 꼭 필요한 줄이 빠졌다(인물·고정값과 구도부터).')],['sia','e10','시아','점검표 '+r.score+' / 7'+(r.miss.length?', 빠진 것: '+r.miss.join(', '):'!')],['fruitfly','e09','초파리',r.warn.length?r.warn[0]:'충돌 없음. 줄끼리 맞아.']]);}
  wire(S,upd);var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='복사했습니다';},function(){cp.textContent='직접 선택해 복사하세요';});});upd();}

/* 진단 데스크 */
var DESK_CA=['② 세기가 너무 큼','④ 하이라이트·창백 없음','② 세기가 너무 큼','③ 시선이 아래로','③ 눈썹 八자 없음','① 계열이 다름(분노)','④ 입이 아래로 당겨지지 않음','⑤ 고정값·나이 흔들림'];
var DESK_SYM=['조용한 미소를 부탁했는데 입을 크게 벌리고 웃는다','쇼크를 부탁했는데 눈만 커서 그냥 놀란 얼굴이다','짜증을 부탁했는데 김이 나고 머리가 곤두섰다','쓸쓸함을 부탁했는데 고개를 푹 숙여 풀죽은 얼굴이다','곤란을 부탁했는데 눈썹이 편안해 그냥 웃는 얼굴이다','혐오를 부탁했는데 미간만 모아 화난 얼굴이다','공포를 부탁했는데 입이 동그랗게 열려 놀람과 같다','통곡하는 시아가 아이처럼 보이고 머리 장식이 생겼다'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='증상: '+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0&&CA[k]!==CA[cur])opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(CA[k]===CA[cur]){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});upd();}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['연속 정답',streak,streak>=3],['맞힌 종류',n+' / 8',n===8],['맞힘',right,right>0],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=sv(S,'.g2',360,200,'맞힌 실패 종류');CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    var F=FCASE[cur][3];var s1=sv(S,'.g1',430,240,'증상 얼굴');face(s1,215,110,72,FP(F.p),{mark:MK[F.m],body:false});
    say(S.querySelector('.talk'),[['doctor','e10','박사','순서: ① 계열 → ② 세기 → ③ 얼굴 위 → ④ 얼굴 아래·기호 → ⑤ 몸·각도·고정값.'],['teacher','e10','작화선생','연속 '+streak+'개, 맞힌 종류 '+n+' / 8이에요.'],['x3','e09','X3',wrong?'틀린 건 9부 실패 카드에서 다시 보세요.':'아직 틀린 게 없어요!']]);}
  next();}

/* 빈 감정 시트 27장 (practice/sheet.html) */
var SHEET_K=['neutral'].concat(B26);
var SHEET_TXT={neutral:['0','기준','기준','정면'],joyb:['5','아래 눈꺼풀 ↑','입꼬리 ↑','—'],smile:['2','눈 살짝 가늘게','입 닫음','—'],happy:['6','반달 눈','입 열림 · 홍조','어깨 들썩'],laugh:['7','눈 감김','입 크게','고개 뒤로'],bigl:['10','질끈 감음 · 눈물','입 최대 · 이','몸을 젖힘'],
 surpb:['5','눈썹 ↑ · 눈 크게','입 동그랗게','—'],surp2:['8','동공 작게','입 크게 · 깜짝 선','몸이 뒤로'],shaken:['6','시선 흔들림','물결 입 · 땀','손을 들썩'],shock:['9','하이라이트 없음','창백 · 세로줄','굳음'],
 angb:['5','눈썹 머리 ↓ · 미간','입꼬리 ↓','—'],irrit:['4','한쪽 눈썹 · 시선 옆','한쪽 입 · 핏대','팔짱'],angry:['7','눈썹 V · 눈 크게','이 보임','앞으로'],rage:['10','동공 작게 · 주름','입 최대 · 김','머리 곤두섬'],
 sadb:['5','八자 · 시선 아래','입꼬리 ↓','—'],down:['4','눈 반쯤 · 아래','그늘','고개 숙임'],lonely:['5','八자 · 먼 곳','작은 입','창가'],cry:['7','八자 · 촉촉','물결 입 · 눈물','손등으로'],wail:['10','질끈 감음','입 최대 · 눈물 줄기','고개 젖힘'],
 disb:['5','가는 눈 · 옆으로','입꼬리 ↓ 한쪽','몸을 뺌'],trouble:['5','八자 · 미간','억지 미소 · 땀','볼 긁기'],loathe:['7','가는 눈','코 주름 · 한쪽 입','뒤로 물러섬'],hate:['9','하이라이트 없음 · 노려봄','이 악묾 · 그늘','굳음'],
 fearb:['5','눈썹 ↑ 모음 · 눈 크게','입 아래로 당김','어깨 움츠림'],timid:['4','위로 올려 봄','작은 입 · 떨림','웅크림'],hurry:['6','시선 이리저리','입 반쯤 · 땀 셋','시계를 봄'],terror:['10','동공 작게 · 빛 없음','입 최대 · 창백','몸을 감쌈']};
function tpl(){var T=document.getElementById('tpl');if(!T)return;var sheet=T.querySelector('.tsheet');var mode='blank';
  function render(){sheet.innerHTML='';SHEET_K.forEach(function(k){var d=document.createElement('div');d.className='tcut';var nm=NAMED[k][0];
      var svg=el('svg',{viewBox:'0 0 240 200',role:'img','aria-label':nm+' 그림 자리'});el('rect',{x:0,y:0,width:240,height:200,fill:'#fff'},svg);
      if(mode==='sample')face(svg,120,95,52,FP(NAMED[k][1]),{mark:'sia',body:false});else{el('rect',{x:1,y:1,width:238,height:198,fill:'#fff',stroke:'#3a3f47','stroke-width':2},svg);el('ellipse',{cx:120,cy:100,rx:52,ry:62,fill:'none',stroke:'#d5dbe2','stroke-dasharray':'5 5','stroke-width':1.5},svg);ln(svg,68,104,172,104,{stroke:'#e3e8ee',w:1});ln(svg,120,38,120,162,{stroke:'#e3e8ee',w:1});ktxt(svg,8,18,(k==='neutral'?'기준 · ':(GOF[k][0]+' · '))+nm,{size:12,fill:'#9aa5b1'});}
      d.appendChild(svg);var labs=['표정','세기','눈썹·눈','입·기호','몸·각도'];var vals=mode==='sample'?[nm].concat(SHEET_TXT[k]):['','','','',''];
      d.insertAdjacentHTML('beforeend',labs.map(function(l,i){return '<div class="trow'+(i?' small':'')+'"><b>'+l+'</b><span>'+vals[i]+'</span></div>';}).join(''));sheet.appendChild(d);});}
  T.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.mode;T.querySelectorAll('[data-mode]').forEach(function(x){x.classList.toggle('on',x===b);});
    var f=T.querySelector('.thead');f.querySelectorAll('[data-sample]').forEach(function(x){x.textContent=mode==='sample'?x.dataset.sample:'';});render();});});
  var pr=T.querySelector('[data-print]');if(pr)pr.addEventListener('click',function(){window.print();});render();}
/* 프롬프트 복사 버튼 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='복사했습니다';},function(){b.textContent='직접 선택해 복사하세요';});else b.textContent='직접 선택해 복사하세요';});
