# -*- coding: utf-8 -*-
"""본문 '숫자로 한 번 해 보기'·퀴즈 숫자 검산. python3 build/check_numbers.py"""
ok = True
def chk(name, got, want, tol=0.01):
    global ok
    good = abs(got - want) <= tol
    ok &= good
    print(("OK " if good else "XX "), name, round(got, 4), "기대", want)
joy = lambda c, m: 0.5 * c + 0.5 * m
chk("1-1 a", joy(0.15, 0), 0.075, 0.001); chk("1-1 b", joy(0.45, 0.45), 0.45); chk("1-1 c", joy(0.95, 0.95), 0.95); chk("1-1 퀴즈", joy(0.95, 0.45), 0.7)
lerp = lambda a, b, t: a + t * (b - a)
chk("1-4 a", lerp(0, 0.8, 0.5), 0.4); chk("1-4 b", lerp(0, 0.8, 0.25), 0.2); chk("1-4 c", lerp(1, 0.75, 0.5), 0.875, 0.001); chk("1-4 퀴즈", lerp(0, 0.9, 1 / 3), 0.3)
wh = lambda o, p: 1 - 0.6 * p / o
chk("2-1 a", wh(1, 1), 0.4); chk("2-1 b", wh(1.2, 0.85), 0.575, 0.001); chk("2-1 c", wh(1.35, 0.6), 0.733, 0.001); chk("2-1 퀴즈", wh(1.2, 0.6), 0.7)
ang = lambda b, g, m: 0.4 * b + 0.3 * g + 0.3 * m
chk("3-1 a", ang(0.5, 0.6, 0.35), 0.485, 0.001); chk("3-1 b", ang(0.9, 0.9, 0.5), 0.78); chk("3-1 c", ang(1, 1, 0.6), 0.88); chk("3-1 퀴즈", ang(0.7, 0.7, 0.45), 0.625, 0.001)
chk("4-1 a", 0.3 - (-0.1), 0.4); chk("4-1 b", 0.8 - (-0.45), 1.25); chk("4-1 c", 1 - (-0.6), 1.6); chk("4-1 퀴즈", 0.7 - (-0.35), 1.05)
cry = lambda c, m, t: 0.3 * c + 0.4 * m + 0.15 * t
chk("4-3 a", cry(0.2, 0.1, 0), 0.1); chk("4-3 b", cry(0.4, 0.35, 1), 0.41); chk("4-3 c", cry(0.95, 1, 2), 0.985, 0.001); chk("4-3 퀴즈", cry(0.5, 0.5, 1), 0.5)
chk("5-3 a", abs(-0.2 - (-0.2)), 0); chk("5-3 b", abs(-0.5 - (-0.4)), 0.1); chk("5-3 c", abs(-0.8 - (-0.2)), 0.6); chk("5-3 퀴즈", abs(-0.9 - (-0.3)), 0.6)
chk("6-4 a", 0.8 * 1.2, 0.96); chk("6-4 b", 0.8 * 0.7, 0.56); chk("6-4 c", 1 * 0.8, 0.8); chk("6-4 퀴즈", 0.9 * 1.1, 0.99)
parts = lambda t: min(4, int(t / 0.25 + 1e-9))
chk("7-4 a", parts(0.2), 0); chk("7-4 b", parts(0.6), 2); chk("7-4 c", parts(1), 4); chk("7-4 퀴즈", parts(0.8), 3)
lvl = lambda n, mid: n / 5 * mid
chk("8-2 a", lvl(2, 0.8), 0.32); chk("8-2 b", lvl(5, 0.8), 0.8); chk("8-2 c", lvl(10, 0.8), 1.6); chk("8-2 퀴즈", lvl(3, 0.6), 0.36)
chk("8-3 a", 0.9 ** 26, 0.065, 0.001); chk("8-3 b", 0.95 ** 26, 0.264, 0.001); chk("8-3 c", 0.99 ** 26, 0.77, 0.001); chk("8-3 퀴즈", 0.9 ** 5, 0.59, 0.001)
judges = [(12, 26), (11, 26), (13, 27), (11, 26), (10, 27), (11, 26), (9, 27), (10, 27), (12, 27)]
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from content_a import P1, P2, P3
from content_b import P4, P5, P6
from content_c import P7, P8, P9
for P, (a, b) in zip([P1, P2, P3, P4, P5, P6, P7, P8, P9], judges):
    chk(f"{P['no']}부 채점 주판봇", sum(P["judge"]["a"][1]), a); chk(f"{P['no']}부 채점 초파리", sum(P["judge"]["b"][1]), b)
print("검산 통과" if ok else "검산 실패"); sys.exit(0 if ok else 1)
