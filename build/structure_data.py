# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
def dots(c,r,*p): return [("dot",q,c,r) for q in p]
def cir(cx,cy,r,c="T"): return P(c,f"M{cx-r},{cy} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0")
def ew(p): return max(x for x,_ in p)-min(x for x,_ in p)
def eh(p): return max(y for _,y in p)-min(y for _,y in p)
def face_o(cx,top,eye,hw,chin,cc=None):
    k=cx if cc is None else cc
    return P("out",f"M{cx},{top} C{cx-hw*.8:g},{top} {cx-hw-8},{eye-90} {cx-hw},{eye} C{cx-hw+3},{eye+(chin-eye)*.5:g} {k-hw*.6:g},{chin-28} {k},{chin} C{k+hw*.6:g},{chin-28} {cx+hw-3},{eye+(chin-eye)*.5:g} {cx+hw},{eye} C{cx+hw+8},{eye-90} {cx+hw*.8:g},{top} {cx},{top}Z",w=3)
FT="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다."
APR=", wearing a black dress with a white frilled apron and a gray bow";HOOD=", wearing a lavender hoodie and a white lab coat";CARD=", wearing a camel cardigan over a white blouse with a plaid bow"
def wig(who,style,eyes): return who.split(", an adult")[0]+", an adult woman in her twenties; HAIRSTYLE CHANGE (a wig, ignore the hairstyle of the reference): "+style+"; "+eyes+" eyes"
def hx(*ps): return [("poly",p,"eye",.16) for p in ps]
def br(a,b): return f"{abs(math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):.0f}°"
CLOSE="Framing: close-up portrait, the head fills most of the picture, cropped at the upper chest; not a full-body picture."
UP="Framing: upper body from the top of the head to the waist, the figure fills the picture; not a full-body picture."
FULL="Framing: full body, head to toe inside the frame, front view."
FACE_EN="It is a facial expression map: red lines = eyebrows, blue shapes = eyes with filled blue irises, orange shape = mouth, golden dots = sweat drops, golden lines = tears, magenta lines = symbols such as blush, gloom or trembling, golden arrow = gaze direction, yellow = the character's right arm and hand, red limb with dots = left arm and hand, teal = face center and eye level, gray = outlines."
META = dict(repo="drawing_lab_17", series="구조 먼저 그리기 연구실 17 · 감정 지도 편", short="감정 지도 편", h1="구조 분해 — 얼굴 밖에서도 감정을 꺼낸다",
 desc="완성 그림 6장에서 표정과 함께 손, 시선, 기호를 꺼내고, 그 구조를 문장으로 옮겨 다시 만듭니다.",
 lead="비슷한 표정도 손을 어디에 두느냐, 어떤 기호를 더하느냐에 따라 뜻이 갈립니다. 얼굴과 얼굴 밖을 함께 꺼내 봅니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 얼굴은 눈썹, 눈, 입으로 나누고, 노란 선과 붉은 선은 팔입니다. 자주색은 떨림이나 그늘 같은 기호입니다.",
 note="소매에 가린 팔꿈치는 옷의 모양으로 짐작했습니다.",
 key=[("con","눈썹·화난 표시"),("eye","눈"),("ten","입"),("RA","오른팔"),("LA","왼팔"),("sun","땀·시선"),("add","그늘·떨림"),("T","안경·시계"),("out","겉선과 소품")],guide_en=FACE_EN,foot=FT)
E1=[(190,296),(202,264),(240,257),(262,290),(248,323),(208,322)];E2=[(415,296),(403,264),(370,257),(348,290),(358,323),(398,322)]
R1=[(200,310),(240,306),(272,318),(265,333),(215,333)];R2=[(400,308),(362,306),(335,318),(340,335),(390,332)]
RM=[(255,400),(280,405),(345,390),(355,420),(350,460),(305,470),(260,460),(253,430)]
T1=[(198,245),(215,227),(245,232),(240,248),(215,252)];T2=[(295,215),(320,200),(350,210),(345,222),(310,228)]
L1=[(290,228),(312,213),(340,225),(330,240),(305,242)];L2=[(405,238),(425,222),(470,232),(455,245),(420,250)]
I1=[(200,300),(220,272),(260,275),(265,300),(250,320),(220,318)];I2=[(340,285),(360,258),(395,262),(405,285),(385,305),(350,303)]
U1=[(215,262),(235,250),(280,252),(280,270),(255,285),(230,278)];U2=[(335,255),(360,240),(382,242),(380,262),(360,272),(340,268)]
s1=face_o(302,45,290,118,450)+L("ln",[(302,45),(302,455)],[(180,292),(425,292)])+hx(E1,E2)+dots("eye",8,(239,296),(366,296))+P("con","M190,217 Q222,206 255,215","M345,215 Q378,206 410,218",w=8)+[("poly",[(280,398),(288,387),(318,387),(325,398),(318,405),(288,405)],"ten",.35)]+P("add",*[f"M{x},{220-abs(x-302)//6} L{x},{318-abs(x-302)//4}" for x in range(250,361,18)],w=4)+P("out","M185,510 L90,540 L20,880 M420,510 L510,540 L580,880",w=3)
s2=face_o(303,60,318,125,500)+L("ln",[(303,60),(303,505)],[(170,318),(435,318)])+hx(R1,R2)+dots("eye",7,(242,316),(350,315))+P("con","M185,265 Q230,245 280,300","M400,262 Q360,245 312,300",w=15)+[("poly",RM,"ten",.35)]+P("T","M170,300 L275,315 L270,358 L185,355 Z M330,318 L435,300 L420,355 L338,358 Z M275,320 L330,320",w=5)+P("con","M355,212 L368,222 L372,208","M385,205 L382,222 L396,226","M355,235 L368,234 L366,248","M396,238 L382,236 L384,250",w=5)+P("out","M35,100 Q15,60 45,45 Q70,10 100,45 Q120,80 85,100 Q60,120 35,100","M560,100 Q585,60 555,40 Q530,10 505,45 Q490,80 520,100 Q545,115 560,100",w=3)+L("RA",[(70,400),(20,700),(85,800)],w=10)+L("LA",[(530,400),(585,700),(530,800)],w=10)+cir(85,810,58,"RA")+cir(530,800,58,"LA")
s3=P("out","M290,8 C190,20 170,140 188,270 Q215,320 260,350 L300,365 Q350,330 368,260 C385,140 370,15 290,8",w=3)+P("ln","M280,10 L272,270 L300,365","M180,252 L370,200",w=3)+hx(T1,T2)+dots("eye",11,(228,239),(325,213))+P("con","M195,222 L235,203","M268,185 L340,180",w=8)+[("poly",[(265,315),(320,303),(305,325),(280,325)],"ten",.35)]+dots("sun",8,(349,270))+L("RA",[(135,460),(80,790),(195,460),(235,400)],w=10)+P("RA","M215,400 L195,350 L230,315",w=7)+P("out","M320,675 L590,600 M320,675 L325,810 L600,890 M400,430 L560,440 L580,600",w=3)+L("LA",[(545,450),(590,700),(560,800)],w=10)
s4=P("out","M420,10 C320,20 270,130 275,230 L290,310 L320,365 L375,393 L440,355 L482,300 C510,150 500,20 420,10",w=3)+P("ln","M375,60 L355,295 L375,393","M280,226 L480,240",w=3)+hx(L1,L2)+dots("eye",10,(315,229),(420,237))+P("con","M298,198 L350,212","M385,212 Q420,205 475,205",w=8)+[("poly",[(345,335),(395,315),(408,325),(400,338),(370,340)],"ten",.35)]+P("add","M355,240 L365,250","M378,240 L370,252",w=4)+P("out","M48,310 L145,300 L155,450 L65,455 Z M55,360 L150,350",w=4)+L("RA",[(170,430),(60,770),(65,520),(60,400)],w=10)+[("line",[(290,240),(175,330)],"sun",6,"",True)]
s5=face_o(303,40,290,113,410)+P("ln","M303,40 L310,410","M190,302 L418,280",w=3)+hx(I1,I2)+dots("eye",16,(240,297),(363,283))+P("con","M205,262 L258,243","M320,235 L390,238",w=8)+P("ten","M290,377 Q312,366 335,375",w=7)+dots("sun",7,(376,355))+L("RA",[(130,390),(175,795),(270,620),(285,545)],w=10)+L("LA",[(500,400),(415,815),(335,640),(340,565)],w=10)+P("add","M88,240 L80,260 L90,278 L80,298","M550,305 L558,322 L550,340 L560,358","M38,690 L48,710 L38,730 L48,750","M555,735 L548,755 L558,775 L550,795",w=5)
s6=face_o(300,70,262,98,385,308)+P("ln","M295,70 L308,385","M205,272 L400,252",w=3)+hx(U1,U2)+dots("eye",10,(265,266),(358,256))+P("con","M212,215 Q250,212 290,238","M320,225 Q345,195 372,196",w=13)+[("poly",[(288,348),(320,335),(333,340),(325,352),(295,356)],"ten",.35)]+P("T","M200,250 L295,255 L280,293 L210,293 Z M325,250 L398,235 L385,280 L330,287 Z M295,262 L325,258",w=5)+dots("sun",8,(252,192),(240,320),(365,312),(210,203))+L("LA",[(520,360),(570,640),(435,570),(300,605)],w=10)+P("T","M415,522 L460,522 L465,605 L418,608 Z",w=6)+L("RA",[(110,400),(40,600),(60,740)],w=10)+P("out","M70,630 L285,740 L260,810 L370,850 L20,890",w=3)
ITEMS=[
dict(id="shock",key="st17_shock",img="b2_3_shock",name="충격 — 이마에 세로줄이 내려온다",lead="놀람의 눈에 그늘 줄을 더하면 충격이 됩니다.",**{"from":("02_surprise.html","2부")},
 s=s1,n=[("눈동자 ÷ 눈 너비",f"{16/ew(E1):.2f}배",""),("기호","이마의 세로 그늘","코 윗부분까지 내려옵니다."),("손","쓰지 않음","몸이 굳어 팔을 늘어뜨립니다.")],
 pr=[("눈","흰자를 넓게, 눈동자를 점처럼 그립니다.","Eyes: huge and round, tiny pinpoint irises, no highlights."),("기호","이마부터 눈 사이까지 푸른 세로줄을 넣습니다.","Symbol: thin vertical bluish gloom lines from the forehead down between the eyes."),("몸","두 팔이 힘없이 내려옵니다.","Body: frozen, both arms hanging straight down, front view, mouth small and open.")],
 fix=("그늘이 얼굴 전체로 퍼져 줄이 약해 보입니다.","The gloom lines are separate and clearly visible, the lower half of the face stays bright."),
 to="하루로 옮기기",who=HARU+HOOD,ref="haru_anime_base.png",fr=UP,why="남색 앞머리 줄이 있는 하루에게서 세로 그늘이 구별되는지 봅니다."),
dict(id="rage",key="st17_rage",img="b3_3_rage",name="격노 — 주먹과 김이 함께 나온다",lead="얼굴, 주먹, 기호가 모두 같은 말을 합니다.",**{"from":("03_anger.html","3부")},
 s=s2,n=[("눈썹 기울기",br((185,265),(280,300)),"눈에 닿을 만큼 내려옵니다."),("입의 높이 ÷ 얼굴 높이",f"{eh(RM)/(500-60)*100:.0f}%",""),("손","두 주먹","화면 아래 양쪽 끝입니다."),("기호","화난 표시 하나, 김 두 덩이","")],
 pr=[("얼굴","눈썹이 눈을 누르고 입을 크게 벌립니다.","Face: brows pressed down onto the eyes in a steep V, huge shouting mouth with both rows of teeth."),("손","두 주먹을 앞으로 쥡니다.","Hands: both fists clenched and raised in front of the lower chest, left and right at the bottom edges of the picture."),("기호","머리 양옆으로 김을 뿜습니다.","Symbols: one red anger mark on the viewer's right of the forehead, two small white steam puffs beside the head.")],
 fix=("몸이 정면으로 곧아 덤벼드는 힘이 조금 약합니다.","The shoulders are hunched and the upper body leans forward toward the viewer."),
 to="작화선생으로 옮기기",who=TEA+", wearing a gray button-up shirt",ref="teacher_sheet.png",fr=UP,why="늘 차분한 인물에게 같은 구조를 옮겨도 격노로 읽히는지 봅니다."),
dict(id="trouble",key="st17_trouble",img="b5_2_trouble",name="곤란 — 볼을 긁는 손",lead="웃는 입에 걱정하는 눈썹, 그리고 볼을 긁는 손이 더해집니다.",**{"from":("05_dislike.html","5부")},
 s=s3,n=[("고개 기울기",tilt((222,240),(322,213)),""),("손이 닿은 자리","화면 왼쪽 볼","오른손 검지입니다."),("눈썹 기울기",br((195,222),(235,203))+" (안쪽이 높음)","화면 왼쪽 눈썹입니다."),("기호","땀 한 방울","")],
 pr=[("손","오른손 검지로 볼을 긁습니다.","Hand: her right hand is raised to the cheek on the viewer's left, index finger lightly scratching it; her left arm holds a sketchbook against the waist."),("얼굴","걱정하는 눈썹에 어색한 웃음입니다.","Face: worried brows with raised inner ends, awkward half-open smile."),("고개","한쪽으로 기울입니다.","Head: tilted about 15 degrees, one small sweat drop on the viewer's right cheek.")],
 fix=("손가락이 볼에 스치기만 해 생각하는 모습처럼도 보입니다.","The fingertip clearly presses the cheek and makes a tiny dent."),
 to="박사로 옮기기",who=DOC+", wearing a white lab coat over a black vest, white shirt and black tie",ref="doctor_sheet.png",fr=UP,why="오른손과 왼손을 문장에 적었을 때 좌우가 지켜지는지도 함께 봅니다."),
dict(id="loathe",key="st17_loathe",img="b5_3_loathe",name="질색 — 몸은 피하고 눈만 본다",lead="싫은 물건 쪽으로 눈동자만 돌아갑니다.",**{"from":("05_dislike.html","5부")},
 s=s4,n=[("시선","화면 왼쪽의 컵",""),("컵까지의 거리",f"얼굴 너비의 {(290-145)/210:.1f}배","가까이 두지 않습니다."),("입","한쪽만 들림","이가 살짝 보입니다.")],
 pr=[("손","오른손으로 컵을 멀리 듭니다.","Hand: her right hand holds a glass beaker of cloudy green liquid at the viewer's left edge, kept away from the face."),("시선","눈만 컵을 봅니다.","Gaze: head stays back, only the irises slide toward the beaker."),("얼굴","한쪽 윗입술과 콧등을 찡그립니다.","Face: wrinkled nose, upper lip lifted on the viewer's right, uneven eyebrows.")],
 fix=("고개가 컵 쪽으로 조금 돌아가 있어 궁금해하는 것처럼도 보입니다.","The head is pulled back and tilted away from the beaker."),
 to="모아로 옮기기",who=MOA+CARD,ref="moa_anime_base.png",fr=UP,why="고개와 시선의 방향이 서로 반대로 나오는지 봅니다."),
dict(id="timid",key="st17_timid",img="b6_2_timid",name="겁먹음 — 몸이 작아진다",lead="팔꿈치가 붙고 두 손이 가슴 앞으로 모여 몸이 좁아집니다.",**{"from":("06_fear.html","6부")},
 s=s5,n=[("두 손의 자리","가슴 한가운데",f"턱에서 머리 길이의 {(555-410)/370:.1f}배 아래입니다."),("눈썹 기울기",br((205,262),(258,243))+" (안쪽이 높음)","화면 왼쪽 눈썹입니다."),("기호","떨림 선 네 곳, 땀 한 방울","몸 양옆에 있습니다.")],
 pr=[("손","두 주먹을 가슴 앞에 모읍니다.","Hands: both hands made into small fists held together in front of the chest, elbows tucked in."),("얼굴","올려다보며 입을 꾹 다뭅니다.","Face: head slightly lowered, eyes looking up, inner brows raised, small tight wavy mouth."),("기호","몸 둘레에 짧은 떨림 선을 넣습니다.","Symbols: a few short wavy trembling lines beside the shoulders and arms.")],
 fix=("볼이 붉어 부끄러움으로도 읽힙니다.","No blush; the face is slightly pale."),
 to="시아로 옮기기",who=SIA+APR,ref="sia_anime_base.png",fr=UP,why="홍조를 빼면 부끄러움 없이 겁만 남는지 봅니다."),
dict(id="hurry",key="st17_hurry",img="b6_3_hurry",name="조급 — 시계와 눈이 따로 논다",lead="왼손의 시계를 들었지만 눈은 벌써 다른 곳을 봅니다.",**{"from":("06_fear.html","6부")},
 s=s6,n=[("왼팔","가슴 앞에 가로로",""),("눈썹","좌우가 다름","한쪽은 내려가고 한쪽은 올라갑니다."),("기호","땀 네 방울",""),("종이","아래로 흩어짐","오른손에서 빠져나갑니다.")],
 pr=[("손","왼팔을 들어 손목시계를 보입니다.","Hands: the left forearm raised horizontally in front of the chest showing a wristwatch, right hand clutching slipping papers at the lower left of the picture."),("얼굴","눈썹이 어긋나고 입이 벌어집니다.","Face: uneven eyebrows, wide eyes glancing to the side, mouth open as if short of breath."),("기호","이마와 볼에 땀을 넣습니다.","Symbols: three or four small sweat drops on the forehead and cheeks.")],
 fix=("몸이 서 있어 뛰어나가는 느낌이 부족합니다.","The upper body leans to the viewer's right, clothes and hair swinging the other way."),
 to="하루로 옮기기",who=HARU+HOOD,ref="haru_anime_base.png",fr=UP,why="몸을 기울이면 조급함이 더 살아나는지 봅니다."),
]

# 결과
for _i in ITEMS:
    if _i["id"] in ['rage', 'hurry']: _i["g"] = [x for x in _i["s"] if not (x[0] == "path" and x[2] == "T" and x[3] == 5)]  # 안경 없는 인물로 옮기므로 안경 선을 뺀다
    if _i["id"] == "hurry": _i["guide_en"] = META["guide_en"] + " The green rectangle = a wristwatch."

# 4차 결과
_R=dict(
shock=("B","B는 세로줄이 한 줄씩 또렷하게 나뉘어 하루의 남색 앞머리와 구별됩니다. A는 그늘이 옅게 번졌습니다. 다만 B의 얼굴은 구조도보다 위쪽에 작게 놓였고, 눈썹에 구조도의 빨간색이 조금 묻었습니다."),
trouble=("=","둘 다 오른손 검지로 볼을 긁고 왼팔에 스케치북을 안았습니다. 문장에 ‘보는 사람의 왼쪽’이라고 함께 적은 덕분에 좌우가 지켜졌습니다. 손가락이 볼을 누르는 모습도 살아났습니다."),
loathe=None)
for _i in ITEMS:
    if _R.get(_i["id"]): _i["res"]=_R[_i["id"]]; _i["frb"]="fr"
    if _i["id"]=="rage": _i["old"]=("st17_rage_try1","안경을 쓰지 않는 작화선생에게 안경이 생겼습니다. 구조도의 안경 선과 ‘눈썹이 안경을 누른다’는 문장을 그대로 옮겼기 때문입니다. A에도 생긴 것을 보면 문장만으로도 소품이 따라옵니다. 둘 다 고쳐 다시 만들고 있습니다.")
    if _i["id"]=="timid": _i["old"]=("st17_timid_try1","구조도에는 안경이 없는데도 시아에게 얇은 안경이 생겼습니다. 구조도 설명에 ‘초록은 안경’이라는 말이 들어 있었기 때문입니다. 그 말을 빼고 다시 만들고 있습니다.")
META["found"]=["지금까지 배운 것","구조도를 설명하는 낱말도 그림이 됩니다. 그 구조도에 실제로 그린 것만 설명해야 합니다. 다른 인물로 옮길 때는 원래 인물의 소품을 구조도와 문장 양쪽에서 지웁니다.","세로 그늘처럼 자리가 중요한 기호는 구조도를 넣은 쪽이 또렷했습니다. 볼을 긁는 손처럼 말로 분명히 설명할 수 있는 동작은 문장만으로도 나왔습니다.","한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다."]

# 보충 결과까지 넣은 정리
_T=' A는 요청문에 구도를 적지 않아 온몸이 나왔습니다. 구도 줄을 넣어 다시 만들고 있습니다.'
_N={}
_F={'rage': ('B', '안경이 사라지고 격노만 남았습니다. 두 그림 모두 어깨를 웅크리고 앞으로 다가섭니다. B는 두 주먹과 김, 화난 표시의 자리가 구조도와 거의 겹칩니다.'), 'loathe': ('A', 'B는 컵과 손의 자리가 구조도와 맞고 안경도 사라졌습니다. 다만 고개가 컵 쪽을 향합니다. A는 고개를 반대로 돌린 채 눈만 컵을 봐서 질색하는 느낌이 더 강합니다.'), 'timid': ('B', '홍조가 없어 부끄러움이 아니라 겁으로 읽힙니다. B는 떨림 선 네 곳의 자리와 모은 두 손이 구조도와 거의 겹칩니다. A의 떨림 선은 몸에 바짝 붙어 약합니다.'), 'hurry': ('B', '두 그림 모두 몸이 기울고 머리카락이 날려 조급함이 살아났습니다. B는 손목시계가 구조도의 자리에 정확히 놓였습니다. A는 시계를 더 높이 들었습니다.')}
for _i in ITEMS:
    if _i["id"] in _N: _i["res"]=(_N[_i["id"]][0], _i["res"][1].replace(_T," "+_N[_i["id"]][1]))
    if _i["id"] in _F: _i["res"]=_F[_i["id"]]
    if _i.get("old"): _i["old"]=(_i["old"][0], _i["old"][1].replace("다시 만들고 있습니다","다시 만든 것이 위의 그림입니다"))
META["found"]=['여섯 감정을 견주어 보니', '주먹, 시계, 떨림 선, 세로 그늘처럼 얼굴 밖에 놓이는 것은 구조도를 넣은 쪽이 자리를 잘 지켰습니다. 얼굴 밖의 감정을 다루는 이 편에서 구조도의 쓰임이 가장 분명했습니다.', '고개와 시선이 서로 다른 쪽을 향하는 일은 문장이 더 잘 전했습니다. 얼굴 구조도에는 고개의 방향이 약하게 담기기 때문입니다.', '구조도를 설명하는 낱말도 그림이 됩니다. 다른 인물로 옮길 때는 원래 인물의 소품을 구조도와 문장 양쪽에서 지웁니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
