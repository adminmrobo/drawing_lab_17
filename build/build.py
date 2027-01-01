# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 17 · 감정 지도 편 — 페이지 빌드.
python3 build/build.py 로 index.html, 01~09 페이지, practice/index.html, practice/sheet.html 을 다시 만든다.
그림 파일(assets/img/{키}.webp)이 있으면 넣고, 없으면 '그림 준비 중' 자리만 둔다."""
import json, os, html, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, P9
from content_make import MAKE
from make_requests import PROMPTS, ATTACH
from conv import CONV_BY_PART, CAT_KO
from img_notes import ALT, MAKE_RES

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KG_EN = json.load(open(os.path.join(ROOT, "build", "kg_en.json"), encoding="utf-8"))  # 지식 색인의 영어 이름
VER = "v1.0"
DATE = "2026-12-15"
SITE = "https://adminmrobo.github.io/drawing_lab_17/"
EMO_SITE = "https://adminmrobo.github.io/drawing_lab_08/"
SCENE_SITE = "https://adminmrobo.github.io/drawing_lab_13/"
CAM_SITE = "https://adminmrobo.github.io/drawing_lab_15/"
FIRST_SITE = "https://adminmrobo.github.io/adminmrobo-structure_first_drawing_lab/"
REPO = "https://github.com/adminmrobo/drawing_lab_17"
AUTHOR_URL = "https://adminmrobo.github.io/who_am_i/who_am_i.html"
CHARREPO = "https://github.com/adminmrobo/fruitfly-lab-expressions"
CHARSITE = "https://adminmrobo.github.io/fruitfly-lab-expressions/"
SERIES = "구조 먼저 그리기 연구실 17 · 감정 지도 편"
E = html.escape
PARTS = [P1, P2, P3, P4, P5, P6, P7, P8, P9]

CH = {
 "doctor": ("박사", "해설 + 배우(3부 분노). 짙은 머리의 흰 줄, 굵은 눈썹, 청록 사각 안경"),
 "haru": ("하루", "배우(1부 기쁨) + 수식 상자 조수. 정수리 번 2개와 앞머리 가운데 남색 줄. 배율 1.2 — 감정이 크게 드러남"),
 "sia": ("시아", "배우(4부 슬픔). 흑발, 머리 장식 없음. 배율 0.7 — 감정이 작게 드러남"),
 "moa": ("모아", "배우(2부 놀람). 흰 프릴 머리띠와 왼쪽 귀 위 흰 리본. 배율 1.0"),
 "teacher": ("작화선생", "배우(5부 싫음) + 작화 한 줄 평. 20대 후반, 짧은 남색 단발, 귀에 꽂은 연필. 배율 0.8"),
 "jupanbot": ("주판봇", "감정 지도 A. '더 크게!'만 외치며 세기만 올리다 틀린다 — 흔한 실수 담당"),
 "fruitfly": ("초파리 연구원", "감정 지도 B. '왜 그 감정인지, 다음에 무엇이 오는지'부터 묻는다"),
 "x1": ("X1", "도우미 · 얼굴 위 담당 — 눈썹·눈·시선"),
 "x2": ("X2", "도우미 · 얼굴 아래와 기호 담당 — 입·볼·땀·눈물·창백"),
 "x3": ("X3", "도우미 · 몸과 각도 담당 — 손·고개·머리카락·카메라"),
}
COLOR = {"doctor": "doc", "haru": "asst", "fruitfly": "fly", "jupanbot": "robo", "sia": "sia", "moa": "moa", "teacher": "teach", "x1": "x", "x2": "x", "x3": "x"}

ABBR = [("기본 표정", "기쁨·놀람·분노·슬픔·싫음·두려움 여섯 계열의 26가지 표정. 1~6부에서 다룬다"),
        ("감정 지도", "배우가 감정을 연기하도록 이끄는 일. 이 편에서는 주판봇과 초파리가 맡는다"),
        ("도우미 X1·X2·X3", "배우의 얼굴 위(눈썹·눈), 얼굴 아래와 기호(입·땀·눈물), 몸과 각도를 맞춰 주는 스태프"),
        ("세기", "감정이 얼굴에 드러나는 크기. 이 편에서는 10점 만점의 숫자로 적는다"),
        ("배우 배율", "같은 세기도 배우의 성격에 따라 크게·작게 드러나는 비율(예시값). 하루 1.2 · 시아 0.7 · 모아 1.0 · 작화선생 0.8 · 박사 1.1"),
        ("八자 눈썹", "눈썹 머리(콧등 쪽)만 올라가고 꼬리가 내려간 눈썹. 슬픔·곤란·두려움"),
        ("흰자 몫", "눈에서 흰자가 차지하는 몫. 눈동자를 줄이면 늘어 놀람이 커진다(2부)"),
        ("하이라이트", "눈동자 안의 흰 빛점. 빼면 생기가 사라져 쇼크·증오가 된다"),
        ("핏대", "관자놀이의 십자 모양 기호. 하나면 참는 중, 여럿이면 곧 터질 참"),
        ("로 앵글·하이 앵글", "아래에서 올려다보는 카메라와 위에서 내려다보는 카메라(7부)"),
        ("감정 지시문 여섯 줄", "감정 이름 · 세기 · 눈썹과 눈 · 입과 기호 · 몸과 각도 · 인물 고정값(8부). 9부 점검표와 순서가 같다"),
        ("컨버팅", "참고한 작법서 쪽의 배치·각도·표정만 가져와, 인물은 연구실 배우로 새로 그리는 일. 원래 그림·글은 옮기지 않는다"),
        ("제미나이(Nano Banana)", "구글의 이미지 생성 모델. 8부에서 감정 지시문을 건네는 법을 익힌다(같은 여섯 줄을 GPT 이미지에도 쓴다)"),
        ("B01~B26", "기본 표정 26에 붙인 번호. 표정 라이브러리의 파일 이름에 쓴다(8부)")]

K = []
for P in PARTS:
    for i, s in enumerate(P["steps"], 1):
        K.append((f"{P['file'][:2]}/s{i}", "Method" if s.get("math") else "Concept", s["title"].split(" — ")[0][:40], s["title"][:60], P["file"], f"#s{i}", s["easy"]))
K += [("application/failures", "Application", "기본 표정 실패 8종", "Eight basic-expression failures", "09_failure_lab.html", "#fails", "크게 웃는 미소·빛이 남은 쇼크·격노가 된 짜증 등"),
      ("open/age-drift", "OpenQuestion", "어려 보이는 쏠림", "Apparent age drift", "09_failure_lab.html", "#drift", "큰 눈·홍조·둥근 볼·올려 보기·눈물이 겹치면 어려 보인다"),
      ("application/conversion", "Application", "참고 쪽 컨버팅", "Reference page conversion", "08_gemini_sheet.html", "#s4", "작법서 쪽의 배치·각도·표정을 연구실 배우로 새로 그린다"),
      ("application/practice", "Application", "실전 연습장", "Practice simulator", "practice/index.html", "#assemble", "감정 지도대·표정 감별대·지시문 공방·진단 데스크"),
      ("application/sheet", "Application", "빈 감정 시트 27장", "Blank 27-emotion sheet", "practice/sheet.html", "#tpl", "기준 무표정과 기본 표정 26을 적는 인쇄용 시트"),
      ("analogy/door", "Analogy", "놀람은 문", "Surprise as a door", "02_surprise.html", "#s4", "놀람 다음에 들어가는 방이 장면의 뜻"),
      ("analogy/spice", "Analogy", "매운 단계", "Spice levels", "08_gemini_sheet.html", "#s2", "'조금 맵게' 대신 '3단계'처럼 세기를 숫자로"),
      ("analogy/size-chart", "Analogy", "옷 사이즈 표", "Size chart", "08_gemini_sheet.html", "#s4", "같은 번호표로 다섯 배우의 표정을 정리")]
KG = K
seq = [k[0] for k in K[:len(K) - 8]]
KG_EDGES = [(seq[i], "motivates", seq[i + 1]) for i in range(len(seq) - 1)] + [
 ("09/s1", "usedIn", "application/failures"), ("08/s1", "explains", "09/s1"), ("06/s4", "explains", "08/s4"), ("08/s4", "usedIn", "application/conversion"),
 ("08/s1", "usedIn", "application/practice"), ("08/s3", "usedIn", "application/sheet"), ("analogy/door", "explains", "02/s4"), ("analogy/spice", "explains", "08/s2"),
 ("analogy/size-chart", "explains", "08/s4"), ("03/s3", "explains", "07/s4"), ("02/s1", "explains", "open/age-drift")]
REFS = [
 dict(id="book_hyoujou_jiten", title="デジタルイラストの「表情」描き方事典 想いが伝わる感情表現53 — Part 1 「基本の表情」", author="NextCreator編集部 編", year=2017, note="SBクリエイティブ. 기본 표정 여섯 계열(喜ぶ·怒る·悲しむ·驚く·嫌がる·怖がる)의 표정과 바리에이션, TECHNIQUE·COLUMN의 원리를 참고. 참고 쪽은 배치·각도·표정만 연구실 배우로 컨버팅했고, 원래 그림·문장·도식은 옮기지 않음."),
 dict(id="ekman_1978_facs", title="Facial Action Coding System: A Technique for the Measurement of Facial Movement", author="Paul Ekman, Wallace V. Friesen", year=1978, note="Consulting Psychologists Press — 얼굴 근육의 움직임 단위와 세기"),
 dict(id="ekman_1992_basic", title="An argument for basic emotions", author="Paul Ekman", year=1992, note="Cognition and Emotion 6(3-4), 169-200 — 기본 감정"),
 dict(id="faigin_1990_expression", title="The Artist's Complete Guide to Facial Expression", author="Gary Faigin", year=1990, note="Watson-Guptill — 화가를 위한 표정 해부, 놀람과 두려움의 입"),
 dict(id="thomas_1981_illusion", title="The Illusion of Life: Disney Animation", author="Frank Thomas, Ollie Johnston", year=1981, note="Abbeville Press — 과장·연기·몸 전체로 감정 보이기"),
 dict(id="mccloud_1993", title="Understanding Comics: The Invisible Art", author="Scott McCloud", year=1993, note="Tundra Publishing — 만화 기호(핏대·땀·세로줄)의 약속"),
 dict(id="rombach_2022_ldm", title="High-Resolution Image Synthesis with Latent Diffusion Models", author="Robin Rombach et al.", year=2022, note="CVPR 2022. arXiv:2112.10752 — 글 지시로 그림을 만드는 확산 모델"),
 dict(id="ruiz_2023_dreambooth", title="DreamBooth: Fine Tuning Text-to-Image Diffusion Models for Subject-Driven Generation", author="Nataniel Ruiz et al.", year=2023, note="CVPR 2023. arXiv:2208.12242 — 여러 그림에서 같은 대상을 지키는 문제(캐릭터 일관성)"),
 dict(id="google_nanobanana", title="Nano Banana image generation (Gemini API documentation)", author="Google", year=2026, note="https://ai.google.dev/gemini-api/docs/image-generation — 이 편의 그림을 만든 제미나이 이미지 모델과 참고 그림 첨부"),
 dict(id="prev_08", title="구조 먼저 그리기 연구실 08 · 감정 세기 편", author="안상선", year=2026, note="기본 감정 여섯의 약·중·강과 세기 엔진. https://adminmrobo.github.io/drawing_lab_08/"),
 dict(id="prev_13", title="구조 먼저 그리기 연구실 13 · 장면·풍부한 표정 편", author="안상선", year=2026, note="같은 작법서의 Part 2·3. https://adminmrobo.github.io/drawing_lab_13/"),
 dict(id="prev_15", title="구조 먼저 그리기 연구실 15 · 카메라 앵글 편", author="안상선", year=2026, note="카메라 각도와 표정. https://adminmrobo.github.io/drawing_lab_15/"),
]
FOOT_LINKS = [("index.html", "목차")] + [(P["file"], f"{P['no']}부") for P in PARTS] + [("practice/index.html", "10부 실전 연습장"), ("practice/sheet.html", "빈 감정 시트 27장")]

def footer(pre=""):
    links = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in FOOT_LINKS) + f' · <a href="{REPO}">저장소</a>'
    refs = "".join(f"<tr><td>[{i+1}]</td><td>{E(r['author'])} ({r['year']}). {E(r['title'])}</td><td>{E(r['note'])}</td></tr>" for i, r in enumerate(REFS))
    return f"""<footer><div class="wrap">
<p>작화선생의 나이는 설정대로 20대 후반으로 적습니다. 이 편의 그림은 요청문에 30대 후반으로 적어 만들었고, 2026-12-31에 요청문의 나이만 설정에 맞춰 고쳤습니다.</p>
<h3>출처·참고</h3>
<div class="tbl"><table><thead><tr><th>#</th><th>자료</th><th>어디에 썼나</th></tr></thead><tbody>{refs}</tbody></table></div>
<h3>예시값·설명용 숫자</h3>
<p>실험 얼굴의 눈썹·눈·입 값(−1~1), 기본 표정 26의 견본 값, 기쁨 단계 점수의 무게(0.5·0.5)와 경계, 흰자 몫의 0.6, 분노 점수의 무게(0.4·0.3·0.3)와 경계, 八자 기울기 구간, 울음 점수의 무게(0.3·0.4·0.15), 비대칭 경계, 배우 배율(하루 1.2 · 시아 0.7 · 모아 1.0 · 작화선생 0.8 · 박사 1.1), 몸 부위 간격(0.25), 세기 식, 한 장 맞을 확률(0.5~0.99), 채점 점수는 모두 원리를 보이기 위한 예시값입니다. 실제 사람의 표정·작품·도구마다 다릅니다. '평가단이 읽은 표정'은 실험 얼굴의 값과 가장 가까운 견본 표정을 고른 결과이며, 감정을 판정하는 검사가 아닙니다.</p>
<p>등장인물은 모두 성인입니다(하루·시아·모아는 20대 초반, 작화선생은 20대 후반, 박사는 성인 남성). 컨버팅 그림에서 참고 쪽의 어린 인물과 학교 옷 차림은 모두 성인 배우와 연구실 옷차림으로 바꿨습니다. 그림의 수위는 이 프로젝트의 공통 수위 기준(방송 수준까지 · 성인)을 따르며, 5부 증오는 무대 연기로만 다룹니다. 다른 작품의 캐릭터를 닮은 그림은 만들지 않습니다.</p>
<p>참고한 작법서의 쪽 그림은 이 사이트와 저장소에 싣지 않습니다. 컨버팅 그림은 배치·각도·표정만 참고해 연구실 배우로 새로 그린 그림입니다.</p>
<p>캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: <a href="{CHARREPO}">fruitfly-lab-expressions</a>.</p>
<p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p>
<p>{links}</p>
</div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""
def face(k, e="e13", pre="", cls=""):
    n = CH[k][0]
    return f'<img src="{pre}assets/chars/{k}_{e}.webp" alt="{E(n)}" width="96" height="96" loading="lazy"{(" class=%s" % cls) if cls else ""}>'

def has_img(key):
    return os.path.exists(os.path.join(ROOT, "assets", "img", key + ".webp"))

def art(key, alt, ar="16/9", cap=None, pre="", cls=""):
    if key in ALT:
        if cap == alt:
            cap = ALT[key]
        alt = ALT[key]
    cap_html = f"<figcaption>{E(cap)}</figcaption>" if cap else ""
    if has_img(key):
        return f'<figure class="art {cls}" data-img="{key}"><img src="{pre}assets/img/{key}.webp" alt="{E(alt)}" loading="lazy" decoding="async">{cap_html}</figure>'
    return (f'<figure class="art {cls}" data-img="{key}"><div class="ph-art" style="--ar:{ar}" role="img" aria-label="{E(alt)}">'
            f'<b>그림 준비 중 · {key}</b><span>{E(alt)}</span></div>{cap_html}</figure>')

def head(title, desc, og, path, pre=""):
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{E(title)}</title>
<meta name="description" content="{E(desc)}">
<meta property="og:type" content="article"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:image" content="{SITE}assets/og/{og}"><meta property="og:url" content="{SITE}{path}"><meta name="twitter:card" content="summary_large_image">
<meta name="author" content="안상선">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{pre}assets/lab.css">
<!-- px-fix v1 --><style id="px-fix">img{{image-rendering:auto!important}}</style><script id="px-fix-js">(function(){{var R=window.ResizeObserver;function f(i){{var n=i.naturalWidth,w=i.getBoundingClientRect().width;if(!n||!w)return;var s=w*(window.devicePixelRatio||1)/n;i.style.setProperty("image-rendering",s>=1.95?"pixelated":"auto","important")}}var ro=R?new R(function(es){{es.forEach(function(e){{f(e.target)}})}}):null;function a(i){{if(i.__px)return;i.__px=1;i.addEventListener("load",function(){{f(i)}});if(ro)ro.observe(i);f(i)}}function all(r){{(r||document).querySelectorAll&&(r||document).querySelectorAll("img").forEach(a)}}function go(){{all();if(window.MutationObserver)new MutationObserver(function(ms){{ms.forEach(function(m){{m.addedNodes.forEach(function(n){{if(n.nodeType!==1)return;if(n.tagName==="IMG")a(n);else all(n)}})}})}}).observe(document.documentElement,{{childList:true,subtree:true}});window.addEventListener("resize",function(){{document.querySelectorAll("img").forEach(f)}})}}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go()}})();</script><!-- /px-fix --></head>
<body data-root="{pre}">
<div id="prog"></div>
"""

def nav(links, pre=""):
    a = "".join(f'<a href="{h}">{E(t)}</a>' for h, t in links)
    return f'<nav class="top"><div class="row"><a class="logo" href="{pre}index.html">구조 먼저 그리기 <i>· 감정 지도 편</i></a><div class="links">{a}</div></div></nav>\n'

def cover(key, cap, cast, pre=""):
    if has_img(key):
        return f'<div class="cover"><div class="frame" data-img="{key}"><img class="art" src="{pre}assets/img/{key}.webp" alt="{E(cap)}" width="1600" height="900" fetchpriority="high" decoding="async"></div></div>\n'
    # 그림이 오기 전 픽셀 대체 표지: 네모 격자 + 픽셀 얼굴 표정 카드 + 픽셀 캐릭터
    cells = []
    for x in range(0, 1600, 40):
        for y in range(0, 900, 40):
            if (x // 40 + y // 40) % 2 == 0:
                cells.append(f'<rect x="{x}" y="{y}" width="40" height="40" fill="#f3f6fa"/>')
    px = []
    MOUTH = [(-1, 1), (0, 0), (1, -1), (1, 1), (-1, -1), (0, 1)]
    for i in range(6):
        fx, fy = 880 + (i % 3) * 210, 140 + (i // 3) * 270
        px.append(f'<rect x="{fx}" y="{fy}" width="180" height="200" fill="#ffffff" stroke="#1e2f6e" stroke-width="8"/>')
        px.append(f'<rect x="{fx+40}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/><rect x="{fx+120}" y="{fy+70}" width="20" height="20" fill="#1e2f6e"/>')
        b, m = MOUTH[i]
        px.append(f'<rect x="{fx+30}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/><rect x="{fx+110}" y="{fy+40 - b*8}" width="40" height="10" fill="#3d4250"/>')
        px.append(f'<rect x="{fx+60}" y="{fy+140}" width="60" height="10" fill="#8a3442"/><rect x="{fx+50}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/><rect x="{fx+120}" y="{fy+140 - m*10}" width="10" height="10" fill="#8a3442"/>')
        if i in (0, 3):
            px.append(f'<rect x="{fx+20}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/><rect x="{fx+130}" y="{fy+105}" width="30" height="12" fill="#f28c9b"/>')
    imgs = "".join(face(k, e, pre) for k, e in cast)
    return f"""<div class="cover"><div class="frame" data-img="{key}"><svg class="grid" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" shape-rendering="crispEdges">{''.join(cells)}{''.join(px)}</svg>
<span class="cap">{E(cap)}</span><span class="badge">표지 그림 준비 중 · {key}</span><div class="cast" style="image-rendering:pixelated">{imgs}</div></div></div>
"""

def three(a, b, c, abbr):
    dl = "".join(f"<dt>{E(x)}</dt><dd>{E(y)}</dd>" for x, y in abbr)
    return f"""<div class="three"><h2>처음 오신 분께 — 세 줄 요약</h2><ul>
<li><b>무엇을</b>: {E(a)}</li><li><b>왜 알아야 하나</b>: {E(b)}</li><li><b>어디에 쓰나</b>: {E(c)}</li></ul>
<p>그림 실력·코드·수식을 몰라도 됩니다. 실험을 눌러 보며 따라오세요.</p>
<details class="abbr"><summary>낱말·약어 풀이 (펼치기)</summary><dl>{dl}</dl></details></div>\n"""

def talk(lines, pre=""):
    out = []
    for k, e, t in lines:
        side = " r" if k in ("moa", "sia", "haru", "teacher") else ""
        out.append(f'<div class="line{side}">{face(k, e, pre)}<div class="bub"><b style="color:var(--c-{COLOR[k]})">{E(CH[k][0])}</b>{E(t)}</div></div>')
    return '<div class="talk">' + "".join(out) + "</div>"

def quiz(q, opts, ans, ok, no):
    b = "".join(f'<button type="button">{E(o)}</button>' for o in opts)
    return f'<div class="quiz" data-ans="{ans}"><div class="qq">확인 퀴즈 — {E(q)}</div><div class="opts">{b}</div><div class="fb" aria-live="polite"></div><span class="qok" hidden>{E(ok)}</span><span class="qno" hidden>{E(no)}</span></div>'

def panel(no, i, p):
    dp = f'data-panel="gen" data-spec="{E(json.dumps(p["spec"], ensure_ascii=False))}"' if p.get("spec") else f'data-panel="{p["key"]}"'
    return (f'<div class="panel"><div class="ph"><b>실험 {no}-{i}</b><small>{E(p["note"])}</small></div>'
            f'<div id="pp-{p["key"]}" {dp}></div><div class="ctrl">{p["ctrl"]}</div><div class="readout" aria-live="polite"></div></div>')

def mathbox(m):
    tries = "".join(f"<div>{E(t)}</div>" for t in m["tries"])
    pcs = "".join(f"<tr><td class='m'>{E(a)}</td><td>{E(b)}</td></tr>" for a, b in m["pieces"])
    return f"""<div class="box mathbox"><h4>수식이 어려운 조수가 대신 묻습니다</h4>
<div class="q">{face('haru','e04')}<div><b>조수</b> {E(m['ask'])}</div></div>
<div class="easy"><b>말로 하면</b> — {E(m['words'])}</div>
<div class="try"><b>숫자로 한 번 해 보기</b>{tries}</div>
<p><b>학교 수학으로 보면</b> — {E(m['school'])}</p>
<div class="fx">{E(m['formula'])}</div>
<table><thead><tr><th>식 조각</th><th>뜻</th></tr></thead><tbody>{pcs}</tbody></table>
<div class="q">{face('haru','e16')}<div><b>조수</b> {E(m['comment'])}</div></div></div>"""

def step(P, i, s):
    no = P["no"]
    labels = ["무엇이 문제인가", "그냥 하면 막히는 곳", "이렇게 푼다"]
    why = "".join(f"<li><b>{labels[k]}</b> — {E(x)}</li>" for k, x in enumerate(s["why"]))
    whybox = f'<div class="box why"><h4>왜 이렇게 하나</h4><ol>{why}</ol><div class="easy"><b>쉽게 말하면</b> — {E(s["easy"])}</div></div>'
    calm = talk([("doctor", "e08", "여기서 한 번 멈춰도 괜찮아요. 식이 낯설면 건너뛰고 아래 실험부터 눌러 보세요. 숫자는 실험이 대신 계산해 줍니다.")])
    duo = f'<div class="duo">{whybox}{mathbox(s["math"])}</div>{calm}' if s.get("math") else f'<div style="margin:16px 0">{whybox}</div>'
    solve = "".join(f"<p>{E(x)}</p>" for x in s["solve"])
    img = art(s["img"][0], s["img"][1], s["img"][2], s["img"][1], cls="tall" if s["img"][2] == "2/3" else "") if s.get("img") else ""
    q = s["quiz"]
    return f"""<section class="room" id="{s['id']}"><div class="wrap">
<div class="roomno">{no}부 · {i}단계</div>
<h2>{E(s['title'])}</h2><p class="muted">{E(s['sub'])}</p>
<div class="tags"><span class="tag how">{E(s['how'])}</span><span class="tag day">{E(s['day'])}</span></div>
{duo}
<div class="pair"><div class="box"><h4>일상으로 치면</h4><p>{E(s['daily'])}</p></div><div class="box ml"><h4>그림·애니메이션 현장에서는</h4><p>{E(s['field'])}</p></div></div>
{talk(s['talk'])}
{panel(no, i, s['panel'])}
<div class="solve"><h4>풀이</h4>{solve}</div>
{img}
<div class="solve"><h4>AI 결과, 그대로 써도 될까?</h4><p>{E(s['ai'][0])}</p><details class="code"><summary>답 보기</summary><p>{E(s['ai'][1])}</p></details></div>
<div class="limit"><b>주의할 점</b> — {E(s['limit'])}</div>
{quiz(q[0], q[1], q[2], q[3], q[4])}
</div></section>
"""

def judge(J):
    rows = ""
    for idx, item in enumerate(J["items"]):
        a, b = J["a"][1][idx], J["b"][1][idx]
        rows += f'<span>{E(item)}</span><span class="bar" title="{J["a"][0]} {a}"><i style="width:{a*10:.0f}%"></i></span><span class="bar" title="{J["b"][0]} {b}"><i style="width:{b*10:.0f}%;background:var(--teal)"></i></span>'
    sa, sb = sum(J["a"][1]), sum(J["b"][1])
    tbl = "".join(f"<tr><td>{E(it)}</td><td>{J['a'][1][k]}</td><td>{J['b'][1][k]}</td></tr>" for k, it in enumerate(J["items"]))
    return f"""<section class="room" id="judge"><div class="wrap"><div class="roomno">평가단 채점</div><h2>{E(J['title'])}</h2>
{talk(J['setup'])}
<div class="judge"><h4>평가단 X1·X2·X3 채점</h4>
<div class="score"><span></span><b>{E(J['a'][0])}</b><b>{E(J['b'][0])}</b>{rows}</div>
<div class="tbl" style="margin-top:10px"><table><thead><tr><th>항목</th><th>{E(J['a'][0])}</th><th>{E(J['b'][0])}</th></tr></thead><tbody>{tbl}<tr><th>합계</th><th>{sa}</th><th>{sb}</th></tr></tbody></table></div>
{talk(J['comments'])}</div>
{talk(J['result'])}
<p class="hint">점수는 이야기 속 예시입니다. 실제 그림을 평가한 값이 아닙니다.</p>
</div></section>
"""

def summary(P):
    rows = "".join(f"<tr><td>{E(a)}</td><td>{E(b)}</td><td>{E(c)}</td></tr>" for a, b, c in P["summary"])
    return f"""<section id="sum"><div class="wrap"><h2>{P['no']}부 정리</h2>
<div class="tbl"><table><thead><tr><th>주제</th><th>한 줄</th><th>작업에서는</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>
"""

def outro(P):
    return f"""<section id="outro"><div class="wrap"><h2>다음으로</h2>{talk(P['outro'])}
<div class="next"><a href="{P['prev'][0]}">{E(P['prev'][1])}</a><a href="{P['next'][0]}">{E(P['next'][1])}</a></div></div></section>
"""

def failcard(f):
    note = f'<p class="hint">{E(f["note"])}</p>' if f.get("note") else ""
    fixed = f'<div class="pair" style="margin-top:10px"><div>{art(f["key"], f["alt"], f["ar"], "실패 그림")}</div><div>{art(f["fix_key"], f["fix_alt"], f["ar"], "고친 그림 — 고치는 조각을 넣어 다시 만든 결과")}</div></div>'
    return f"""<div class="failcard" id="{f['key'].split('_')[0]}"><h3>{E(f['title'])}</h3>
<p><span class="chip">요청</span>{E(f['asked'])}</p>
{fixed}
<p><span class="chip">증상</span>{E(f['symptom'])}</p>
{quiz(f['q'], f['opts'], f['ans'], f['ok'], f['no'])}
<p><span class="chip">연결된 원리</span><a href="{f['link'][0]}">{E(f['link'][1])}</a></p>
<div class="promptbox"><b>고치는 프롬프트 조각</b><pre>{E(f['fix'])}</pre><button type="button" class="btn copy">복사하기</button></div>{note}</div>"""

# ---------------- 지식 색인
def kg_block(page, pages):
    nodes = [dict(id="lab:" + i, type=t, label=dict(ko=ko, en=KG_EN.get(en, en)), page=p, anchor=a, definition=dict(ko=d), source="lab:work/structure_first_drawing_17")
             for i, t, ko, en, p, a, d in KG if p in pages]
    ids = {n["id"] for n in nodes}
    edges = [dict(s="lab:" + s, p=p, o="lab:" + o) for s, p, o in KG_EDGES if "lab:" + s in ids and "lab:" + o in ids]
    raw = dict(version="1.3", page=page, series=SERIES, nodes=nodes, edges=edges)
    ld = {"@context": {"@vocab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/"},
          "@graph": [{"@id": "urn:" + n["id"], "@type": n["type"], "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}],
                      "skos:definition": n["definition"]["ko"], "schema:url": SITE + n["page"] + n["anchor"]} for n in nodes]}
    meta = dict(title=page, series=SERIES, creator=[dict(name="안상선", role="author", affiliation="(주)M-Robo")], date=DATE, version=VER, license="캐릭터·그림 무단 사용 금지")
    J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
    return f"""<section id="kg"><div class="wrap"><h2>지식 색인 — 이 페이지의 낱말 찾기</h2>
<p class="muted">이 페이지에 나온 개념·방법·비유·쓰임을 모았습니다. 검색하고, "설명 보러 가기"로 본문에 돌아갑니다.</p><div id="kg-mount"></div></div></section>
<section id="export"><div class="wrap"><h2>온톨로지·서지 꾸러미 내려받기</h2>
<p class="muted">지식 색인을 출처와 함께 파일로 내려받습니다. 서지 관리는 BibTeX·RIS, 온톨로지 편집은 Turtle, 그래프 도구는 CSV, 여러 페이지 합치기는 kg.json입니다.</p><div id="export-mount"></div></div></section>
<script type="application/json" id="kg-raw">{J(raw)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(REFS)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
"""


REFS_DL = ["haru_anime_base.png", "sia_anime_base.png", "moa_anime_base.png", "haru_sheet.png", "sia_sheet.png", "moa_sheet.png", "doctor_sheet.png", "teacher_sheet.png"]
def resbox(t):
    return f'<p style="background:#fff7ec;border-left:4px solid var(--orange);padding:8px 12px;border-radius:6px">{E(t)}</p>' if t else ""

def make_section(P):
    tasks = MAKE.get(P["no"])
    if not tasks:
        return ""
    refs = " · ".join(f'<a href="assets/refs/{f}" download>{f.replace(".png", "")}</a>' for f in REFS_DL)
    out = f"""<section class="room" id="make"><div class="wrap"><div class="roomno">{P['no']}부 · 직접 만들기</div><h2>그림 AI로 직접 만들어 보기</h2>
<div class="box"><p>이 부에서 배운 원리를 그림 AI(이 편의 그림은 GPT 이미지로 만들었고, 제미나이 등 다른 도구에도 같은 문장을 쓸 수 있습니다)로 직접 확인합니다. <b>A</b>는 이 페이지 그림을 만드는 감정 지시문 여섯 줄, <b>B</b>는 원리를 하나 빼거나 바꾼 비교 문장입니다.</p>
<ol style="margin:6px 0 0;padding-left:20px"><li>새 대화를 열고 '첨부'에 적힌 배우의 참고 그림(얼굴·전신)을 올립니다.</li><li>A를 붙여 넣어 만들고, 확인표로 결과를 점검합니다.</li><li>B는 <b>같은 대화</b>에서 A 결과에 이어 붙입니다(마지막 줄 'Same image. Change only'). 차이가 약하면 새 대화에서 B 전체를 넣어 처음부터 만듭니다.</li><li>결과는 매번 다릅니다. 확인표가 맞으면 성공입니다.</li></ol>
<p class="hint" style="margin-top:8px">참고 그림 내려받기: {refs}</p></div>"""
    for i, t in enumerate(tasks, 1):
        A, alt = PROMPTS[t["key"]]["prompt"], PROMPTS[t["key"]]["alt"]
        B, balt = PROMPTS[t["b_key"]]["prompt"], PROMPTS[t["b_key"]]["alt"]
        chk = "".join(f'<li>{E(c)}' + (f' <a href="{l}">원리 보기</a>' if l else "") + "</li>" for c, l in t["check"])
        out += f"""<div class="failcard" id="make{i}"><h3>실습 {i} · {E(t['title'])}</h3><p>{E(t['goal'])}</p>
<div class="pair"><div class="promptbox"><b>A — 감정 지시문 여섯 줄</b><p class="hint">첨부: {E(ATTACH(t['key']))}</p><pre>{E(A)}</pre><button type="button" class="btn copy">복사하기</button></div>
<div>{art(t['key'], alt, "2/3", "A 결과 — GPT 이미지로 만든 그림", cls="tall")}</div></div>
<div class="pair"><div class="promptbox"><b>{E(t['b_title'])}</b><p class="hint">같은 대화에서 A 결과에 이어서</p><pre>{E(B)}</pre><button type="button" class="btn copy">복사하기</button></div><div>{art(t['b_key'], balt, "2/3", "B 결과", cls="tall")}</div></div>
<h4>결과에서 확인할 것</h4><ol>{chk}</ol>{resbox(MAKE_RES.get(t['key']))}</div>"""
    if not any(t['key'] in MAKE_RES for t in tasks):
        out += resbox("실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 실습마다 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 적습니다.")
    return out + "</div></section>"

def conv_section(P):
    cs = CONV_BY_PART.get(P["no"])
    if not cs:
        return ""
    cards = ""
    for c in cs:
        a1 = PROMPTS[c["k1"]]["alt"]
        f1 = art(c["k1"], a1, "3/4", f"컷1 · 참고 쪽 {c['n']} 배치 그대로").replace(' loading="lazy"', ' width="600" height="900" loading="lazy"')
        f2 = art(c["k2"], PROMPTS[c["k2"]]["alt"], "1/1", "컷2 · 표정 카드").replace(' loading="lazy"', ' width="900" height="900" loading="lazy"') if c["k2"] else ""
        cards += f'<div class="cvcard" id="cv{c["n"]:02d}"><h4>{E(c["item"])} <small class="muted">· {E(c["kind"])} · 참고 쪽 {c["n"]}</small></h4><div class="pair2">{f1}<div>{f2}</div></div></div>'
    who = {1: "하루", 2: "모아", 3: "박사", 4: "시아", 5: "작화선생", 6: "다섯 배우(돌아가며)", 7: "모아·박사·하루·시아"}[P["no"]]
    return f"""<section class="room" id="conv"><div class="wrap"><div class="roomno">{P['no']}부 · 컨버팅 갤러리</div><h2>작법서 쪽을 우리 배우로 — {len(cs)}쪽 컨버팅</h2>
<div class="box"><p>참고한 표정 작법서의 {CAT_KO[cs[0]['cat']] if P['no'] != 7 else '몸 쓰기(TECHNIQUE)'} 쪽 {len(cs)}장을 배우 <b>{who}</b>(으)로 다시 그렸습니다. <b>컷1</b>은 쪽의 배치·머리 각도(정면·비스듬·옆·아래에서·위에서)·표정을 그대로 두고 인물만 바꾼 그림, <b>컷2</b>는 그 쪽의 가장 큰 얼굴을 표정 카드 한 장으로 옮긴 그림입니다. 아이디어 모음 쪽은 다섯 배우가 나눠 맡습니다.</p>
<p class="hint">원래 쪽의 그림·글·도식은 싣지 않습니다. 글자·화살표·설명은 모두 지우고, 어린 인물과 학교 옷은 성인 배우와 연구실 옷으로 바꿨습니다. 그림은 GPT 이미지로 만들었고, 요청과 다르게 나온 카드는 설명에 그대로 적었습니다.</p></div>
<div class="cvgrid">{cards}</div></div></section>"""

FLOW = [
 (1, "기쁨", "기쁨을 늘 같은 웃는 얼굴로 그린다", "눈 감김·입 벌림·소리·상황·흐름"),
 (2, "놀람", "눈만 키우면 놀람의 종류가 갈리지 않는다", "흰자 몫·동요·쇼크·다음 감정"),
 (3, "분노", "V자 눈썹 하나로는 짜증부터 격노까지 나뉘지 않는다", "분노 점수·짜증·얼굴 밖·성격"),
 (4, "슬픔", "눈물만 그리면 풀죽음과 쓸쓸함이 사라진다", "八자·시선·울음 점수·참는 슬픔"),
 (5, "싫음", "싫음이 분노와 섞인다", "물러남·곤란·혐오·증오"),
 (6, "두려움", "두려움이 놀람과 같고, 여럿이면 모두 같은 얼굴", "입의 방향·겁·초조·배우 배율"),
 (7, "얼굴 밖 연기", "얼굴 안에서만 키우면 끝에서 무너진다", "카메라·머리카락·손·몸"),
 (8, "제미나이 감정 시트", "낱말 하나로는 제미나이가 크기와 결을 마음대로 정한다", "여섯 줄·숫자 세기·한 장씩·B01~B26"),
 (9, "실패 사례 실험실", "지시문을 써도 표정은 틀릴 수 있다", "진단 순서·실패 8종·어려 보이는 쏠림"),
 (10, "실전 연습장", "배운 것을 한 화면에서 함께 다뤄 본다", "감정 지도대·표정 감별대·지시문 공방·진단 데스크·빈 감정 시트 27장"),
]
R6 = lambda name, lab, mn, mx, st, v: f'<label>{lab} <input type="range" name="{name}" min="{mn}" max="{mx}" step="{st}" value="{v}"></label>'
def flow_strip(cur=None, pre=""):
    files = {P["no"]: P["file"] for P in PARTS}
    files[10] = "practice/index.html"
    cells = []
    for n, t, _, _ in FLOW:
        mark = ' style="border-color:var(--orange);background:var(--orange-soft)"' if n == cur else ""
        cells.append(f'<a href="{pre}{files[n]}"{mark}><b>{n}부</b>{E(t)}</a>')
    return '<div class="flowgrid" style="grid-template-columns:repeat(auto-fit,minmax(110px,1fr));margin-top:16px">' + "".join(cells) + "</div>"

def build_part(P):
    t = f"{SERIES} {P['no']}부 — {P['title']}"
    s = head(t, P["desc"], P["og"], P["file"])
    navl = [(f"#{x['id']}", f"{k+1}단계") for k, x in enumerate(P["steps"])]
    if P.get("fails"): navl += [("#fails", "실패 8종")]
    if CONV_BY_PART.get(P["no"]): navl += [("#conv", "컨버팅")]
    if MAKE.get(P["no"]): navl += [("#make", "직접 만들기")]
    navl += [("#judge", "채점"), ("#sum", "정리"), (P["next"][0], "다음 →")]
    s += nav(navl)
    s += cover(P["cover_key"], P["cover_cap"], P["cover_cast"])
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">{E(P['kicker'])}</span><h1>{E(P['title'])}</h1><p class="lead">{E(P['lead'])}</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three(*P['three'], ABBR)}</div></section>
<section><div class="wrap"><h2>오늘의 과제</h2>{talk(P['intro'])}{flow_strip(P['no'])}</div></section>
"""
    for k, st in enumerate(P["steps"]):
        s += step(P, k + 1, st)
    if P.get("fails"):
        s += f'<section class="room" id="fails"><div class="wrap"><div class="roomno">{P["no"]}부 · 2단계</div><h2>기본 표정 실패 8종 진단</h2><p class="muted">요청한 표정과 실패한 그림을 나란히 보고, 처음 걸리는 점검 줄을 고른 뒤 연결된 원리와 고치는 지시문 한 줄을 확인합니다. 오른쪽은 고치는 줄을 넣어 다시 만든 그림입니다.</p>'
        s += "".join(failcard(f) for f in P["fails"])
        d = P["drift"]
        s += f'<div class="failcard" id="drift"><h3>{E(d["title"])}</h3>' + "".join(f"<p>{E(x)}</p>" for x in d["body"]) + f'<div class="panel"><div class="ph"><b>실험 {P["no"]}-3</b><small>{E(d["panel"]["note"])}</small></div><div data-panel="gen" data-spec="{E(json.dumps(d["panel"]["spec"], ensure_ascii=False))}"></div><div class="ctrl">{d["panel"]["ctrl"]}</div><div class="readout" aria-live="polite"></div></div><p><span class="chip">연결된 원리</span><a href="02_surprise.html#s1">2부 1단계 흰자 몫</a> · <a href="06_fear.html#s2">6부 2단계 겁</a> · <a href="08_gemini_sheet.html#s1">8부 1단계 여섯 줄</a></p></div></div></section>'
    s += conv_section(P)
    s += make_section(P)
    s += judge(P["judge"]) + summary(P) + outro(P)
    s += kg_block(P["file"].replace(".html", ""), [P["file"]])
    s += footer()
    open(os.path.join(ROOT, P["file"]), "w").write(s)

def build_index():
    t = f"{SERIES} — 기본 표정 26과 감정 지도"
    d = "기쁨·놀람·분노·슬픔·싫음·두려움 여섯 계열 26가지 기본 표정을 다섯 배우가 연기하고, 주판봇과 초파리가 감정을 지도하고, X1·X2·X3이 얼굴 위·얼굴 아래와 기호·몸과 각도를 돕습니다. 얼굴 밖 연기와 제미나이 감정 지시문 여섯 줄, 작법서 79쪽 컨버팅까지."
    s = head(t, d, "og_index.jpg", "index.html")
    s += nav([("#howto", "읽는 법"), ("#grid", "감정 지도"), ("#parts", "편 목록"), ("#map", "전체 흐름"), ("#cast", "등장인물"), ("#source", "원리와 출처")])
    s += cover("cover_index", "연구실 감정 무대 · 다섯 배우와 감정 지도 주판봇·초파리, 도우미 X1·X2·X3", [("haru", "e01"), ("moa", "e04"), ("doctor", "e20"), ("sia", "e13"), ("teacher", "e24"), ("fruitfly", "e09")])
    cards = [("haru","e01","1관 · 1부 · 배우 하루","기쁨","눈 감김·입 벌림의 다섯 단계, 미소와 웃음, 상황, 세 컷 흐름."),
             ("moa","e04","1관 · 2부 · 배우 모아","놀람","흰자 몫, 동요, 쇼크, 놀람 다음의 감정."),
             ("doctor","e20","1관 · 3부 · 배우 박사","분노","분노 점수, 짜증, 얼굴 밖으로 번지는 격노, 화내는 법."),
             ("sia","e13","2관 · 4부 · 배우 시아","슬픔","八자 기울기, 풀죽음과 쓸쓸함, 울음 점수, 참는 슬픔."),
             ("teacher","e24","2관 · 5부 · 배우 작화선생","싫음","물러남, 곤란, 혐오의 비대칭, 증오."),
             ("haru","e15","2관 · 6부 · 배우 다섯 명","두려움","입의 방향, 겁, 초조, 배우 배율."),
             ("x3","e16","3관 · 7부 · 도우미 X3","얼굴 밖 연기","카메라 높이, 머리카락, 손, 몸 전체."),
             ("fruitfly","e09","3관 · 8부 · 배우 모두","제미나이 감정 시트","여섯 줄 지시문, 숫자 세기, 한 장씩, 표정 라이브러리 B01~B26."),
             ("jupanbot","e20","3관 · 9부 · 의도적 실패 8종","실패 사례 실험실","계열 → 세기 → 얼굴 위 → 얼굴 아래 → 몸·고정값, 어려 보이는 쏠림."),
             ("moa","e19","10부 · 마지막 장","실전 연습장","감정 지도대·표정 감별대·지시문 공방·진단 데스크, 빈 감정 시트 27장.")]
    files = [P["file"] for P in PARTS] + ["practice/index.html"]
    cardh = "".join(f'<a class="card" href="{files[i]}">{face(k, e)}<span class="n">{E(n)}</span><h3>{E(h)}</h3><p>{E(p)}</p></a>' for i, (k, e, n, h, p) in enumerate(cards))
    ncv = sum(len(v) for v in CONV_BY_PART.values())
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">연구실 특별편 · 그리기와 렌더링 · 열일곱 번째 편</span>
<h1>구조 먼저 그리기 연구실 17<br>감정 지도 편 — 배우가 연기하고, 감독이 지도하고, 도우미가 맞춘다</h1>
<p class="lead">13편에서 같은 작법서의 장면 표정과 풍부한 표정을 다뤘다면, 이번에는 그 바탕인 <b>기본 표정 26가지</b>입니다. 기쁨·놀람·분노·슬픔·싫음·두려움 여섯 계열을 다섯 배우(하루·모아·박사·시아·작화선생)가 연기하고, <b>주판봇과 초파리</b>가 감정을 지도하고, <b>X1·X2·X3</b>이 얼굴 위·얼굴 아래와 기호·몸과 각도를 맞춥니다. 그림은 <b>GPT 이미지</b>로 만들었고, 참고한 작법서의 쪽 {ncv}장을 모두 우리 배우로 <b>컨버팅</b>합니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section><div class="wrap">{three("기본 표정 26가지를 크기(세기)·결·까닭·흐름으로 나눠 연기를 지도하고, 얼굴 밖(카메라·머리카락·손·몸)으로 감정을 키우고, 제미나이에게 감정 지시문 여섯 줄로 건네는 방법을 배웁니다.", "기본 표정은 모든 표정의 바탕입니다. 크기와 결을 나누지 못하면 미소와 웃음, 놀람과 두려움, 싫음과 분노가 한 얼굴이 되고, 여러 캐릭터가 같은 얼굴로 연기합니다.", "캐릭터 표정 시트와 표정 라이브러리, 웹툰·애니메이션의 반응 컷, 제미나이 등 그림 AI에게 표정을 요청하는 문장에 씁니다.", ABBR)}</div></section>
<section id="howto"><div class="wrap"><h2>읽는 순서와 시간</h2><div class="box"><ul style="margin:0;padding-left:20px">
<li><b>처음부터 차례로</b>(권장): 부마다 실험을 눌러 보며 25~35분, 전체 5시간 안팎입니다. 1관(1~3부) → 2관(4~6부) → 3관(7~9부) → 10부 실전 연습장.</li>
<li><b>앞 편을 안 봤다면</b>: 바로 읽어도 됩니다. 낱말은 다시 설명합니다. 세기 엔진은 <a href="{EMO_SITE}">08 감정 세기 편</a>, 장면 표정은 <a href="{SCENE_SITE}">13 장면·풍부한 표정 편</a>, 카메라 각도는 <a href="{CAM_SITE}">15 카메라 앵글 편</a>, 빛·확산 모델 기초는 <a href="{FIRST_SITE}">구조 먼저 보는 캐릭터 그리기 연구실</a>에 있습니다.</li>
<li><b>제미나이 그림이 급하다면</b>: 8부(여섯 줄) → 9부(진단) → 10부 공방, 막히는 표정은 1~6부의 해당 단계로 되짚어 보세요.</li>
<li>1~7부 끝에는 <b>컨버팅 갤러리</b>(작법서 쪽을 우리 배우로 다시 그린 그림)가, 1~8부에는 <b>그림 AI로 직접 만들어 보기</b> 두 개가 있습니다. </li>
<li>각 부 끝의 <b>채점</b>은 도우미 셋이 맡은 곳(얼굴 위·얼굴 아래와 기호·몸과 각도)을 매긴 이야기 속 예시 점수입니다.</li></ul></div></div></section>
<section id="grid"><div class="wrap"><h2>감정 지도 — 기본 표정 여섯 계열 26가지</h2>
<p class="muted">실험 얼굴 하나에 눈썹·눈·입과 기호만 바꿔 그린 26가지 표정입니다. 얼굴을 누르면 이름과 배우는 부가 나옵니다.</p>
<p class="hint">표정의 이름과 나눔은 그림 연습을 위한 이 편의 약속입니다. 실제 사람의 감정을 판정하는 기준이 아닙니다.</p>
<div class="panel"><div class="ph"><b>감정 지도</b><small>여섯 계열 26가지 · 얼굴을 눌러 보세요</small></div><div data-panel="p0_map"></div><div class="ctrl"></div><div class="readout" aria-live="polite"></div></div></div></section>
<section id="parts"><div class="wrap"><h2>편 목록</h2>
<p class="muted">배우는 하루(1부)·모아(2부)·박사(3부)·시아(4부)·작화선생(5부)·다섯 명 모두(6~8부), 감정 지도는 주판봇과 초파리, 도우미는 X1·X2·X3, 해설은 박사입니다.</p>
<div class="cards">{cardh}</div></div></section>
<section id="map"><div class="wrap"><h2>전체 흐름 — 1부부터 10부까지 이어지는 순서</h2>{flow_strip()}
<div class="tbl" style="margin-top:16px"><table><thead><tr><th>부</th><th>제목</th><th>이 부를 배우는 까닭</th><th>핵심</th></tr></thead><tbody>
{''.join(f"<tr><td>{n}</td><td>{E(t)}</td><td>{E(a)}</td><td>{E(b)}</td></tr>" for n, t, a, b in FLOW)}</tbody></table></div>
<h3 style="margin-top:22px">한눈에 보는 여섯 계열의 열쇠 (예시)</h3>
<div class="tbl"><table><thead><tr><th>계열</th><th>표정</th><th>크기를 정하는 곳</th><th>이웃과 가르는 열쇠</th><th>배우는 곳</th></tr></thead><tbody>
<tr><td>기쁨</td><td>미소·기쁨·즐거움·웃음·크게 웃음</td><td>눈 감김 + 입 벌림</td><td>소리(미소/웃음), 상황의 시선·손</td><td><a href="01_joy.html">1부</a></td></tr>
<tr><td>놀람</td><td>놀람·깜짝 놀람·동요·쇼크</td><td>흰자 몫</td><td>흔들림과 땀(동요), 하이라이트 0(쇼크)</td><td><a href="02_surprise.html">2부</a></td></tr>
<tr><td>분노</td><td>분노·짜증·화·격노</td><td>눈썹·미간·입의 분노 점수</td><td>한쪽만(짜증), 얼굴 밖(격노), 성격</td><td><a href="03_anger.html">3부</a></td></tr>
<tr><td>슬픔</td><td>슬픔·풀죽음·쓸쓸함·울음·통곡</td><td>八자 기울기, 울음 점수</td><td>시선(아래/먼 곳), 참기·한 줄기</td><td><a href="04_sad.html">4부</a></td></tr>
<tr><td>싫음</td><td>싫음·곤란·혐오·증오</td><td>물러나는 거리</td><td>엇갈림(곤란), 비대칭·코 주름(혐오), 그늘(증오)</td><td><a href="05_dislike.html">5부</a></td></tr>
<tr><td>두려움</td><td>두려움·겁·초조·공포</td><td>입의 방향, 배우 배율</td><td>웅크림(겁), 땀 셋과 시간(초조)</td><td><a href="06_fear.html">6부</a></td></tr>
</tbody></table></div></div></section>
<section id="cast"><div class="wrap"><h2>등장인물</h2><div class="cast-grid">{''.join(f'<div class="who">{face(k, "e01" if k in ("haru","sia","moa","teacher") else "e13")}<b>{E(CH[k][0])}</b><span>{E(CH[k][1])}</span></div>' for k in ["doctor","haru","sia","moa","teacher","jupanbot","fruitfly","x1","x2","x3"])}</div>
<p class="hint" style="margin-top:10px">하루·시아·모아는 20대 초반, 작화선생은 20대 후반, 박사는 성인 남성입니다. 실험 얼굴과 그림 속 인물도 모두 성인입니다.</p></div></section>
<section id="source"><div class="wrap"><h2>원리와 출처</h2>
<p>『デジタルイラストの「表情」描き方事典』(NextCreator編集部, SBクリエイティブ, 2017)의 Part 1 「基本の表情」을 참고해 원리를 정리했습니다. 여섯 계열의 기본 쪽(정면 크게 + 여러 각도, 데포르메, 표정의 흐름), 상황별 쪽, 바리에이션, TECHNIQUE(머리카락·어깨·몸의 부품·손), COLUMN(미소와 웃음, 성격과 표정, 놀람에서 분노로, 처진 눈의 분노, 무기력)의 원리만 가져와 연구실 배우와 직접 움직이는 실험으로 새로 만들었습니다. 책의 그림·문장·도식·구성은 옮기지 않았습니다.</p>
<p>참고 쪽 {ncv}장(표지와 표제지 2장 제외)은 배치·머리 각도·표정만 가져와 연구실 배우로 새로 그리는 컨버팅 요청으로 만들었습니다. 컨버팅 그림에는 원래 쪽의 글자·화살표·인물을 남기지 않고, 어린 인물과 학교 옷은 성인 배우와 연구실 옷차림으로 바꿉니다. 참고 쪽 그림은 사이트와 저장소에 싣지 않습니다.</p>
<p>기쁨 단계 점수·흰자 몫·분노 점수·八자 기울기·울음 점수·비대칭·배우 배율·몸 부위 수·세기 식은 이 편이 원리를 보이려고 만든 예시 모형입니다.</p>
<p>그림은 모두 {len(PROMPTS)}장(표지 11장은 16비트 RPG 픽셀풍, 본문·직접 만들기·실패·컨버팅 그림은 애니풍)을 GPT 이미지로 만들어 실었습니다. 제미나이(Nano Banana Pro)로 먼저 시험했지만 픽셀 표지와 캐릭터 고정값이 기준에 못 미쳐 모두 GPT 그림으로 바꿨습니다. 요청과 다르게 나온 그림은 설명과 '실제 결과'에 그대로 적었습니다. 컨버팅 그림 152장(쪽 배치 79 + 표정 카드 73)은 연구실 표정 저장소의 <a href="{CHARSITE}gallery_import.html">갤러리 가져오기</a>에도 GX-E070~GX-E221로 더했습니다.</p></div></section>
"""
    s += kg_block("index", [P["file"] for P in PARTS] + ["practice/index.html", "practice/sheet.html"])
    s += footer()
    open(os.path.join(ROOT, "index.html"), "w").write(s)

def build_practice():
    pre = "../"
    t = f"{SERIES} 10부 — 실전 연습장"
    d = "감정 지도대(목표 표정 맞추기), 표정 감별대(얼굴 보고 26가지 맞히기), 감정 지시문 공방(제미나이 여섯 줄), 진단 데스크(실패 원인 맞히기) 네 곳을 직접 운영하며 1~9부를 함께 연습합니다. 인쇄용 빈 감정 시트 27장도 있습니다."
    s = head(t, d, "og_10.jpg", "practice/index.html", pre)
    s += nav([("#assemble", "감정 지도대"), ("#guess", "표정 감별대"), ("#workshop", "지시문 공방"), ("#desk", "진단 데스크"), ("#wrap", "마무리"), ("sheet.html", "빈 감정 시트")], pre)
    s += cover("cover_10", "연구실 연습 무대 · 실전 연습장", [("moa", "e19"), ("doctor", "e16"), ("fruitfly", "e09"), ("jupanbot", "e16")], pre)
    s += f"""<header class="hero"><div class="wrap"><span class="kicker">10부 · 마지막 장</span><h1>실전 연습장</h1>
<p class="lead">네 곳의 작업대를 직접 운영합니다. <span style="color:var(--green)">초록 조작판</span>은 주어진 목표, <span style="color:var(--blue)">파랑 조작판</span>은 내 결정입니다. 미션은 직접 조작해야 판정됩니다. 다 하고 나면 <a href="sheet.html">빈 감정 시트 27장</a>에 내 캐릭터의 기본 표정을 정리해 보세요.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="practice"><div class="wrap">
<div class="tabs" role="tablist"><button type="button" data-t="assemble">감정 지도대</button><button type="button" data-t="guess">표정 감별대</button><button type="button" data-t="workshop">지시문 공방</button><button type="button" data-t="desk">진단 데스크</button></div>
"""
    def sc(id_, title, situ, env, me, missions, back, extra_g1=""):
        ms = "".join(f"<li>{E(m)}</li>" for m in missions)
        bk = " · ".join(f'<a href="{pre}{h}">{E(t)}</a>' for h, t in back)
        return f"""<div class="scene" id="{id_}"><h2>{E(title)}</h2><div class="box"><b>상황</b> — {E(situ)}</div>
<div class="panel"><div class="ph"><b>조작판</b><small>초록 = 목표 · 파랑 = 내 결정</small></div>
<div class="ctrl ctl-env">{env}</div><div class="ctrl ctl-me">{me}</div>
<div class="board" aria-live="polite"></div>
<div class="pair"><div class="g1">{extra_g1}</div><div class="g2"></div></div>
<div class="talk"></div>
<h4>미션</h4><ol class="missions">{ms}</ol></div>
<p class="muted">배운 곳 다시 보기: {bk}</p></div>
"""
    s += sc("assemble", "감정 지도대 — 배우의 얼굴을 목표 표정으로 지도하기", "목표 표정과 배우가 주어집니다. 눈썹·눈·시선·입을 움직이고 기호를 알맞게 켜서, 도우미가 목표 표정으로 읽게 만듭니다. 왼쪽은 내가 지도한 얼굴, 오른쪽은 목표 견본입니다.",
            '<label>목표 <select name="target"><option value="irrit" selected>짜증(박사)</option><option value="wail">통곡(시아)</option><option value="shock">쇼크(모아)</option><option value="loathe">혐오(작화선생)</option></select></label>',
            R6("bIn", "눈썹 머리(− 내림 · + 올림)", -1, 1, 0.05, 0) + R6("bGap", "미간 모으기", 0, 1, 0.05, 0) + R6("open", "눈 뜬 정도", 0.05, 1.35, 0.05, 1) + R6("gx", "시선 옆으로", 0, 1, 0.05, 0) + R6("mC", "입꼬리", -1, 1, 0.05, 0) + R6("mO", "입 벌림", 0, 1, 0.05, 0)
            + "".join(f'<label><input type="checkbox" name="{k}"> {t}</label>' for k, t in [("teeth", "이 보임"), ("tear", "눈물"), ("tear2", "눈물 많이"), ("sweat", "땀"), ("pale", "창백"), ("gloom", "그늘"), ("hl0", "하이라이트 없음"), ("vein", "핏대"), ("shake", "떨림"), ("noseWr", "코 주름"), ("asym", "한쪽 입꼬리만")]),
            ["짜증 맞추기 — 한쪽만, 시선은 옆, 입은 닫고", "통곡 맞추기 — 八자, 질끈 감은 눈, 크게 연 입, 많은 눈물", "목표 네 가지를 모두 한 번씩 맞추기"],
            [("03_anger.html#s2", "3부 2단계 짜증"), ("04_sad.html#s3", "4부 3단계 울음 점수"), ("02_surprise.html#s3", "2부 3단계 쇼크"), ("05_dislike.html#s3", "5부 3단계 혐오")])
    s += sc("guess", "표정 감별대 — 얼굴을 보고 26가지 가운데 맞히기", "실험 얼굴이 무작위로 나옵니다. 기본 표정 26가지 가운데 하나를 고르세요. 계열 → 세기 → 눈썹·눈 → 입·기호 순서로 봅니다.",
            '<span class="hint">환경: 얼굴은 기본 표정 26가지 가운데 무작위로 나옵니다.</span>',
            '<div class="gopts" style="width:100%"></div>',
            ["3개 연속 맞히기", "밝은 계열(기쁨·놀람)을 다섯 가지 이상 맞히기", "어두운 계열(분노·슬픔·싫음·두려움)을 다섯 가지 이상 맞히기"],
            [("index.html#grid", "목차 감정 지도"), ("09_failure_lab.html#s1", "9부 진단 순서")])
    s += sc("workshop", "감정 지시문 공방 — 여섯 줄 조립", "요청 상황에 맞춰 제미나이에게 건넬 지시문을 조립합니다. 일곱 조각(감정·세기·눈썹과 눈·입과 기호·몸과 각도·인물·구도)을 채우고, 서로 부딪히는 조각을 빼고, 상황에 꼭 필요한 조각을 넣습니다. 배우는 시아입니다.",
            '<label>요청 상황 <select name="job"><option value="key">새 표정 한 장</option><option value="edit">얼굴만 바꾸기</option><option value="lib">표정 라이브러리 카드</option></select></label>',
            '<div class="ow" style="width:100%"></div>',
            ["점검표 7 / 7을 충돌 경고 없이 채우기", "'미소' 지시문 — 세기 2, 편안한 눈썹, 닫힌 입", "'짜증' 지시문 — 세기 5, 한쪽 눈썹, 한쪽 입꼬리와 핏대 하나"],
            [("08_gemini_sheet.html#s1", "8부 1단계 여섯 줄"), ("08_gemini_sheet.html#s2", "8부 2단계 숫자 세기"), ("08_gemini_sheet.html#s4", "8부 4단계 라이브러리")],
            '<div class="promptbox"><b>조립된 감정 지시문</b><pre aria-live="polite"></pre><button type="button" class="btn copy">복사하기</button></div>')
    s += sc("desk", "진단 데스크 — 원인 맞히기", "제미나이 실패작의 증상이 하나씩 들어옵니다. 원인을 고르세요. 순서: ① 계열 → ② 세기 → ③ 얼굴 위 → ④ 얼굴 아래·기호 → ⑤ 몸·각도·고정값.",
            '<span class="hint">환경: 증상은 무작위로 들어옵니다.</span>',
            '<div style="width:100%"><p class="sym" style="font-weight:600"></p><div class="opts deskopts"></div></div>',
            ["3개 연속 정답", "8종 원인을 모두 한 번 이상 맞히기", "틀리지 않고 5개 맞히기"],
            [("09_failure_lab.html#s1", "9부 진단 순서"), ("09_failure_lab.html#fails", "9부 실패 8종")])
    s += f"""</div></section>
<section id="wrap"><div class="wrap"><h2>마무리 — 네 작업대를 하나로 묶으면</h2>
<div class="box"><p>감정 지도대에서 움직인 눈썹·입·기호는 표정 감별대에서 '왜 그 표정으로 읽히는지'로 되돌아옵니다. 감별대에서 본 계열과 크기는 공방의 '감정'과 '세기' 줄이 됩니다. 진단 데스크에서 틀린 원인은 대부분 공방의 한 줄이 약했던 것입니다.</p>
<p><b>실제 그림으로 이어 가기</b> — ① <a href="sheet.html">빈 감정 시트 27장</a>에 내 캐릭터의 배율과 기본 표정 메모를 적습니다. ② 지시문 공방에서 장마다 여섯 줄을 조립해 제미나이에 넣습니다. ③ 기준 무표정을 먼저 확정하고, 나머지는 그 그림을 첨부해 한 장씩 만듭니다(8부 3단계). ④ 각 부의 '결과에서 확인할 것'과 9부 점검표로 검수합니다.</p>
<p class="hint">주의할 점: 이 연습장의 기준값(부품 값의 허용 범위, 판정 방식)은 원리를 보이기 위한 예시입니다. 실제 사람의 표정과 도구마다 다릅니다.</p></div>
<div class="next"><a href="{pre}09_failure_lab.html">← 9부 실패 사례 실험실</a><a href="sheet.html">빈 감정 시트 27장 →</a></div></div></section>
"""
    s += kg_block("practice_index", ["practice/index.html"])
    s += footer(pre)
    open(os.path.join(ROOT, "practice", "index.html"), "w").write(s)

def build_sheet():
    pre = "../"
    t = f"{SERIES} — 빈 감정 시트 27장(인쇄용)"
    d = "한 캐릭터의 기준 무표정과 기본 표정 26가지(여섯 계열), 세기·눈썹과 눈·입과 기호·몸과 각도 메모와 배우 배율을 적는 인쇄용 빈 시트. 견본 표정으로 채워 볼 수도 있습니다."
    s = head(t, d, "og_10.jpg", "practice/sheet.html", pre)
    s += nav([("index.html", "실전 연습장"), (pre + "08_gemini_sheet.html#s4", "8부 표정 라이브러리")], pre)
    s += f"""<header class="hero noprint"><div class="wrap"><span class="kicker">10부 · 부록</span><h1>빈 감정 시트 27장</h1>
<p class="lead">기준 무표정 한 장과 기본 표정 26가지를 적는 시트입니다. 얼굴 자리에는 같은 캐릭터의 표정을 그리고, 아래에 세기·눈썹과 눈·입과 기호·몸과 각도를 짧게 적습니다. 위쪽에는 캐릭터의 배율(감정이 얼굴에 드러나는 크기)과 성격 한 줄을 적습니다. 가로 A4로 인쇄됩니다.</p>
<p class="byline">글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER}</p></div></header>
<section id="tpl"><div class="wrap">
<div class="tbtns"><button type="button" class="btn on" data-mode="blank">빈 시트</button><button type="button" class="btn" data-mode="sample">견본 표정으로 채우기</button><button type="button" class="btn" data-print>인쇄하기</button></div>
<div class="thead"><div><b>캐릭터</b><span data-sample="시아(20대 인턴)"></span></div><div><b>고정값</b><span data-sample="흑발 · 머리 장식 없음 · 회색 눈"></span></div><div><b>배율·성격</b><span data-sample="0.7 · 감정이 작게 드러남, 눈으로 말함"></span></div><div><b>날짜</b><span data-sample="{DATE}"></span></div></div>
<div class="tsheet"></div>
<p class="hint noprint" style="margin-top:12px">적는 요령 — 세기: 10점 만점 · 눈썹과 눈: 八자·미간·시선 · 입과 기호: 개수까지(땀 셋, 핏대 하나) · 몸과 각도: 손·고개·카메라. 다 적었으면 <a href="index.html#workshop">지시문 공방</a>에서 장마다 여섯 줄을 조립해 보세요.</p>
</div></section>
"""
    s += f"""<footer class="noprint"><div class="wrap"><p>글 · 안상선 ((주)M-Robo 대표) · <a href="{AUTHOR_URL}">저자 소개</a> · {DATE} · {VER} · 시트는 자유롭게 인쇄해 쓰셔도 됩니다. 캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.</p>
<p>{" · ".join(f'<a href="{pre}{h}">{E(tt)}</a>' for h, tt in FOOT_LINKS)} · <a href="{REPO}">저장소</a></p></div></footer>
<script src="{pre}assets/panels.js"></script>
</body></html>
"""
    open(os.path.join(ROOT, "practice", "sheet.html"), "w").write(s)

if __name__ == "__main__":
    JS = ["js_base.js", "js_practice_util.js", "js_tools.js", "js_face.js", "js_face17.js", "js_panels.js", "js_practice.js", "js_tail.js"]
    os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
    open(os.path.join(ROOT, "assets", "panels.js"), "w").write("".join(open(os.path.join(ROOT, "build", f)).read() for f in JS))
    build_index()
    for P in PARTS:
        build_part(P)
    build_practice()
    build_sheet()
    import add_dolls; add_dolls.run()  # 인형으로 직접 돌려 보기
    print("built", len(PARTS) + 3, "pages")
