# 구조 먼저 그리기 연구실 17 · 감정 지도 편

> 배우가 연기하고, 감독이 지도하고, 도우미가 맞춘다 — 기본 표정 여섯 계열 26가지

- 사이트: https://adminmrobo.github.io/drawing_lab_17/ (GitHub Pages: main / 루트)
- 글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 구성 (3관 9부 + 10부 연습장)
| 관 | 부 | 파일 | 배우 | 단계 |
|---|---|---|---|---|
| 1관 밝게 터지는 감정 | 1 기쁨 | `01_joy.html` | 하루 | 눈 감김·입 벌림 다섯 단계 · 미소와 웃음 · 상황 · 세 컷 흐름 |
| | 2 놀람 | `02_surprise.html` | 모아 | 흰자 몫 · 동요 · 쇼크 · 놀람 다음 감정 |
| | 3 분노 | `03_anger.html` | 박사 | 분노 점수 · 짜증 · 얼굴 밖 격노 · 화내는 법 |
| 2관 가라앉는 감정 | 4 슬픔 | `04_sad.html` | 시아 | 八자 기울기 · 시선 · 울음 점수 · 참는 슬픔 |
| | 5 싫음 | `05_dislike.html` | 작화선생 | 물러남 · 곤란 · 혐오 비대칭 · 증오(무대 연기) |
| | 6 두려움 | `06_fear.html` | 다섯 배우 | 입의 방향 · 겁 · 초조 · 배우 배율 |
| 3관 얼굴 밖과 제미나이 | 7 얼굴 밖 연기 | `07_body_angle.html` | 모두(X3) | 카메라 · 머리카락 · 손 · 몸 |
| | 8 제미나이 감정 시트 | `08_gemini_sheet.html` | 모두 | 여섯 줄 지시문 · 숫자 세기 · 한 장씩 · B01~B26 |
| | 9 실패 사례 실험실 | `09_failure_lab.html` | 전원 | 진단 순서 · 실패 8종 · 어려 보이는 쏠림 |
| | 10 실전 연습장 | `practice/index.html`, `sheet.html` | 전원 | 감정 지도대 · 표정 감별대 · 지시문 공방 · 진단 데스크 · 빈 감정 시트 27장 |

배역: 감정 지도 주판봇(세기만 올림)·초파리(까닭과 흐름부터) · 도우미 X1(눈썹·눈)·X2(입·기호)·X3(몸·각도) · 해설 박사. 배우 배율(예시값) 하루 1.2 · 시아 0.7 · 모아 1.0 · 작화선생 0.8 · 박사 1.1.

## 원자료
『デジタルイラストの「表情」描き方事典』(NextCreator編集部, SBクリエイティブ, 2017) Part 1 「基本の表情」 — 원리만 참고. 참고 쪽 79장(표지·표제지 제외)은 배치·각도·표정만 연구실 배우로 **컨버팅**하며, 원래 쪽 그림·글은 이 저장소에 넣지 않습니다.

## 그림 (GPT 이미지) — 242장 모두 반영
| 꾸러미 | 장수 |
|---|---|
| 1 표지(픽셀 11)와 본문 | 42 |
| 2 직접 만들기 A·B | 32 |
| 3 실패와 고친 그림 | 16 |
| 4a·4b·4c 컨버팅(컷1 쪽 배치 79 + 컷2 표정 카드 73) | 152 |

요청문 원본은 `build/make_requests.py`, 전체 목록은 `docs/gemini_jobs_all.jsonl`. 컨버팅 그림 152장은 [fruitfly-lab-expressions 갤러리 가져오기](https://adminmrobo.github.io/fruitfly-lab-expressions/gallery_import.html)에 GX-E070~GX-E221로 더했습니다.

## 빌드와 점검
```
python3 build/build.py           # 페이지 + assets/panels.js
python3 build/check_numbers.py   # 본문 숫자 검산
python3 build/make_og.py         # 공유 미리보기
python3 build/check_pages.py     # 390px·1280px 넘침·콘솔 오류·깨진 실험 (로컬 서버 8765)
python3 build/check_missions.py  # 연습장 미션 판정 (로컬 서버 8765)
python3 build/make_requests.py --pack   # 제미나이 작업 꾸러미(참고 쪽 포함, 저장소 밖)
```
수위: 프로젝트 공통 수위 기준(방송 수준까지 · 모든 인물 성인). 캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다.
