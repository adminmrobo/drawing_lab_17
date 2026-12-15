# -*- coding: utf-8 -*-
"""draw_15.zip 참고 쪽 81장 → 연구실 배우 컨버팅 목록(표지 66·표제지 76 제외 79장).
쪽 번호 n은 zip 안 파일 이름을 정렬한 순서(1~81). 참고 쪽 그림은 저장소에 넣지 않는다(그림 꾸러미에만).
컷1 = 쪽의 그림 배치를 그대로 배우로 다시 그림(3:4) · 컷2 = 그 쪽의 가장 큰 얼굴 한 장을 표정 카드로(1:1, 컷1을 참고)."""

PART_OF = {"joy": 1, "sur": 2, "ang": 3, "sad": 4, "dis": 5, "fear": 6, "tech": 7}
CAT_KO = {"joy": "기쁨", "sur": "놀람", "ang": "분노", "sad": "슬픔", "dis": "싫음", "fear": "두려움", "tech": "몸 쓰기"}
ACTOR_OF = {"joy": "haru", "sur": "moa", "ang": "doctor", "sad": "sia", "dis": "teacher"}
FEAR_ROT = ["haru", "sia", "moa", "teacher", "doctor"]
ALL5 = "all"

# (쪽, 계열, 항목(한국어), 쪽 종류, 쪽 설명(영어, 요청문에 들어감))
PAGES = [
 (1, "dis", "증오", "본 쪽 2", "hatred: glaring with eyes fixed on the target, deep shadow, several heads at different angles"),
 (2, "sad", "통곡", "본 쪽 2", "wailing: brows pulled down, mouth stretched wide, big tears overflowing, several heads at different angles"),
 (3, "ang", "화", "본 쪽", "anger: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (4, "joy", "미소", "본 쪽 2", "gentle smile: brows relaxed, lower eyelids raised, several heads at different angles"),
 (5, "fear", "공포", "본 쪽 2", "terror with dramatic shadows over the eyes, brows knitted, several heads at different angles"),
 (6, "sad", "슬픔(기본)", "기본 쪽", "sadness basics: a large front face, three small views, tiny deformed icons and a three-step expression flow"),
 (7, "ang", "분노 바리에이션", "바리에이션", "anger variations: pouting huff, crying from anger, calm cold anger"),
 (8, "dis", "싫음 아이디어 모음", "아이디어 모음", "idea sheet of many small faces showing dislike and annoyance (drawn without any sound-effect lettering)"),
 (9, "joy", "기쁨 바리에이션", "바리에이션", "joy variations: laughing until tears come, plus a small column showing joy with the whole body"),
 (10, "sur", "놀람 바리에이션", "바리에이션", "surprise variations: devastated 'stunned' shock with vertical lines, plus a small column of surprise faces"),
 (11, "joy", "웃음", "본 쪽", "laughing out loud: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (12, "ang", "짜증", "본 쪽", "irritation: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (13, "sur", "동요", "본 쪽 2", "flustered panic, plus a column showing a face changing from surprise to anger in three steps"),
 (14, "sur", "놀람(기본)", "기본 쪽", "surprise basics: a large front face, three small views, tiny deformed icons and a three-step expression flow"),
 (15, "sad", "풀죽음", "본 쪽", "dejection: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (16, "joy", "기쁨 아이디어 모음", "아이디어 모음", "idea sheet of many small happy and cheerful faces (drawn without any sound-effect lettering)"),
 (17, "joy", "기쁨(기본)", "기본 쪽", "joy basics: a large front face, three small views, tiny deformed icons and a three-step expression flow"),
 (18, "joy", "기쁨(기본) 상황별", "상황 쪽", "joy in different situations: soft smile versus laughing, a forced smile, a sly grin, four faces"),
 (19, "joy", "웃음 2", "본 쪽 2", "a sly smirk, plus a column comparing how different personalities laugh"),
 (20, "sur", "깜짝 놀람", "본 쪽", "startled surprise: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (21, "fear", "두려움(기본) 상황별", "상황 쪽", "fear in different situations: a frozen smile of fear, fear mixed with hostility, four faces"),
 (22, "dis", "곤란", "본 쪽", "troubled: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (23, "joy", "미소 2", "본 쪽", "gentle smile: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (24, "joy", "즐거움 2", "본 쪽 2", "happy and delighted, several heads at different angles"),
 (25, "fear", "두려움 바리에이션 1", "바리에이션", "fear variations: screaming in terror, losing oneself in fear"),
 (26, "sad", "슬픔 바리에이션 1", "바리에이션", "sadness variations: crying with happiness, a single tear"),
 (27, "sur", "쇼크 2", "본 쪽 2", "shock: highlights removed from the eyes, blue vertical lines, several heads at different angles"),
 (28, "joy", "웃음 3", "본 쪽 2", "laughing, several heads at different angles including a man in a suit"),
 (29, "fear", "두려움 바리에이션 2", "바리에이션", "fear variations: looking timid and weak, uneasy anxiety"),
 (30, "ang", "화 2", "본 쪽 2", "glaring straight ahead in anger, plus a column on how a droopy-eyed character shows anger"),
 (31, "tech", "머리카락 쓰기", "TECHNIQUE", "using hair to show emotion: bouncy hair for joy, drooping hair for sadness, hair standing up for anger"),
 (32, "sur", "동요 2", "본 쪽", "flustered: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (33, "sur", "깜짝 놀람 2", "본 쪽 2", "startled: small irises, eyes and brows apart, several heads at different angles"),
 (34, "ang", "격노", "본 쪽", "rage: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (35, "ang", "화 3", "본 쪽 2", "anger used as a warning and to protect someone, several heads at different angles"),
 (36, "dis", "혐오", "본 쪽", "disgust: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (37, "sad", "슬픔 바리에이션 2", "바리에이션", "sadness variations: crying out of anger, tears of being moved"),
 (38, "sad", "쓸쓸함 2", "본 쪽 2", "sad and lonely: unable to understand an unfair event, several heads at different angles"),
 (39, "ang", "분노(기본) 상황별", "상황 쪽", "anger in different situations, four faces including deformed eyes and comic symbols"),
 (40, "sad", "풀죽음 2", "본 쪽 2", "dejected: many blue vertical shadow lines, eyes narrowed and looking down, several heads"),
 (41, "sur", "놀람(기본) 상황별", "상황 쪽", "just before surprise: a blank puzzled look, noticing a dangerous situation, four faces"),
 (42, "tech", "어깨 쓰기", "TECHNIQUE", "using the shoulders: raised tense shoulders and dropped relaxed shoulders to stress emotion"),
 (43, "joy", "기쁨 바리에이션 2", "바리에이션", "joy variations: excited anticipation, being in a good mood"),
 (44, "fear", "공포 2", "본 쪽", "terror: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (45, "tech", "몸의 부품 쓰기", "TECHNIQUE", "using body parts: the same face with hands and hair added to change the emotion, four faces"),
 (46, "dis", "싫음(기본) 상황별", "상황 쪽", "dislike in different situations: hiding true disgust, holding back disgust, four faces"),
 (47, "sur", "놀람 바리에이션 2", "바리에이션", "surprise variations: a sudden realisation, a startled jolt of being caught"),
 (48, "fear", "겁", "본 쪽", "timid fear: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (49, "sad", "쓸쓸함", "본 쪽", "sad and lonely: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (50, "sur", "놀람 아이디어 모음", "아이디어 모음", "idea sheet of many small surprised faces (drawn without any sound-effect lettering)"),
 (51, "joy", "크게 웃음", "본 쪽", "bursting with laughter: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (52, "fear", "두려움(기본)", "기본 쪽", "fear basics: a large front face, three small views, tiny deformed icons and a three-step expression flow"),
 (53, "joy", "기쁨 바리에이션 3", "바리에이션", "joy variations: holding back laughter, bursting out laughing"),
 (54, "joy", "미소와 웃음", "칼럼 쪽", "a column comparing a quiet smile with laughing out loud, two characters"),
 (55, "fear", "초조 2", "본 쪽 2", "anxious hurry: sweat, darting eyes, several heads at different angles"),
 (56, "joy", "즐거움", "본 쪽", "happy and delighted: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (57, "fear", "겁 2", "본 쪽 2", "timid, sweat around the face, unable to speak, several heads at different angles"),
 (58, "sur", "동요 3", "본 쪽 2", "flustered, forcing a smile while the brows strain, sweat, several heads at different angles"),
 (59, "sad", "울음 2", "본 쪽 2", "crying, plus a column on listless, lifeless faces"),
 (60, "dis", "증오 2", "본 쪽", "hatred: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (61, "sad", "슬픔 아이디어 모음", "아이디어 모음", "idea sheet of many small sad faces (drawn without any sound-effect lettering)"),
 (62, "ang", "분노 아이디어 모음", "아이디어 모음", "idea sheet of many small angry faces (drawn without any sound-effect lettering)"),
 (63, "sad", "슬픔(기본) 상황별", "상황 쪽", "sadness in different situations: disappointment, the moment of hearing sad news, four faces"),
 (64, "joy", "크게 웃음 2", "본 쪽 2", "big laughter with the head tilted up and hair moving, several heads at different angles"),
 (65, "dis", "싫음(기본)", "기본 쪽", "dislike basics: a large front face, three small views, tiny deformed icons and a three-step expression flow"),
 (67, "sur", "쇼크", "본 쪽", "shock: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (68, "ang", "분노 바리에이션 2", "바리에이션", "anger variations: a sullen huff, angry while smiling"),
 (69, "sad", "울음 3", "본 쪽 2", "crying with the face turned away, crying from frustration, several heads at different angles"),
 (70, "dis", "혐오 2", "본 쪽 2", "disgust that turns into threatening contempt, eyes narrowed, several heads at different angles"),
 (71, "sad", "통곡 2", "본 쪽", "wailing: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (72, "ang", "분노(기본)", "기본 쪽", "anger basics: a large front face, three small views, tiny deformed icons and a three-step expression flow"),
 (73, "ang", "짜증 2", "본 쪽 2", "irritation with deep furrows and a tight straight mouth, several heads at different angles"),
 (74, "dis", "곤란 2", "본 쪽 2", "troubled, several heads at different angles"),
 (75, "dis", "싫음 바리에이션", "바리에이션", "dislike variations: instinctive aversion, contempt"),
 (77, "fear", "두려움 아이디어 모음", "아이디어 모음", "idea sheet of many small frightened faces, plus a small brush column sample (drawn without any lettering)"),
 (78, "ang", "격노 2", "본 쪽 2", "rage: brows knitted, mouth wide open roaring, several heads at different angles"),
 (79, "sad", "울음", "본 쪽", "crying: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (80, "fear", "초조", "본 쪽", "anxious hurry: one large front face and four smaller heads (three-quarter, side, low angle, high angle)"),
 (81, "tech", "손 쓰기", "TECHNIQUE", "using the hands: four faces of one character with different hand gestures (shy, sad, surprised, troubled)"),
]

CONV = []
_fi = 0
for n, cat, item, kind, desc in PAGES:
    if cat in ACTOR_OF:
        who = ACTOR_OF[cat]
    elif cat == "fear":
        who = FEAR_ROT[_fi % 5]; _fi += 1
    else:
        who = {31: "moa", 42: "doctor", 45: "haru", 81: "sia"}[n]
    if kind == "아이디어 모음":
        who = ALL5
    CONV.append(dict(n=n, cat=cat, part=PART_OF[cat], item=item, kind=kind, desc=desc, who=who,
                     k1=f"cv{n:02d}_sheet", k2=None if who == ALL5 else f"cv{n:02d}_card"))
CONV_BY_PART = {}
for c in CONV:
    CONV_BY_PART.setdefault(c["part"], []).append(c)
