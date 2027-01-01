/* 구조 먼저 그리기 연구실 08 · 감정 세기 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Tajriba rasmi: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Tajriba rasmi: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;
function clipTo(s,x,y,w,h){var id='cl'+(++CLIPN)+'_'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var c=el('clipPath',{id:id},d);el('rect',{x:x,y:y,width:w,height:h},c);return el('g',{'clip-path':'url(#'+id+')'},s);}
function arrow(s,x1,y1,x2,y2,a){a=a||{};var col=a.stroke||PC.ink,w=a.w||2.4,ang=Math.atan2(y2-y1,x2-x1),L=a.head||10;
  if(a.hollow){var nx=-Math.sin(ang)*w*1.6,ny=Math.cos(ang)*w*1.6;var bx=x2-Math.cos(ang)*L,by=y2-Math.sin(ang)*L;
    el('path',{d:'M'+P2(x1+nx,y1+ny)+' L'+P2(bx+nx,by+ny)+' L'+P2(bx+nx*2.6,by+ny*2.6)+' L'+P2(x2,y2)+' L'+P2(bx-nx*2.6,by-ny*2.6)+' L'+P2(bx-nx,by-ny)+' L'+P2(x1-nx,y1-ny)+'Z',fill:'#fff',stroke:col,'stroke-width':1.8,'stroke-linejoin':'round'},s);return;}
  ln(s,x1,y1,x2-Math.cos(ang)*L*0.6,y2-Math.sin(ang)*L*0.6,{stroke:col,w:w,dash:a.dash});
  el('path',{d:'M'+P2(x2,y2)+' L'+P2(x2-Math.cos(ang-0.45)*L,y2-Math.sin(ang-0.45)*L)+' L'+P2(x2-Math.cos(ang+0.45)*L,y2-Math.sin(ang+0.45)*L)+'Z',fill:col},s);}
/* ===================== 표정 엔진 (매개변수 얼굴, SVG) =====================
   한 얼굴을 눈썹·눈·입·기호 값으로 그린다. 모든 실험 패널이 이 엔진을 쓴다. 13편: 장면 표정과 표정 아이템(홍조·땀·그늘·창백·깜짝·눈물), 장면 기호(둥근 기호·Z·침·부스스한 머리·하트 눈동자·초점 풀림)를 더했다. */
var FC={ink:'#2a2f3a',hair:'#3d4250',skin:'#fff6ef',iris:'#2b3550',lip:'#8a3442',blush:'#f28c9b',sweat:'#7cc4ec',tear:'#5aa9e6',shadow:'#5b5f80'};
var NEUTRAL={spark:0,bIn:0,bOut:0,bGap:0,bAsym:0,open:1,low:0,cc:1,pupil:1,hl:1,gx:0,gy:0,eyeAsym:0,mC:0,mO:0,mW:1,wave:0,teeth:0,pout:0,mAsym:0,blush:0,lines:0,sweat:0,sweatLen:0.5,tear:0,dark:0,tilt:0,pitch:0,furrow:0,noseWr:0,shake:0,steam:0,under:0,hand:'',puff:0,tongue:0,gloom:0,pale:0,jolt:0,bubble:0,zz:0,drool:0,messy:0,heart:0,focus:0,chew:0,steamy:0,crumb:0,flower:0,cold:0,wink:0,vein:0,sigh:0,tongueOut:0,wind:0};
function FP(o){var p={};for(var k in NEUTRAL)p[k]=NEUTRAL[k];if(o)for(var j in o)p[j]=o[j];return p;}
/* 기본 감정 여섯(+무표정)과 이 편에서 쓰는 복합 표정. 값은 설명용 예시값 */
var EMO6={
 neutral:['ifodasiz',{}],
 joy:['quvonch',{bIn:0.2,bOut:0.1,open:0.75,low:0.7,mC:0.9,mO:0.35,blush:0.15}],
 anger:['gʻazab',{bIn:-0.9,bOut:0.45,bGap:0.9,open:1.05,low:0.2,mC:-0.5,mO:0.25,teeth:1,pupil:0.7}],
 sad:['qaygʻu',{bIn:0.85,bOut:-0.5,open:0.7,mC:-0.75,mO:0.05,gy:0.5}],
 surprise:['hayrat',{bIn:0.9,bOut:0.85,open:1.3,pupil:0.72,mO:0.7,mW:0.7}],
 fear:['qoʻrquv',{bIn:0.9,bOut:0.15,bGap:0.5,open:1.3,pupil:0.6,mO:0.45,mC:-0.4,mW:1.15,wave:0.3,sweat:1}],
 disgust:['nafrat',{bIn:-0.5,bOut:-0.2,bGap:0.6,open:0.6,low:0.6,mC:-0.6,mAsym:0.5,noseWr:0.6}]};
var EMOK=['joy','anger','sad','surprise','fear','disgust'];
var MIXK=['bIn','bOut','bGap','open','low','pupil','mC','mO','mW','wave','teeth','mAsym','blush','sweat','noseWr','gy'];
function mixFace(a,b,w){var A=FP(EMO6[a][1]),B=FP(EMO6[b][1]),p=FP();MIXK.forEach(function(k){p[k]=w*A[k]+(1-w)*B[k];});p.teeth=p.teeth>0.5?1:0;p.sweat=Math.round(p.sweat);return p;}
/* 13편 장면 표정 견본(설명용 예시값). 연애 4 · 음식 4 · 휴식 3 + 이웃 표정 */
var NAMED={
 neutral:['ifodasiz',{}],joy:EMO6.joy,anger:EMO6.anger,sad:EMO6.sad,surprise:EMO6.surprise,fear:EMO6.fear,disgust:EMO6.disgust,
 shy:['Uyalish',{bIn:0.6,bOut:-0.2,open:1.05,pupil:1.05,mC:-0.1,wave:0.5,mW:0.6,blush:0.9,lines:6,sweat:1,gx:-0.6}],
 shysmile:['Uyatchan kulgi',{bIn:0.55,bOut:-0.2,open:0.45,low:0.6,mC:0.7,mO:0.25,blush:0.8,lines:4,sweat:1,hand:'cheek'}],
 shyangry:['Uyalib jahl qilish',{bIn:-0.7,bOut:0.4,bGap:0.6,open:1.05,mC:-0.4,mO:0.2,teeth:1,blush:0.9,lines:5,sweat:1}],
 sulk:['Arazlash',{bIn:-0.4,bOut:0.3,open:0.75,mC:-0.2,pout:1,puff:1,blush:0.5,lines:2,gx:-0.8}],
 smug:['Magʻrurlik',{bIn:-0.15,bOut:0.55,open:0.75,low:0.35,mC:0.85,mO:0.2,mAsym:0.3,pitch:0.35}],
 doki:['Hayajonli orziqish',{bIn:0.5,bOut:0.5,open:1.15,hl:3,mO:0.25,mW:0.5,blush:0.55,lines:2}],
 jealous:['Rashk',{bIn:-0.6,bOut:0.15,bGap:0.7,open:0.55,low:0.4,gx:0.7,mC:-0.45,dark:0.4}],
 longing:['Mehr toʻla sogʻinch',{bIn:0.75,bOut:-0.35,open:0.8,hl:2,mC:-0.2,blush:0.45,lines:2,gy:0.4}],
 yummy:['Mazali',{bIn:0.45,bOut:-0.1,open:0.05,cc:1,mC:0.6,chew:1,blush:0.5,lines:2}],
 yuck:['Bemaza',{bIn:0.5,bOut:-0.3,bGap:0.5,open:0.4,eyeAsym:0.6,mC:-0.5,mO:0.3,tongue:1,sweat:1,pale:0.5}],
 drunk:['Mastlik',{bIn:0.2,bAsym:0.5,open:0.6,low:0.4,focus:1,mC:0.7,mO:0.4,blush:1,lines:4,bubble:1}],
 hungry:['Ochlik',{bIn:0.7,bOut:-0.3,open:0.05,cc:0,mO:0.12,mC:-0.1,drool:1,pale:0.35}],
 tired:['Charchoq',{bIn:0.3,bOut:-0.5,open:0.45,dark:0.9,mO:0.15,mC:-0.2,gy:0.3,sweat:1}],
 asleep:['Uxlayotgan yuz',{open:0.05,cc:-1,mO:0.1,tilt:10,zz:1}],
 wake:['Uygʻongan yuz',{bIn:0.25,bOut:-0.3,open:0.5,low:0.15,mO:0.15,mW:0.6,bubble:1,messy:1}],
 yawn:['Esnash',{bIn:0.3,bGap:0.4,open:0.05,cc:0,mO:1,mW:0.9,tear:1,tongue:1}],
 serious:['Jiddiylik',{bIn:-0.35,bOut:0.35,open:1.0,mC:-0.25}],
 joke:['Shoʻxlik',{bIn:0.3,bOut:0.4,open:1.05,wink:1,mC:0.7,mO:0.15,tongueOut:1}],
 fresh:['Tetiklik',{bIn:0.25,bOut:0.2,open:1.1,hl:3,mC:0.85,mO:0.5,blush:0.35,wind:1,spark:1}],
 doya:['Kekkaygan yuz',{bIn:-0.2,bOut:0.55,bAsym:0.4,open:0.85,low:0.3,hl:3,mC:0.8,mO:0.3,teeth:1,mAsym:0.35,pitch:0.3,spark:1}],
 moved:['Taʼsirlanish',{bIn:0.4,bOut:0.4,open:1.2,hl:3,mO:0.45,mW:0.6,blush:0.6,lines:3,tear:1}],
 comfy:['Orom',{bIn:0.45,bOut:-0.35,open:0.35,low:0.3,mC:0.5,mO:0.3,blush:0.6,lines:2,flower:1}],
 please:['Yengil iltimos',{bIn:0.4,bOut:-0.1,open:0.9,wink:1,mC:0.8,mO:0.45,blush:0.3}],
 beg:['Ogʻir iltimos',{bIn:0.7,bOut:-0.2,bGap:0.7,open:0.95,mC:-0.5,mO:0.35,teeth:1,blush:0.6,lines:4,sweat:1}],
 amazed:['Hafsala pirligi',{bIn:0.35,bOut:-0.25,open:0.75,mC:-0.3,mO:0.25,mW:1.1,sweat:1,sigh:1}],
 endure:['Chidash',{bIn:-0.4,bGap:0.85,open:0.05,cc:0,mC:-0.3,mO:0.12,teeth:1,noseWr:0.6,sweat:1,vein:1}],
 pain:['Ogʻriq',{bIn:0.6,bGap:0.8,open:0.85,eyeAsym:1,mC:-0.4,mO:0.3,teeth:1,mW:1.15,sweat:2,tear:1,pale:0.4}],
 hot:['Issiq',{bIn:0.5,bOut:-0.3,open:0.6,mC:-0.3,mO:0.3,mW:1.1,sweat:3,sweatLen:1,blush:0.5,steam:1}],
 cold:['Sovuq',{bIn:0.3,bGap:0.7,open:0.55,mO:0.2,mW:1.2,teeth:1,wave:0.6,pale:0.5,shake:1,cold:0.6}],
 madness:['Telbalik (vahimali kulgi)',{bIn:0.2,bOut:0.5,open:1.3,pupil:0.6,hl:0,focus:0.4,mC:0.9,mO:0.35,teeth:1,mAsym:0.3,gloom:0.6}],
 scheme:['Yashirin niyat',{bIn:-0.3,bOut:0.4,bAsym:0.5,open:0.6,low:0.4,gy:-0.4,mC:0.55,mAsym:0.6,gloom:0.4}],
 sneer:['Masxara kulgisi',{bIn:-0.4,bOut:0.2,bGap:0.6,open:0.55,pupil:0.7,low:0.4,gy:0.4,mC:0.6,mO:0.15,teeth:1,mAsym:0.5,pitch:0.5,gloom:0.3}],
 cover:['Gapni chalgʻitish',{bIn:0.4,bOut:0.2,open:1.0,gx:0.8,gy:-0.6,wink:1,pout:1,mW:0.5,sweat:2}],
 panic:['Sarosima',{bIn:0.85,bOut:0.3,open:1.25,pupil:0.65,mO:0.5,mC:-0.3,wave:0.4,sweat:2}]};
var SCN=['shy','doki','jealous','longing','yummy','yuck','drunk','hungry','tired','asleep','wake'];
var SCNG={shy:'Sevgi',doki:'Sevgi',jealous:'Sevgi',longing:'Sevgi',yummy:'Taom',yuck:'Taom',drunk:'Taom',hungry:'Taom',tired:'Dam olish',asleep:'Dam olish',wake:'Dam olish'};
/* 표정 아이템 여섯(TECHNIQUE): 바탕 표정 위에 얹는 기호 */
var ITEMS=[['blush','Qizarish',{blush:0.8,lines:4}],['sweat','ter',{sweat:1}],['gloom','soya',{gloom:0.8}],['pale','rangparlik',{pale:0.8}],['jolt','choʻchish',{jolt:1}],['tear','koʻz yoshi',{tear:1}]];
function classify(p,keys){keys=keys||Object.keys(NAMED);var W={bIn:1.2,bOut:0.8,bGap:1,open:1.2,low:1,mC:1.4,mO:1,pupil:0.6,blush:1.2,lines:0.08,sweat:0.4,tear:0.8,wave:0.5,pout:0.8,gx:0.3,gy:0.3,mAsym:0.6,teeth:0.4,pitch:0.6,dark:0.8,cc:0.15,pale:0.8,focus:1,drool:1,zz:1.5,bubble:0.6,chew:1,messy:0.6,hl:0.12,tongue:0.4,eyeAsym:0.3,bAsym:0.4,wink:1,vein:0.8,sigh:0.6,gloom:0.9,tongueOut:0.6,spark:0.3,wind:0.4,flower:0.5,cold:0.6,steam:0.4,shake:0.4,noseWr:0.4,sweatLen:0.1};
  var best=null,bd=1e9;keys.forEach(function(k){var q=FP(NAMED[k][1]);var d=0;for(var j in W)d+=W[j]*Math.pow((p[j]||0)-(q[j]||0),2);if(d<bd){bd=d;best=k;}});return [best,NAMED[best][0],Math.sqrt(bd)];}
var FID=0;
function face(s,cx,cy,R,p,o){o=o||{};p=FP(p);var col=o.ink||FC.ink,hair=o.hair||FC.hair,skin=o.skin||FC.skin;var id='f'+(++FID);
  var g=el('g',{transform:'rotate('+f2(p.tilt||0,1)+' '+f2(cx,1)+' '+f2(cy+0.9*R,1)+')'},s);var dy=-(p.pitch||0)*0.12*R;
  // 목·어깨
  if(o.body!==false){pth(g,'M'+P2(cx-0.3*R,cy+0.8*R)+' L'+P2(cx-0.32*R,cy+1.35*R)+' Q'+P2(cx-0.8*R,cy+1.42*R)+' '+P2(cx-1.25*R,cy+1.7*R),{stroke:col,w:R*0.025});pth(g,'M'+P2(cx+0.3*R,cy+0.8*R)+' L'+P2(cx+0.32*R,cy+1.35*R)+' Q'+P2(cx+0.8*R,cy+1.42*R)+' '+P2(cx+1.25*R,cy+1.7*R),{stroke:col,w:R*0.025});
    if(o.collar)pth(g,'M'+P2(cx-0.32*R,cy+1.35*R)+' L'+P2(cx,cy+1.62*R)+' L'+P2(cx+0.32*R,cy+1.35*R),{stroke:col,w:R*0.02});}
  // 뒷머리
  el('path',{d:'M'+P2(cx-1.08*R,cy+0.95*R)+' C'+P2(cx-1.25*R,cy-0.9*R)+' '+P2(cx-0.6*R,cy-1.35*R)+' '+P2(cx,cy-1.32*R)+' C'+P2(cx+0.6*R,cy-1.35*R)+' '+P2(cx+1.25*R,cy-0.9*R)+' '+P2(cx+1.08*R,cy+0.95*R)+' Z',fill:hair,stroke:col,'stroke-width':R*0.02},g);
  // 귀·얼굴
  [-1,1].forEach(function(sd){el('ellipse',{cx:cx+sd*0.98*R,cy:cy+0.12*R+dy*0.5,rx:0.1*R,ry:0.17*R,fill:skin,stroke:col,'stroke-width':R*0.02},g);});
  var fpath='M'+P2(cx-R,cy-0.05*R)+' C'+P2(cx-R,cy-1.15*R)+' '+P2(cx+R,cy-1.15*R)+' '+P2(cx+R,cy-0.05*R)+' C'+P2(cx+R,cy+0.6*R)+' '+P2(cx+0.45*R,cy+1.02*R)+' '+P2(cx,cy+1.08*R)+' C'+P2(cx-0.45*R,cy+1.02*R)+' '+P2(cx-R,cy+0.6*R)+' '+P2(cx-R,cy-0.05*R)+' Z';
  el('path',{d:fpath,fill:skin,stroke:col,'stroke-width':R*0.025},g);
  var dfs=el('defs',{},g);var cpf=el('clipPath',{id:id+'c'},dfs);el('path',{d:fpath},cpf);var fg=el('g',{'clip-path':'url(#'+id+'c)'},g);
  // 볼 홍조
  if(p.blush>0.02)[-1,1].forEach(function(sd){el('ellipse',{cx:cx+sd*0.55*R,cy:cy+0.4*R+dy,rx:0.24*R*(0.7+0.5*p.blush),ry:0.12*R*(0.7+0.4*p.blush),fill:FC.blush,opacity:f2(0.15+0.45*p.blush,2)},fg);});
  for(var i=0;i<Math.round(p.lines);i++){var sd=i%2?1:-1,k=Math.floor(i/2);var bx=cx+sd*(0.42*R+k*0.075*R),by=cy+0.36*R+dy;ln(fg,bx-0.03*R,by+0.09*R,bx+0.05*R,by-0.06*R,{stroke:'#d9536a',w:R*0.018});}
  // 눈 밑 그늘
  if(p.dark>0.05)[-1,1].forEach(function(sd){var ex=cx+sd*0.4*R,ey=cy+0.08*R+dy;for(var j=0;j<2;j++)pth(fg,'M'+P2(ex-0.2*R,ey+0.17*R+j*0.05*R)+' Q'+P2(ex,ey+0.27*R+j*0.05*R)+' '+P2(ex+0.2*R,ey+0.17*R+j*0.05*R),{stroke:FC.shadow,w:R*0.015,op:f2(0.25+0.6*p.dark,2)});});
  // 아래에서 오는 빛(위쪽이 어두워진다)
  if(p.under>0.05){var lg=el('linearGradient',{id:id+'u',x1:0,y1:0,x2:0,y2:1},dfs);el('stop',{offset:'0','stop-color':'#1b2040','stop-opacity':f2(0.55*p.under,2)},lg);el('stop',{offset:'0.55','stop-color':'#1b2040','stop-opacity':'0'},lg);el('rect',{x:cx-R,y:cy-1.1*R,width:2*R,height:2.2*R,fill:'url(#'+id+'u)'},fg);}
  // 그늘(얼굴 위쪽을 덮는 회색 그림자)·창백(이마에서 눈까지 세로줄)
  if(p.gloom>0.05)el('rect',{x:cx-R,y:cy-1.15*R,width:2*R,height:(0.95+0.6*p.gloom)*R,fill:'#4a4f6a',opacity:f2(0.18+0.4*p.gloom,2)},fg);
  if(p.pale>0.05){var nl=Math.round(4+8*p.pale);for(var pl=0;pl<nl;pl++){var px=cx-0.7*R+pl*(1.4*R/(nl-1));ln(fg,px,cy-0.75*R,px,cy-0.75*R+(0.45+0.4*p.pale)*R,{stroke:'#5b6fb5',w:R*0.014,op:f2(0.35+0.4*p.pale,2)});}}
  if(p.cold>0.05)el('rect',{x:cx-R,y:cy-1.15*R,width:2*R,height:2.3*R,fill:'#bcd3f2',opacity:f2(0.35*p.cold,2)},fg);
  // 눈
  [-1,1].forEach(function(sd){var ex=cx+sd*0.4*R,ey=cy+0.06*R+dy,ew=0.25*R,eh=0.2*R;var op=p.open,lo=p.low;if(p.wink&&sd===1){pth(g,'M'+P2(ex-ew,ey)+' Q'+P2(ex,ey-eh*1.0)+' '+P2(ex+ew,ey),{stroke:col,w:R*0.045});return;}if(sd===1&&p.eyeAsym){op*=1-0.6*p.eyeAsym;lo=Math.min(1,lo+0.4*p.eyeAsym);}
    if(op<0.12){var cc=p.cc;var cy2=cc===1?ey-eh*1.1:cc===-1?ey+eh*0.9:ey+eh*0.1;pth(g,'M'+P2(ex-ew,ey)+' Q'+P2(ex,cy2)+' '+P2(ex+ew,ey),{stroke:col,w:R*0.045});if(cc===0)pth(g,'M'+P2(ex-ew*0.95,ey-eh*0.35)+' l'+P2(ew*0.35,eh*0.3),{stroke:col,w:R*0.02,op:.7});return;}
    var q=eh*op,lowY=ey+eh*0.55*(1-lo)*2-eh*0.5*lo;var up='M'+P2(ex-ew,ey+eh*0.1)+' Q'+P2(ex,ey-2*q)+' '+P2(ex+ew,ey+eh*0.1);var shape=up+' Q'+P2(ex,lowY)+' '+P2(ex-ew,ey+eh*0.1)+' Z';
    el('path',{d:shape,fill:'#fff'},g);var ci=el('clipPath',{id:id+'e'+sd},dfs);el('path',{d:shape},ci);var eg=el('g',{'clip-path':'url(#'+id+'e'+sd+')'},g);
    var ir=eh*0.95*p.pupil*(1-0.18*p.focus),ix=ex+p.gx*ew*0.5+(p.focus?sd*0.22*ew*p.focus:0),iy=ey-q*0.3+eh*0.25+p.gy*eh*0.55+(p.focus&&sd>0?0.12*eh*p.focus:0);el('circle',{cx:ix,cy:iy,r:ir,fill:FC.iris},eg);if(p.heart){var hr=ir*0.55;el('path',{d:'M'+P2(ix,iy+hr*0.9)+' C'+P2(ix-hr*1.6,iy-hr*0.2)+' '+P2(ix-hr*0.6,iy-hr*1.3)+' '+P2(ix,iy-hr*0.35)+' C'+P2(ix+hr*0.6,iy-hr*1.3)+' '+P2(ix+hr*1.6,iy-hr*0.2)+' '+P2(ix,iy+hr*0.9)+'Z',fill:'#e0337f'},eg);}else el('circle',{cx:ix,cy:iy,r:ir*0.45,fill:'#111522'},eg);
    var HL=[[-0.35,-0.35,0.3],[0.3,0.3,0.15],[0.35,-0.45,0.12]];for(var hh=0;hh<Math.min(3,Math.round(p.focus>0.5?0:p.hl));hh++)el('circle',{cx:ix+HL[hh][0]*ir,cy:iy+HL[hh][1]*ir,r:HL[hh][2]*ir,fill:'#fff'},eg);
    pth(g,up,{stroke:col,w:R*0.05});pth(g,'M'+P2(ex-ew*0.7,ey+eh*0.1+(lowY-ey-eh*0.1)*0.6)+' Q'+P2(ex,lowY)+' '+P2(ex+ew*0.7,ey+eh*0.1+(lowY-ey-eh*0.1)*0.6),{stroke:col,w:R*0.015,op:.6});});
  // 눈썹
  [-1,1].forEach(function(sd){var by=cy-0.3*R+dy,asy=-sd*p.bAsym*0.09*R;var ix=cx+sd*(0.22*R-0.1*R*p.bGap),ox=cx+sd*0.68*R;var iy=by-p.bIn*0.18*R+p.bGap*0.02*R+asy,oy=by-p.bOut*0.15*R+asy;
    pth(g,'M'+P2(ix,iy)+' Q'+P2((ix+ox)/2,Math.min(iy,oy)-0.05*R)+' '+P2(ox,oy),{stroke:hair,w:R*0.065});});
  if(p.bGap>0.45||p.furrow>0.3){var fy=cy-0.28*R+dy;[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*0.05*R,fy-0.07*R)+' q'+P2(sd*0.02*R,0.06*R)+' 0,'+f2(0.12*R,1),{stroke:col,w:R*0.016,op:.75});});}
  // 코
  if(!o.nonose)pth(g,'M'+P2(cx+0.03*R,cy+0.3*R+dy)+' l'+P2(-0.05*R,0.07*R)+' l'+P2(0.05*R,0.01*R),{stroke:col,w:R*0.02});
  if(p.noseWr>0.2)for(var nw=0;nw<2;nw++)ln(g,cx-0.06*R,cy+0.08*R+dy+nw*0.05*R,cx+0.06*R,cy+0.08*R+dy+nw*0.05*R,{stroke:col,w:R*0.014,op:.7});
  // 입
  var mx=cx,my=cy+0.64*R+dy*0.8,mw=0.25*R*p.mW*(p.pout?0.55:1);var lyL=my-p.mC*0.09*R-p.mAsym*0.07*R,lyR=my-p.mC*0.09*R+p.mAsym*0.02*R;
  function wavy(x1,y1,x2,y2,amp){var n=6,d='M'+P2(x1,y1);for(var k=1;k<=n;k++){var t=k/n,x=lerp(x1,x2,t),y=lerp(y1,y2,t)+Math.sin(t*Math.PI)*(-p.mC*0.04*R)+(k%2?amp:-amp);d+=' L'+P2(x,y);}return d;}
  if(p.mO<0.06){if(p.wave>0.15)pth(g,wavy(mx-mw,lyL,mx+mw,lyR,p.wave*0.025*R),{stroke:col,w:R*0.03});else pth(g,'M'+P2(mx-mw,lyL)+' Q'+P2(mx,my+p.mC*0.1*R)+' '+P2(mx+mw,lyR),{stroke:col,w:R*0.03});
    if(p.pout)pth(g,'M'+P2(mx-mw*0.6,my+0.04*R)+' q'+P2(mw*0.6,0.03*R)+' '+P2(mw*1.2,0),{stroke:col,w:R*0.015,op:.7});}
  else{var upY=my-p.mO*0.1*R+p.mC*0.05*R,dn=my+p.mO*0.6*R+(p.mC<0?-p.mC*0.04*R:0);var up2='M'+P2(mx-mw,lyL)+' Q'+P2(mx,upY-(p.mC>0?0.05*R:0))+' '+P2(mx+mw,lyR);if(p.wave>0.15)up2=wavy(mx-mw,lyL,mx+mw,lyR,p.wave*0.02*R);
    var shp=up2+' Q'+P2(mx,dn)+' '+P2(mx-mw,lyL)+' Z';el('path',{d:shp,fill:FC.lip,stroke:col,'stroke-width':R*0.028,'stroke-linejoin':'round'},g);
    var cm=el('clipPath',{id:id+'m'},dfs);el('path',{d:shp},cm);var mg=el('g',{'clip-path':'url(#'+id+'m)'},g);
    var tt=Math.min(lyL,lyR,upY)-0.05*R;if(p.teeth)el('rect',{x:mx-mw,y:tt,width:2*mw,height:(dn-tt)*0.3,fill:'#fff'},mg);
    if(p.mO>0.35||p.tongue)el('ellipse',{cx:mx,cy:(my+dn)/2+(dn-my)*0.3,rx:mw*0.55,ry:0.05*R+p.mO*0.07*R,fill:'#e98a95'},mg);}
  if(p.puff){var sd2=-1;pth(g,'M'+P2(cx+sd2*0.75*R,cy+0.28*R)+' Q'+P2(cx+sd2*1.12*R,cy+0.55*R)+' '+P2(cx+sd2*0.62*R,cy+0.86*R),{stroke:col,w:R*0.025});}
  // 땀·눈물·떨림·김
  for(var sw=0;sw<Math.round(p.sweat);sw++){var sx=cx+(sw===1?-0.85:0.82)*R,sy=cy-0.35*R+sw*0.28*R+dy,L=0.1*R+p.sweatLen*0.22*R;el('path',{d:'M'+P2(sx,sy)+' Q'+P2(sx+0.06*R,sy+L*0.7)+' '+P2(sx,sy+L)+' Q'+P2(sx-0.06*R,sy+L*0.7)+' '+P2(sx,sy)+'Z',fill:FC.sweat,stroke:'#3d86b8','stroke-width':R*0.012},g);}
  if(p.tear>=1)[-1,1].forEach(function(sd){var tx=cx+sd*0.62*R,ty=cy+0.14*R+dy;if(p.tear>=2){pth(g,'M'+P2(tx,ty)+' Q'+P2(tx+sd*0.04*R,ty+0.3*R)+' '+P2(tx-sd*0.02*R,ty+0.6*R),{stroke:FC.tear,w:R*0.05,op:.8});}else el('path',{d:'M'+P2(tx,ty)+' q'+P2(0.05*R,0.1*R)+' 0,'+f2(0.14*R,1)+' q'+P2(-0.05*R,-0.04*R)+' 0,'+f2(-0.14*R,1)+'Z',fill:FC.tear,stroke:'#3d86b8','stroke-width':R*0.012},g);});
  if(p.shake)[-1,1].forEach(function(sd){for(var k=0;k<2;k++)ln(g,cx+sd*(1.15+k*0.1)*R,cy-0.1*R,cx+sd*(1.15+k*0.1)*R,cy+0.25*R,{stroke:col,w:R*0.015,op:.6});});
  if(p.steam)for(var st=0;st<3;st++)pth(g,'M'+P2(cx-0.5*R+st*0.5*R,cy-1.35*R)+' q'+P2(0.08*R,-0.12*R)+' 0,'+f2(-0.24*R,1)+' q'+P2(-0.08*R,-0.12*R)+' 0,'+f2(-0.24*R,1),{stroke:'#9aa5b1',w:R*0.02});
  if(p.spark)[[-1.25,-0.9],[1.2,-0.7],[1.3,0.3],[-1.3,0.2]].forEach(function(q){var x=cx+q[0]*R,y=cy+q[1]*R,r=0.09*R;el('path',{d:'M'+P2(x,y-r)+' L'+P2(x+r*0.3,y-r*0.3)+' L'+P2(x+r,y)+' L'+P2(x+r*0.3,y+r*0.3)+' L'+P2(x,y+r)+' L'+P2(x-r*0.3,y+r*0.3)+' L'+P2(x-r,y)+' L'+P2(x-r*0.3,y-r*0.3)+'Z',fill:'#f2b705'},g);});
  // 장면 기호: 깜짝 선·둥근 기호(취함·멍함)·Z·침·씹는 볼·부스러기·김
  if(p.jolt)[-1,1].forEach(function(sd){for(var k=0;k<3;k++){var a=-0.9+k*0.5,x1=cx+sd*(1.2*R),y1=cy-0.7*R+k*0.32*R;ln(g,x1,y1,x1+sd*0.22*R,y1+a*0.12*R,{stroke:col,w:R*0.03});}});
  if(p.bubble)[[1.15,-1.05,0.1],[1.32,-1.28,0.06],[1.42,-1.45,0.04]].forEach(function(b){el('circle',{cx:cx+b[0]*R,cy:cy+b[1]*R,r:b[2]*R,fill:'#fff',stroke:col,'stroke-width':R*0.02},g);});
  if(p.zz)[[1.05,-1.0,0.2],[1.3,-1.3,0.16],[1.5,-1.55,0.12]].forEach(function(z){var x=cx+z[0]*R,y=cy+z[1]*R,w=z[2]*R;pth(g,'M'+P2(x,y)+' l'+P2(w,0)+' l'+P2(-w,w)+' l'+P2(w,0),{stroke:C.navy,w:R*0.03});});
  if(p.drool)el('path',{d:'M'+P2(cx-0.12*R,cy+0.68*R+dy)+' q'+P2(0.04*R,0.12*R)+' 0,'+f2(0.2*R,1)+' q'+P2(-0.05*R,-0.04*R)+' 0,'+f2(-0.2*R,1)+'Z',fill:'#bfe3f7',stroke:'#3d86b8','stroke-width':R*0.012},g);
  if(p.chew)[-1,1].forEach(function(sd){pth(g,'M'+P2(cx+sd*0.72*R,cy+0.3*R)+' Q'+P2(cx+sd*1.06*R,cy+0.55*R)+' '+P2(cx+sd*0.6*R,cy+0.84*R),{stroke:col,w:R*0.022});});
  if(p.crumb)[[0.3,0.78],[0.38,0.7],[-0.32,0.82]].forEach(function(c){el('circle',{cx:cx+c[0]*R,cy:cy+c[1]*R,r:0.025*R,fill:'#c9933e'},g);});
  if(p.flower)[[-1.3,-0.8],[1.25,-0.95],[-1.35,0.35],[1.35,0.25]].forEach(function(q){var x=cx+q[0]*R,y=cy+q[1]*R;for(var k=0;k<5;k++){var a=k*1.2566;el('circle',{cx:x+Math.cos(a)*0.06*R,cy:y+Math.sin(a)*0.06*R,r:0.05*R,fill:'#f7c6d3'},g);}el('circle',{cx:x,cy:y,r:0.035*R,fill:'#f2b705'},g);});
  if(p.steamy)for(var sm=0;sm<2;sm++)pth(g,'M'+P2(cx+(sm?0.25:-0.25)*R,cy+0.95*R)+' q'+P2(0.08*R,-0.1*R)+' 0,'+f2(-0.2*R,1)+' q'+P2(-0.08*R,-0.1*R)+' 0,'+f2(-0.2*R,1),{stroke:'#9aa5b1',w:R*0.02});
  if(p.vein){var vx=cx+0.62*R,vy=cy-0.72*R,v=0.09*R;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function(q){pth(g,'M'+P2(vx+q[0]*v*0.3,vy+q[1]*v*0.3)+' Q'+P2(vx+q[0]*v*0.5,vy)+' '+P2(vx+q[0]*v*1.1,vy+q[1]*v*1.1),{stroke:'#c9302c',w:R*0.028});});}
  if(p.sigh){var sx2=cx+0.55*R,sy2=cy+0.75*R+dy;el('path',{d:'M'+P2(sx2,sy2)+' q'+P2(0.12*R,-0.12*R)+' '+P2(0.26*R,-0.02*R)+' q'+P2(0.1*R,0.12*R)+' '+P2(-0.05*R,0.18*R)+' q'+P2(-0.14*R,0.04*R)+' '+P2(-0.21*R,-0.16*R)+'Z',fill:'#fff',stroke:'#9aa5b1','stroke-width':R*0.02},g);}
  if(p.tongueOut)el('path',{d:'M'+P2(cx+0.06*R,cy+0.66*R+dy)+' q'+P2(0.02*R,0.14*R)+' '+P2(0.12*R,0.12*R)+' q'+P2(0.07*R,-0.02*R)+' '+P2(0.04*R,-0.13*R)+'Z',fill:'#e98a95',stroke:col,'stroke-width':R*0.015},g);
  if(p.wind)for(var wd=0;wd<3;wd++)pth(g,'M'+P2(cx+1.15*R,cy-0.9*R+wd*0.35*R)+' q'+P2(0.18*R,-0.08*R)+' '+P2(0.36*R,0)+' t'+P2(0.3*R,0),{stroke:'#7cc4ec',w:R*0.025});
  // 앞머리
  el('path',{d:'M'+P2(cx-1.04*R,cy-0.05*R)+' C'+P2(cx-1.08*R,cy-1.2*R)+' '+P2(cx+1.08*R,cy-1.2*R)+' '+P2(cx+1.04*R,cy-0.05*R)+' L'+P2(cx+0.9*R,cy-0.5*R)+' L'+P2(cx+0.62*R,cy-0.55*R)+' L'+P2(cx+0.5*R,cy-0.75*R)+' L'+P2(cx+0.25*R,cy-0.58*R)+' L'+P2(cx,cy-0.72*R)+' L'+P2(cx-0.22*R,cy-0.57*R)+' L'+P2(cx-0.48*R,cy-0.74*R)+' L'+P2(cx-0.62*R,cy-0.55*R)+' L'+P2(cx-0.9*R,cy-0.5*R)+' Z',fill:hair,stroke:col,'stroke-width':R*0.02},g);
  if(p.messy)[[-0.6,-1.1,-0.85,-1.45],[0.1,-1.2,0.2,-1.6],[0.7,-1.05,1.0,-1.35],[-1.0,-0.4,-1.3,-0.55]].forEach(function(m){pth(g,'M'+P2(cx+m[0]*R,cy+m[1]*R)+' Q'+P2(cx+(m[0]+m[2])/2*R,cy+(m[1]+m[3])/2*R-0.12*R)+' '+P2(cx+m[2]*R,cy+m[3]*R),{stroke:hair,w:R*0.05});});
  if(o.mark==='haru'){el('rect',{x:cx-0.05*R,y:cy-1.1*R,width:0.1*R,height:0.42*R,fill:'#1e2f6e'},g);[-1,1].forEach(function(sd){el('circle',{cx:cx+sd*0.42*R,cy:cy-1.22*R,r:0.2*R,fill:hair,stroke:col,'stroke-width':R*0.02},g);});}
  if(o.mark==='moa'){pth(g,'M'+P2(cx-0.95*R,cy-0.55*R)+' Q'+P2(cx,cy-1.32*R)+' '+P2(cx+0.95*R,cy-0.55*R),{stroke:'#fff',w:R*0.1});el('circle',{cx:cx+1.0*R,cy:cy-0.45*R,r:0.13*R,fill:'#fff',stroke:col,'stroke-width':R*0.015},g);}
  if(o.mark==='doctor'){[-1,1].forEach(function(sd){el('rect',{x:cx+sd*0.4*R-0.3*R,y:cy-0.12*R+dy,width:0.6*R,height:0.38*R,rx:0.06*R,fill:'none',stroke:'#0f8f84','stroke-width':R*0.04},g);});ln(g,cx-0.1*R,cy+0.0*R+dy,cx+0.1*R,cy+0.0*R+dy,{stroke:'#0f8f84',w:R*0.035});}
  // 손
  if(p.hand==='chin'||p.hand==='cheek'||p.hand==='mouth'){var hx=p.hand==='cheek'?cx-0.7*R:cx+0.1*R,hy=p.hand==='chin'?cy+1.05*R:p.hand==='mouth'?cy+0.7*R:cy+0.55*R;el('path',{d:'M'+P2(hx-0.22*R,hy+0.35*R)+' Q'+P2(hx-0.25*R,hy-0.05*R)+' '+P2(hx,hy-0.12*R)+' Q'+P2(hx+0.25*R,hy-0.05*R)+' '+P2(hx+0.22*R,hy+0.35*R)+'Z',fill:skin,stroke:col,'stroke-width':R*0.022},g);for(var fi=0;fi<3;fi++)ln(g,hx-0.1*R+fi*0.1*R,hy-0.08*R,hx-0.1*R+fi*0.1*R,hy+0.05*R,{stroke:col,w:R*0.012,op:.6});}
  return g;}
/* 패널 도구: 바탕 + 얼굴 + 오른쪽 계기판 */
function gauge(s,x,y,w,label,val,min,max,col,fmt){ktxt(s,x,y,label,{size:13.5,fill:C.ink});el('rect',{x:x,y:y+6,width:w,height:9,rx:4,fill:'#e9edf2'},s);var t=clamp((val-min)/(max-min),0,1);el('rect',{x:x,y:y+6,width:Math.max(2,w*t),height:9,rx:4,fill:col||C.teal},s);ktxt(s,x+w,y,fmt!=null?fmt:f2(val,2),{size:14,anchor:'end',fill:C.navy,weight:'bold'});}
function vals(h){var v={};ctl(h).querySelectorAll('input,select').forEach(function(i){v[i.name]=i.type==='checkbox'?i.checked:(i.tagName==='SELECT'?i.value:+i.value);});return v;}
/* 표준 표정 패널: map(v)→표정 값, info(p,v,s)→읽음 문장, extra(s,p,v)→덧그림. o.faces: 여러 얼굴 */
function FPANEL(h,o){var W=o.W||560,H=o.H||330;function draw(){var v=vals(h);var s=svgOf(h,W,H);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);
  var list=o.faces?o.faces(v):[[o.cx||170,o.cy||150,o.R||88,o.map(v),typeof o.opt==='function'?o.opt(v):(o.opt||{})]];list.forEach(function(f){face(s,f[0],f[1],f[2],f[3],f[4]);if(f[5])ktxt(s,f[0],H-10,f[5],{size:12.5,anchor:'middle',fill:C.ink,weight:'bold'});});
  if(o.extra)o.extra(s,list,v);out(h).innerHTML=o.info(list.map(function(f){return FP(f[3]);}),v);}
  allIn(h,draw);if(o.seg)seg2(h,function(x){o.segv=x;draw();});draw();return draw;}
function nm(k){return NAMED[k][0];}
function guess(p,keys){var c=classify(p,keys);return '<b>Baholovchilar oʻqigan ifoda</b>: '+c[1];}

/* ===================== 세기 엔진 (08편) =====================
   부품값 = 무표정 값 + (세기 ÷ 5) × (중간 세기 값 − 무표정 값). 세기 5가 '중'의 기준(EMO6 값).
   한계를 넘친 몫은 얼굴 밖(고개·눈 감김·손·기호)으로 번진다. 값은 모두 설명용 예시값 */
var LIM={bIn:[-1,1],bOut:[-1,1],bGap:[0,1],open:[0.05,1.35],low:[0,1],pupil:[0.55,1.1],mC:[-1,1],mO:[0,1],mW:[0.5,1.25],wave:[0,1],blush:[0,1],noseWr:[0,1],mAsym:[-1,1],gy:[-1,1]};
var LVN={joy:['Tabassum','Kulgi','Shodlik'],anger:['Norozilik','Oʻqrayish','Gʻazab'],sad:['Maʼyuslik','Yigʻini tiyish','Hoʻngrash'],surprise:['Taqqa toʻxtash','choʻchish','Dahshat'],fear:['Xavotir','Seskanish','Umidsizlik'],disgust:['Bezish','Ijirgʻanish','Nafrat portlashi']};
var LVK=['Kuchsiz','Oʻrta','Kuchli'];
function lvIdx(t){return t<=3?0:t<=6?1:2;}
function lvName(e,t){return LVK[lvIdx(t)]+' · '+LVN[e][lvIdx(t)];}
function spreadN(t){return t>=7?Math.min(4,Math.round(t)-6):0;}
var SPREAD={
 joy:function(p,t){if(t>=7)p.pitch=0.35;if(t>=8){p.open=0.05;p.cc=1;}if(t>=9)p.hand='chin';if(t>=10){p.blush=Math.max(p.blush,0.6);p.lines=2;p.spark=1;}},
 anger:function(p,t){if(t>=4)p.furrow=1;if(t>=7)p.pitch=-0.35;if(t>=8){p.mO=1;p.mW=1.1;p.tongue=1;}if(t>=9)p.under=0.35;if(t>=10)p.steam=1;},
 sad:function(p,t){if(t>0&&t<9)p.pitch=-0.25;if(t>=5)p.tear=1;if(t>=7){p.tear=2;p.mO=Math.max(p.mO,0.45);p.mW=1.15;p.teeth=1;}if(t>=8){p.blush=0.55;p.lines=2;}if(t>=9)p.pitch=0.3;if(t>=10)p.hand='cheek';},
 surprise:function(p,t){if(t>=7){p.pitch=0.25;p.sweat=1;}if(t>=8)p.shake=1;if(t>=9)p.hand='mouth';if(t>=10)p.hl=0;},
 fear:function(p,t){if(t>0&&t<=3)p.gx=0.6;if(t>=7){p.shake=1;p.wave=Math.max(p.wave,0.6);}if(t>=8){p.dark=0.6;p.tear=1;}if(t>=9)p.hand='cheek';if(t>=10)p.under=0.3;},
 disgust:function(p,t){if(t>=4){p.gx=0.6;p.tilt=6;}if(t>=7){p.teeth=1;p.mO=Math.max(p.mO,0.3);p.wave=0.4;}if(t>=8)p.noseWr=1;if(t>=9)p.hand='mouth';if(t>=10)p.sweat=2;}};
function intens(e,t){var E=FP(EMO6[e][1]),p=FP(),k=t/5,over=0;
  MIXK.forEach(function(key){var n=NEUTRAL[key],v=n+k*(E[key]-n),L=LIM[key];if(L){if(v>L[1]+1e-9){over=Math.max(over,v-L[1]);v=L[1];}if(v<L[0]-1e-9){over=Math.max(over,L[0]-v);v=L[0];}}p[key]=v;});
  p.teeth=E.teeth&&t>=4?1:0;p.sweat=E.sweat?Math.min(3,Math.round(t/3)):0;p.blush=e==='joy'?p.blush:0;
  if(SPREAD[e])SPREAD[e](p,t);p._over=over;return p;}
function emoRead(p){var c=classify(p,['neutral'].concat(EMOK));return c;}
/* ===================== 17편 기본 표정 26 (감정 지도 편) =====================
   책 Part 1 「기본 표정」의 여섯 계열 26가지를 실험 얼굴 값으로 옮긴 견본. 값은 모두 설명용 예시값 */
(function(){var A={
 joyb:['Quvonch (asosiy)',{bIn:0.2,bOut:0.1,open:0.75,low:0.6,mC:0.8,mO:0.3,blush:0.1}],
 smile:['Tabassum',{bIn:0.15,open:0.85,low:0.45,mC:0.55,mO:0}],
 happy:['Xushchaqchaqlik',{bIn:0.3,bOut:0.2,open:0.55,low:0.7,mC:0.85,mO:0.45,blush:0.3,lines:2}],
 laugh:['Kulgi',{bIn:0.35,bOut:0.1,open:0.05,cc:1,mC:0.9,mO:0.65,mW:1.05,blush:0.3}],
 bigl:['Qattiq kulish',{bIn:0.5,bOut:-0.1,open:0.05,cc:1,mC:1,mO:0.95,mW:1.15,teeth:1,tear:1,pitch:0.35,blush:0.4,lines:2}],
 surpb:['Hayrat (asosiy)',{bIn:0.7,bOut:0.7,open:1.2,pupil:0.85,mO:0.45,mW:0.7}],
 surp2:['Qattiq hayrat',{bIn:0.9,bOut:0.9,open:1.35,pupil:0.6,mO:0.8,mW:0.75,jolt:1}],
 shaken:['Sarosima',{bIn:0.75,bOut:0.2,bGap:0.4,open:1.15,pupil:0.7,gx:0.6,mO:0.35,mC:-0.3,wave:0.6,sweat:2,shake:1}],
 shock:['Shok',{bIn:0.8,bOut:0.3,open:1.3,pupil:0.6,hl:0,mO:0.55,mW:0.8,pale:0.9,gloom:0.5}],
 angb:['Gʻazab (asosiy)',{bIn:-0.7,bOut:0.35,bGap:0.7,open:0.95,mC:-0.45,mO:0.1}],
 irrit:['Asabiylik',{bIn:-0.5,bOut:0.2,bGap:0.6,bAsym:0.4,open:0.65,low:0.3,gx:0.6,mC:-0.35,mAsym:0.5,vein:1}],
 angry:['Jahl',{bIn:-0.9,bOut:0.45,bGap:0.9,open:1.05,low:0.2,mC:-0.5,mO:0.3,teeth:1,pupil:0.7}],
 rage:['Gʻazab',{bIn:-1,bOut:0.6,bGap:1,open:1.2,pupil:0.6,mC:-0.6,mO:0.9,mW:1.15,teeth:1,tongue:1,furrow:1,steam:1,vein:1,pitch:-0.3,messy:1}],
 sadb:['Qaygʻu (asosiy)',{bIn:0.8,bOut:-0.45,open:0.75,mC:-0.6,mO:0.05,gy:0.4}],
 down:['Tushkunlik',{bIn:0.55,bOut:-0.5,open:0.5,low:0.2,mC:-0.45,gy:0.8,pitch:-0.3,gloom:0.5}],
 lonely:['Gʻamginlik',{bIn:0.7,bOut:-0.35,open:0.8,hl:2,mC:-0.25,gx:0.7,gy:-0.2}],
 cry:['Yigʻi',{bIn:0.9,bOut:-0.5,bGap:0.4,open:0.6,mC:-0.7,mO:0.35,wave:0.5,tear:1,blush:0.4}],
 wail:['Hoʻngrab yigʻlash',{bIn:1,bOut:-0.6,bGap:0.6,open:0.05,cc:0,mC:-0.8,mO:1,mW:1.2,teeth:1,tear:2,blush:0.6,lines:2,pitch:0.3}],
 disb:['Yoqtirmaslik (asosiy)',{bIn:-0.35,bOut:-0.2,bGap:0.5,open:0.7,low:0.4,mC:-0.45,mAsym:0.3,gx:0.5,tilt:6}],
 trouble:['Noqulaylik',{bIn:0.7,bOut:-0.3,bGap:0.4,open:0.9,mC:0.25,mO:0.1,wave:0.4,sweat:1}],
 loathe:['nafrat',{bIn:-0.5,bOut:-0.2,bGap:0.6,open:0.55,low:0.6,mC:-0.6,mAsym:0.6,noseWr:0.9,teeth:1,mO:0.2,tilt:8,gx:0.5}],
 hate:['Nafrat',{bIn:-0.8,bOut:0.2,bGap:0.9,open:0.6,low:0.35,pupil:0.6,hl:0,mC:-0.5,teeth:1,mO:0.05,gloom:0.9,dark:0.5}],
 fearb:['Qoʻrquv (asosiy)',{bIn:0.8,bOut:0.1,bGap:0.5,open:1.2,pupil:0.7,mO:0.35,mC:-0.35,mW:1.1,wave:0.3,sweat:1}],
 timid:['Choʻchish',{bIn:0.85,bOut:-0.2,bGap:0.5,open:1.0,gy:-0.6,pitch:-0.25,mC:-0.3,mO:0.1,mW:0.6,wave:0.5,blush:0.2,shake:1}],
 hurry:['Bezovtalik',{bIn:0.7,bOut:0.2,bGap:0.6,open:1.1,pupil:0.75,gx:0.7,mC:-0.3,mO:0.3,wave:0.4,sweat:3,sweatLen:0.8}],
 terror:['qoʻrquv',{bIn:1,bOut:0.2,bGap:0.7,open:1.35,pupil:0.55,hl:0,mO:0.75,mC:-0.5,mW:1.2,teeth:1,sweat:2,pale:0.8,shake:1,gloom:0.4}]};
 for(var k in A)NAMED[k]=A[k];})();
var B16=[['quvonch','01_joy','haru',['joyb','smile','happy','laugh','bigl']],['hayrat','02_surprise','moa',['surpb','surp2','shaken','shock']],['gʻazab','03_anger','doctor',['angb','irrit','angry','rage']],
 ['qaygʻu','04_sad','sia',['sadb','down','lonely','cry','wail']],['Yoqtirmaslik','05_dislike','teacher',['disb','trouble','loathe','hate']],['Qoʻrquv','06_fear','haru',['fearb','timid','hurry','terror']]];
var B26=[];B16.forEach(function(g){g[3].forEach(function(k){B26.push(k);});});
var GOF={};B16.forEach(function(g){g[3].forEach(function(k){GOF[k]=g;});});
/* 배우 배율(성격) — 같은 감정도 배우마다 얼굴에 드러나는 크기가 다르다(예시값) */
var ACT={haru:['Haru',1.2],sia:['Sia',0.7],moa:['Moa',1.0],teacher:['Rasm ustozi',0.8],doctor:['Doktor',1.1]};
var ACTK=['haru','sia','moa','teacher','doctor'];
var SCK=['bIn','bOut','bGap','open','low','pupil','mC','mO','mW','wave','mAsym','blush','gy','gx','noseWr'];
function actFace(k,a){var q=FP(NAMED[k][1]),n=FP(),s=ACT[a][1],p=FP(NAMED[k][1]);SCK.forEach(function(j){var v=n[j]+s*(q[j]-n[j]);var L=LIM[j];if(L)v=Math.max(L[0],Math.min(L[1],v));p[j]=v;});
  if(s<0.85){p.sweat=Math.min(p.sweat,1);p.lines=0;p.steam=0;p.messy=0;p.tongue=0;}if(s>1.1&&p.tear)p.tear=2;return p;}
function lerpF(a,b,t){var p=FP(a),q=FP(b),r=FP();for(var k in NEUTRAL){var x=p[k],y=q[k];r[k]=(typeof x==='number'&&typeof y==='number')?x+t*(y-x):(t<0.5?x:y);}r.teeth=t<0.5?p.teeth:q.teeth;r.cc=t<0.5?p.cc:q.cc;return r;}
window.FP=FP;window.lerpF=lerpF;window.intens=intens;window.lvName=lvName;window.NAMED=NAMED;
/* ===================== 실험 패널 (17 감정 지도 편) ===================== */
function ext(p,o){var q=FP(p);for(var k in o)q[k]=o[k];return q;}
function lab(s,x,y,t,o){o=o||{};ktxt(s,x,y,t,{size:o.size||13,anchor:o.anchor||'middle',fill:o.fill||C.ink,weight:o.weight||'bold'});}
var MK={moa:'moa',haru:'haru',doctor:'doctor',sia:'',teacher:''};
function nmOf(k){return NAMED[k]?NAMED[k][0]:k;}

/* ---------- 공용 표정 패널: data-spec(JSON)으로 조작판과 얼굴을 잇는다 ----------
   base: 기본값 · sel{이름:{값:{부품}}} · on{이름:{부품}} · rng{이름:[부품,배율,더할값]} · keys: 평가단 후보 · tip{후보:문장}
   gauges: [[이름, 식, 최소, 최대]] · fx: 읽음 아래에 붙는 식(문자열) · cmp: 오른쪽에 기준 얼굴을 함께 그림 */
P.gen=function(h){var S=JSON.parse(h.getAttribute('data-spec'));var W=560,H=330;
  var FX=S.fx?new Function('v','p','r','f2','NAMED',S.fx.indexOf('var ')===0?S.fx:'return '+S.fx):null;var GX=(S.gauges||[]).map(function(g){return [g[0],new Function('v','p','return '+g[1]),g[2],g[3]];});
  function build(v){var p=FP(S.base||{});for(var k in (S.sel||{})){var o=S.sel[k][v[k]];if(o)for(var j in o)p[j]=o[j];}
    for(var c in (S.on||{}))if(v[c]){var q=S.on[c];for(var j2 in q)p[j2]=q[j2];}
    for(var r in (S.rng||{})){var a=S.rng[r];p[a[0]]=v[r]*(a[1]==null?1:a[1])+(a[2]||0);}
    if(S.post)new Function('p','v','NAMED',S.post)(p,v,NAMED);return p;}
  function draw(){var v=vals(h),p=build(v);var mk=S.mk?v[S.mk]:S.m;var s=svgOf(h,W,H);bg(s,W,H);
    if(S.cmp){face(s,140,150,78,FP(S.cmp[1]),{mark:MK[mk]||''});lab(s,140,318,S.cmp[0]);face(s,330,150,78,p,{mark:MK[mk]||''});lab(s,330,318,'Hozirgi yuz');}
    else face(s,170,150,88,p,{mark:MK[mk]||''});
    var x=S.cmp?440:330,y=40;
    if(!S.cmp){GX.forEach(function(g){var val=g[1](v,p);gauge(s,x,y,200,g[0],val,g[2],g[3],C.teal,f2(val,2));y+=48;});
      var act=[];for(var c in (S.on||{}))if(v[c]){var lb=h.parentNode.querySelector('[name='+c+']');if(lb)act.push(lb.parentNode.textContent.trim());}
      if(act.length){ktxt(s,x,y+6,'Yoqilgani',{size:13,fill:C.muted,weight:'bold'});act.slice(0,6).forEach(function(a,i){ktxt(s,x,y+28+i*22,'● '+a,{size:12.5,fill:C.green});});}}
    var c=classify(p,S.keys||Object.keys(NAMED));var tp=S.tip&&S.tip[c[0]];var t='<b>Baholovchilar oʻqigan ifoda</b>: '+(tp&&tp.indexOf(c[1])===0?tp:c[1]+(tp?' — '+tp:''));if(FX)t+='<br>'+FX(v,p,c[0],f2,NAMED);out(h).innerHTML=t;}
  allIn(h,draw);draw();};

/* ---------- 목차: 표정 지도 (25가지) ---------- */
/* ---------- 목차: 감정 지도 — 기본 표정 26 ---------- */
P.p0_map=function(h){var cur=null;function draw(){var nar=(h.clientWidth||800)<600;var cols=nar?3:6,cw=nar?140:122,ch=132;var all=[];B16.forEach(function(g){all.push(['H',g[0]+' · '+(+g[1].slice(0,2))+'Boʻlim']);g[3].forEach(function(k){all.push([k,g[1],g[2]]);});});
    var rows=0,col=0,pos=[];all.forEach(function(it){if(it[0]==='H'){if(col)rows++;col=0;pos.push([it,rows]);rows+=0.35;return;}pos.push([it,rows,col]);col++;if(col>=cols){col=0;rows++;}});if(col)rows++;
    var W=cols*cw+20,H=Math.ceil(rows*ch)+30;var s=svgOf(h,W,H,'Hissiyot xaritasi — oltita guruhdagi 26 ta asosiy ifoda');bg(s,W,H);
    pos.forEach(function(q){var it=q[0];if(it[0]==='H'){ktxt(s,12,q[1]*ch+26,it[1],{size:15,fill:C.navy,weight:'bold'});return;}
      var x=20+q[2]*cw+cw/2-10,y=q[1]*ch+30+ch/2;var g=el('g',{style:'cursor:pointer'},s);var on=cur&&cur[0]===it[0];
      el('rect',{x:x-cw/2+8,y:y-ch/2+6,width:cw-16,height:ch-12,rx:10,fill:on?'#fff7ec':'#fff',stroke:on?C.orange:'#d5dbe2','stroke-width':on?2.5:1.2},g);
      face(g,x,y-12,30,FP(NAMED[it[0]][1]),{mark:MK[it[2]],body:false});ktxt(g,x,y+52,nmOf(it[0]),{size:12,anchor:'middle',fill:C.ink});
      g.addEventListener('click',function(){cur=it;draw();});});
    out(h).innerHTML=cur?'<b>'+nmOf(cur[0])+'</b> — batafsil oʻrganish joyi: <a href="'+cur[1]+'.html">'+(+cur[1].slice(0,2))+'-qism</a>':'Yuzlarni bosib koʻring. Bitta tajriba yuzida faqat qosh, koʻz, ogʻiz va belgilarni almashtirib, 26 ta asosiy ifoda chizildi.';}
  draw();};

/* ---------- 6부: 다섯 배우가 같은 감정을 연기하면 (배우 배율) ---------- */
P.p6_actors=function(h){function draw(){var v=vals(h);var nar=(h.clientWidth||800)<600;var W=nar?420:760,H=nar?560:300;var s=svgOf(h,W,H,'Besh aktyorning bir xil hissiyoti');bg(s,W,H);var k=v.emo,t=+v.t;
    ACTK.forEach(function(a,i){var cx=nar?(80+(i%3)*130):(80+i*150),cy=nar?(110+Math.floor(i/3)*260):120;var sc=ACT[a][1]*t;var keep=ACT[a][1];ACT[a][1]=sc;var p=actFace(k,a);ACT[a][1]=keep;
      face(s,cx,cy,52,p,{mark:MK[a],body:false});lab(s,cx,cy+78,ACT[a][0]+' × '+f2(ACT[a][1],1));ktxt(s,cx,cy+100,'Koʻrinadigan kuch '+f2(sc,2),{size:12.5,anchor:'middle',fill:sc>1.05?C.red:sc<0.75?C.blue:C.green});});
    out(h).innerHTML='Koʻrinadigan kuch = hissiyot kuchi × aktyor koeffitsiyenti. Hissiyot kuchi '+f2(t,1)+' boʻlganda Haru '+f2(1.2*t,2)+' · Sia '+f2(0.7*t,2)+' · Moa '+f2(1.0*t,2)+' · Rasm ustozi '+f2(0.8*t,2)+' · Doktor '+f2(1.1*t,2)+'. Bir xil <b>'+nmOf(k)+'</b> ham xarakterga qarab turli kuchda chiqadi (koeffitsiyentlar — misol qiymatlar).';}
  allIn(h,draw);draw();};

/* ---------- 8부: 배우별 표정 라이브러리 26 ---------- */
P.p8_lib=function(h){function draw(){var v=vals(h);var a=v.who;var nar=(h.clientWidth||800)<600;var cols=nar?4:9,cw=nar?100:82,chh=104;var rows=Math.ceil(26/cols);var W=cols*cw+10,H=rows*chh+10;var s=svgOf(h,W,H,ACT[a][0]+' ifodalar kutubxonasi 26');bg(s,W,H);
    B26.forEach(function(k,i){var x=8+(i%cols)*cw+cw/2,y=8+Math.floor(i/cols)*chh+42;var p=v.raw?FP(NAMED[k][1]):actFace(k,a);face(s,x,y,24,p,{mark:MK[a],body:false});ktxt(s,x,y+50,'B'+(i<9?'0':'')+(i+1)+' '+nmOf(k).replace('(asosiy)',''),{size:10.5,anchor:'middle',fill:C.ink});});
    out(h).innerHTML='<b>'+ACT[a][0]+'</b> (koeffitsiyent '+ACT[a][1]+') — 26 ta asosiy ifoda. '+(v.raw?'Hozir koeffitsiyent oʻchirilgan namunaning oʻzi — besh aktyor ham bir xil kuchda oʻynayapti.':'Koeffitsiyent yoqilsa, kuch xarakterga qarab oʻzgaradi. Fayl nomi B01~B26 raqami + hissiyot nomi boʻyicha qoʻyiladi.');}
  allIn(h,draw);draw();};

/* ---------- 8부: 한 번에 여러 장 vs 한 장씩 ---------- */
P.p8_sheet=function(h){var W=560,H=300;function draw(){var v=vals(h);var n=+v.n,p=+v.p,prob=Math.pow(p,n);var s=svgOf(h,W,H);bg(s,W,H);var r=rng(11);
    for(var i=0;i<n;i++){var x=14+(i%9)*42,y=16+Math.floor(i/9)*62;var ok=v.one?true:r()<p;el('rect',{x:x,y:y,width:38,height:56,rx:5,fill:ok?'#fff':'#fdecec',stroke:ok?'#d5dbe2':C.red},s);face(s,x+19,y+26,13,FP(NAMED[B26[i%26]][1]),{mark:'haru',body:false});}
    gauge(s,400,60,140,'Bitta rasm toʻgʻri chiqish ehtimoli',p,0.5,1,C.teal,f2(p,2));gauge(s,400,120,140,'Hammasi toʻgʻri chiqish ehtimoli',v.one?1:prob,0,1,(v.one||prob>0.5)?C.green:C.red,f2(v.one?1:prob,3));
    out(h).innerHTML=v.one?'Asos yuzni ilova qilib bittalab yaratilsa, faqat xato chiqqanini qayta yaratish kifoya (hammasi toʻgʻri boʻlguncha tuzatiladi).':'Birdaniga '+n+'ta rasmning hammasi toʻgʻri chiqish ehtimoli = '+f2(p,2)+'^'+n+' = <b>'+f2(prob,3)+'</b>. Rasmlar soni ortsa, tezda 0 ga yaqinlashadi.';}
  allIn(h,draw);draw();};

/* ---------- 9부: 진단 순서 ---------- */
var FCASE=[
 ['f1','Tabassum soʻralgan, lekin qattiq kulyapti',2,{m:'haru',p:NAMED.bigl[1]}],
 ['f2','Shok soʻralgan, lekin shunchaki hayrat',4,{m:'moa',p:{bIn:0.8,bOut:0.8,open:1.3,pupil:0.7,hl:1,mO:0.6,mW:0.75}}],
 ['f3','Gʻashlik soʻralgan, lekin qahr',2,{m:'doctor',p:NAMED.rage[1]}],
 ['f4','Maʼyuslik soʻralgan, lekin tushkunlik',3,{m:'sia',p:{bIn:0.6,bOut:-0.5,open:0.5,mC:-0.45,gy:0.8,pitch:-0.3}}],
 ['f5','Noqulaylik soʻralgan, lekin quvonch',3,{m:'teacher',p:{bIn:0.1,bOut:0.1,open:0.8,low:0.5,mC:0.6,mO:0.2}}],
 ['f6','Jirkanish soʻralgan, lekin gʻazab',1,{m:'teacher',p:NAMED.angry[1]}],
 ['f7','Dahshat soʻralgan, lekin hayrat',4,{m:'haru',p:{bIn:0.9,bOut:0.85,open:1.3,pupil:0.72,mO:0.7,mW:0.7}}],
 ['f8','Hoʻngrab yigʻlayotgan Sia yosh koʻrinadi va sochida bezak paydo boʻlgan',5,{m:'sia',p:{bIn:1,bOut:-0.6,open:1.3,pupil:1.1,hl:3,mC:-0.8,mO:0.9,mW:0.7,tear:2,blush:0.9,lines:5,puff:1}}]];
var CHK=['① Hissiyot turi — olti guruhdan toʻgʻri guruhmi','② Kuch — nomiga mos darajadami','③ Yuzning yuqorisi (X1) — qosh, koʻz, nigoh','④ Yuzning pasti va belgilar (X2) — ogʻiz, yonoq, ter, koʻz yoshi, rangparlik','⑤ Gavda, burchak, doimiy qiymat (X3) — qoʻl, bosh, yosh, bezak'];
P.p9_order=function(h){var step=0,last=-1;var W=560,H=330;function draw(){var v=vals(h);var k=+v.c;if(k!==last){step=0;last=k;}var F=FCASE[k];var s=svgOf(h,W,H);bg(s,W,H);
    face(s,130,140,72,FP(F[3].p),{mark:MK[F[3].m]});lab(s,130,315,F[1],{size:12.5});
    CHK.forEach(function(t,i){var y=40+i*56;var hit=i+1===F[2],done=i<step;var col=done?(hit?C.red:C.green):'#9aa5b1';var g=el('g',{style:'cursor:pointer'},s);
      el('rect',{x:250,y:y-22,width:298,height:44,rx:8,fill:done?(hit?'#fdecec':'#e8f6ec'):'#fff',stroke:col},g);wtxt(g,260,y-2,t,26,15,{size:12,fill:C.ink});if(done)ktxt(g,540,y+4,hit?'Tutildi':'Oʻtdi',{size:12,anchor:'end',fill:col,weight:'bold'});
      g.addEventListener('click',function(){if(i===step&&step<F[2]){step++;draw();}});});
    out(h).innerHTML=step<F[2]?'Tekshiruv roʻyxati '+(step+1)+'-qatorni bosib koʻring.':'<b>Birinchi tutilgan joy: '+CHK[F[2]-1].split(' — ')[0]+'</b>. Faqat shu yerni tuzatuvchi jumla qoʻshib, qayta yaratamiz. Qolgan qatorlar allaqachon toʻgʻri, ularga tegmaymiz.';}
  allIn(h,draw);draw();};
/* ===================== 실전 연습장 (17 감정 지도 편) ===================== */
function practice(){tpl();var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'assemble');
  assemble();guessDesk();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 감정 지도대: 목표 표정마다 판정 규칙 */
var ASM={irrit:['Asabiylik','irrit','doctor',function(v){return [['Qoshning ichki uchi pastda (−0.3 ~ −0.85)',v.bIn<=-0.3&&v.bIn>-0.85],['Faqat bir lab cheti',v.asym],['Nigoh yonga (0.4 va undan ortiq)',v.gx>=0.4],['Ogʻiz deyarli yopiq (0.2 gacha)',v.mO<=0.2]];},'Gʻashlik — ichga yutilgan gʻazab. Faqat bir tomon qimirlaydi, ogʻiz yopiq.'],
 wail:['Hoʻngrab yigʻlash','wail','sia',function(v){return [['Qoshning ichki uchi koʻtarilgan (0.7 va undan ortiq)',v.bIn>=0.7],['Koʻz qattiq yumilgan (0.3 gacha)',v.open<=0.3],['Ogʻiz katta (0.7 va undan ortiq)',v.mO>=0.7],['Koʻz yoshi koʻp',v.tear2]];},'Yigʻidan hoʻngrashga oʻtganda koʻz yumilib, ogʻiz ochiladi. Koʻz yoshi ham oqim boʻladi.'],
 shock:['Shok','shock','moa',function(v){return [['Koʻz katta (1.15 va undan ortiq)',v.open>=1.15],['Koʻzda yaltiroq yoʻq',v.hl0],['rangparlik',v.pale],['tersiz',!v.sweat]];},'Shok — yorugʻlikni olib tashlaydigan ifoda. Ter chiqsa, sarosimaga aylanadi.'],
 loathe:['nafrat','loathe','teacher',function(v){return [['Qoshning ichki uchi pastda (−0.3 gacha)',v.bIn<=-0.3],['Burun ajini',v.noseWr],['Faqat bir lab cheti',v.asym],['Koʻz qisilgan (0.7 gacha)',v.open<=0.7]];},'Jirkanishda yuzning oʻrtasi bir tomonga gʻijimlanadi. Burun ajinidan boshlang.']};
function assemble(){var S=document.getElementById('assemble');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,A=ASM[tk];var v={};['bIn','bGap','open','gx','mC','mO'].forEach(function(n){v[n]=+q(n).value;});['teeth','tear','tear2','sweat','pale','gloom','hl0','vein','shake','noseWr','asym'].forEach(function(n){v[n]=q(n).checked;});
    var it=A[3](v);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;
    board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'Toʻgʻri':'Hali',x[1]];}));
    var p={bIn:v.bIn,bOut:v.bIn<0?0.3:-0.3,bGap:v.bGap,open:v.open,cc:0,gx:v.gx,mC:v.mC,mO:v.mO,teeth:v.teeth?1:0,tear:v.tear2?2:v.tear?1:0,sweat:v.sweat?2:0,pale:v.pale?0.8:0,gloom:v.gloom?0.6:0,hl:v.hl0?0:1,vein:v.vein?1:0,shake:v.shake?1:0,noseWr:v.noseWr?0.9:0,mAsym:v.asym?0.6:0};
    var s=sv(S,'.g1',430,320,'Mening yuzim');face(s,215,140,80,p,{mark:MK[A[2]]});lab(s,215,312,'Men boshqargan yuz');
    var s2=sv(S,'.g2',360,320,'Maqsad namunasi');face(s2,180,140,80,FP(NAMED[A[1]][1]),{mark:MK[A[2]]});lab(s2,180,312,'Maqsad: '+A[0]+(hit[tk]?' ✓':''));
    var M=[!!hit.irrit,!!hit.wail,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Doktor','Maqsad: '+A[0]+'('+ACT[A[2]][0]+'). Toʻgʻri bandlar '+it.filter(function(x){return x[1];}).length+' / 4.'],['x1','e09','X1',all?'Qosh va koʻz tayyor!':'Yuqoridagi taxtadagi qizil qatorga qarang.'],['fruitfly','e09','Pashsha',A[4]]]);}
  wire(S,upd);upd();}

/* 표정 감별대 */
var BRIGHT=['joyb','smile','happy','laugh','bigl','surpb','surp2','shaken','shock'];
function guessDesk(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+3);var cur=null,streak=0,s1={},s2={},wrong=0,touched=false;var POOL=B26;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+POOL.map(function(e){return '<button type="button" data-e="'+e+'">'+NAMED[e][0].replace('(asosiy)',' asosiy')+'</button>';}).join('')+'</div>';
  function next(){var k;do{k=POOL[Math.floor(r()*POOL.length)];}while(k===cur);cur=k;box.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',430,300,'Topiladigan yuz');face(s,215,130,80,FP(NAMED[cur][1]),{mark:MK[GOF[cur][2]]});S.querySelector('.g1').setAttribute('data-ans',cur);upd();}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=b.dataset.e===cur;if(ok){streak++;if(BRIGHT.indexOf(cur)>=0)s1[cur]=1;else s2[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}
    upd('Javob: '+NAMED[cur][0]+' ('+GOF[cur][0]+' guruhi)');if(ok)setTimeout(next,600);});});
  function upd(said){var n1=Object.keys(s1).length,n2=Object.keys(s2).length;board(S.querySelector('.board'),[['Ketma-ket toʻgʻri',streak,streak>=3],['Yorqin guruh (quvonch, hayrat)',n1+' / 5',n1>=5],['Qorongʻi guruh (gʻazab, qaygʻu, yoqtirmaslik, qoʻrquv)',n2+' / 5',n2>=5],['Xato',wrong,wrong===0]]);
    var M=[streak>=3,n1>=5,n2>=5];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2v=sv(S,'.g2',360,260,'Topilgan ifodalar');POOL.forEach(function(e,i){var x=6+(i%5)*70,y=8+Math.floor(i/5)*42;var ok=s1[e]||s2[e];el('rect',{x:x,y:y,width:66,height:36,rx:6,fill:ok?'#e8f6ec':'#f2f4f7',stroke:ok?C.green:'#d5dbe2'},s2v);ktxt(s2v,x+33,y+23,NAMED[e][0].replace('(asosiy)','')+(ok?'✓':''),{size:10.5,anchor:'middle',fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','Doktor',said||'Bitta ifodani tanlang. Guruh → kuch → qosh va koʻz → ogʻiz va belgilar tartibida qarang.'],['moa','e10','Moa','Bir guruh ichida kattaligiga qarab ajrating. Koʻz qancha yumilib, ogʻiz qancha ochilsa, shuncha kuchli.'],['x2','e09','X2','Yaltiroq yoʻq va rang oqargan boʻlsa shok, ter koʻp boʻlsa sarosima yoki bezovtalik.']]);}
  next();}

/* 감정 지시문 공방 — 여섯 줄 + 구도 */
var XK=['emo','level','upper','lower','body','who','frame'],XN={emo:'His nomi',level:'kuch',upper:'Qosh, koʻz (X1)',lower:'Ogʻiz, belgi (X2)',body:'Gavda, burchak (X3)',who:'Shaxs va doimiylar',frame:'Kompozitsiya va fon'};
var XS={emo:[['','(tanlang)'],['smile','Tabassum'],['irrit','Asabiylik'],['lonely','Gʻamginlik'],['hurry','Bezovtalik']],
 level:[['','(tanlang)'],['2','2 / 10 (kichik)'],['5','5 / 10 (oʻrtacha)'],['9','9 / 10 (katta)']],
 upper:[['','(tanlang)'],['soft','Qosh xotirjam, pastki qovoq biroz koʻtarilgan'],['low1','Qoshning ichki uchi pastda, bir tomoni koʻproq, koʻz qisilgan'],['hachi','Faqat qoshning ichki uchi koʻtarilgan (八 shaklida), nigoh uzoqda'],['wide','Qosh koʻtarilgan, koʻz katta, nigoh u yoq-bu yoqda']],
 lower:[['','(tanlang)'],['closed','Ogʻiz yopiq, faqat lab chetlari biroz'],['side','Faqat bir lab cheti pastda + bitta boʻrtgan tomir'],['flat','Lab chetlari biroz pastda, belgisiz'],['sweat','Ogʻiz yarim ochiq + uch tomchi ter'],['many','Ter, koʻz yoshi, qizarish (sonisiz)']],
 body:[['','(tanlang)'],['still','Imo-ishorasiz, oldga qaragan'],['arms','Qoʻl qovushtirilgan, bosh biroz burilgan'],['window','Derazadan tashqariga qarayotgan yon yuz (qiya)'],['watch','Qoʻl soatiga qaraydi, gavda oldinda']],
 who:[['','(tanlang)'],['fix','Personaj + doimiy qiymat + asos yuz ilovasi (katta yoshli)'],['name','Faqat ism']],frame:[['','(tanlang)'],['bust','Koʻkrakdan yuqori, oq fon'],['none','(yozilmagan)']]};
var XE={smile:{level:['2'],upper:['soft'],lower:['closed'],body:['still']},irrit:{level:['5'],upper:['low1'],lower:['side'],body:['arms']},lonely:{level:['5'],upper:['hachi'],lower:['flat'],body:['window']},hurry:{level:['5','9'],upper:['wide'],lower:['sweat'],body:['watch']}};
var XT={emo:{smile:'Emotion: a quiet smile (joy family).',irrit:'Emotion: irritation (anger family, held back).',lonely:'Emotion: loneliness (sadness family).',hurry:'Emotion: anxious hurry (fear family).'},
 level:{'2':'Intensity: 2 out of 10, very subtle.','5':'Intensity: 5 out of 10, clear but controlled.','9':'Intensity: 9 out of 10, strong.'},
 upper:{soft:'Brows and eyes: brows relaxed, lower eyelids slightly raised, eyes softly narrowed.',low1:'Brows and eyes: inner brows pulled down, one brow lower than the other, eyes narrowed.',hachi:'Brows and eyes: only the inner ends of the brows raised, gaze drifting far away.',wide:'Brows and eyes: brows raised, eyes wide, gaze darting to the side.'},
 lower:{closed:'Mouth and symbols: lips closed, corners lifted slightly; no symbols.',side:'Mouth and symbols: ONLY one mouth corner pulled down, ONE small anger vein mark; no other symbols.',flat:'Mouth and symbols: mouth corners slightly down; no symbols.',sweat:'Mouth and symbols: mouth half open, ONLY three sweat drops; no other symbols.',many:'Mouth and symbols: sweat, tears, blush.'},
 body:{still:'Body and angle: no gesture, front view.',arms:'Body and angle: arms crossed, head turned slightly away.',window:'Body and angle: three-quarter view looking out of a window.',watch:'Body and angle: glancing at a wristwatch, leaning forward.'}};
function wsPrompt(o){var L=[],score=0,miss=[],warn=[];var ex=XE[o.emo];
  if(o.emo){score++;L.push(XT.emo[o.emo]);}else miss.push('His nomi');
  if(o.level){score++;L.push(XT.level[o.level]);if(ex&&ex.level.indexOf(o.level)<0)warn.push(o.emo==='smile'?'Tabassumga katta kuch — kulgi yoki qattiq kulishga oʻtib ketadi (9-qism ②).':o.emo==='irrit'&&o.level==='9'?'Gʻashlikka katta kuch — qahrga oʻtib ketadi (9-qism ②).':'Kuch ifoda nomiga mos emas (9-qism ②).');}else miss.push('kuch');
  if(o.upper){score++;L.push(XT.upper[o.upper]);if(ex&&ex.upper.indexOf(o.upper)<0)warn.push('Qosh va koʻz hissiyotga mos emas (9-qism ③).');}else miss.push('Qosh, koʻz');
  if(o.lower){score++;L.push(XT.lower[o.lower]);if(o.lower==='many')warn.push('Belgilar soni yozilmagani uchun AI belgi qoʻshib yuboradi (8-qism, 2-bosqich).');else if(ex&&ex.lower.indexOf(o.lower)<0)warn.push('Ogʻiz va belgilar hissiyot bilan toʻqnashadi (9-qism ④).');}else miss.push('Ogʻiz, belgi');
  if(o.body){score++;L.push(XT.body[o.body]);if(ex&&ex.body.indexOf(o.body)<0)warn.push('Gavda va burchak hissiyotga mos emas (9-qism ⑤).');}else miss.push('Gavda, burchak');
  if(o.who){score++;L.push(o.who==='fix'?'Character: Sia, adult woman in her twenties with adult proportions — long straight jet-black hair, NO hair accessory, gray eyes; attach her reference face.':'Character: Sia.');if(o.who==='name')warn.push('Faqat ism yozilsa, doimiy qiymat va yosh oʻzgarib ketadi (9-qism ⑤).');}else miss.push('Shaxs');
  if(o.frame){score++;L.push(o.frame==='bust'?'Bust portrait, plain white background, no text.':'(framing not set)');}else miss.push('Kompozitsiya');
  return {text:L.join('\n'),score:score,miss:miss,warn:warn};}
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false;var box=S.querySelector('.ow');
  box.innerHTML=XK.map(function(k){return '<label>'+XN[k]+' <select name="'+k+'">'+XS[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  var job=S.querySelector('[name=job]');var hitA=false,hitB=false;
  function get(){var o={};XK.forEach(function(k){o[k]=S.querySelector('[name='+k+']').value;});return o;}
  function upd(e){if(e)touched=true;var o=get(),r=wsPrompt(o);var add=job.value==='edit'?'\nEdit ONLY the face (brows, eyes, mouth, cheeks); keep the hair, clothes and framing of the attached image unchanged.':job.value==='lib'?'\nSame framing, size and white background as the attached base face (expression library card).':'';S.querySelector('.g1 pre').textContent=r.text+add;
    var need={key:o.who==='fix'&&o.frame==='bust',edit:o.who==='fix'&&!!o.upper&&!!o.lower,lib:o.who==='fix'&&o.frame==='bust'&&!!o.level&&o.lower!=='many'}[job.value];
    if(touched&&o.emo==='smile'&&o.level==='2'&&o.upper==='soft'&&o.lower==='closed')hitA=true;
    if(touched&&o.emo==='irrit'&&o.level==='5'&&o.upper==='low1'&&o.lower==='side')hitB=true;
    board(S.querySelector('.board'),[['Tekshiruv roʻyxati',r.score+' / 7',r.score===7],['Soʻralgan holatga moslash',need?'Toʻgʻri':'Yetishmaydi',need],['Ziddiyat ogohlantirishi',r.warn.length+'ta',r.warn.length===0],['Tabassum, gʻashlik',(hitA?'Tabassum ✓ ':'Tabassum · ')+(hitB?'Gʻashlik ✓':'Asabiylik'),hitA&&hitB]]);
    var s=sv(S,'.g2',360,300,'Gap boʻyicha chizilgan namuna');var p=o.emo?FP(NAMED[o.emo][1]):FP();
    if(o.level){var lv=+o.level/5;var n=FP();SCK.forEach(function(j){p[j]=n[j]+lv*(p[j]-n[j]);var L=LIM[j];if(L)p[j]=Math.max(L[0],Math.min(L[1],p[j]));});}
    if(o.lower==='many'){p.blush=0.8;p.lines=4;p.sweat=2;p.tear=1;}if(o.body==='window'){p.gx=0.8;}if(o.body==='watch'){p.gy=0.6;}
    face(s,180,130,74,p,{mark:''});
    var M=[r.score===7&&r.warn.length===0,hitA,hitB];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Doktor','Soʻralgan holat: '+job.options[job.selectedIndex].text+'. '+(need?'Kerakli qator bor.':'Bu vaziyatga albatta kerak boʻlgan qator tushib qolgan (personaj, doimiy qiymat va kompozitsiyadan boshlang).')],['sia','e10','Sia','Tekshiruv roʻyxati '+r.score+' / 7'+(r.miss.length?', yetishmaydi: '+r.miss.join(', '):'!')],['fruitfly','e09','Pashsha',r.warn.length?r.warn[0]:'Toʻqnashuv yoʻq. Qatorlar bir-biriga mos.']]);}
  wire(S,upd);var cp=S.querySelector('.copy');if(cp)cp.addEventListener('click',function(){var t=S.querySelector('.g1 pre').textContent;if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){cp.textContent='Nusxa olindi';},function(){cp.textContent='Oʻzingiz belgilab nusxa oling';});});upd();}

/* 진단 데스크 */
var DESK_CA=['② Kuch juda katta','④ Yaltiroqsizlik va rangparlik yoʻq','② Kuch juda katta','③ Nigoh pastga','③ Qosh 八 shaklida emas','① Guruh boshqa (gʻazab)','④ Ogʻiz pastga tortilmagan','⑤ Doimiylar va yosh oʻzgargan'];
var DESK_SYM=['Sokin tabassum soʻragandim, ogʻzini katta ochib kulyapti','Shok soʻragandim, faqat koʻzi katta, oddiy hayron yuz','Gʻashlik soʻragandim, bugʻ chiqib, sochi tikka boʻlib ketdi','Maʼyuslik soʻragandim, boshi egilgan tushkun yuz','Noqulaylik soʻragandim, qoshi xotirjam, oddiy kulib turgan yuz','Jirkanish soʻragandim, faqat qosh orasi jimirilgan jahldor yuz','Dahshat soʻragandim, ogʻiz dumaloq ochilib, hayratdan farqi yoʻq','Hoʻngrab yigʻlayotgan Sia boladek koʻrinadi va sochida bezak paydo boʻldi'];
function desk(){var S=document.getElementById('desk');if(!S)return;var CA=DESK_CA,SYM=DESK_SYM;
  var cur=0,streak=0,seen={},wrong=0,right=0,touched=false;var r=rng(Date.now()%9999+1);
  function next(){cur=Math.floor(r()*8);S.querySelector('.sym').textContent='Alomat: '+SYM[cur];var o=S.querySelector('.deskopts');o.innerHTML='';
    var opts=[cur];while(opts.length<4){var k=Math.floor(r()*8);if(opts.indexOf(k)<0&&CA[k]!==CA[cur])opts.push(k);}opts.sort(function(){return r()-.5;});
    opts.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=CA[k];b.addEventListener('click',function(){touched=true;if(CA[k]===CA[cur]){streak++;right++;seen[cur]=1;b.classList.add('ok');setTimeout(next,500);}else{streak=0;wrong++;b.classList.add('no');}upd();});o.appendChild(b);});upd();}
  function upd(){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Ketma-ket toʻgʻri',streak,streak>=3],['Topilgan turlar',n+' / 8',n===8],['Topildi',right,right>0],['Xato',wrong,wrong===0]]);
    var M=[streak>=3,n===8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s=sv(S,'.g2',360,200,'Topilgan xato turlari');CA.forEach(function(t,i){el('rect',{x:16+(i%4)*86,y:20+Math.floor(i/4)*90,width:78,height:70,rx:8,fill:seen[i]?'#e8f6ec':'#f2f4f7',stroke:seen[i]?C.green:'#d5dbe2'},s);ktxt(s,55+(i%4)*86,60+Math.floor(i/4)*90,'f'+(i+1)+(seen[i]?' ✓':''),{size:14,anchor:'middle',fill:C.ink});});
    var F=FCASE[cur][3];var s1=sv(S,'.g1',430,240,'Alomatli yuz');face(s1,215,110,72,FP(F.p),{mark:MK[F.m],body:false});
    say(S.querySelector('.talk'),[['doctor','e10','Doktor','Tartib: ① guruh → ② kuch → ③ yuzning yuqorisi → ④ yuzning pasti va belgilar → ⑤ gavda, burchak, doimiy qiymat.'],['teacher','e10','Rasm ustozi','Ketma-ket '+streak+'ta, topilgan turlar '+n+' / 8.'],['x3','e09','X3',wrong?'Xato qilganingizni 9-qismdagi xato kartalarida qayta koʻring.':'Hali bitta ham xato yoʻq!']]);}
  next();}

/* 빈 감정 시트 27장 (practice/sheet.html) */
var SHEET_K=['neutral'].concat(B26);
var SHEET_TXT={neutral:['0','Mezon','Mezon','Toʻgʻriga'],joyb:['5','Pastki qovoq ↑','Lab burchagi ↑','—'],smile:['2','Koʻz biroz qisiq','Ogʻiz yopiq','—'],happy:['6','Yarim oy koʻz','Ogʻiz ochiq · qizarish','Yelka silkinadi'],laugh:['7','Koʻz yumiq','Ogʻiz katta','Bosh orqaga'],bigl:['10','Qattiq yumiq · yosh','Ogʻiz maks. · tish','Gavda orqaga tashlangan'],
 surpb:['5','Qosh ↑ · koʻz katta','Ogʻiz dumaloq','—'],surp2:['8','Qorachiq kichik','Ogʻiz katta · hayrat chizigʻi','Gavda orqada'],shaken:['6','Nigoh titraydi','Toʻlqin ogʻiz · ter','Qoʻl silkinadi'],shock:['9','Koʻzda yaltiroq yoʻq','Rangpar · tik chiziqlar','Qotgan'],
 angb:['5','Qosh ichi ↓ · qosh orasi','Lab chetlari ↓','—'],irrit:['4','Bir qosh · nigoh yonga','Bir tomon ogʻiz · tomir','Qoʻl chalishtirish'],angry:['7','V qosh · koʻz katta','Tish koʻrinadi','oldinga'],rage:['10','Qorachiq kichik · ajin','Ogʻiz maks. · bugʻ','Soch tikka'],
 sadb:['5','八 qosh · nigoh pastda','Lab chetlari ↓','—'],down:['4','Koʻz yarim · pastga','soya','Bosh egik'],lonely:['5','八 qosh · uzoqqa','Kichik ogʻiz','Deraza yonida'],cry:['7','八 qosh · namlik','Toʻlqin ogʻiz · yosh','Qoʻl orqasi bilan'],wail:['10','Mahkam yumilgan','Ogʻiz maks. · yosh oqimi','Bosh orqaga tashlangan'],
 disb:['5','Qisiq koʻz · yonga','Bir lab cheti ↓','Gavda chetlangan'],trouble:['5','八 qosh · qosh orasi','Zoʻraki tabassum · ter','Yonoq qashish'],loathe:['7','Ingichka koʻz','Burun ajini · bir tomon ogʻiz','Orqaga chekinish'],hate:['9','Yaltiroqsiz · oʻqrayish','Tish gʻijirlagan · soya','Qotgan'],
 fearb:['5','Qosh ↑ yigʻilgan · koʻz katta','Ogʻiz pastga tortilgan','Yelka qisilgan'],timid:['4','Pastdan yuqoriga qarash','Kichik ogʻiz · titroq','Gʻujanak'],hurry:['6','Nigoh u yoq-bu yoqda','Ogʻiz yarim · uch tomchi ter','Soatga qaraydi'],terror:['10','Qorachiq kichik · nursiz','Ogʻiz maks. · rangpar','Oʻzini quchgan']};
function tpl(){var T=document.getElementById('tpl');if(!T)return;var sheet=T.querySelector('.tsheet');var mode='blank';
  function render(){sheet.innerHTML='';SHEET_K.forEach(function(k){var d=document.createElement('div');d.className='tcut';var nm=NAMED[k][0];
      var svg=el('svg',{viewBox:'0 0 240 200',role:'img','aria-label':nm+' rasm oʻrni'});el('rect',{x:0,y:0,width:240,height:200,fill:'#fff'},svg);
      if(mode==='sample')face(svg,120,95,52,FP(NAMED[k][1]),{mark:'sia',body:false});else{el('rect',{x:1,y:1,width:238,height:198,fill:'#fff',stroke:'#3a3f47','stroke-width':2},svg);el('ellipse',{cx:120,cy:100,rx:52,ry:62,fill:'none',stroke:'#d5dbe2','stroke-dasharray':'5 5','stroke-width':1.5},svg);ln(svg,68,104,172,104,{stroke:'#e3e8ee',w:1});ln(svg,120,38,120,162,{stroke:'#e3e8ee',w:1});ktxt(svg,8,18,(k==='neutral'?'Namuna · ':(GOF[k][0]+' · '))+nm,{size:12,fill:'#9aa5b1'});}
      d.appendChild(svg);var labs=['Ifoda','kuch','Qosh, koʻz','Ogʻiz, belgi','Gavda, burchak'];var vals=mode==='sample'?[nm].concat(SHEET_TXT[k]):['','','','',''];
      d.insertAdjacentHTML('beforeend',labs.map(function(l,i){return '<div class="trow'+(i?' small':'')+'"><b>'+l+'</b><span>'+vals[i]+'</span></div>';}).join(''));sheet.appendChild(d);});}
  T.querySelectorAll('[data-mode]').forEach(function(b){b.addEventListener('click',function(){mode=b.dataset.mode;T.querySelectorAll('[data-mode]').forEach(function(x){x.classList.toggle('on',x===b);});
    var f=T.querySelector('.thead');f.querySelectorAll('[data-sample]').forEach(function(x){x.textContent=mode==='sample'?x.dataset.sample:'';});render();});});
  var pr=T.querySelector('[data-print]');if(pr)pr.addEventListener('click',function(){window.print();});render();}
/* 프롬프트 복사 버튼 */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b||b.closest('#workshop'))return;var pre=b.parentNode.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){b.textContent='Nusxa olindi';},function(){b.textContent='Oʻzingiz belgilab nusxa oling';});else b.textContent='Oʻzingiz belgilab nusxa oling';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Tushuncha qidirish (mas.: qosh, qizarish, aralashtirish)';inp.setAttribute('aria-label','Bilimlar indeksida qidirish');
  var TY={Concept:'Tushuncha',Method:'Usul',Analogy:'Oʻxshatish',Application:'Qoʻllanishi',OpenQuestion:'Ochiq savollar'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Qoʻshni: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">Izohni koʻrish →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Tajribani yuklab boʻlmadi.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
