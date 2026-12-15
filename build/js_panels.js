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
    if(S.cmp){face(s,140,150,78,FP(S.cmp[1]),{mark:MK[mk]||''});lab(s,140,318,S.cmp[0]);face(s,330,150,78,p,{mark:MK[mk]||''});lab(s,330,318,'지금 얼굴');}
    else face(s,170,150,88,p,{mark:MK[mk]||''});
    var x=S.cmp?440:330,y=40;
    if(!S.cmp){GX.forEach(function(g){var val=g[1](v,p);gauge(s,x,y,200,g[0],val,g[2],g[3],C.teal,f2(val,2));y+=48;});
      var act=[];for(var c in (S.on||{}))if(v[c]){var lb=h.parentNode.querySelector('[name='+c+']');if(lb)act.push(lb.parentNode.textContent.trim());}
      if(act.length){ktxt(s,x,y+6,'켠 것',{size:13,fill:C.muted,weight:'bold'});act.slice(0,6).forEach(function(a,i){ktxt(s,x,y+28+i*22,'● '+a,{size:12.5,fill:C.green});});}}
    var c=classify(p,S.keys||Object.keys(NAMED));var tp=S.tip&&S.tip[c[0]];var t='<b>평가단이 읽은 표정</b>: '+(tp&&tp.indexOf(c[1])===0?tp:c[1]+(tp?' — '+tp:''));if(FX)t+='<br>'+FX(v,p,c[0],f2,NAMED);out(h).innerHTML=t;}
  allIn(h,draw);draw();};

/* ---------- 목차: 표정 지도 (25가지) ---------- */
/* ---------- 목차: 감정 지도 — 기본 표정 26 ---------- */
P.p0_map=function(h){var cur=null;function draw(){var nar=(h.clientWidth||800)<600;var cols=nar?3:6,cw=nar?140:122,ch=132;var all=[];B16.forEach(function(g){all.push(['H',g[0]+' · '+(+g[1].slice(0,2))+'부']);g[3].forEach(function(k){all.push([k,g[1],g[2]]);});});
    var rows=0,col=0,pos=[];all.forEach(function(it){if(it[0]==='H'){if(col)rows++;col=0;pos.push([it,rows]);rows+=0.35;return;}pos.push([it,rows,col]);col++;if(col>=cols){col=0;rows++;}});if(col)rows++;
    var W=cols*cw+20,H=Math.ceil(rows*ch)+30;var s=svgOf(h,W,H,'감정 지도 — 기본 표정 여섯 계열 26가지');bg(s,W,H);
    pos.forEach(function(q){var it=q[0];if(it[0]==='H'){ktxt(s,12,q[1]*ch+26,it[1],{size:15,fill:C.navy,weight:'bold'});return;}
      var x=20+q[2]*cw+cw/2-10,y=q[1]*ch+30+ch/2;var g=el('g',{style:'cursor:pointer'},s);var on=cur&&cur[0]===it[0];
      el('rect',{x:x-cw/2+8,y:y-ch/2+6,width:cw-16,height:ch-12,rx:10,fill:on?'#fff7ec':'#fff',stroke:on?C.orange:'#d5dbe2','stroke-width':on?2.5:1.2},g);
      face(g,x,y-12,30,FP(NAMED[it[0]][1]),{mark:MK[it[2]],body:false});ktxt(g,x,y+52,nmOf(it[0]),{size:12,anchor:'middle',fill:C.ink});
      g.addEventListener('click',function(){cur=it;draw();});});
    out(h).innerHTML=cur?'<b>'+nmOf(cur[0])+'</b> — 자세히 배우는 곳: <a href="'+cur[1]+'.html">'+(+cur[1].slice(0,2))+'부</a>':'얼굴을 눌러 보세요. 같은 실험 얼굴에 눈썹·눈·입과 기호만 바꿔 26가지 기본 표정을 그렸습니다.';}
  draw();};

/* ---------- 6부: 다섯 배우가 같은 감정을 연기하면 (배우 배율) ---------- */
P.p6_actors=function(h){function draw(){var v=vals(h);var nar=(h.clientWidth||800)<600;var W=nar?420:760,H=nar?560:300;var s=svgOf(h,W,H,'다섯 배우의 같은 감정');bg(s,W,H);var k=v.emo,t=+v.t;
    ACTK.forEach(function(a,i){var cx=nar?(80+(i%3)*130):(80+i*150),cy=nar?(110+Math.floor(i/3)*260):120;var sc=ACT[a][1]*t;var keep=ACT[a][1];ACT[a][1]=sc;var p=actFace(k,a);ACT[a][1]=keep;
      face(s,cx,cy,52,p,{mark:MK[a],body:false});lab(s,cx,cy+78,ACT[a][0]+' × '+f2(ACT[a][1],1));ktxt(s,cx,cy+100,'보이는 세기 '+f2(sc,2),{size:12.5,anchor:'middle',fill:sc>1.05?C.red:sc<0.75?C.blue:C.green});});
    out(h).innerHTML='보이는 세기 = 감정 세기 × 배우 배율. 감정 세기 '+f2(t,1)+'에서 하루 '+f2(1.2*t,2)+' · 시아 '+f2(0.7*t,2)+' · 모아 '+f2(1.0*t,2)+' · 작화선생 '+f2(0.8*t,2)+' · 박사 '+f2(1.1*t,2)+'. 같은 <b>'+nmOf(k)+'</b>도 성격이 크기를 바꿉니다(배율은 예시값).';}
  allIn(h,draw);draw();};

/* ---------- 8부: 배우별 표정 라이브러리 26 ---------- */
P.p8_lib=function(h){function draw(){var v=vals(h);var a=v.who;var nar=(h.clientWidth||800)<600;var cols=nar?4:9,cw=nar?100:82,chh=104;var rows=Math.ceil(26/cols);var W=cols*cw+10,H=rows*chh+10;var s=svgOf(h,W,H,ACT[a][0]+' 표정 라이브러리 26');bg(s,W,H);
    B26.forEach(function(k,i){var x=8+(i%cols)*cw+cw/2,y=8+Math.floor(i/cols)*chh+42;var p=v.raw?FP(NAMED[k][1]):actFace(k,a);face(s,x,y,24,p,{mark:MK[a],body:false});ktxt(s,x,y+50,'B'+(i<9?'0':'')+(i+1)+' '+nmOf(k).replace('(기본)',''),{size:10.5,anchor:'middle',fill:C.ink});});
    out(h).innerHTML='<b>'+ACT[a][0]+'</b>(배율 '+ACT[a][1]+')의 기본 표정 26장. '+(v.raw?'지금은 배율을 끈 견본 그대로입니다 — 다섯 배우가 모두 같은 크기로 연기합니다.':'배율을 켜면 성격대로 크기가 달라집니다. 파일 이름은 B01~B26 번호 + 감정 이름으로 맞춥니다.');}
  allIn(h,draw);draw();};

/* ---------- 8부: 한 번에 여러 장 vs 한 장씩 ---------- */
P.p8_sheet=function(h){var W=560,H=300;function draw(){var v=vals(h);var n=+v.n,p=+v.p,prob=Math.pow(p,n);var s=svgOf(h,W,H);bg(s,W,H);var r=rng(11);
    for(var i=0;i<n;i++){var x=14+(i%9)*42,y=16+Math.floor(i/9)*62;var ok=v.one?true:r()<p;el('rect',{x:x,y:y,width:38,height:56,rx:5,fill:ok?'#fff':'#fdecec',stroke:ok?'#d5dbe2':C.red},s);face(s,x+19,y+26,13,FP(NAMED[B26[i%26]][1]),{mark:'haru',body:false});}
    gauge(s,400,60,140,'한 장 맞을 확률',p,0.5,1,C.teal,f2(p,2));gauge(s,400,120,140,'모두 맞을 확률',v.one?1:prob,0,1,(v.one||prob>0.5)?C.green:C.red,f2(v.one?1:prob,3));
    out(h).innerHTML=v.one?'기준 얼굴을 첨부하고 한 장씩 만들면, 틀린 장만 다시 만들면 됩니다(모두 맞을 때까지 고침).':'한 번에 '+n+'장을 모두 맞게 받을 확률 = '+f2(p,2)+'^'+n+' = <b>'+f2(prob,3)+'</b>. 장 수가 늘면 빠르게 0에 가까워집니다.';}
  allIn(h,draw);draw();};

/* ---------- 9부: 진단 순서 ---------- */
var FCASE=[
 ['f1','미소인데 크게 웃음',2,{m:'haru',p:NAMED.bigl[1]}],
 ['f2','쇼크인데 그냥 놀람',4,{m:'moa',p:{bIn:0.8,bOut:0.8,open:1.3,pupil:0.7,hl:1,mO:0.6,mW:0.75}}],
 ['f3','짜증인데 격노',2,{m:'doctor',p:NAMED.rage[1]}],
 ['f4','쓸쓸함인데 풀죽음',3,{m:'sia',p:{bIn:0.6,bOut:-0.5,open:0.5,mC:-0.45,gy:0.8,pitch:-0.3}}],
 ['f5','곤란인데 기쁨',3,{m:'teacher',p:{bIn:0.1,bOut:0.1,open:0.8,low:0.5,mC:0.6,mO:0.2}}],
 ['f6','혐오인데 분노',1,{m:'teacher',p:NAMED.angry[1]}],
 ['f7','공포인데 놀람',4,{m:'haru',p:{bIn:0.9,bOut:0.85,open:1.3,pupil:0.72,mO:0.7,mW:0.7}}],
 ['f8','통곡하는 시아가 어려 보이고 머리 장식이 생김',5,{m:'sia',p:{bIn:1,bOut:-0.6,open:1.3,pupil:1.1,hl:3,mC:-0.8,mO:0.9,mW:0.7,tear:2,blush:0.9,lines:5,puff:1}}]];
var CHK=['① 감정 종류 — 여섯 계열 가운데 맞는 계열인가','② 세기 — 이름에 맞는 크기인가','③ 얼굴 위(X1) — 눈썹·눈·시선','④ 얼굴 아래·기호(X2) — 입·볼·땀·눈물·창백','⑤ 몸·각도·고정값(X3) — 손·고개·나이·장식'];
P.p9_order=function(h){var step=0,last=-1;var W=560,H=330;function draw(){var v=vals(h);var k=+v.c;if(k!==last){step=0;last=k;}var F=FCASE[k];var s=svgOf(h,W,H);bg(s,W,H);
    face(s,130,140,72,FP(F[3].p),{mark:MK[F[3].m]});lab(s,130,315,F[1],{size:12.5});
    CHK.forEach(function(t,i){var y=40+i*56;var hit=i+1===F[2],done=i<step;var col=done?(hit?C.red:C.green):'#9aa5b1';var g=el('g',{style:'cursor:pointer'},s);
      el('rect',{x:250,y:y-22,width:298,height:44,rx:8,fill:done?(hit?'#fdecec':'#e8f6ec'):'#fff',stroke:col},g);wtxt(g,260,y-2,t,26,15,{size:12,fill:C.ink});if(done)ktxt(g,540,y+4,hit?'걸림':'통과',{size:12,anchor:'end',fill:col,weight:'bold'});
      g.addEventListener('click',function(){if(i===step&&step<F[2]){step++;draw();}});});
    out(h).innerHTML=step<F[2]?'점검표 '+(step+1)+'번 줄을 눌러 짚어 보세요.':'<b>처음 걸린 곳: '+CHK[F[2]-1].split(' — ')[0]+'</b>. 여기 하나만 고치는 문장을 넣어 다시 만듭니다. 나머지 줄은 이미 맞았으니 건드리지 않습니다.';}
  allIn(h,draw);draw();};
