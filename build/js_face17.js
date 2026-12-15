/* ===================== 17편 기본 표정 26 (감정 지도 편) =====================
   책 Part 1 「기본 표정」의 여섯 계열 26가지를 실험 얼굴 값으로 옮긴 견본. 값은 모두 설명용 예시값 */
(function(){var A={
 joyb:['기쁨(기본)',{bIn:0.2,bOut:0.1,open:0.75,low:0.6,mC:0.8,mO:0.3,blush:0.1}],
 smile:['미소',{bIn:0.15,open:0.85,low:0.45,mC:0.55,mO:0}],
 happy:['즐거움',{bIn:0.3,bOut:0.2,open:0.55,low:0.7,mC:0.85,mO:0.45,blush:0.3,lines:2}],
 laugh:['웃음',{bIn:0.35,bOut:0.1,open:0.05,cc:1,mC:0.9,mO:0.65,mW:1.05,blush:0.3}],
 bigl:['크게 웃음',{bIn:0.5,bOut:-0.1,open:0.05,cc:1,mC:1,mO:0.95,mW:1.15,teeth:1,tear:1,pitch:0.35,blush:0.4,lines:2}],
 surpb:['놀람(기본)',{bIn:0.7,bOut:0.7,open:1.2,pupil:0.85,mO:0.45,mW:0.7}],
 surp2:['깜짝 놀람',{bIn:0.9,bOut:0.9,open:1.35,pupil:0.6,mO:0.8,mW:0.75,jolt:1}],
 shaken:['동요',{bIn:0.75,bOut:0.2,bGap:0.4,open:1.15,pupil:0.7,gx:0.6,mO:0.35,mC:-0.3,wave:0.6,sweat:2,shake:1}],
 shock:['쇼크',{bIn:0.8,bOut:0.3,open:1.3,pupil:0.6,hl:0,mO:0.55,mW:0.8,pale:0.9,gloom:0.5}],
 angb:['분노(기본)',{bIn:-0.7,bOut:0.35,bGap:0.7,open:0.95,mC:-0.45,mO:0.1}],
 irrit:['짜증',{bIn:-0.5,bOut:0.2,bGap:0.6,bAsym:0.4,open:0.65,low:0.3,gx:0.6,mC:-0.35,mAsym:0.5,vein:1}],
 angry:['화',{bIn:-0.9,bOut:0.45,bGap:0.9,open:1.05,low:0.2,mC:-0.5,mO:0.3,teeth:1,pupil:0.7}],
 rage:['격노',{bIn:-1,bOut:0.6,bGap:1,open:1.2,pupil:0.6,mC:-0.6,mO:0.9,mW:1.15,teeth:1,tongue:1,furrow:1,steam:1,vein:1,pitch:-0.3,messy:1}],
 sadb:['슬픔(기본)',{bIn:0.8,bOut:-0.45,open:0.75,mC:-0.6,mO:0.05,gy:0.4}],
 down:['풀죽음',{bIn:0.55,bOut:-0.5,open:0.5,low:0.2,mC:-0.45,gy:0.8,pitch:-0.3,gloom:0.5}],
 lonely:['쓸쓸함',{bIn:0.7,bOut:-0.35,open:0.8,hl:2,mC:-0.25,gx:0.7,gy:-0.2}],
 cry:['울음',{bIn:0.9,bOut:-0.5,bGap:0.4,open:0.6,mC:-0.7,mO:0.35,wave:0.5,tear:1,blush:0.4}],
 wail:['통곡',{bIn:1,bOut:-0.6,bGap:0.6,open:0.05,cc:0,mC:-0.8,mO:1,mW:1.2,teeth:1,tear:2,blush:0.6,lines:2,pitch:0.3}],
 disb:['싫음(기본)',{bIn:-0.35,bOut:-0.2,bGap:0.5,open:0.7,low:0.4,mC:-0.45,mAsym:0.3,gx:0.5,tilt:6}],
 trouble:['곤란',{bIn:0.7,bOut:-0.3,bGap:0.4,open:0.9,mC:0.25,mO:0.1,wave:0.4,sweat:1}],
 loathe:['혐오',{bIn:-0.5,bOut:-0.2,bGap:0.6,open:0.55,low:0.6,mC:-0.6,mAsym:0.6,noseWr:0.9,teeth:1,mO:0.2,tilt:8,gx:0.5}],
 hate:['증오',{bIn:-0.8,bOut:0.2,bGap:0.9,open:0.6,low:0.35,pupil:0.6,hl:0,mC:-0.5,teeth:1,mO:0.05,gloom:0.9,dark:0.5}],
 fearb:['두려움(기본)',{bIn:0.8,bOut:0.1,bGap:0.5,open:1.2,pupil:0.7,mO:0.35,mC:-0.35,mW:1.1,wave:0.3,sweat:1}],
 timid:['겁',{bIn:0.85,bOut:-0.2,bGap:0.5,open:1.0,gy:-0.6,pitch:-0.25,mC:-0.3,mO:0.1,mW:0.6,wave:0.5,blush:0.2,shake:1}],
 hurry:['초조',{bIn:0.7,bOut:0.2,bGap:0.6,open:1.1,pupil:0.75,gx:0.7,mC:-0.3,mO:0.3,wave:0.4,sweat:3,sweatLen:0.8}],
 terror:['공포',{bIn:1,bOut:0.2,bGap:0.7,open:1.35,pupil:0.55,hl:0,mO:0.75,mC:-0.5,mW:1.2,teeth:1,sweat:2,pale:0.8,shake:1,gloom:0.4}]};
 for(var k in A)NAMED[k]=A[k];})();
var B16=[['기쁨','01_joy','haru',['joyb','smile','happy','laugh','bigl']],['놀람','02_surprise','moa',['surpb','surp2','shaken','shock']],['분노','03_anger','doctor',['angb','irrit','angry','rage']],
 ['슬픔','04_sad','sia',['sadb','down','lonely','cry','wail']],['싫음','05_dislike','teacher',['disb','trouble','loathe','hate']],['두려움','06_fear','haru',['fearb','timid','hurry','terror']]];
var B26=[];B16.forEach(function(g){g[3].forEach(function(k){B26.push(k);});});
var GOF={};B16.forEach(function(g){g[3].forEach(function(k){GOF[k]=g;});});
/* 배우 배율(성격) — 같은 감정도 배우마다 얼굴에 드러나는 크기가 다르다(예시값) */
var ACT={haru:['하루',1.2],sia:['시아',0.7],moa:['모아',1.0],teacher:['작화선생',0.8],doctor:['박사',1.1]};
var ACTK=['haru','sia','moa','teacher','doctor'];
var SCK=['bIn','bOut','bGap','open','low','pupil','mC','mO','mW','wave','mAsym','blush','gy','gx','noseWr'];
function actFace(k,a){var q=FP(NAMED[k][1]),n=FP(),s=ACT[a][1],p=FP(NAMED[k][1]);SCK.forEach(function(j){var v=n[j]+s*(q[j]-n[j]);var L=LIM[j];if(L)v=Math.max(L[0],Math.min(L[1],v));p[j]=v;});
  if(s<0.85){p.sweat=Math.min(p.sweat,1);p.lines=0;p.steam=0;p.messy=0;p.tongue=0;}if(s>1.1&&p.tear)p.tear=2;return p;}
function lerpF(a,b,t){var p=FP(a),q=FP(b),r=FP();for(var k in NEUTRAL){var x=p[k],y=q[k];r[k]=(typeof x==='number'&&typeof y==='number')?x+t*(y-x):(t<0.5?x:y);}r.teeth=t<0.5?p.teeth:q.teeth;r.cc=t<0.5?p.cc:q.cc;return r;}
window.FP=FP;window.lerpF=lerpF;window.intens=intens;window.lvName=lvName;window.NAMED=NAMED;
