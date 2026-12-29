# 단어장

뜻을 가리고 외우는 영어 단어장이에요. 빨간 암기 시트로 뜻을 덮어 두고, 단어를 누르면 그 줄의 시트가 걷히면서 뜻이 나와요.

![단어 목록 화면. 왼쪽에는 영어 단어가 있고, 오른쪽 뜻은 빨간 시트로 가려져 있다. 두 줄은 시트가 걷혀 뜻이 보인다.](docs/list.png)

## 할 수 있는 일

- **목록**: 단어를 추가하고 지울 수 있어요. 외운 단어에는 "외웠어요"를 눌러 표시해요.
- **퀴즈**: 단어를 10개까지 섞어서 내요. 카드를 뒤집어 뜻을 확인하고 "알아요"나 "몰라요"를 고르면, 마지막에 다시 볼 단어를 모아 보여 줘요.
- **번역**: 영어와 한국어 문장을 서로 번역하고, 마음에 드는 번역을 단어장에 담아요.
- **밤 모드**: 화면을 어둡게 바꿀 수 있어요. 고른 모드는 다음에 열 때도 그대로예요.

휴대폰에서도 쓸 수 있고, 컴퓨터에서 "움직임 줄이기"를 켜 두면 효과 없이 바로 바뀌어요.

![퀴즈 화면. 카드가 뒤집혀 단어와 뜻이 함께 보이고, 아래에 몰라요와 알아요 단추가 있다.](docs/quiz.png)

## 내 컴퓨터에서 켜기

[Node.js](https://nodejs.org/ko) 22.12 이상이 필요해요.

```bash
git clone https://github.com/y0000h/wordbook.git
cd wordbook
npm install
npm run dev
```

터미널에 나오는 주소(보통 http://localhost:5173)를 브라우저에서 열면 돼요.

| 명령어 | 하는 일 |
|---|---|
| `npm run dev` | 고치면서 볼 수 있게 단어장을 켜요 |
| `npm run build` | 인터넷에 올릴 파일을 `dist` 폴더에 만들어요 |
| `npm run preview` | 만든 `dist` 폴더를 미리 봐요 |
| `npm run lint` | 코드에 실수가 있는지 검사해요 |

## 단어는 어디에 저장되나요

처음부터 들어 있는 단어는 [`src/words.json`](src/words.json)에 있어요. 추가하거나 지운 단어와 외운 표시는 각자의 브라우저에만 저장돼서, 다른 사람이나 다른 기기에서는 보이지 않아요.

`npm run dev`로 켰을 때는 화면에서 추가한 단어가 `src/words.json`에도 저절로 적혀요.

### words.json을 직접 고칠 때

```json
{ "id": 12, "word": "river", "meaning": "강" }
```

- 새 단어에는 아직 쓰지 않은 `id`를 주세요.
- 이미 있는 `id`는 바꾸거나 다른 단어에 다시 쓰지 마세요. 외운 표시와 지운 표시가 이 번호로 저장돼요.

## 번역을 쓸 때 알아 두세요

번역할 문장은 외부 서비스인 [MyMemory](https://mymemory.translated.net/)로 보내져요. 이름이나 전화번호 같은 개인정보는 적지 마세요. 한 번에 200자까지 번역할 수 있고, 하루 무료 사용량을 넘으면 다음 날 다시 쓸 수 있어요.

## 폴더 살펴보기

```
src/
├─ App.jsx          주소에 따라 보여 줄 쪽을 정하는 곳
├─ pages/           목록, 퀴즈, 번역, 소개 쪽
├─ WordCard.jsx     단어 한 줄
├─ words.json       처음부터 들어 있는 단어
├─ useWords.js      단어를 추가하고, 지우고, 외운 표시를 하는 곳
├─ mergeWords.js    words.json과 내가 바꾼 것을 합치는 곳
├─ translate.js     번역 서비스에 물어보는 곳
├─ theme.js         MUI 블록의 기본 모양
└─ index.css        색과 배치
saveWords.js        추가한 단어를 words.json에 적는 도우미 (npm run dev에서만)
```

## 쓴 도구

[React](https://ko.react.dev/), [Vite](https://ko.vite.dev/), [React Router](https://reactrouter.com/), [MUI](https://mui.com/material-ui/), [Axios](https://axios-http.com/), [함렛 글꼴](https://fontsource.org/fonts/hahmlet)
