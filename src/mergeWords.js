// words.json의 단어와 "내가 바꾼 것(mine)"을 합치는 계산만 모아 둔 파일
// mine = { added: 내가 추가한 단어들, deleted: 내가 지운 단어의 번호들, done: 외운 단어의 번호들 }

// 화면에 보일 목록 = 내가 추가한 단어 + (words.json - 내가 지운 단어)
export function mergeWords(fileWords, mine) {
  const kept = fileWords.filter((item) => !mine.deleted.includes(item.id))
  return [...mine.added, ...kept].map((item) => ({ ...item, done: mine.done.includes(item.id) }))
}

// 예전에는 목록 전체를 저장했다. 그 목록에서 내가 바꾼 것만 골라낸다
// 그때 처음부터 들어 있던 단어는 1번부터 11번까지였다
export function readOldWords(oldWords) {
  if (!Array.isArray(oldWords)) return null
  const isFirstWord = (id) => id >= 1 && id <= 11
  const oldIds = oldWords.map((item) => item.id)

  return {
    added: oldWords
      .filter((item) => !isFirstWord(item.id))
      .map(({ id, word, meaning }) => ({ id, word, meaning })),
    deleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((id) => !oldIds.includes(id)),
    done: oldWords.filter((item) => item.done).map((item) => item.id),
  }
}

// 내가 추가한 단어가 나중에 words.json에도 생겼으면, 두 번 보이지 않게 words.json의 것 하나로 합친다
export function joinSameWords(fileWords, mine) {
  const result = { added: [], deleted: mine.deleted, done: mine.done }

  for (const item of mine.added) {
    const same = fileWords.find((other) => other.word === item.word && other.meaning === item.meaning)
    if (same === undefined) {
      result.added.push(item)
      continue
    }
    // 내 목록에 있던 단어이므로 지운 표시는 없애고, 외운 표시는 옮겨 준다
    result.deleted = result.deleted.filter((id) => id !== same.id)
    if (result.done.includes(item.id)) {
      result.done = [...new Set([...result.done.filter((id) => id !== item.id), same.id])]
    }
  }
  return result
}
