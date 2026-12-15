# -*- coding: utf-8 -*-
"""제미나이(Nano Banana) 그림 작업 꾸러미 — 17 감정 지도 편. python3 build/make_requests.py [--pack]
페이지의 A·B 프롬프트도 여기서 가져간다(이 파일이 원본).
그림 하나 = PROMPTS[키] = dict(page, part, alt, prompt, aspect, refs, group)
refs: "refs/파일" = 꾸러미에 넣는 참고 그림, "out:키" = 앞에서 만든 그림(그 그림이 먼저 만들어진다)."""
import os, sys, json, shutil, zipfile, glob
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, P9
from content_make import MAKE_SPEC
from conv import CONV, CAT_KO
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARTS = [P1, P2, P3, P4, P5, P6, P7, P8, P9]
PAGE = {P["no"]: P["file"] for P in PARTS}
PAGE[0] = "index.html"; PAGE[10] = "practice/index.html"

RATE = ("All characters are adults (women in their twenties unless stated; the Drawing Teacher is a woman in her late thirties; the Professor is an adult man) with adult faces and adult proportions of about 7 heads tall (horizontally longer eyes, a defined nose); never childlike.\n"
        "Broadcast-safe, general TV level: natural adult body shapes and fitted everyday clothing are fine, in any pose or camera angle; no nudity, no underwear or lingerie, no see-through clothing, nothing explicit.\n"
        "No school uniforms or school clothing.\n"
        "Not resembling any real person or famous character; no text, letters, numbers or logos in the image.")
ANI = "Art style: high-quality anime illustration, clean confident lineart, soft two-tone cel shading, gentle colors, natural adult proportions. Match the attached character reference images exactly (face shape, hair, colors, accessories)."
PIX = ("Art style (required): TRUE low-resolution 16-bit RPG pixel art, as if drawn on a 384x216 pixel grid and enlarged with nearest-neighbour scaling: every edge stair-stepped, no anti-aliasing, limited 32-colour palette, bold dark 1-pixel outline, flat 2–3 tone shading; NOT an anime illustration with pixelated edges, no smooth gradients, no painterly, vector or 3D look. Sprites about 5 heads tall with adult faces. "
       "Match the characters' colors and features in the attached references, drawn in this pixel style (the last attached image is a pixel-art style reference only). Bright daytime laboratory stage, clean white walls, light lavender, mint and pink accents.")
SAFE = "Composition: every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); no text anywhere."

CH = {
 "haru": "Haru (adult lab assistant in her twenties, long straight pink hair with navy streaks and EXACTLY ONE thick navy streak down the CENTER of the bangs, EXACTLY TWO round hair buns on top, small ahoge, big blue eyes)",
 "sia": "Sia (adult intern in her twenties, long straight jet-black hair, NO hair accessory, gray eyes, small silver earrings)",
 "moa": "Moa (adult intern in her twenties, long ash-beige wavy hair, EXACTLY ONE white frilled headband and ONE white ribbon over her LEFT ear (viewer's right side), amber eyes)",
 "teacher": "the Drawing Teacher (adult woman in her late thirties, mature calm face, short dark navy bob, a pencil tucked behind one ear)",
 "doctor": "the Professor (adult man, dark charcoal spiky hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses)",
 "fly": "the Fruit Fly researcher (tiny cartoon fruit fly, large red compound eyes, retro dark blue helmet with a yellow-white stripe, tiny white lab coat, translucent wings)",
 "bot": "AbaBot (boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, gray arms, small tank treads)",
 "x": "three stage helpers X1, X2, X3 (adult-proportioned dark navy silhouettes with white dot eyes: X1 with a pink ponytail bow, X2 with a beret and glowing teal round glasses, X3 in a cat-ear hood with yellow pompoms)",
}
OUT = {"haru": "a lavender hoodie under an open white lab coat, jeans", "sia": "a charcoal-black long-sleeved maid dress with a long white frilled apron",
       "moa": "a camel knit cardigan over a white blouse with a red bow, white frilled apron, dark skirt", "teacher": "a gray button-up shirt and dark slacks",
       "doctor": "a white lab coat over a black vest, white shirt and black tie"}
QL = {k: [f"refs/{k}_face.png", f"refs/{k}_full.png"] for k in ["haru", "sia", "moa", "teacher", "doctor"]}
REFX = {"fly": ["refs/fruitfly_sprites_6.png"], "bot": ["refs/jupanbot_ref.png"], "x": ["refs/x1_full.png", "refs/x2_full.png", "refs/x3_full.png"]}
NAME_KO = {"haru": "하루", "sia": "시아", "moa": "모아", "teacher": "작화선생", "doctor": "박사", "fly": "초파리", "bot": "주판봇", "x": "X1~X3"}

def who(k, outfit=True):
    return CH[k] + (f", wearing {OUT[k]}" if outfit and k in OUT else "")
def refs_for(chars, full=True):
    r = []
    for c in chars:
        if c in QL:
            r += QL[c] if (full and len(chars) <= 3) else QL[c][:1]
        else:
            r += REFX[c]
    return r[:10]
def att_ko(refs):
    return ", ".join(x.split("/")[-1].replace(".png", "") if x.startswith("refs/") else "앞 그림 " + x[4:] for x in refs)

PROMPTS = {}
def add(key, page, part, alt, prompt, aspect, refs, group):
    PROMPTS[key] = dict(page=page, part=part, alt=alt, prompt=prompt, aspect=aspect, refs=refs, group=group)
ATTACH = lambda k: att_ko(PROMPTS[k]["refs"])

# ---------------- 표지 11 (픽셀)
COV = [
 (0, "cover_index", "lab stage of emotions: the five actors (Haru, Sia, Moa, the Drawing Teacher, the Professor) each show a different emotion on a small theater stage inside the lab; AbaBot holds a megaphone and the Fruit Fly holds a script as emotion coaches; three silhouette helpers hold a camera, a mirror and a fan", ["haru", "sia", "moa", "teacher", "doctor", "bot", "fly", "x"]),
 (1, "cover_01", "Haru beams with joy at a successful experiment on the lab stage; AbaBot shouts through a megaphone, the Fruit Fly reads a script", ["haru", "bot", "fly"]),
 (2, "cover_02", "Moa jumps back, startled by a toy popping out of a jack-in-the-box that AbaBot holds; the Fruit Fly watches", ["moa", "bot", "fly"]),
 (3, "cover_03", "the Professor glares with brows lowered at AbaBot, who has knocked over lab equipment; the Fruit Fly hides behind a beaker", ["doctor", "bot", "fly"]),
 (4, "cover_04", "Sia stands by a rainy window holding a wilted potted plant, a single tear; the Fruit Fly offers a tiny handkerchief", ["sia", "fly", "bot"]),
 (5, "cover_05", "the Drawing Teacher leans back from a glowing green drink that AbaBot offers in a beaker, the Fruit Fly giggles", ["teacher", "bot", "fly"]),
 (6, "cover_06", "a blackout in the lab: Haru, Sia, Moa, the Drawing Teacher and the Professor huddle around one flashlight, each frightened in their own way; AbaBot makes a shadow puppet", ["haru", "sia", "moa", "teacher", "doctor", "bot"]),
 (7, "cover_07", "a filming stage: silhouette helpers hold a camera low, blow wind into hair with a fan and hand props to the actors Haru and the Professor", ["haru", "doctor", "x"]),
 (8, "cover_08", "an expression library: a studio wall covered with small blank expression cards of the five actors, the Fruit Fly points with a pointer, AbaBot sorts cards", ["fly", "bot", "haru", "sia", "teacher"]),
 (9, "cover_09", "a diagnosis desk: AbaBot sits sadly before eight failed portraits pinned to a board, the Fruit Fly holds a five-line checklist, three silhouette helpers stand in a row", ["bot", "fly", "x"]),
 (10, "cover_10", "a practice stage with four workbenches (mirror table, guessing board, prompt workshop, diagnosis desk); Moa, the Professor, the Fruit Fly and AbaBot practise together", ["moa", "doctor", "fly", "bot"]),
]
for no, key, scene, chars in COV:
    if "moa" in chars:
        scene += "; Moa's long maid skirt stays down below the knees, no skirt flip, legs not shown above the knee"
    lines = [f"Website top cover illustration, wide 16:9.", PIX, f"Scene: {scene}.", "Characters: " + "; ".join(who(c, False) for c in chars) + ".", SAFE, "No text, letters, numbers or logos anywhere in the image.", RATE]
    add(key, PAGE[no], f"{no}부 표지" if no else "목차 표지", f"픽셀 표지 — {key}", "\n".join(lines), "16:9", refs_for(chars, full=False)[:11] + ["refs/pixel_style_ref.png"], "1_cover_body")

# ---------------- 본문 그림 (단계마다)
for P in PARTS:
    for i, s in enumerate(P["steps"], 1):
        if not s.get("img"):
            continue
        key, alt, ar = s["img"]
        chars, layout, scene = s["img_en"]
        asp = "16:9" if ar == "16/9" else "2:3"
        lines = [f"Illustration, {'wide 16:9' if asp == '16:9' else 'vertical 2:3'}.", ANI, layout,
                 "Characters: " + "; ".join(who(c) for c in chars) + ".", scene,
                 "Background: plain white or a bright, simple lab backdrop, soft even light.", RATE]
        add(key, P["file"], f"{P['no']}부 {i}단계 본문", alt, "\n".join(lines), asp, refs_for(chars), "1_cover_body")

# ---------------- 직접 만들어 보기 A·B
for m in MAKE_SPEC:
    w = m["who"]
    emo, lv, up, low, body = m["lines"]
    six = (f"Emotion: {emo}.\nIntensity: {lv} (this is an instruction only; do not draw any numbers).\nBrows and eyes: {up}.\nMouth and symbols: {low}.\nBody and angle: {body}.\n"
           f"Character: {who(w)}; adult with adult proportions; attach her/his reference images.")
    base = "\n".join(["Illustration, vertical 2:3.", ANI, six, "Background: plain white, soft even light.", RATE])
    if m["b"] is None:
        add(m["key"], PAGE[m["no"]], f"{m['no']}부 직접 만들기 A", m["alt"], base, "2:3", QL[w], "2_make")
    else:
        add(m["key"], PAGE[m["no"]], f"{m['no']}부 직접 만들기 B", m["alt"], base + f"\nSame image. Change only: {m['b']}. Keep the same framing.", "2:3", [f"out:{m['a_key']}"] + QL[w], "2_make")

# ---------------- 실패와 고친 그림
for f in P9["fails"]:
    w = f["who"]
    for key, desc, alt, extra in [(f["key"], f["bad"], f["alt"], "This is an intentionally WRONG example for a teaching page."), (f["fix_key"], f["good"], f["fix_alt"], f["fix"])]:
        lines = ["Illustration, vertical 2:3.", ANI, "Layout: one upper-body portrait.", f"Character: {who(w)}.", f"Expression and scene: {desc}.", extra,
                 "Background: plain white, soft even light.", RATE]
        add(key, P9["file"], "9부 실패 사례", alt, "\n".join(lines), "2:3", QL[w], "3_fail")

# ---------------- 참고 쪽 컨버팅 (컷1 쪽 배치 그대로, 컷2 표정 카드)
ALL5 = ["haru", "sia", "moa", "teacher", "doctor"]
for c in CONV:
    page = PAGE[c["part"]]
    src = f"refs/pages/p{c['n']:02d}.jpg"
    if c["who"] == "all":
        cast = "the five lab actors — " + "; ".join(who(k) for k in ALL5) + " — share the heads: distribute the faces among them so that each actor appears at least once"
        rr = [src] + [QL[k][0] for k in ALL5]
        whok = "다섯 배우"
    else:
        cast = f"EVERY head and figure becomes {who(c['who'])}"
        rr = [src] + QL[c["who"]]
        whok = NAME_KO[c["who"]]
    p1 = "\n".join([
        "Illustration, vertical 3:4.", ANI,
        "The FIRST attached image is a page from a drawing-technique book, used ONLY as a guide for layout, head angles and facial expressions. The other attached images are the character references.",
        f"Redraw the whole page as a NEW illustration: keep the same arrangement, the same number of heads and figures, their sizes, head angles (front, three-quarter, side, seen from below, seen from above), poses and the same facial expression on each one, but {cast}.",
        f"The page shows: {c['desc']}.",
        "Remove ALL text, captions, labels, arrows, red guide lines, frames, icons, page numbers and page decoration; plain white background.",
        "Do not copy the original drawing, linework or the original people's faces, hairstyles or clothes; draw everything fresh in the style above. Any child, teenager or school uniform in the reference becomes the adult actor in her or his usual lab outfit.",
        RATE])
    add(c["k1"], page, f"{c['part']}부 컨버팅 · 참고 쪽 {c['n']}", f"{whok} — 참고 쪽 {c['n']}({CAT_KO[c['cat']]} · {c['item']})을 같은 배치로 다시 그린 표정 쪽", p1, "3:4", rr, f"4_conv_{c['part']}")
    if c["k2"]:
        p2 = "\n".join([
            "Illustration, square 1:1.", ANI,
            "The FIRST attached image is an expression sheet of this character. Take its LARGEST face and redraw it as ONE clean expression card.",
            f"Character: {who(c['who'])}.",
            f"Expression: exactly the same facial expression as that largest face ({c['item']}: {c['desc'].split(':')[0]}); bust from the chest up, front or three-quarter view, centered, plain white background, soft even light.",
            RATE])
        add(c["k2"], page, f"{c['part']}부 컨버팅 카드 · 참고 쪽 {c['n']}", f"{whok} — 참고 쪽 {c['n']}의 가장 큰 얼굴을 옮긴 표정 카드({CAT_KO[c['cat']]} · {c['item']})", p2, "1:1", [f"out:{c['k1']}"] + QL[c["who"]][:1], f"4_conv_{c['part']}")

GROUPS = [("1_표지와본문", ["1_cover_body"]), ("2_직접만들기", ["2_make"]), ("3_실패와고친그림", ["3_fail"]),
          ("4a_컨버팅_기쁨놀람", ["4_conv_1", "4_conv_2"]), ("4b_컨버팅_분노슬픔", ["4_conv_3", "4_conv_4"]), ("4c_컨버팅_싫음두려움몸", ["4_conv_5", "4_conv_6", "4_conv_7"])]
TITLE = "구조먼저그리기연구실_17_감정지도편"

def pack(out_dir, src_pages, char_refs, extra_refs, scripts):
    """그룹마다 제미나이 작업 꾸러미 zip(jobs.jsonl + gemini_images.py + refs/ + README)."""
    os.makedirs(out_dir, exist_ok=True)
    made = []
    for gname, gs in GROUPS:
        keys = [k for k, v in PROMPTS.items() if v["group"] in gs]
        jobs = [dict(key=k, aspect=PROMPTS[k]["aspect"], refs=PROMPTS[k]["refs"], prompt=PROMPTS[k]["prompt"], page=PROMPTS[k]["page"], part=PROMPTS[k]["part"], alt=PROMPTS[k]["alt"]) for k in keys]
        need = sorted({r for j in jobs for r in j["refs"] if r.startswith("refs/")})
        zp = os.path.join(out_dir, f"{TITLE}_제미나이작업_{gname}_{len(jobs)}장.zip")
        with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
            z.writestr("jobs.jsonl", "".join(json.dumps(j, ensure_ascii=False) + "\n" for j in jobs))
            for s in scripts:
                z.write(s, os.path.basename(s))
            for r in need:
                name = r[5:]
                if name.startswith("pages/"):
                    z.write(os.path.join(src_pages, name[6:]), r)
                elif os.path.exists(os.path.join(char_refs, name)):
                    z.write(os.path.join(char_refs, name), r)
                else:
                    z.write(os.path.join(extra_refs, name), r)
            z.writestr("README.md", README.format(title=TITLE, group=gname, n=len(jobs)))
        made.append((zp, len(jobs)))
    return made

README = """# {title} · 제미나이 작업 꾸러미 — {group} ({n}장)

## 준비 (Windows · Anaconda Prompt, 한 번만)
```bat
conda activate gemini
pip install -U google-genai pillow
set GEMINI_API_KEY=여기에_키
```
API 키는 대화창에 붙이지 말고 환경 변수로만 넣으세요.

## 실행
```bat
python gemini_images.py --dry-run        :: 만들 목록만 보기 (비용 0)
python gemini_images.py --limit 2        :: 2장만 먼저
python gemini_images.py                  :: 전체 — 이미 만든 그림은 건너뜀, 멈춰도 다시 실행하면 이어서
python gemini_images.py --only cv01_     :: 이름이 cv01_로 시작하는 것만
python gemini_images.py --model gemini-3.1-flash-image   :: 빠르고 싼 모델로
```
- 기본 모델은 `gemini-3-pro-image`(Nano Banana Pro, 여러 참고 그림의 일관성이 가장 좋음). 쓸 수 없으면 `gemini-3.1-flash-image` → `gemini-2.5-flash-image`로 자동으로 바꿉니다.
- `out:키` 참고가 있는 그림(컨버팅 카드, 직접 만들기 B)은 앞 그림이 먼저 만들어진 뒤 만듭니다.
- 결과: `out/*.png`, `log.csv`. **out 폴더와 log.csv를 zip으로 보내 주세요.**

## 참고 그림
- `refs/pages/pNN.jpg` — 표정 작법서 쪽(배치·각도·표정 참고용). **저장소에 올리지 않습니다.** 결과 그림은 우리 배우로 새로 그린 그림만 씁니다.
- `refs/<배우>_face.png`, `refs/<배우>_full.png` — 로컬 전용 참고 그림과 같은 깨끗한 한 인물 그림(fruitfly-lab-expressions refs/qwen_local).

## 공통 수위 기준
모든 요청문 끝에 기준선(성인·방송 수준·학교 옷 없음·글자 없음)이 붙어 있습니다. 참고 쪽의 어린 인물·학교 옷은 성인 배우와 연구실 옷차림으로 바꾸도록 적었습니다.
"""

GPT_SIZE = {"16:9": "1536x1024", "2:3": "1024x1536", "3:4": "1024x1536", "1:1": "1024x1024"}
def pack_gpt(zp, src_pages, refs_dir, scripts):
    jobs = [dict(key=k, size=GPT_SIZE[v["aspect"]], refs=v["refs"], prompt=v["prompt"].replace("vertical 3:4", "vertical 2:3"), page=v["page"], part=v["part"], alt=v["alt"]) for k, v in PROMPTS.items()]
    need = sorted({r for j in jobs for r in j["refs"] if r.startswith("refs/")})
    with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("jobs.jsonl", "".join(json.dumps(j, ensure_ascii=False) + "\n" for j in jobs))
        for sc in scripts:
            z.write(sc, os.path.basename(sc))
        for r in need:
            n = r[5:]
            z.write(os.path.join(src_pages, n[6:]) if n.startswith("pages/") else os.path.join(refs_dir, n), r)
        z.writestr("README.md", README_GPT.format(title=TITLE, n=len(jobs)))
    return len(jobs)
README_GPT = """# {title} · GPT 작업 꾸러미 ({n}장)
```bat
pip install -U openai pillow
set OPENAI_API_KEY=여기에_키
python gpt_images.py --dry-run
python gpt_images.py --limit 2
python gpt_images.py              :: 이미 만든 그림은 건너뜀
python gpt_images.py --only cover_   :: 표지만 / --only cv 컨버팅만
```
결과 out 폴더와 log.csv를 zip으로 보내 주세요. 참고 쪽(refs/pages)은 저장소에 올리지 않습니다.
"""

if __name__ == "__main__":
    print("prompts", len(PROMPTS))
    from collections import Counter
    print(Counter(v["group"] for v in PROMPTS.values()))
    if "--pack" in sys.argv:
        D = "/home/claude/work/pack"
        made = pack(os.path.join(D, "zips"), os.path.join(D, "pages"), os.path.join(D, "refs"), os.path.join(D, "refs"),
                    [os.path.join(D, "gemini_images.py"), os.path.join(D, "contact_sheet.py"), os.path.join(D, "import_images.py")])
        GG = "/root/.claude/skills/synced/5c4cdcbd-c458-458b-abad-45cd67676395_f15a0a16-6ee9-44d8-9ec7-5b168737f051/gpt-image-guide/scripts/gpt_images.py"
        zg = os.path.join(D, "one", TITLE + "_GPT작업_전체_242장.zip")
        print("gpt", pack_gpt(zg, os.path.join(D, "pages"), os.path.join(D, "refs"), [GG, os.path.join(D, "contact_sheet.py"), os.path.join(D, "import_images.py")]), round(os.path.getsize(zg) / 1e6, 1), "MB")
        for zp, n in made:
            print(os.path.basename(zp), n, round(os.path.getsize(zp) / 1e6, 1), "MB")
