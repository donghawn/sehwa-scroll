# SEHWA · 세화

[두루마리 펼치기](https://sehwa-scroll.vercel.app/)

붉은 말의 해를 보내고 붉은 양의 해를 맞이하는 한 폭의 그림입니다. 스크롤이나 세로 스와이프로 풍경을 따라가세요.

![세화 두루마리](unfolded.jpg)

## 로컬에서 보기

```sh
git clone https://github.com/donghawn/sehwa-scroll.git
cd sehwa-scroll
python3 -m http.server 8080 --bind 127.0.0.1
```

[로컬 사이트](http://127.0.0.1:8080)를 여세요. 빌드나 API 키는 필요하지 않습니다. 서버 없이 index.html을 직접 열어도 됩니다.

## 그림 파일

| 위치 | 구성 |
|---|---|
| [art](art) | 두루마리, 산맥, 소나무, 매화, 학, 나비, 구름, 파도 등 웹용 레이어 |
| [붉은 말](art/horse.png) · [붉은 양](art/ram.png) | 배경이 투명한 주인공 PNG |
| [gallery/scenes](gallery/scenes) | 초기 시안의 글자 없는 키비주얼 6장 |
| [gallery/extras](gallery/extras) | 병풍, 족자, 해, 나비 등 추가 소재 |
| [fonts](fonts) | Pretendard Variable과 [폰트 라이선스](fonts/LICENSE.txt) |

## 구현

- opening.js와 opening.css에서 두루마리의 펼침을 제어합니다.
- scroll.js에서 그림의 배치, 이동 속도와 문구를 관리합니다. 말과 양은 정지된 원화이며 새와 나비, 파도만 독립적으로 움직입니다.
- backing.js는 파도 거품 안쪽에 wave-print.webp 원화의 해당 부분을 맞춥니다. prints.js는 로컬 파일로 열 때 사용하는 학과 파도 이미지 사본입니다.
- 동작 줄이기 설정을 켜면 펼침과 자동 움직임을 생략합니다.
