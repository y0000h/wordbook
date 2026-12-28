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

// 단어 목록으로 퀴즈 문제를 만든다. 문제는 10개까지, 보기는 4개까지
export function makeQuestions(words) {
  const questions = words.map((item) => {
    // 같은 단어의 다른 뜻은 그것도 정답이므로 틀린 보기로 쓰지 않는다
    const answers = words.filter((other) => other.word === item.word).map((other) => other.meaning)
    // Set은 겹치는 뜻을 하나로 줄여 준다
    const others = [...new Set(words.map((other) => other.meaning))].filter((meaning) => !answers.includes(meaning))
    const choices = shuffle([item.meaning, ...shuffle(others).slice(0, 3)])
    return { id: item.id, word: item.word, answer: item.meaning, choices }
  })

  // 보기가 하나뿐이면 문제가 되지 않으므로 뺀다
  return shuffle(questions.filter((question) => question.choices.length > 1)).slice(0, 10)
}
