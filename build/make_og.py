# -*- coding: utf-8 -*-
"""구조 먼저 그리기 연구실 17 · 감정 지도 편 — 공유 미리보기(og) 그림을 만든다. 표지 그림(assets/img/cover_*.webp)이 들어오면 그것을 잘라 쓰고, 없으면 글자+캐릭터로 만든다."""
import os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"
ITEMS = [("og_index", "cover_index", "구조 먼저 그리기 연구실 17 · 감정 지도 편", "기본 표정 26 · 배우·감정 지도·도우미", ["fruitfly", "haru", "moa", "sia", "teacher"]),
 ("og_01", "cover_01", "1부 기쁨", "미소·기쁨·즐거움·웃음·크게 웃음", ["doctor", "haru", "fruitfly"]),
 ("og_02", "cover_02", "2부 놀람", "놀람·깜짝 놀람·동요·쇼크", ["moa", "jupanbot", "fruitfly"]),
 ("og_03", "cover_03", "3부 분노", "분노·짜증·화·격노", ["doctor", "jupanbot", "fruitfly"]),
 ("og_04", "cover_04", "4부 슬픔", "슬픔·풀죽음·쓸쓸함·울음·통곡", ["sia", "fruitfly", "x2"]),
 ("og_05", "cover_05", "5부 싫음", "싫음·곤란·혐오·증오", ["teacher", "jupanbot", "fruitfly"]),
 ("og_06", "cover_06", "6부 두려움", "두려움·겁·초조·공포 · 다섯 배우", ["haru", "sia", "moa", "teacher", "doctor"]),
 ("og_07", "cover_07", "7부 얼굴 밖 연기", "카메라·머리카락·손·몸", ["x1", "x2", "x3", "haru"]),
 ("og_08", "cover_08", "8부 제미나이 감정 시트", "여섯 줄 지시문·표정 라이브러리", ["fruitfly", "haru", "sia", "teacher"]),
 ("og_09", "cover_09", "9부 실패 사례 실험실", "진단 순서·실패 8종", ["jupanbot", "fruitfly", "doctor"]),
 ("og_10", "cover_10", "10부 실전 연습장", "감정 지도대·감별대·공방·진단", ["moa", "doctor", "fruitfly"])]
os.makedirs(os.path.join(ROOT, "assets", "og"), exist_ok=True)
for key, cover, t1, t2, cast in ITEMS:
    cp = os.path.join(ROOT, "assets", "img", cover + ".webp")
    if os.path.exists(cp):
        im = Image.open(cp).convert("RGB"); w, h = im.size; nh = int(w * 630 / 1200)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh)).resize((1200, 630))
    else:
        im = Image.new("RGB", (1200, 630), "#ffffff"); d = ImageDraw.Draw(im)
        for x in range(0, 1200, 40):
            for y in range(0, 630, 40):
                if (x // 40 + y // 40) % 2 == 0: d.rectangle([x, y, x + 39, y + 39], fill="#f3f6fa")
        d.rectangle([0, 0, 1200, 8], fill="#0f8f84")
        d.text((60, 70), t1, font=ImageFont.truetype(F, 58), fill="#16212b")
        d.text((60, 160), t2, font=ImageFont.truetype(F, 36), fill="#0f8f84")
        d.text((60, 560), "안상선 · ahnboat lab", font=ImageFont.truetype(F, 24), fill="#5b6874")
        for i, c in enumerate(cast):
            f = Image.open(os.path.join(ROOT, "assets", "chars", f"{c}_e01.webp")).convert("RGBA").resize((220, 220), Image.NEAREST)
            im.paste(f, (1200 - 60 - 230 * (len(cast) - i), 330), f)
    im.save(os.path.join(ROOT, "assets", "og", key + ".jpg"), quality=82)
print("og done")
