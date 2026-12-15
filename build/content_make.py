# -*- coding: utf-8 -*-
"""부마다 '제미나이로 직접 만들어 보기' 실습 2개(A·B). A = 여섯 줄 지시문, B = 원리를 하나 빼거나 바꾼 문장(같은 대화에서 'Same image. Change only').
그림 명세(MAKE_SPEC)는 make_requests.py가 프롬프트로 만든다."""
PENDING = "실제 결과: 아직 그림을 받지 않았습니다. A·B 그림이 들어오면 나란히 놓고 실제로 무엇이 달라졌는지(또는 달라지지 않았는지) 이 자리에 적습니다."
MAKE_SPEC = []
MAKE = {}

def T(no, i, who, title, goal, a_alt, a_lines, b_title, b_alt, b_change, check):
    ka, kb = f"m{no}_{i}a", f"m{no}_{i}b"
    MAKE_SPEC.append(dict(key=ka, no=no, who=who, alt=a_alt, lines=a_lines, b=None))
    MAKE_SPEC.append(dict(key=kb, no=no, who=who, alt=b_alt, lines=a_lines, b=b_change, a_key=ka))
    MAKE.setdefault(no, []).append(dict(key=ka, b_key=kb, title=title, goal=goal, b_title=b_title, check=check, res=PENDING))

# 여섯 줄: (감정, 세기, 눈썹·눈, 입·기호, 몸·각도)  — 인물 고정값 줄은 make_requests가 붙인다
T(1, 1, "haru", "미소와 웃음", "세기 2의 미소(A)와, 세기만 9로 바꾼 B를 비교합니다.",
  "하루 — 입을 닫고 아래 눈꺼풀만 올린 조용한 미소(세기 2)",
  ("a quiet smile (joy family)", "2 out of 10", "brows relaxed, lower eyelids slightly raised, eyes softly narrowed", "lips closed, mouth corners lifted slightly; no symbols", "bust, front view, holding a mug of tea"),
  "B — 세기만 9로", "하루 — 같은 장면에서 세기만 9로 올린 얼굴", "Intensity: 9 out of 10 (laughing out loud)",
  [("A의 입이 닫혀 있나", "#s2"), ("B는 눈이 감기고 입이 열렸나", "#s1"), ("두 장의 번 두 개와 남색 줄이 같은가", None)])
T(1, 2, "haru", "기쁨의 상황", "쑥스러운 기쁨(A)과, 몸·각도 줄만 '뿌듯함'으로 바꾼 B를 비교합니다.",
  "하루 — 칭찬을 받고 볼이 붉어진 채 시선을 피하며 손을 볼에 댄 쑥스러운 기쁨",
  ("shy joy after praise (joy family)", "5 out of 10", "brows slightly raised in the middle, eyes curved, glancing away", "small smile, ONLY a soft blush with short lines; no other symbols", "upper body, one hand touching her cheek, head turned slightly away"),
  "B — 몸·각도만 바꾸기", "하루 — 같은 얼굴에 턱을 들고 손을 허리에 올린 뿌듯한 자세", "Body and angle: chin raised, one hand on her hip, facing the viewer proudly",
  [("A가 쑥스러움으로 읽히나", "#s3"), ("B는 표정이 거의 같은데 뿌듯해 보이나", "#s3"), ("손가락이 다섯 개인가", None)])
T(2, 1, "moa", "흰자 몫", "눈동자를 작게 적은 A와, 눈동자 줄을 뺀 B를 비교합니다.",
  "모아 — 눈썹을 높이 올리고 작은 눈동자로 흰자가 드러난 깜짝 놀람",
  ("startled surprise (surprise family)", "8 out of 10", "brows raised high, eyes wide with SMALL irises, white visible around them", "mouth open wide in an oval; ONLY a small jolt mark", "bust, leaning back slightly"),
  "B — 눈동자 줄 빼기", "모아 — 같은 장면에서 눈동자 크기 지시를 뺀 얼굴", "Eyes: just 'eyes wide' (remove the small-iris instruction)",
  [("A의 눈동자가 작고 흰자가 보이나", "#s1"), ("B는 눈동자가 커져 어려 보이나", "#s1"), ("왼쪽 귀 위 리본이 그대로인가", None)])
T(2, 2, "moa", "쇼크와 동요", "빛을 뺀 쇼크(A)와, 땀 둘을 더한 B를 비교합니다.",
  "모아 — 하이라이트가 없는 빈 눈, 창백한 얼굴과 세로줄로 굳은 쇼크",
  ("shock (surprise family)", "9 out of 10", "eyes wide with NO highlights, small irises", "mouth hanging open, pale face with blue vertical lines; no sweat", "bust, completely still"),
  "B — 땀 둘 더하기", "모아 — 같은 쇼크에 땀 두 방울을 더한 얼굴", "Symbols: add two sweat drops and a wavy trembling mouth",
  [("A에 하이라이트가 없나", "#s3"), ("B가 동요 쪽으로 움직였나", "#s2"), ("둘 다 성인 얼굴인가", None)])
T(3, 1, "doctor", "짜증", "한쪽만 움직이는 짜증(A)과, 비대칭을 빼고 고르게 찡그린 B를 비교합니다.",
  "박사 — 한쪽 눈썹·한쪽 입꼬리만 내리고 시선을 피한 짜증, 핏대 하나",
  ("irritation held back (anger family)", "4 out of 10", "one brow lower than the other, eyes glancing away", "lips pressed shut, ONLY one mouth corner down, ONE small anger vein mark", "upper body, arms crossed, three-quarter view"),
  "B — 비대칭 빼기", "박사 — 같은 장면에서 양쪽을 고르게 찡그린 얼굴", "Brows and mouth: both sides equally (remove the one-sided instruction), looking straight at the viewer",
  [("A가 '참는 중'으로 읽히나", "#s2"), ("B는 고른 분노(기본)에 가까운가", "#s1"), ("안경과 흰 줄이 그대로인가", None)])
T(3, 2, "doctor", "격노는 얼굴 밖으로", "얼굴 밖 장치로 키운 격노(A)와, 얼굴 안만 키운 B를 비교합니다.",
  "박사 — 얼굴은 그대로 두고 머리카락·김·핏대·주먹으로 키운 격노",
  ("rage (anger family)", "10 out of 10", "brows in a deep V, small irises", "mouth wide open shouting; comic steam puffs, several vein marks", "upper body, hair standing up, fists clenched, leaning forward; face proportions unchanged"),
  "B — 얼굴 안만 키우기", "박사 — 같은 격노를 얼굴 안에서만 키운 얼굴", "Remove the steam, hair and fists; make the face itself more extreme instead",
  [("A의 얼굴 비율이 그대로인가", "#s3"), ("B는 얼굴이 무너지거나 화에 머물렀나", "#s3"), ("코믹하고 폭력적이지 않은가", None)])
T(4, 1, "sia", "八자 눈썹", "八자 눈썹을 적은 A와, 입꼬리만 적은 B를 비교합니다.",
  "시아 — 눈썹 머리만 올라간 八자, 입은 거의 그대로인 조용한 슬픔",
  ("sadness (sadness family)", "5 out of 10", "inner ends of the brows raised, outer ends lowered, eyes looking down", "mouth almost neutral; no symbols, no tears", "bust, head slightly bowed"),
  "B — 눈썹 줄을 입꼬리로", "시아 — 눈썹 대신 입꼬리만 내린 얼굴", "Brows: neutral (remove the slanted brows); mouth corners pulled down instead",
  [("A가 눈물 없이도 슬퍼 보이나", "#s1"), ("B는 불만·싫음 쪽으로 읽히나", "#s1"), ("장식 없는 흑발인가", None)])
T(4, 2, "sia", "참는 슬픔과 한 줄기", "울음을 참는 A와, 한 줄기 눈물만 더한 B를 비교합니다.",
  "시아 — 입술을 앙다물고 눈가와 볼이 붉어진 참는 슬픔",
  ("holding back tears (sadness family)", "6 out of 10", "brows slanted, eyes moist", "lips pressed tightly and trembling, rims of the eyes and cheeks slightly red; NO tears", "bust, three-quarter view"),
  "B — 한 줄기 눈물", "시아 — 같은 얼굴에 눈물 한 줄기만 흐르게 한 얼굴", "Symbols: add ONLY a single tear rolling down one cheek; keep the mouth closed",
  [("A에 눈물이 없나", "#s4"), ("B는 표정이 그대로이고 눈물 한 줄기뿐인가", "#s4"), ("둘 다 성인 얼굴인가", None)])
T(5, 1, "teacher", "물러나는 싫음", "몸을 빼는 싫음(A)과, 다가가 노려보는 B를 비교합니다.",
  "작화선생 — 정체 모를 음료에서 고개를 돌리고 몸을 뒤로 뺀 싫음",
  ("dislike (dislike family)", "5 out of 10", "brows only slightly lowered, eyes glancing away from the drink", "mouth slightly twisted to one side; no symbols", "upper body leaning back, head turned away from a beaker of green drink held out to her"),
  "B — 방향 바꾸기", "작화선생 — 같은 얼굴로 음료를 향해 다가가 노려보는 자세", "Body and angle: leaning TOWARD the beaker, staring straight at it",
  [("A가 물러나는 몸인가", "#s1"), ("B는 분노 쪽으로 읽히나", "#s1"), ("30대 후반의 성인으로 보이나", None)])
T(5, 2, "teacher", "곤란의 엇갈림", "八자 눈썹에 억지 미소(A)와, 눈썹을 편안하게 바꾼 B를 비교합니다.",
  "작화선생 — 八자 눈썹에 억지 미소, 땀 한 방울, 볼을 긁는 곤란",
  ("trouble (dislike family)", "5 out of 10", "inner brows raised and drawn together", "a small forced polite smile, ONLY one sweat drop", "upper body, scratching her cheek with one finger, holding a tall stack of sketchbooks"),
  "B — 눈썹 풀기", "작화선생 — 같은 장면에서 눈썹만 편안하게 둔 얼굴", "Brows: relaxed (remove the troubled brows)",
  [("A의 눈썹과 입이 엇갈리나", "#s2"), ("B는 그냥 미소로 읽히나", "#s2"), ("땀이 하나뿐인가", None)])
T(6, 1, "haru", "두려움의 입", "옆·아래로 당긴 입(A)과, 동그란 입으로 바꾼 B를 비교합니다.",
  "하루 — 미간이 모이고 입이 옆·아래로 당겨진 두려움",
  ("fear (fear family)", "6 out of 10", "inner brows raised and drawn together, eyes wide", "mouth stretched wide and pulled DOWN at the corners; ONLY one sweat drop", "bust, in a dim lab lit by a flashlight"),
  "B — 입만 동그랗게", "하루 — 같은 눈에 입만 동그랗게 연 얼굴", "Mouth: a round open mouth instead (keep the eyes)",
  [("A가 두려움으로 읽히나", "#s1"), ("B는 놀람으로 넘어갔나", "#s1"), ("번 두 개가 그대로인가", None)])
T(6, 2, "sia", "배우 배율", "시아의 공포(배율 0.7, A)와, 하루의 크기로 연기한 B를 비교합니다.",
  "시아 — 같은 정전 장면에서 작게, 굳은 채 무서워하는 얼굴",
  ("terror (fear family), Sia's small way", "8 out of 10, shown small because Sia rarely shows emotion", "eyes wide, small irises", "mouth shut tight, pale; no tears", "upper body, frozen stiff in a dark lab"),
  "B — 크게 연기하기", "시아 — 같은 장면에서 하루처럼 크게 비명을 지르는 얼굴", "Show it BIG: screaming with mouth wide open, arms raised",
  [("A가 '시아다운' 작은 공포인가", "#s4"), ("B는 다른 사람처럼 보이나", "#s4"), ("장식 없는 흑발인가", None)])
T(7, 1, "doctor", "카메라 높이", "아래에서 올려다본 화(A)와, 위에서 내려다본 B를 비교합니다.",
  "박사 — 아래에서 올려다본 화, 크고 위압적으로 보임",
  ("anger (anger family)", "6 out of 10", "brows pulled down in a V", "mouth corners down, teeth slightly visible", "upper body, LOW camera angle looking up at him; natural proportions"),
  "B — 카메라만 위로", "박사 — 같은 얼굴을 위에서 내려다본 구도", "Camera: HIGH angle looking down at him instead",
  [("A가 크고 무섭게 보이나", "#s1"), ("B는 같은 얼굴인데 덜 무섭나", "#s1"), ("몸이 늘어나지 않았나", None)])
T(7, 2, "sia", "손 하나", "볼에 댄 손(A)과, 입을 가린 손으로 바꾼 B를 비교합니다.",
  "시아 — 미소에 손을 볼에 댄 쑥스러운 얼굴",
  ("a gentle smile (joy family)", "3 out of 10", "lower eyelids slightly raised", "lips closed, small smile; ONLY a soft blush", "bust, one hand touching her cheek"),
  "B — 손만 입으로", "시아 — 같은 얼굴에 손으로 입을 가린 얼굴", "Hand: covering her mouth instead (keep the face)",
  [("A가 쑥스러움으로 읽히나", "#s3"), ("B는 웃음 참기나 놀람으로 바뀌었나", "#s3"), ("손가락이 다섯 개인가", None)])
T(8, 1, "doctor", "여섯 줄 대 한 낱말", "여섯 줄로 쓴 짜증(A)과, 'irritated' 한 낱말만 남긴 B를 비교합니다.",
  "박사 — 여섯 줄 지시문으로 만든 참는 짜증",
  ("irritation held back (anger family)", "4 out of 10", "one brow lower, eyes glancing away", "lips shut, ONLY one mouth corner down, ONE vein mark", "bust, three-quarter view"),
  "B — 한 낱말만", "박사 — 'irritated professor' 한 낱말로 만든 얼굴", "Replace all expression lines with just one word: irritated (an instruction only; do NOT write this word or any text in the image)",
  [("A가 짜증의 크기인가", "#s1"), ("B는 크기가 제멋대로인가", "#s1"), ("둘 다 안경·흰 줄이 같은가", None)])
T(8, 2, "teacher", "라이브러리 카드", "작화선생의 B17 울음 카드(A)와, 배율을 무시하고 크게 운 B를 비교합니다.",
  "작화선생 — 입술을 다물고 눈이 젖은, 작화선생다운 울음 카드",
  ("crying (sadness family), the Drawing Teacher's restrained way", "7 out of 10, shown at 0.8 because she is calm", "brows slanted, eyes moist", "lips pressed together, ONE tear", "bust card, white background, front view"),
  "B — 배율 무시", "작화선생 — 같은 카드에서 하루처럼 크게 우는 얼굴", "Show it BIG: wailing with mouth wide open and two tear streams",
  [("A가 차분한 성격으로 보이나", "#s4"), ("B는 다른 사람처럼 보이나", "#s4"), ("30대 후반 성인인가", None)])
