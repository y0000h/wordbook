// 목록의 순서를 섞은 새 목록을 만든다 (원래 목록은 그대로 둔다)
function shuffle(list) {
  const mixed = [...list]
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const picked = mixed[j]
    mixed[j] = mixed[i]
    mixed[i] = picked
  }
  return mixed
}

// 단어 목록을 섞어서 퀴즈에 낼 단어를 10개까지 뽑는다
export function makeQuestions(words) {
  return shuffle(words).slice(0, 10)
}
